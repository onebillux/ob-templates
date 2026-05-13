// AI-ASSISTED: Cursor
// PROMPT: Align Settlement Policy view shell with Figma — orange back+title pill, gray toolbar with Partner/Agent + Help/Create, table body
// ACCEPTED-BY: shibu
import { memo, useCallback } from 'react';
import { FormattedMessage } from 'react-intl';
import { useNavigate } from 'react-router';
import ObLayout from '@/components/Layout/ObLayout';
import { ObButton } from '@/components';
import { RouteConstants } from '@/constants/RouteConstants';
import { SettlementPolicyBrandingHeader } from './components/SettlementPolicyBrandingHeader';
import { SettlementPolicyTable } from './components/SettlementPolicyTable';
import { useSettlementPolicyData } from './hooks/useSettlementPolicyData';
import './SettlementPolicy.css';

const PlusGlyph = memo(() => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="10" y1="4" x2="10" y2="16" />
    <line x1="4" y1="10" x2="16" y2="10" />
  </svg>
));
PlusGlyph.displayName = 'PlusGlyph';

const HelpGlyph = memo(() => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="10" cy="10" r="8" />
    <path d="M7.5 7.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5" />
    <line x1="10" y1="14" x2="10" y2="14.01" />
  </svg>
));
HelpGlyph.displayName = 'HelpGlyph';

const SettlementPolicyMainView = memo(() => {
  const navigate = useNavigate();
  const {
    channelTabs,
    activeChannelIndex,
    setActiveChannelIndex,
    activeRows,
    rowsByChannel,
  } = useSettlementPolicyData();

  const handleAddPolicyClick = useCallback(() => {
    navigate(RouteConstants.SETTLEMENT_POLICY.SETTLEMENT.CREATE);
  }, [navigate]);

  const handleEditRow = useCallback(() => {
    navigate(RouteConstants.SETTLEMENT_POLICY.SETTLEMENT.CREATE);
  }, [navigate]);

  return (
    <ObLayout.Root
      className="settlementPolicyPage"
      data-qa="settlement-policy-view"
    >
      <SettlementPolicyBrandingHeader titleKey="_CommissionPolicy_" />

      <ObLayout.TabGroup
        selectedIndex={activeChannelIndex}
        onChange={setActiveChannelIndex}
      >
        <div className="settlementPolicy-figma-toolbar">
          <ObLayout.SubTabList
            tabList={channelTabs}
            resultCount={activeRows.length}
            className="settlementPolicy-figma-toolbar__tabs"
          />
          <div className="settlementPolicy-figma-toolbar__actions">
            <ObButton
              variant="neum"
              aria-label="Help"
              data-qa="settlement-policy-help"
            >
              <HelpGlyph />
              <FormattedMessage id="_Help_" />
            </ObButton>
            <ObButton
              variant="primary"
              onClick={handleAddPolicyClick}
              aria-label="Create Policy"
              data-qa="settlement-policy-add"
            >
              <PlusGlyph />
              <FormattedMessage id="_CreatePolicy_" />
            </ObButton>
          </div>
        </div>

        <ObLayout.TabPanels>
          {channelTabs.map((tab) => (
            <ObLayout.TabPanel key={tab}>
              <div className="p-4">
                <SettlementPolicyTable
                  rows={rowsByChannel[tab] ?? []}
                  onEditRow={handleEditRow}
                />
              </div>
            </ObLayout.TabPanel>
          ))}
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>
  );
});
SettlementPolicyMainView.displayName = 'SettlementPolicyMainView';

export default SettlementPolicyMainView;
