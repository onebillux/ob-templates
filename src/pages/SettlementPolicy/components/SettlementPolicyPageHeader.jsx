// AI-ASSISTED: Cursor
// PROMPT: Shared SettlementPolicy page header (Back + title + optional right actions) from Figma ai-sample-pages-copy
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

export const SettlementPolicyPageHeader = memo(
  ({ titleKey, showHelp, onHelpClick, primaryAction }) => {
    const navigate = useNavigate();
    return (
      <div
        className="settlementPolicy-page-header"
        data-qa="settlement-policy-header"
      >
        <ObButton
          variant="plainLink"
          className="settlementPolicy-back-button"
          aria-label="Back"
          onClick={() => navigate(-1)}
          data-qa="settlement-policy-back"
        >
          <ChevronLeftGlyph />
          <FormattedMessage id="_Back_" />
        </ObButton>

        <span
          className="settlementPolicy-header-title"
          data-qa="settlement-policy-title"
        >
          <FormattedMessage id={titleKey} />
        </span>

        <div className="settlementPolicy-header-actions">
          {showHelp ? (
            <ObButton
              variant="neum"
              onClick={onHelpClick}
              aria-label="Help"
              data-qa="settlement-policy-help"
            >
              <HelpGlyph />
              <FormattedMessage id="_Help_" />
            </ObButton>
          ) : null}
          {primaryAction ? (
            <ObButton
              variant="primary"
              onClick={primaryAction.onClick}
              aria-label={primaryAction.ariaLabel}
              data-qa={primaryAction.dataQa}
            >
              <PlusGlyph />
              <FormattedMessage id={primaryAction.labelKey} />
            </ObButton>
          ) : null}
        </div>
      </div>
    );
  }
);
SettlementPolicyPageHeader.displayName = 'SettlementPolicyPageHeader';

SettlementPolicyPageHeader.propTypes = {
  titleKey: PropTypes.string.isRequired,
  showHelp: PropTypes.bool,
  onHelpClick: PropTypes.func,
  primaryAction: PropTypes.shape({
    labelKey: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
    ariaLabel: PropTypes.string,
    dataQa: PropTypes.string,
  }),
};

SettlementPolicyPageHeader.defaultProps = {
  showHelp: false,
  onHelpClick: undefined,
  primaryAction: null,
};

export default SettlementPolicyPageHeader;
