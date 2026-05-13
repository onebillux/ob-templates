// AI-ASSISTED: Cursor
// PROMPT: Generate mock-only data hook for Settlement Policy View+Create from Figma ai-sample-pages-copy
// ACCEPTED-BY: shibu
import { useCallback, useMemo, useState } from 'react';

const PARTNER_ROWS = [
  { position: 'P1', type: 'Any',         ruleType: 'Retail Price',       ruleValue: '10%',     prorate: 'Yes', applyRetailDiscount: 'Yes', optional: '-',   activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
  { position: 'P2', type: 'Agent',       ruleType: 'Wholesale Price',    ruleValue: '$25.00',  prorate: 'Yes', applyRetailDiscount: 'No',  optional: 'Yes', activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
  { position: 'P3', type: 'Partner',     ruleType: 'Retail Price',       ruleValue: '12%',     prorate: 'Yes', applyRetailDiscount: 'Yes', optional: 'Yes', activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
  { position: 'P4', type: 'Wholesaler',  ruleType: 'Quantity Available', ruleValue: '6%',      prorate: 'Yes', applyRetailDiscount: 'No',  optional: 'Yes', activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
  { position: 'P5', type: 'Dealer',      ruleType: 'Supplier Name',      ruleValue: '24%',     prorate: 'Yes', applyRetailDiscount: 'Yes', optional: 'Yes', activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
  { position: 'P6', type: 'Partner Rep', ruleType: 'Reorder Level',      ruleValue: '$32.00',  prorate: 'Yes', applyRetailDiscount: 'Yes', optional: 'Yes', activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
  { position: 'P7', type: 'Partner',     ruleType: 'Date Last Ordered',  ruleValue: '$10.00',  prorate: 'Yes', applyRetailDiscount: 'Yes', optional: 'Yes', activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
];

const AGENT_ROWS = [
  { position: 'A1', type: 'Agent', ruleType: 'Tier 1', ruleValue: '8%',      prorate: 'Yes', applyRetailDiscount: 'Yes', optional: 'No',  activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
  { position: 'A2', type: 'Agent', ruleType: 'Tier 2', ruleValue: '12%',     prorate: 'No',  applyRetailDiscount: 'Yes', optional: 'Yes', activateAfter: 'Immediate', expiresAfter: '30 Days' },
  { position: 'A3', type: 'Agent', ruleType: 'Bonus',  ruleValue: '$50.00',  prorate: 'Yes', applyRetailDiscount: 'No',  optional: 'Yes', activateAfter: 'Immediate', expiresAfter: 'Evergreen' },
];

const RULE_TYPE_OPTIONS  = ['Retail Price', 'Wholesale Price', 'Quantity Available', 'Supplier Name', 'Reorder Level', 'Date Last Ordered'];
const RULE_VALUE_UNITS   = ['Percentage', 'Flat'];
const TIME_UNIT_OPTIONS  = ['Days', 'Weeks', 'Months'];
const CHANNEL_TABS       = ['Partner', 'Agent'];

const EMPTY_FORM_VALUES = {
  policyName:  '',
  description: '',
  partner: {
    ruleType: '', ruleValue: '', ruleValueUnit: 'Percentage',
    activatesAfter: '', activatesAfterUnit: 'Days',
    expiresAfter: '',   expiresAfterUnit: 'Days',
    clawbackOptions: '',
    ruleClawback: '',
    skipProrateFor: '',
  },
  agent: {
    applicabilityRule: '',
    ruleType: '', ruleValue: '', ruleValueUnit: 'Percentage',
    activatesAfter: '', activatesAfterUnit: 'Days',
    expiresAfter: '',   expiresAfterUnit: 'Days',
    clawbackOptions: '',
    ruleClawback: '',
    spiffRule: true,
    effectiveFrom: '',
    effectiveTo: '',
    prorate: false,
    skipProrateFor: '',
    applyRetailDiscount: false,
    oneTimeCommissioning: false,
  },
};

export const useSettlementPolicyData = () => {
  const [activeChannelIndex, setActiveChannelIndex] = useState(0);

  const [createFormValues, setCreateFormValues] = useState(EMPTY_FORM_VALUES);
  const [createFormErrors, setCreateFormErrors] = useState({});

  const channelTabs = CHANNEL_TABS;

  const rowsByChannel = useMemo(
    () => ({ Partner: PARTNER_ROWS, Agent: AGENT_ROWS }),
    []
  );
  const activeChannel = channelTabs[activeChannelIndex];
  const activeRows = rowsByChannel[activeChannel] ?? [];

  const handleSetField = useCallback((path, value) => {
    setCreateFormValues((prev) => {
      const segments = path.split('.');
      if (segments.length === 1) {
        return { ...prev, [segments[0]]: value };
      }
      const [groupKey, fieldKey] = segments;
      return {
        ...prev,
        [groupKey]: { ...(prev[groupKey] ?? {}), [fieldKey]: value },
      };
    });
  }, []);

  const handleResetCreateForm = useCallback(() => {
    setCreateFormValues(EMPTY_FORM_VALUES);
    setCreateFormErrors({});
  }, []);

  const handleSubmitCreate = useCallback(() => {
    const errors = {};
    if (!createFormValues.policyName.trim()) {
      errors.policyName = '_PolicyNameRequired_';
    }
    if (!createFormValues.description.trim()) {
      errors.description = '_DescriptionRequired_';
    }
    setCreateFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [createFormValues]);

  return {
    channelTabs,
    activeChannelIndex,
    setActiveChannelIndex,
    activeRows,
    rowsByChannel,
    ruleTypeOptions: RULE_TYPE_OPTIONS,
    ruleValueUnits: RULE_VALUE_UNITS,
    timeUnitOptions: TIME_UNIT_OPTIONS,
    createFormValues,
    createFormErrors,
    handleSetField,
    handleResetCreateForm,
    handleSubmitCreate,
  };
};

export default useSettlementPolicyData;
