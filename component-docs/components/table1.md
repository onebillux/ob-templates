# Table1

import Table1 from '@/components/Table1/Table1';
import TableCell from '@/components/Table1/TableCell';
import TableHead from '@/components/Table1/TableHead';
import TableRow from '@/components/Table1/TableRow';
import TableRowGroup from '@/components/Table1/TableRowGroup';
Source: src/components/Table1/
Rule: Enclosed card-style table only — rounded corners + border + shadow. Not for listing pages.

> Use Table (barrel import) for listing pages. Use Table1 when the Figma shows a visibly enclosed grid inside a modal, drawer, or detail card.

---

## Composition

  Table1                    ← wrapper (rounded-xl, border, shadow-lg, display: table)
  └── TableHead             ← header row (bg-primary/10, first cell: rounded-tl-xl, last: rounded-tr-xl)
      └── TableCell         ← header cells (obds-cell1)
  └── TableRowGroup         ← body
      └── TableRow          ← data row (hover:bg-primary/5, transition-all)
          └── TableCell     ← data cells (last row: border-0, first: rounded-bl-xl, last: rounded-br-xl)

No footer slot. Add your own overflow wrapper if content overflows.

---

## Props

  Table1:
    className:
      type: string
      usage: "Width constraints or override rounding"
      example: '<Table1 className="mx-auto max-w-5xl !rounded">'

    id:
      type: string
      usage: "QA selectors"
      example: '<Table1 id="dependency-product-table">'

  # All sub-components accept className and ...props spread

---

## Full example

  import Table1 from '@/components/Table1/Table1';
  import TableCell from '@/components/Table1/TableCell';
  import TableHead from '@/components/Table1/TableHead';
  import TableRow from '@/components/Table1/TableRow';
  import TableRowGroup from '@/components/Table1/TableRowGroup';

  <Table1 className="mx-auto max-w-5xl !rounded">
    <TableHead>
      <TableCell><FormattedMessage id="_Name_" /></TableCell>
      <TableCell><FormattedMessage id="_Status_" /></TableCell>
      <TableCell><FormattedMessage id="_Amount_" /></TableCell>
    </TableHead>
    <TableRowGroup>
      {data.map((item) => (
        <TableRow key={item.id}>
          <TableCell>{item.name}</TableCell>
          <TableCell>{item.status}</TableCell>
          <TableCell>{item.amount}</TableCell>
        </TableRow>
      ))}
    </TableRowGroup>
  </Table1>

---

## Anti-patterns

- ❌ Using Table1 for a full-page listing — use Table (barrel) instead
- ❌ Importing from @/components barrel — Table1 sub-components are deep-import only
- ❌ Adding pagination inside Table1 — it has no tableFooter slot; wrap externally
- ❌ Omitting TableRowGroup — TableRow must be a child of TableRowGroup
