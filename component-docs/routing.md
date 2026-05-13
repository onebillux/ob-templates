# Routing

React Router v6 with lazy-loaded routes and permission gating.

## Usage

```jsx
import { RouteConstants } from '@/constants/RouteConstants';
```

Routes are defined in `src/Routes/RootRouting.jsx` with `Suspense` + `ObSpinner` fallback.

## Route Map

| Module | Path | Route Constant |
|--------|------|----------------|
| Products | `ops/pricing/products/listing/*` | `RouteConstants.PRODUCT.LISTING` |
| Product Create | `ops/pricing/products/create/*` | `RouteConstants.PRODUCT.CREATE` |
| Product Update | `ops/pricing/products/update/:productCode/*` | `RouteConstants.PRODUCT.UPDATE` |
| Bundles Create | `ops/pricing/bundle/create/*` | `RouteConstants.BUNDLES.CREATE` |
| Bundles Update | `ops/pricing/bundles/update/:bundleCode/*` | `RouteConstants.BUNDLES.UPDATE` |
| Promotions | `ops/pricing/promotions/*` | `RouteConstants.PROMOTIONS.MAIN` |
| Services | `ops/pricing/services/*` | `RouteConstants.SERVICES.MAIN` |
| Currency | `ops/pricing/currencyconversion/*` | `RouteConstants.CURRENCY_CONVERSION.MAIN` |
| Tax | `ops/pricing/tax/*` | `RouteConstants.TAXES.MAIN` |
| Contract | `ops/pricing/contract/*` | `RouteConstants.CONTRACT.MAIN` |
| Catalog Filter | `ops/pricing/catalogFilter/*` | `RouteConstants.CATALOG_FILTER.MAIN` |
| Usage Rating | `ops/pricing/usagerating/*` | `RouteConstants.RATING_ENGINE.COMMON` |
| Rules | `ops/pricing/rules/*` | `RouteConstants.RULES.MAIN` |
| Configurations | `ops/pricing/configurations/*` | `RouteConstants.CONFIGURATION.MAIN` |
| Integration | `ops/sysAdmin/integration/*` | — |
| OMS | `oms/*` | `RouteConstants.OMS.*` |

## Permission Gating Pattern

```jsx
const showPricingStudio =
  isAccessAvailable('PRICING_STUDIO', 'read') &&
  !(isAgent && !userData?.isProxiedUser);

// Routes conditionally rendered:
{isAccessAvailable('PRODUCT_OPERATIONS', 'read') ? (
  <Route path="ops/pricing/products/listing/*" element={...} />
) : (
  <Route path="*" element={<AccessDenied />} />
)}
```

## Lazy Loading Pattern

```jsx
const MyPage = lazy(() => import('./pages/MyPage'));

<Route
  path="ops/pricing/myfeature/*"
  element={
    <Suspense fallback={<ObSpinner />}>
      <MyPage />
    </Suspense>
  }
/>
```
