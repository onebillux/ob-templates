# Table

import { Table, TableHead, TableRowGroup, TableRow, TableCell } from '@/components';
Source: src/components/Table/
Rule: Use for every full-page listing table. Not HTML <table> elements.

---

## Composition

  Table                    ← outer wrapper, optional pagination footer slot
  └── TableHead            ← header row (bg-primary/20, display: table-row)
      └── TableCell        ← header cells (whitespace-nowrap, cursor-default)
  └── TableRowGroup        ← body (display: table-row-group)
      └── TableRow         ← data row (hover:bg-primary/5)
          └── TableCell    ← data cells (align-middle, border-b)

---

## Props

  Table:
    tableFooter:
      type: ReactNode
      usage: "Renders outside the display:table — use for ObPagination or action bars"
      example: '<Table tableFooter={<ObPagination page={page} total={total} onChange={setPage} />}>'

    className:
      type: string
      usage: "Applied to inner .obds-table-wrap div"
      example: 'className="w-full"'

  TableRow:
    className:
      type: string
      usage: "row-selected for keyboard selection (built-in left-border accent), or custom highlight class"
      example: '<TableRow className={isSelected ? "row-selected" : undefined}>'

    onMouseEnter / onMouseLeave:
      type: function
      usage: "Show/hide row-level action buttons"
      example: '<TableRow onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)}>'

  TableCell:
    className:
      type: string
      usage: "Width constraints or sort-highlight (e.g. !bg-black/5 on sorted column)"
      example: '<TableCell className="w-[40rem]">'

  # All sub-components accept className and ...props spread

---

## Full example

  <Table tableFooter={<ObPagination page={page} total={total} onChange={setPage} />}>
    <TableHead>
      <TableCell className="w-[40rem]">
        <FormattedMessage id="_Name_" />
      </TableCell>
      <TableCell><FormattedMessage id="_Status_" /></TableCell>
      <TableCell></TableCell>
    </TableHead>
    <TableRowGroup>
      {data.map((item, index) => (
        <TableRow
          key={item.id}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
        >
          <TableCell>{item.name}</TableCell>
          <TableCell>
            <span className={`StatusBadge ${item.status}Status`}>{item.status}</span>
          </TableCell>
          <TableCell>
            <div className="flex justify-end gap-6">
              <ObButton variant="link" aria-label="Edit"><PencilSquareIcon className="h-4 w-4" /></ObButton>
            </div>
          </TableCell>
        </TableRow>
      ))}
    </TableRowGroup>
  </Table>

---

## Anti-patterns

- ❌ Using Table inside a modal or drawer with rounded-card Figma design — use Table1 instead
- ❌ Placing ObPagination inside TableRowGroup — put it in tableFooter prop
- ❌ Native HTML <table>, <thead>, <tr>, <td> — always use these CSS-display components
- ❌ Omitting TableRowGroup — TableRow must live inside it, not directly in Table
