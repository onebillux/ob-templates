// AI-ASSISTED: Cursor
// PROMPT: Create Settlement Policy main view (Policy form + Partner + Agent rule sections + sticky footer) from Figma ai-sample-pages-copy
// ACCEPTED-BY: shibu
import { memo, useCallback } from 'react';
import { FormattedMessage } from 'react-intl';
import { useNavigate } from 'react-router';
import ObLayout from '@/components/Layout/ObLayout';
import { ObButton } from '@/components';
import StickyFooter from '@/Routes/StickyFooter';
import { RouteConstants } from '@/constants/RouteConstants';
import { SettlementPolicyBrandingHeader } from './components/SettlementPolicyBrandingHeader';
import { SettlementPolicyForm } from './components/SettlementPolicyForm';
import { SettlementRuleSection } from './components/SettlementRuleSection';
import { useSettlementPolicyData } from './hooks/useSettlementPolicyData';
import './SettlementPolicy.css';

const CreateSettlementPolicyMainView = memo(() => {
  const navigate = useNavigate();
  const {
    createFormValues,
    createFormErrors,
    handleSetField,
    handleResetCreateForm,
    handleSubmitCreate,
    ruleTypeOptions,
    ruleValueUnits,
    timeUnitOptions,
  } = useSettlementPolicyData();

  const handleCancel = useCallback(() => {
    handleResetCreateForm();
    navigate(RouteConstants.SETTLEMENT_POLICY.SETTLEMENT.VIEW);
  }, [handleResetCreateForm, navigate]);

  const handleSave = useCallback(() => {
    if (handleSubmitCreate()) {
      navigate(RouteConstants.SETTLEMENT_POLICY.SETTLEMENT.VIEW);
    }
  }, [handleSubmitCreate, navigate]);

  return (
    <ObLayout.Root
      className="settlementPolicyPage"
      data-qa="settlement-policy-create"
    >
      <SettlementPolicyBrandingHeader titleKey="_CreateSettlementPolicy_" />

      <div className="settlementPolicy-create-form">
        <SettlementPolicyForm
          values={createFormValues}
          errors={createFormErrors}
          onSetField={handleSetField}
        />

        <SettlementRuleSection
          variant="partner"
          titleKey="_PartnerCommissionRules_"
          values={createFormValues.partner}
          onSetField={handleSetField}
          ruleTypeOptions={ruleTypeOptions}
          ruleValueUnits={ruleValueUnits}
          timeUnitOptions={timeUnitOptions}
        />

        <SettlementRuleSection
          variant="agent"
          titleKey="_AgentCommissionRules_"
          sectionHeadingKey="_AgentApplicabilityHeading_"
          values={createFormValues.agent}
          onSetField={handleSetField}
          ruleTypeOptions={ruleTypeOptions}
          ruleValueUnits={ruleValueUnits}
          timeUnitOptions={timeUnitOptions}
          advancedDefaultOpen
        />
      </div>

      <StickyFooter>
        <div className="flex w-full items-center justify-end gap-3 px-6 py-3">
          <ObButton
            variant="neum"
            onClick={handleCancel}
            data-qa="settlement-policy-cancel"
          >
            <FormattedMessage id="_Cancel_" />
          </ObButton>
          <ObButton
            variant="primary"
            onClick={handleSave}
            data-qa="settlement-policy-save"
          >
            <FormattedMessage id="_Save_" />
          </ObButton>
        </div>
      </StickyFooter>
    </ObLayout.Root>
  );
});
CreateSettlementPolicyMainView.displayName = 'CreateSettlementPolicyMainView';

export default CreateSettlementPolicyMainView;
