// AI-ASSISTED: Cursor
// PROMPT: Reusable Partner/Agent rule section (rule type/value + activates/expires + advanced) from Figma ai-sample-pages-copy
// ACCEPTED-BY: shibu
import { memo, useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import { FormattedMessage, useIntl } from 'react-intl';
import { ObButton, ObInput, ObToggle } from '@/components';
import ObSelect from '@/components/OBDS/Select/ObSelect';
import '../SettlementPolicy.css';

const SECTION_VARIANTS = Object.freeze({ PARTNER: 'partner', AGENT: 'agent' });

const ToggleSection = memo(({ titleKey, supportingKey, checked, onChange, dataQa }) => (
  <div className="settlementPolicy-toggle-control">
    <ObToggle
      checked={checked}
      onChange={onChange}
      aria-label={titleKey}
      data-qa={dataQa}
    />
    <div className="settlementPolicy-toggle-text">
      <span className="settlementPolicy-toggle-text__label">
        <FormattedMessage id={titleKey} />
      </span>
      <span className="settlementPolicy-toggle-text__supporting">
        <FormattedMessage id={supportingKey} />
      </span>
    </div>
  </div>
));
ToggleSection.displayName = 'ToggleSection';
ToggleSection.propTypes = {
  titleKey: PropTypes.string.isRequired,
  supportingKey: PropTypes.string.isRequired,
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  dataQa: PropTypes.string,
};
ToggleSection.defaultProps = { dataQa: undefined };

const RuleValueWithUnit = memo(
  ({ valueLabelKey, value, onValueChange, unit, onUnitChange, units, placeholderKey }) => {
    const intl = useIntl();
    return (
      <div className="settlementPolicy-input-with-unit">
        <ObInput
          label={<FormattedMessage id={valueLabelKey} />}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          placeholder={intl.formatMessage({ id: placeholderKey })}
        />
        <ObSelect
          label={null}
          value={unit}
          onChange={(e) => onUnitChange(e.target.value)}
          aria-label="Unit"
        >
          {units.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </ObSelect>
      </div>
    );
  }
);
RuleValueWithUnit.displayName = 'RuleValueWithUnit';
RuleValueWithUnit.propTypes = {
  valueLabelKey: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onValueChange: PropTypes.func.isRequired,
  unit: PropTypes.string.isRequired,
  onUnitChange: PropTypes.func.isRequired,
  units: PropTypes.arrayOf(PropTypes.string).isRequired,
  placeholderKey: PropTypes.string.isRequired,
};

export const SettlementRuleSection = memo(
  ({
    variant,
    titleKey,
    sectionHeadingKey,
    values,
    onSetField,
    ruleTypeOptions,
    ruleValueUnits,
    timeUnitOptions,
    advancedDefaultOpen,
  }) => {
    const intl = useIntl();
    const [advancedOpen, setAdvancedOpen] = useState(Boolean(advancedDefaultOpen));
    const isAgent = variant === SECTION_VARIANTS.AGENT;

    const setField = useCallback(
      (key, value) => onSetField(`${variant}.${key}`, value),
      [onSetField, variant]
    );

    return (
      <section
        className="settlementPolicy-form-card"
        data-qa={`settlement-policy-section-${variant}`}
      >
        <h3 className="settlementPolicy-form-card__title">
          <FormattedMessage id={titleKey} />
        </h3>

        {sectionHeadingKey ? (
          <p className="settlementPolicy-section-heading">
            <FormattedMessage id={sectionHeadingKey} />
          </p>
        ) : null}

        {isAgent ? (
          <div className="settlementPolicy-applicability-row">
            <div className="settlementPolicy-applicability-row__top">
              <span className="settlementPolicy-toggle-text__label">
                <FormattedMessage id="_ApplicabilityRule_" />
              </span>
              <ObButton
                variant="plainLink"
                type="button"
                className="settlementPolicy-applicability-row__action"
                onClick={() => undefined}
                data-qa="settlement-policy-setup-rule"
              >
                <FormattedMessage id="_SetupRule_" />
              </ObButton>
            </div>
            <ObSelect
              value={values.applicabilityRule}
              onChange={(e) => setField('applicabilityRule', e.target.value)}
              aria-label="Applicability Rule"
            >
              <option value="">{intl.formatMessage({ id: '_SelectRules_' })}</option>
              <option value="rule-1">Rule 1</option>
              <option value="rule-2">Rule 2</option>
            </ObSelect>
            <span className="settlementPolicy-applicability-row__hint">
              <FormattedMessage id="_RuleControlsEligibility_" />
            </span>
          </div>
        ) : null}

        <div className="settlementPolicy-form-grid-2">
          <ObSelect
            label={<FormattedMessage id="_RuleType_" />}
            value={values.ruleType}
            onChange={(e) => setField('ruleType', e.target.value)}
            aria-label="Rule Type"
          >
            <option value="">{intl.formatMessage({ id: '_Select_' })}</option>
            {ruleTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </ObSelect>

          <RuleValueWithUnit
            valueLabelKey="_RuleValue_"
            value={values.ruleValue}
            onValueChange={(v) => setField('ruleValue', v)}
            unit={values.ruleValueUnit}
            onUnitChange={(v) => setField('ruleValueUnit', v)}
            units={ruleValueUnits}
            placeholderKey="_Zero_"
          />

          <RuleValueWithUnit
            valueLabelKey="_ActivatesAfter_"
            value={values.activatesAfter}
            onValueChange={(v) => setField('activatesAfter', v)}
            unit={values.activatesAfterUnit}
            onUnitChange={(v) => setField('activatesAfterUnit', v)}
            units={timeUnitOptions}
            placeholderKey="_EnterNumber_"
          />

          <RuleValueWithUnit
            valueLabelKey="_ExpiresAfter_"
            value={values.expiresAfter}
            onValueChange={(v) => setField('expiresAfter', v)}
            unit={values.expiresAfterUnit}
            onUnitChange={(v) => setField('expiresAfterUnit', v)}
            units={timeUnitOptions}
            placeholderKey="_EnterNumber_"
          />
        </div>

        <ObButton
          variant="plainLink"
          type="button"
          className="settlementPolicy-advanced-toggle"
          onClick={() => setAdvancedOpen((open) => !open)}
          aria-expanded={advancedOpen}
          data-qa={`settlement-policy-advanced-toggle-${variant}`}
        >
          <span aria-hidden="true">{advancedOpen ? '▾' : '▸'}</span>
          <FormattedMessage id="_AdvancedCommissionSettings_" />
        </ObButton>

        {advancedOpen ? (
          <div className="settlementPolicy-advanced-section">
            <div className="settlementPolicy-form-grid-2">
              <ObSelect
                label={<FormattedMessage id="_ClawbackOptions_" />}
                value={values.clawbackOptions}
                onChange={(e) => setField('clawbackOptions', e.target.value)}
                aria-label="Clawback Options"
              >
                <option value="">{intl.formatMessage({ id: '_FullClawback_' })}</option>
              </ObSelect>
              <ObSelect
                label={<FormattedMessage id="_RuleClawback_" />}
                value={values.ruleClawback}
                onChange={(e) => setField('ruleClawback', e.target.value)}
                aria-label="Rule Clawback"
              >
                <option value="">{intl.formatMessage({ id: '_SelectRules_' })}</option>
              </ObSelect>
            </div>

            {isAgent ? (
              <>
                <div className="settlementPolicy-toggle-row settlementPolicy-toggle-row--with-fields">
                  <ToggleSection
                    titleKey="_SPIFFRule_"
                    supportingKey="_SPIFFRuleDescription_"
                    checked={values.spiffRule}
                    onChange={(checked) => setField('spiffRule', checked)}
                    dataQa="settlement-policy-spiff-toggle"
                  />
                  <div className="settlementPolicy-form-grid-2">
                    <ObInput
                      label={<FormattedMessage id="_EffectiveFrom_" />}
                      type="text"
                      value={values.effectiveFrom}
                      onChange={(e) => setField('effectiveFrom', e.target.value)}
                      placeholder={intl.formatMessage({ id: '_DateFormat_' })}
                    />
                    <ObInput
                      label={<FormattedMessage id="_EffectiveTo_" />}
                      type="text"
                      value={values.effectiveTo}
                      onChange={(e) => setField('effectiveTo', e.target.value)}
                      placeholder={intl.formatMessage({ id: '_DateFormat_' })}
                    />
                  </div>
                </div>

                <div className="settlementPolicy-toggle-row settlementPolicy-toggle-row--with-fields">
                  <ToggleSection
                    titleKey="_Prorate_"
                    supportingKey="_ProrateDescription_"
                    checked={values.prorate}
                    onChange={(checked) => setField('prorate', checked)}
                    dataQa="settlement-policy-prorate-toggle"
                  />
                  <ObSelect
                    label={<FormattedMessage id="_SkipProrateFor_" />}
                    value={values.skipProrateFor}
                    onChange={(e) => setField('skipProrateFor', e.target.value)}
                    aria-label="Skip Prorate For"
                  >
                    <option value="">{intl.formatMessage({ id: '_Select_' })}</option>
                  </ObSelect>
                </div>

                <div className="settlementPolicy-toggle-row">
                  <ToggleSection
                    titleKey="_ApplyRetailDiscount_"
                    supportingKey="_ApplyRetailDiscountDescription_"
                    checked={values.applyRetailDiscount}
                    onChange={(checked) => setField('applyRetailDiscount', checked)}
                    dataQa="settlement-policy-arr-toggle"
                  />
                </div>

                <div className="settlementPolicy-toggle-row">
                  <ToggleSection
                    titleKey="_OneTimeCommissioning_"
                    supportingKey="_OneTimeCommissioningDescription_"
                    checked={values.oneTimeCommissioning}
                    onChange={(checked) => setField('oneTimeCommissioning', checked)}
                    dataQa="settlement-policy-otc-toggle"
                  />
                </div>
              </>
            ) : (
              <ObSelect
                label={<FormattedMessage id="_SkipProrateFor_" />}
                value={values.skipProrateFor}
                onChange={(e) => setField('skipProrateFor', e.target.value)}
                aria-label="Skip Prorate For"
              >
                <option value="">{intl.formatMessage({ id: '_Select_' })}</option>
              </ObSelect>
            )}
          </div>
        ) : null}
      </section>
    );
  }
);
SettlementRuleSection.displayName = 'SettlementRuleSection';

SettlementRuleSection.propTypes = {
  variant: PropTypes.oneOf(['partner', 'agent']).isRequired,
  titleKey: PropTypes.string.isRequired,
  sectionHeadingKey: PropTypes.string,
  values: PropTypes.object.isRequired,
  onSetField: PropTypes.func.isRequired,
  ruleTypeOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
  ruleValueUnits: PropTypes.arrayOf(PropTypes.string).isRequired,
  timeUnitOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
  advancedDefaultOpen: PropTypes.bool,
};

SettlementRuleSection.defaultProps = {
  sectionHeadingKey: null,
  advancedDefaultOpen: false,
};

export default SettlementRuleSection;
