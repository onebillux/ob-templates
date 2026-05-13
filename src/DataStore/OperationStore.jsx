import { memo, useContext, useMemo, useState } from 'react';
import { FormattedMessage } from 'react-intl';

import { CommonConstants } from '@/constants/CommonConstants';
import { OperationContext, UserContext } from './Context';

/**
 * Shell-wide operation/settings context.
 *
 * This is the minimal shape used by the shared header, left nav, and layout.
 * Feature stores (ProductStore, ContractStore, etc.) should live alongside your
 * feature code and be mounted either here (App.jsx) or inside your feature route.
 */
function Operations({ children }) {
  const userData = useContext(UserContext);

  const [userOperation, setUserOperation] = useState({
    isNormalScreenView: true,
    globalSearchString: '',
    isGlobalSearch: false,
    show: false,
    isPartnerAvailable: true,
  });

  const [globalSearch, setGlobalSearch] = useState({
    isGlobalSearch: true,
    show: false,
    isVisible: false,
    searchString: '',
    enterKeyPress: false,
  });

  const [opsToBSSLoading, setOpsToBSSLoading] = useState(false);
  const [toaster, setToaster] = useState([]);

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('settingsData');
      return saved
        ? JSON.parse(saved)
        : { localSearch: false, fontSize: '0.8rem' };
    } catch {
      return { localSearch: false, fontSize: '0.8rem' };
    }
  });

  const isAgent = useMemo(
    () => userData?.loggedInPrtyRoleType === CommonConstants.AGENT_TYPE,
    [userData?.loggedInPrtyRoleType]
  );

  const showToaster = (title, description, data = false) => {
    setToaster((prev) => [
      ...prev,
      {
        open: true,
        description: description && <FormattedMessage id={description} />,
        title: <FormattedMessage id={title} />,
        data,
      },
    ]);
  };

  // Back-to-host-app navigation. Override this from your consuming app if needed.
  const handleNavigateToGWT = () => {
    setOpsToBSSLoading(true);
    window.location.href = '/';
  };

  return (
    <OperationContext.Provider
      value={{
        userOperation,
        setUserOperation,
        globalSearch,
        setGlobalSearch,
        toaster,
        setToaster,
        showToaster,
        opsToBSSLoading,
        setOpsToBSSLoading,
        handleNavigateToGWT,
        settings,
        setSettings,
        isAgent,
      }}
    >
      {children}
    </OperationContext.Provider>
  );
}

const OperationStore = memo(Operations);
export default OperationStore;
