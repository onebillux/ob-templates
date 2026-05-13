import { FormattedMessage } from 'react-intl';

import { RouteConstants } from '@/constants/RouteConstants';

/**
 * Side-menu data for the shell's LeftNav.
 *
 * Each entry renders as a single icon + label in the left rail. To add a
 * nested submenu, extend the LeftNav component in the same way
 * pricing-studio's `usePricingSideMenuData.jsx` does — but only once you
 * have real feature routes to group.
 */
const useSideMenuData = () => {
  const items = [
    {
      id: 'home',
      label: <FormattedMessage id="_Home_" defaultMessage="Home" />,
      path: '/',
      iconName: 'home',
    },
    {
      id: 'samples',
      label: <FormattedMessage id="_Samples_" defaultMessage="Samples" />,
      path: '/samples',
      iconName: 'samples',
    },
    {
      id: 'commission-policy',
      label: (
        <FormattedMessage
          id="_CommissionPolicy_"
          defaultMessage="Commission Policy"
        />
      ),
      path: RouteConstants.SETTLEMENT_POLICY.SETTLEMENT.VIEW,
      iconName: 'figma',
    },
    {
      id: 'create-settlement-policy',
      label: (
        <FormattedMessage
          id="_CreateSettlementPolicy_"
          defaultMessage="Create Settlement Policy"
        />
      ),
      path: RouteConstants.SETTLEMENT_POLICY.SETTLEMENT.CREATE,
      iconName: 'figma',
    },
  ];

  return Object.freeze({ items });
};

export default useSideMenuData;
