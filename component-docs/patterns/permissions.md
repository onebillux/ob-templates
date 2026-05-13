# Permissions Pattern

Three hooks gate UI elements and routes based on user access.

## Hooks

```jsx
import { useConfiguration, useFeature, usePermission } from '@/CustomHooks';
```

### usePermission

```jsx
const isAccessAvailable = usePermission();

// Check permission + action
if (isAccessAvailable('PRODUCT_OPERATIONS', 'read')) { /* show */ }
if (isAccessAvailable('PRODUCT_OPERATIONS', 'create')) { /* show create button */ }
if (isAccessAvailable('PRODUCT_OPERATIONS', 'update')) { /* show edit button */ }
```

### useFeature

```jsx
const isFeatureAvailable = useFeature();

if (isFeatureAvailable('BUNDLES')) { /* show bundles menu */ }
if (isFeatureAvailable('METERED')) { /* show usage rating */ }
if (isFeatureAvailable('INTERNAL_TAX')) { /* show tax config */ }
```

### useConfiguration

```jsx
const configurationValue = useConfiguration();

const isGridView = configurationValue('GRID_VIEW');
const isCentralized = configurationValue('ENABLE_CENTRALIZED_PRICING');
const isMultiLevel = configurationValue('ENABLE_MULTI_LEVEL_PARTNER_MANAGEMENT');
```

## Usage Patterns

```jsx
// Conditional route
{isAccessAvailable('TAX_CONFIGURATION_MENU', 'read') && isFeatureAvailable('INTERNAL_TAX') && (
  <Route path="ops/pricing/tax/*" element={<TaxRouting />} />
)}

// Conditional UI element
{isAccessAvailable('PRODUCT_OPERATIONS', 'create') && (
  <ObButton variant="primary">Create Product</ObButton>
)}

// Conditional menu item
isAccessAvailable('COUPON_MENU', 'read') && {
  id: 201,
  name: <FormattedMessage id="_Coupons_" />,
  href: () => navigate(RouteConstants.PROMOTIONS.MAIN + '/Coupons/list'),
}
```
