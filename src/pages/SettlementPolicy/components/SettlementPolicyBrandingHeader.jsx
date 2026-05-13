// AI-ASSISTED: Cursor
// PROMPT: Figma-aligned orange branding strip — back left, centered white title pill (Commission Policy)
// ACCEPTED-BY: shibu
import { memo } from 'react';
import PropTypes from 'prop-types';
import { FormattedMessage } from 'react-intl';
import { useNavigate } from 'react-router';
import { ObButton } from '@/components';
import '../SettlementPolicy.css';

const ChevronLeftGlyph = memo(() => (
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
    <polyline points="12 16 6 10 12 4" />
  </svg>
));
ChevronLeftGlyph.displayName = 'ChevronLeftGlyph';

export const SettlementPolicyBrandingHeader = memo(({ titleKey }) => {
  const navigate = useNavigate();

  return (
    <header
      className="settlementPolicy-figma-orange-bar"
      data-qa="settlement-policy-branding-header"
    >
      <ObButton
        variant="plainLink"
        className="settlementPolicy-figma-orange-bar__back"
        aria-label="Back"
        onClick={() => navigate(-1)}
        data-qa="settlement-policy-back"
      >
        <ChevronLeftGlyph />
        <FormattedMessage id="_Back_" />
      </ObButton>

      <h1 className="settlementPolicy-figma-title-pill">
        <FormattedMessage id={titleKey} />
      </h1>

      <div
        className="settlementPolicy-figma-orange-bar__spacer"
        aria-hidden="true"
      />
    </header>
  );
});
SettlementPolicyBrandingHeader.displayName = 'SettlementPolicyBrandingHeader';

SettlementPolicyBrandingHeader.propTypes = {
  titleKey: PropTypes.string.isRequired,
};

export default SettlementPolicyBrandingHeader;
