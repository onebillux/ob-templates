import { useCallback, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';

import '../src/assets/DesignTokens/Base/index.css';
import './index.scss';
import 'tippy.js/dist/tippy.css';
import 'tippy.js/themes/light.css';

import LoginService from './api/auth/LoginService';
import Root from './Root';
import useUserService, { SERVICE_TYPES } from './api/auth/hooks/useUserService';
import { CommonConstants } from './constants/CommonConstants';
import mockUserData from './api/auth/mockUserData';

/**
 * Entry point.
 *
 * Boots the user-details service, then renders <Root> once the user is loaded.
 * In development, `LoginService.login()` is called first so you can work
 * locally against the auth backend. In production, the host shell is assumed
 * to have already authenticated the user.
 *
 * Dev convenience: set `VITE_USE_MOCK_USER=true` in `.env.development` to skip
 * the network round-trip entirely and render the shell with bundled mock user
 * data. Useful when you're iterating on UI without a backend running.
 *
 * Mount point: `#root`. If this module is embedded in another app (e.g. as a
 * micro-frontend), change the element id below to match your host container.
 */
const MOUNT_ELEMENT_ID = 'root';
const USE_MOCK_USER =
  import.meta.env.VITE_APP_NODE_ENV !== 'production' &&
  import.meta.env.VITE_USE_MOCK_USER === 'true';

const Main = () => {
  // When the mock flag is on, bypass the auth/user-details flow entirely.
  if (USE_MOCK_USER) {
    // eslint-disable-next-line no-console
    console.info(
      '[onebill-shell-starter] VITE_USE_MOCK_USER=true — using bundled mock user. ' +
        'Unset this flag in .env.development to hit the real backend.'
    );
    return <Root userData={mockUserData} />;
  }

  const {
    data: userData,
    isLoading,
    dispatcher,
  } = useUserService([], {
    data: [],
    isLoading: {
      [SERVICE_TYPES.GET_USER_DETAILS]: true,
    },
    errorMessage: null,
  });

  const handleAxiosHeaders = (partyRoleId, tempLoggedInPartyRoleId) => {
    axios.defaults.headers.common[CommonConstants.OB_PARTY_ROLE_ID] = `${
      partyRoleId ?? null
    }`;
    axios.defaults.headers.common[
      CommonConstants.OB_TEMP_LOGGEDIN_PARTY_ROLE_ID
    ] = `${tempLoggedInPartyRoleId ?? null}`;
  };

  const getUserDataApi = useCallback(() => {
    dispatcher[SERVICE_TYPES.GET_USER_DETAILS](handleAxiosHeaders).then(() => {
      dispatcher[SERVICE_TYPES.GET_BRANDING_DETAILS]();
      dispatcher[SERVICE_TYPES.GET_PARTNER_BREADCRUMB_DETAILS]();
      if (userData?.isProxied || userData?.loggedInPrtyRoleType !== 1002)
        dispatcher[SERVICE_TYPES.GET_ACCOUNT_NUMBER]();
    });
  }, [dispatcher]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (import.meta.env.VITE_APP_NODE_ENV !== 'production') {
      LoginService.login().then((resp) => {
        if (resp) getUserDataApi();
      });
    } else {
      getUserDataApi();
    }
  }, [getUserDataApi]);

  if (isLoading?.[SERVICE_TYPES?.GET_USER_DETAILS]) {
    return (
      <div className="grid h-[100vh] place-content-center bg-gray-100">
        <div
          role="status"
          aria-label="Loading"
          className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-primary"
        />
      </div>
    );
  }

  return (
    userData && (
      <Root
        userData={{
          ...userData,
          getUserDataApi,
          isLoadingUserData: isLoading,
        }}
      />
    )
  );
};

const container = document.getElementById(MOUNT_ELEMENT_ID);
if (!container) {
  // eslint-disable-next-line no-console
  console.error(
    `[onebill-shell-starter] Mount element "#${MOUNT_ELEMENT_ID}" not found in document. ` +
      `Update MOUNT_ELEMENT_ID in src/main.jsx to match your host container.`
  );
} else {
  createRoot(container).render(<Main />);
}
