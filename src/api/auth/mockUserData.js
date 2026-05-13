/**
 * Mock user used in dev when `VITE_USE_MOCK_USER=true`.
 *
 * Shape mirrors the real `GET /rest/user/details` response just enough for the
 * shell to render without a backend. Extend as needed when you wire features
 * that read more user fields (e.g. permissions for a specific module).
 */
export const mockUserData = {
  partyRoleId: 1,
  tempLoggedInPartyRoleId: null,
  userName: 'Dev User',
  firstName: 'Dev',
  lastName: 'User',
  emailId: 'dev@onebill.local',
  loggedInPrtyRoleType: 1002, // marketplace/partner
  partyRoleType: 1002,
  isProxied: false,
  isProxiedUser: false,
  tenantId: 'local-tenant',
  accountId: null,
  rounding: 2,

  locale: {
    userLocale: 'en_US',
    locale: 'en_US',
    countryLocale: 'en_US',
    currencyCode: 'USD',
    dateFormat: 'MM/DD/YYYY',
    phoneFormat: '(###) ###-####',
    businessDomain: null,
  },

  branding: {
    businessName: 'OneBill Shell Starter',
    primaryThemeColor: '#F05028',
    showCopyRightLinks: true,
    showTermsAndCondition: false,
    termOfUseUrl: '',
    privacyPolicyUrl: '',
  },

  // Grant every permission so every gated UI path renders for local dev.
  // The gate is `accessLevel.charAt(N) === '1'` where N is 0=create, 1=read,
  // 2=update, 3=delete — so '1111' means "full access".
  permissions: {
    isProxied: false,
    permissionAuthoritiesMap: new Proxy(
      {},
      {
        get: () => ({ accessLevel: '1111', proxyAccessLevel: '1111' }),
        has: () => true,
      }
    ),
  },

  // Same trick for features and configuration: everything enabled by default.
  features: new Proxy(
    {},
    {
      get: () => true,
      has: () => true,
    }
  ),
  configuration: new Proxy(
    {},
    {
      get: () => false, // default to false so optional UI stays off unless you set it explicitly
      has: () => true,
    }
  ),

  proxyInfoList: [],
  globalSearchMetadata: {},
};

export default mockUserData;
