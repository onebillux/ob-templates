import { useMemo, useReducer } from 'react';
import sessionService from '../services/SessionService';

export const SERVICE_TYPES = Object.freeze({
  CHECK_SESSION: 'CHECK_SESSION',
  REFRESH_SESSION: 'REFRESH_SESSION',
  CLEAR_ERROR_MESSAGE: 'CLEAR_ERROR_MESSAGE'
});

const initialState = {
  data: {},
  isLoading: {},
  errorMessage: {}
};

const reducer = (state, action) => {
  const { type, payload, serviceType } = action;
  switch (type) {
    case SERVICE_TYPES.CHECK_SESSION:
    case SERVICE_TYPES.REFRESH_SESSION:
      return {
        ...state,
        data: { ...state.data, [serviceType]: payload },
        isLoading: { ...state.isLoading, [serviceType]: false },
        errorMessage: { ...state.errorMessage, [serviceType]: '' }
      };
    case 'ERROR':
      return {
        ...state,
        isLoading: { ...state.isLoading, [serviceType]: false },
        errorMessage: { ...state.errorMessage, [serviceType]: payload }
      };
    case 'LOADING':
      return {
        ...state,
        isLoading: { ...state.isLoading, [serviceType]: true },
        errorMessage: { ...state.errorMessage, [serviceType]: '' }
      };
    case SERVICE_TYPES.CLEAR_ERROR_MESSAGE:
      return {
        ...state,
        errorMessage: {}
      };
    default:
      return state;
  }
};

/**
 * Hook for managing session-related API calls
 */
const useSessionService = (dependencies = [], options = {}) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { data, isLoading, errorMessage } = state;

  const dispatcher = useMemo(
    () => ({
      [SERVICE_TYPES.CHECK_SESSION]: async () => {
        try {
          dispatch({ type: 'LOADING', serviceType: SERVICE_TYPES.CHECK_SESSION });
          const resp = await sessionService.checkSession();
          dispatch({
            type: SERVICE_TYPES.CHECK_SESSION,
            payload: resp,
            serviceType: SERVICE_TYPES.CHECK_SESSION
          });
          return resp;
        } catch (error) {
          dispatch({
            type: 'ERROR',
            payload: error.message,
            serviceType: SERVICE_TYPES.CHECK_SESSION
          });
          return false;
        }
      },
      [SERVICE_TYPES.REFRESH_SESSION]: async () => {
        try {
          dispatch({ type: 'LOADING', serviceType: SERVICE_TYPES.REFRESH_SESSION });
          const resp = await sessionService.refreshSession();
          dispatch({
            type: SERVICE_TYPES.REFRESH_SESSION,
            payload: resp,
            serviceType: SERVICE_TYPES.REFRESH_SESSION
          });
          return resp;
        } catch (error) {
          dispatch({
            type: 'ERROR',
            payload: error.message,
            serviceType: SERVICE_TYPES.REFRESH_SESSION
          });
          return false;
        }
      },
      [SERVICE_TYPES.CLEAR_ERROR_MESSAGE]: () => {
        dispatch({
          type: SERVICE_TYPES.CLEAR_ERROR_MESSAGE,
          serviceType: SERVICE_TYPES.CLEAR_ERROR_MESSAGE,
          payload: ''
        });
      }
    }),
    []
  );

  return { data, isLoading, errorMessage, dispatcher };
};

export default useSessionService; 