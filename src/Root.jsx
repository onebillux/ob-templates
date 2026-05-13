import React, { useEffect, useMemo, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import { Slide, ToastContainer } from 'react-toastify';
import { ObComponentProvider } from 'ob-ui-component-library';

import App from './App';
import OperationStore from './DataStore/OperationStore';
import { UserContext } from './DataStore/Context';
import GlobalIntlProvider from './GlobalIntlProvider';
import { hexToRgbA } from './utils/helper/ObUtils';

/**
 * Root of the React tree.
 *
 * Responsible for:
 *   - Applying theme (primary color + base font-size from user settings).
 *   - Installing locale/i18n, tooltip/toast portals, and the router.
 *   - Providing `UserContext` + `OperationStore` for the shell.
 *
 * Feature-specific providers (ProductStore, ContractStore, CatalogStore, etc.)
 * are intentionally NOT mounted here — add them alongside your feature.
 */
const Root = ({ userData }) => {
  // Apply primary brand color as a CSS variable (consumed by Tailwind).
  if (userData?.branding?.primaryThemeColor) {
    document.body.style.setProperty(
      '--primaryThemeColor',
      hexToRgbA(userData.branding.primaryThemeColor)?.replaceAll(',', ' ')
    );
  }

  const settingsData = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('settingsData'));
    } catch {
      return null;
    }
  }, []);

  document.documentElement.style.setProperty(
    '--fontSize',
    settingsData?.fontSize ?? '0.8rem'
  );

  return import.meta.env.VITE_APP_NODE_ENV !== 'production' ? (
    <React.StrictMode>
      <AppContent userData={userData} />
    </React.StrictMode>
  ) : (
    <AppContent userData={userData} />
  );
};

const AppContent = ({ userData }) => {
  const toastRootRef = useRef(null);

  useEffect(() => {
    const toastRoot = document.createElement('div');
    document.body.appendChild(toastRoot);
    toastRootRef.current = toastRoot;
    return () => {
      if (
        toastRootRef.current &&
        document.body.contains(toastRootRef.current)
      ) {
        document.body.removeChild(toastRootRef.current);
      }
    };
  }, []);

  return (
    <GlobalIntlProvider userData={userData}>
      <BrowserRouter>
        <ObComponentProvider
          value={{
            countryLocale: userData?.locale?.countryLocale || 'en_US',
            rounding: userData?.rounding || 2,
            currency: userData?.locale?.currencyCode || 'USD',
          }}
        >
          <UserContext.Provider value={userData}>
            {toastRootRef.current &&
              ReactDOM.createPortal(
                <ToastContainer
                  autoClose={3000}
                  position="top-center"
                  hideProgressBar={false}
                  closeOnClick
                  pauseOnHover
                  draggable
                  transition={Slide}
                  toastClassName="!min-h-0"
                  limit={3}
                  stacked
                  icon={false}
                />,
                toastRootRef.current
              )}
            <OperationStore>
              <App />
            </OperationStore>
          </UserContext.Provider>
        </ObComponentProvider>
      </BrowserRouter>
    </GlobalIntlProvider>
  );
};

export default Root;
