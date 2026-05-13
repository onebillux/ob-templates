// AI-ASSISTED: Cursor
// PROMPT: Create Settlement Policy top form (Policy Name + Description) from Figma ai-sample-pages-copy
// ACCEPTED-BY: shibu
import { memo } from 'react';
import PropTypes from 'prop-types';
import { FormattedMessage, useIntl } from 'react-intl';
import { ObInput } from '@/components';
import ObTextArea from '@/components/OBDS/TextArea/ObTextArea';
import '../SettlementPolicy.css';

export const SettlementPolicyForm = memo(({ values, errors, onSetField }) => {
  const intl = useIntl();

  return (
    <section
      className="settlementPolicy-form-card"
      data-qa="settlement-policy-form"
    >
      <h3 className="settlementPolicy-form-card__title">
        <FormattedMessage id="_PolicyDetails_" />
      </h3>

      <ObInput
        label={<FormattedMessage id="_PolicyName_" />}
        required
        value={values.policyName}
        onChange={(e) => onSetField('policyName', e.target.value)}
        placeholder={intl.formatMessage({ id: '_EnterPolicyName_' })}
        errorMessage={
          errors.policyName ? (
            <FormattedMessage id={errors.policyName} />
          ) : null
        }
        data-qa="settlement-policy-name"
      />

      <ObTextArea
        label={<FormattedMessage id="_Description_" />}
        required
        value={values.description}
        onChange={(e) => onSetField('description', e.target.value)}
        placeholder={intl.formatMessage({ id: '_EnterDescription_' })}
        rows={4}
        errorMessage={
          errors.description ? (
            <FormattedMessage id={errors.description} />
          ) : null
        }
        data-qa="settlement-policy-description"
      />
    </section>
  );
});
SettlementPolicyForm.displayName = 'SettlementPolicyForm';

SettlementPolicyForm.propTypes = {
  values: PropTypes.shape({
    policyName: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  errors: PropTypes.object,
  onSetField: PropTypes.func.isRequired,
};

SettlementPolicyForm.defaultProps = {
  errors: {},
};

export default SettlementPolicyForm;
