# ObSelect

import ObSelect from '@/components/OBDS/Select/ObSelect';
Source: src/components/OBDS/Select/ObSelect.jsx
Rule: Self-labeling wrapper around ObForm.Root — do not nest ObSelect inside a separate ObForm.Root; it renders its own root internally.

---

## Props

  value:
    type: string | number
    usage: "controlled selected value — always pair with onChange"
    example: 'value={formData.channelSubTypeId}'

  onChange:
    type: function
    usage: "change handler; receives native event (e.target.value)"
    example: 'onChange={(e) => onChangeChannelSubTypes(e)}'

  label:
    type: node | string
    usage: "renders ob-form-label above the select; pass FormattedMessage for translated labels"
    example: 'label={<FormattedMessage id="_AgentName_" />}'

  required:
    type: boolean
    default: false
    usage: "shows red asterisk on the label"
    example: 'required'

  disabled:
    type: boolean
    default: false
    usage: "greys out field; applies cursor-not-allowed striped background"
    example: 'disabled={true}'

  errorMessage:
    type: node
    usage: "shows red error-message div below; also applies parent-root-error styling"
    example: 'errorMessage={errors.categoryCode}'

  id:
    type: string
    usage: "links label htmlFor to select element"
    example: 'id="display-quote-template"'

  helpText:
    type: node
    usage: "secondary hint shown below when no error is present"
    example: 'helpText="Select the applicable exemption category"'

  tooltip:
    type: string | node
    usage: "shows a help-circle Tippy tooltip next to the label"
    example: 'tooltip="Determines commission calculation method"'

  # secondary — slot / layout

  prefixElement:
    type: node
    usage: "node rendered in the left slot inside the select wrapper"
    example: 'prefixElement={<CurrencyDollarIcon className="h-4 w-4" />}'

  suffixElement:
    type: node
    usage: "node rendered in the right slot inside the select wrapper"
    example: 'suffixElement={<span className="text-xs">%</span>}'

  className:
    type: string
    usage: "applied to the ObForm.Root wrapper div"
    example: 'className="max-w-[35rem]"'

  inputClassName:
    type: string
    usage: "applied directly to the <select> element"
    example: 'inputClassName="text-sm"'

---

## Common children

  option elements: "<option value=\"active\">Active</option>"
  placeholder option: "<option value=\"\">Select</option>  ← always first child when field is optional"

---

## Anti-patterns

- ❌ Do not nest ObSelect inside ObForm.Root — it renders its own Root; double-wrapping duplicates error/help divs.
- ❌ Do not omit a placeholder `<option value="">` for optional fields — without it the select has no empty state and the user cannot clear the selection.
- ❌ Do not use ObSelect for searchable or async-loaded options — use ObForm.ReactSelect (react-select) instead.
- ❌ Do not pass plain string labels (`label="Agent Type"`) in production feature code without i18n — always use `<FormattedMessage />`.
