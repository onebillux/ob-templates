# ObDropdown

import { ObDropdown, ObDropdownItem } from '@/components';
Source: src/components/Dropdown/ObDropdown.jsx
Rule: All row-action menus (3-dot / ellipsis) and Create-type split buttons use ObDropdown + ObDropdownItem.

---

## Props — ObDropdown

  buttonChildren:
    type: ReactNode
    usage: "Content of the trigger button — almost always an icon (OBMoreVerticalIcon) or icon+label"
    example: 'buttonChildren={<OBMoreVerticalIcon stroke="h-5 w-5 text-gray-900" />}'

  buttonProps:
    type: object
    usage: "Props forwarded to the internal ObButton trigger. Always set variant here"
    note: "Use variant='plain' or variant='custom' for icon-only 3-dot triggers; variant='neum' or variant='black' for labeled buttons"
    example: "buttonProps={{ variant: 'plain', className: 'p-0' }}  or  buttonProps={{ variant: 'custom' }}"

  children:
    type: ReactNode
    usage: "ObDropdownItem elements — can be static list or .map() over action config array"
    example: '<ObDropdownItem onClick={handleEdit}><FormattedMessage id="_Edit_" /></ObDropdownItem>'

  menuProps:
    type: object
    usage: "Props forwarded to Radix DropdownMenu.Content — use side='left' to open left, align='end' for right-align"
    example: "menuProps={{ side: 'left' }}  or  menuProps={{ align: 'end' }}"

  menuClassName:
    type: string
    usage: "Extra Tailwind classes on the dropdown content panel — for custom widths"
    example: 'menuClassName="!min-w-40 !w-56"'

  disabled:
    type: boolean
    default: false
    usage: "Disables the trigger button so the menu cannot be opened"
    example: 'disabled={!hasPermission}'

  className:
    type: string
    usage: "Extra class on the DropdownMenu.Root wrapper"
    example: 'className="quote-actions"'

  # secondary — Radix open control (rare)

  open:
    type: boolean
    usage: "Controlled open state — use when you need to programmatically suppress the menu"
    example: 'open={isServiceQualification ? false : undefined}'

  onOpenChange:
    type: function
    usage: "Callback when open state changes — paired with controlled open"
    example: 'onOpenChange={handleOpenChange}'

---

## Props — ObDropdownItem

  onClick:
    type: function
    usage: "Action handler for the menu item"
    example: 'onClick={handleEdit}  or  onClick={() => handleCreate("REC")}'

  children:
    type: ReactNode
    usage: "Item label — use <FormattedMessage /> or icon+label div"
    example: '<FormattedMessage id="_Edit_" />'

  disabled:
    type: boolean
    default: false
    usage: "Grays out and disables the item"
    example: 'disabled={!canEdit}'

  className:
    type: string
    usage: "Extra classes on the item — for custom label styling"
    example: 'className="text-red-600"'

---

## Common patterns

  row_action_3dot:
    usage: "Table row action menu with 3-dot trigger"
    example: |
      <ObDropdown
        buttonChildren={<OBMoreVerticalIcon stroke="h-5 w-5 text-gray-900" />}
        buttonProps={{ variant: 'plain', className: 'p-0' }}
        menuProps={{ side: 'left' }}
      >
        <ObDropdownItem onClick={handleEdit}><FormattedMessage id="_Edit_" /></ObDropdownItem>
        <ObDropdownItem onClick={handleDelete}><FormattedMessage id="_Delete_" /></ObDropdownItem>
      </ObDropdown>

  dynamic_actions:
    usage: "Actions from config array — used in order/quote table rows"
    example: |
      <ObDropdown
        buttonChildren={<OBMoreVerticalIcon stroke=" scale-75" />}
        buttonProps={{ variant: 'custom' }}
      >
        {actionItems.map((item, index) => (
          <ObDropdownItem key={index} onClick={item.onClick}>{item.item}</ObDropdownItem>
        ))}
      </ObDropdown>

  labeled_create_button:
    usage: "Header-level Create/Add button with options"
    example: |
      <ObDropdown
        buttonProps={{ variant: 'neum' }}
        menuProps={{ align: 'end' }}
        buttonChildren={<span>Create Order</span>}
      >
        <ObDropdownItem onClick={handleNewOrder}><FormattedMessage id="_NewOrder_" /></ObDropdownItem>
        <ObDropdownItem onClick={handleQuote}><FormattedMessage id="_NewQuote_" /></ObDropdownItem>
      </ObDropdown>

---

## Anti-patterns

- ❌ buttonProps={{ variant: 'plain' }} without className='p-0' for icon-only triggers — adds unwanted padding
- ❌ Nested ObDropdown inside ObDropdownItem — not supported by Radix
- ❌ Passing align directly on ObDropdown — put it inside menuProps: menuProps={{ align: 'end' }}
- ❌ Using a native <select> or <ul> for action menus — always use ObDropdown
