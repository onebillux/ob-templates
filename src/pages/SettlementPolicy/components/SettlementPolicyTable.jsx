// AI-ASSISTED: Cursor
// PROMPT: Settlement Policy rules table component from Figma ai-sample-pages-copy (mock-only)
// ACCEPTED-BY: shibu
import { memo } from 'react';
import PropTypes from 'prop-types';
import { FormattedMessage } from 'react-intl';
import {
  ObButton,
  Table,
  TableCell,
  TableHead,
  TableRow,
  TableRowGroup,
} from '@/components';
import '../SettlementPolicy.css';

const COLUMN_DEFS = [
  { key: 'position',            labelKey: '_Position_' },
  { key: 'type',                labelKey: '_Type_' },
  { key: 'ruleType',            labelKey: '_RuleType_' },
  { key: 'ruleValue',           labelKey: '_RuleValue_' },
  { key: 'prorate',             labelKey: '_Prorate_' },
  { key: 'applyRetailDiscount', labelKey: '_ApplyRetailDiscount_' },
  { key: 'optional',            labelKey: '_Optional_' },
  { key: 'activateAfter',       labelKey: '_ActivateAfter_', render: 'badge-blue'  },
  { key: 'expiresAfter',        labelKey: '_ExpiresAfter_',  render: 'badge-green' },
  { key: 'actions',             labelKey: '_RowActions_',    render: 'row-actions' },
];

const EditGlyph = memo(() => (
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
    <path d="M14 3l3 3-9 9H5v-3z" />
  </svg>
));
EditGlyph.displayName = 'EditGlyph';

const renderCell = (column, item, onEditRow) => {
  if (column.render === 'badge-blue') {
    return item[column.key] ? (
      <span className="settlementPolicy-badge--blue">{item[column.key]}</span>
    ) : null;
  }
  if (column.render === 'badge-green') {
    return item[column.key] ? (
      <span className="settlementPolicy-badge--green">{item[column.key]}</span>
    ) : null;
  }
  if (column.render === 'row-actions') {
    return (
      <ObButton
        variant="link"
        className="settlementPolicy-table-action"
        aria-label="Edit rule"
        onClick={() => onEditRow(item)}
        data-qa="settlement-policy-row-edit"
      >
        <EditGlyph />
      </ObButton>
    );
  }
  if (column.key === 'position') {
    return (
      <span className="settlementPolicy-position-pill">{item[column.key]}</span>
    );
  }
  return item[column.key];
};

export const SettlementPolicyTable = memo(({ rows, onEditRow }) => (
  <Table data-qa="settlement-policy-table">
    <TableHead>
      {COLUMN_DEFS.map((column) => (
        <TableCell key={column.key}>
          {column.render === 'row-actions' ? (
            <span aria-hidden="true" />
          ) : (
            <FormattedMessage id={column.labelKey} />
          )}
        </TableCell>
      ))}
    </TableHead>
    <TableRowGroup>
      {rows.map((item, idx) => (
        <TableRow
          key={item.position ?? idx}
          data-qa={`settlement-policy-row-${idx}`}
        >
          {COLUMN_DEFS.map((column) => (
            <TableCell key={column.key}>
              {renderCell(column, item, onEditRow)}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableRowGroup>
  </Table>
));
SettlementPolicyTable.displayName = 'SettlementPolicyTable';

SettlementPolicyTable.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
  onEditRow: PropTypes.func,
};

SettlementPolicyTable.defaultProps = {
  onEditRow: () => {},
};

export default SettlementPolicyTable;
