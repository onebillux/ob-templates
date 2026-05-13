# Service Hook Pattern

Custom hooks wrapping `useService` with a reducer + dispatcher pattern for API calls.
Handles loading state, error messages, success toasts, and data reduction per service type.

## Architecture (3 layers)

```
┌─────────────────────────────────────────────────────────────┐
│  Component (calls dispatcher[SERVICE_TYPES.GET_RULE](...))  │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  useFeatureService hook                                      │
│  ├── SERVICE_TYPES (frozen enum of all operations)           │
│  ├── dataReducer (handles SUCCESS → state shape per type)    │
│  ├── successMessages (optional toast map)                    │
│  └── dispatcher (maps SERVICE_TYPES → serviceDispatch calls) │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  FeatureService (factory singleton)                          │
│  └── api.get / api.create / api.update / api.toDelete        │
│      (from @/api/API — axios wrapper)                        │
└─────────────────────────────────────────────────────────────┘
```

## Locations

- `src/pricing/hooks/use{Feature}Service/use{Feature}Service.jsx`
- `src/pricing/services/{Feature}Service/{Feature}Service.jsx`
- `src/ordermanagement/hooks/use{Feature}Service/use{Feature}Service.jsx`
- `src/ordermanagement/services/{Feature}/{Feature}Service.jsx`
- `src/ChannelManagment/Hook/`

## Layer 1: Service Factory (API calls)

A frozen singleton that wraps `api` methods. Each function maps to one backend endpoint.

```jsx
import api from '@/api/API';

const FeatureServiceFactory = () => {
  function getList(category) {
    const resourceURL = 'features/' + encodeURIComponent(category);
    return api.get(resourceURL).then((resp) => resp);
  }

  function getById(id) {
    const resourceURL = 'features/' + encodeURIComponent(id);
    return api.get(resourceURL).then((resp) => resp);
  }

  function create(payload) {
    const resourceURL = 'features/' + encodeURIComponent(payload.contextName);
    return api.create(resourceURL, payload).then((resp) => resp.data);
  }

  function update(payload) {
    const resourceURL = 'features/' + encodeURIComponent(payload.contextName)
      + '/' + encodeURIComponent(payload.name);
    return api.update(resourceURL, payload).then((resp) => resp.data);
  }

  function remove(contextName, name) {
    const resourceURL = 'features/' + encodeURIComponent(contextName)
      + '/' + encodeURIComponent(name);
    return api.toDelete(resourceURL).then((resp) => resp);
  }

  return Object.freeze({ getList, getById, create, update, remove });
};

const FeatureService = FeatureServiceFactory();
export default FeatureService;
```

### API methods

| Method | HTTP | Returns |
|--------|------|---------|
| `api.get(url)` | GET | `resp.data` (unwrapped by axios interceptor) |
| `api.create(url, body)` | POST | full `resp` (access `.data` in service) |
| `api.update(url, body)` | PUT | full `resp` (access `.data` in service) |
| `api.toDelete(url)` | DELETE | full `resp` |

## Layer 2: useService (shared hook — DO NOT modify)

Located at `@/CustomHooks/useService/useService.jsx`. Provides:

- `useReducer` combining a feature `dataReducer` with built-in `isLoading` and `errorMessage` reducers
- `serviceDispatch(serviceFn, serviceType)` — calls the service, dispatches `REQUEST` → `SUCCESS`/`FAILURE`

```
serviceDispatch(() => FeatureService.getList(cat), SERVICE_TYPES.GET_LIST)
  1. dispatch({ type: 'REQUEST', serviceType: 'GET_LIST' })     → isLoading.GET_LIST = true
  2. await FeatureService.getList(cat)
  3a. on success: dispatch({ type: 'SUCCESS', serviceType: 'GET_LIST', data: response })
      → isLoading.GET_LIST = false, dataReducer updates state
      → returns true
  3b. on error: dispatch({ type: 'FAILURE', serviceType: 'GET_LIST', errorMessage: '...' })
      → isLoading.GET_LIST = false, errorMessage set
      → returns false
```

## Layer 3: Feature Service Hook

Combines SERVICE_TYPES enum, dataReducer, successMessages, and dispatcher.

```jsx
import ACTION_TYPES from '@/CustomHooks/useService/types';
import useService from '@/CustomHooks/useService/useService';
import { useMemo } from 'react';
import { FormattedMessage } from 'react-intl';
import featureService from '@/pricing/services/FeatureService/FeatureService';

// 1. Frozen enum of all operations
export const SERVICE_TYPES = Object.freeze({
  GET_LIST: 'GET_LIST',
  GET_BY_ID: 'GET_BY_ID',
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  GET_METADATA: 'GET_METADATA',
  CLEAR_ERROR_MESSAGE: 'CLEAR_ERROR_MESSAGE',
});

// 2. Data reducer — only handles SUCCESS actions, returns new state per serviceType
const dataReducer = (state, action) => {
  if (action.type !== ACTION_TYPES.SUCCESS) return state;

  switch (action.serviceType) {
    case SERVICE_TYPES.GET_LIST:
      return { ...state, items: action.data?.items ?? [] };
    case SERVICE_TYPES.GET_BY_ID:
      return { ...state, detail: { ...action.data } };
    case SERVICE_TYPES.CREATE:
      return { ...state, created: { ...action.data } };
    case SERVICE_TYPES.UPDATE:
      return { ...state, updated: { ...action.data } };
    case SERVICE_TYPES.DELETE:
      return { ...state, ...action.data?.data };
    case SERVICE_TYPES.GET_METADATA:
      return { ...state, metadata: { ...action.data } };
    default:
      return state;
  }
};

// 3. Optional success toast messages
const successMessages = () => ({
  [SERVICE_TYPES.CREATE]: <FormattedMessage id="_FeatureCreatedSuccessfully_" />,
  [SERVICE_TYPES.UPDATE]: <FormattedMessage id="_FeatureUpdatedSuccessfully_" />,
  [SERVICE_TYPES.DELETE]: <FormattedMessage id="_FeatureDeletedSuccessfully_" />,
});

// 4. Hook export
export const useFeatureService = (initialState) => {
  const { data, isLoading, errorMessage, serviceDispatch, dispatch } =
    useService(dataReducer, initialState, successMessages);

  // 5. Dispatcher — maps SERVICE_TYPES to serviceDispatch calls
  const dispatcher = useMemo(
    () => ({
      [SERVICE_TYPES.GET_LIST]: (category) =>
        serviceDispatch(
          () => featureService.getList(category),
          SERVICE_TYPES.GET_LIST
        ),
      [SERVICE_TYPES.GET_BY_ID]: (id) =>
        serviceDispatch(
          () => featureService.getById(id),
          SERVICE_TYPES.GET_BY_ID
        ),
      [SERVICE_TYPES.CREATE]: (payload) =>
        serviceDispatch(
          () => featureService.create(payload),
          SERVICE_TYPES.CREATE
        ),
      [SERVICE_TYPES.UPDATE]: (payload) =>
        serviceDispatch(
          () => featureService.update(payload),
          SERVICE_TYPES.UPDATE
        ),
      [SERVICE_TYPES.DELETE]: (contextName, name) =>
        serviceDispatch(
          () => featureService.remove(contextName, name),
          SERVICE_TYPES.DELETE
        ),
      [SERVICE_TYPES.GET_METADATA]: (contextName) =>
        serviceDispatch(
          () => featureService.getMetadata(contextName),
          SERVICE_TYPES.GET_METADATA
        ),
      // CLEAR_ERROR uses raw dispatch (not serviceDispatch) — no API call
      [SERVICE_TYPES.CLEAR_ERROR_MESSAGE]: () =>
        dispatch({
          type: ACTION_TYPES.CLEAR_ERROR,
          serviceType: SERVICE_TYPES.CLEAR_ERROR_MESSAGE,
        }),
    }),
    [dispatch, serviceDispatch]
  );

  return { data, isLoading, errorMessage, dispatcher };
};

export default useFeatureService;
```

## Usage in Components

```jsx
import useFeatureService, { SERVICE_TYPES } from '@/pricing/hooks/useFeatureService/useFeatureService';

const FeaturePage = () => {
  const { data, isLoading, errorMessage, dispatcher } = useFeatureService({
    data: [],
    isLoading: { [SERVICE_TYPES.GET_LIST]: true },
    errorMessage: null,
  });

  // Load data on mount
  useEffect(() => {
    dispatcher[SERVICE_TYPES.GET_LIST]('myCategory');
  }, [dispatcher]);

  // Chained calls — serviceDispatch returns a boolean promise
  useEffect(() => {
    dispatcher[SERVICE_TYPES.GET_BY_ID](id).then((isSuccess) => {
      if (isSuccess) {
        dispatcher[SERVICE_TYPES.GET_METADATA](contextName);
      }
    });
  }, [id, dispatcher]);

  // Clear error
  const clearError = useCallback(() => {
    dispatcher[SERVICE_TYPES.CLEAR_ERROR_MESSAGE]();
  }, [dispatcher]);

  // Per-type loading check
  if (isLoading?.[SERVICE_TYPES.GET_LIST]) return <ObSpinner />;

  // Per-type error check
  if (errorMessage?.[SERVICE_TYPES.GET_LIST]) {
    return <ObAlert variant="danger" title={errorMessage[SERVICE_TYPES.GET_LIST]} onClose={clearError} />;
  }

  return <div>{/* render data.items */}</div>;
};
```

## Return Value

| Property | Type | Description |
|----------|------|-------------|
| `data` | `object` | Reducer state — shape defined by `dataReducer` |
| `isLoading` | `object` | `{ [SERVICE_TYPE]: boolean }` — per-operation loading |
| `errorMessage` | `object \| null` | `{ [SERVICE_TYPE]: string }` — per-operation error |
| `dispatcher` | `object` | `{ [SERVICE_TYPE]: (...args) => Promise<boolean> }` |

## Key Rules

1. **`serviceDispatch` returns `Promise<boolean>`** — `true` on success, `false` on failure. Use `.then(isSuccess => ...)` for chained calls.
2. **`isLoading` is per-service-type** — check `isLoading?.[SERVICE_TYPES.GET_LIST]`, not a single boolean.
3. **`errorMessage` is per-service-type** — check `errorMessage?.[SERVICE_TYPES.GET_LIST]`.
4. **CLEAR_ERROR uses raw `dispatch`** (not `serviceDispatch`) because it has no API call.
5. **Service factory is a frozen singleton** — instantiated once at module level, not inside a hook.
6. **`dataReducer` only handles `ACTION_TYPES.SUCCESS`** — loading/error are handled by the shared `useService` reducers.
7. **Dispatcher is memoized** with `useMemo` depending on `[dispatch, serviceDispatch]`.

## File Structure

```
src/pricing/
├── services/FeatureService/
│   └── FeatureService.jsx          # Layer 1: API calls (frozen factory singleton)
└── hooks/useFeatureService/
    └── useFeatureService.jsx        # Layer 3: SERVICE_TYPES + dataReducer + dispatcher
```

## Mock Data Mode (no service hook)

When `dataSources.type === "mock"` or `mockData.json` is the only data source, **skip this pattern entirely**. Components import mock data directly:

```jsx
import mockData from './mockData.json';
const items = useMemo(() => mockData.items, []);
// NO useEffect, NO service hooks, NO dispatcher
```
