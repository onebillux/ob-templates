# Side Menu Pattern

Side menu data is provided by the `usePricingSideMenuData` hook.

Source: `src/components/Layout/usePricingSideMenuData.jsx`

## Structure

Each menu group is an array of objects:

```jsx
const productMenuData = [
  {
    id: 1,
    name: <FormattedMessage id="_Product_" />,
    submenuHeading: <FormattedMessage id="_Product_" />,
    menuItemName: <FormattedMessage id="_Product_" />,
    submenu: [
      {
        id: 101,
        name: <FormattedMessage id="_Base_" />,
        url: 'Base',
        parentId: 1,
        href: () => handleNavigate(`${RouteConstants.PRODUCT.LISTING}/list?type=Base&status=Active`),
      },
      // ... more items
    ],
  },
];
```

## Menu Groups

| Group | Key | Sections |
|-------|-----|----------|
| Product | `productMenuData` | Base, AddOn, System, Surcharge |
| Promotions | `promotionsMenuData` | Coupons, Discounts, Grants, Counters, Trials |
| Settlement | `settlementMenuData` | Settlement Policy, Vendor View, Business View |
| Channel Settings | `SettingsMenuData` | Invoice/Settlement Template |
| Tax | `taxMenuData` | Tax Code, Tax Item |
| Configuration | `configurationMenuData` | Categories, UOM |
| Channel Management | `channelManagementMenuData` | Partners, Agents, Vendors |
| Usage Rating | `usageRatingMenuData` | Rating Engine, Charge Groups, Event Groups, Day Classification |

## Permission Gating

Menu items are conditionally included:

```jsx
isAccessAvailable('COUPON_MENU', 'read') && { id: 201, name: ..., href: ... }
isFeatureAvailable('FREEBIE') && isAccessAvailable('FREEBIE_MENU', 'read') && { ... }
configurationValue('ENABLE_MULTI_LEVEL_PARTNER_MANAGEMENT') && { ... }
```

## Return Value

```jsx
const {
  productMenuData,
  taxMenuData,
  promotionsMenuData,
  settlementMenuData,
  channelManagementMenuData,
  SettingsMenuData,
  configurationMenuData,
  usageRatingMenuData,
  handleProductDataStateReset,
  onebillKnowledgeHub,
} = usePricingSideMenuData();
```
