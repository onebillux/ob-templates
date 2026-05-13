# ObTextArea

import ObTextArea from '@/components/OBDS/TextArea/ObTextArea';
Source: src/components/OBDS/TextArea/ObTextArea.jsx
Rule: Self-labeling wrapper around ObForm.Root — do not nest ObTextArea inside a separate ObForm.Root.

---

## Props

  value:
    type: string
    usage: "controlled value — always pair with onChange"
    example: 'value={formData.description}'

  onChange:
    type: function
    usage: "change handler; receives native event (e.target.value)"
    example: 'onChange={(e) => handleNotesChange(e.target.value)}'

  label:
    type: node | string
    usage: "renders ob-form-label above the textarea"
    example: 'label={<FormattedMessage id="_Description_" />}'

  id:
    type: string
    usage: "links label htmlFor to textarea element"
    example: 'id="invoice-description"'

  required:
    type: boolean
    default: false
    usage: "shows red asterisk on label"
    example: 'required'

  disabled:
    type: boolean
    default: false
    usage: "greys out field with cursor-not-allowed; used for read-only review screens"
    example: 'disabled={isOrderReviewView}'

  rows:
    type: number | string
    usage: "sets textarea height in lines; use 2–3 for compact forms, 10 for comment/notes fields"
    example: 'rows={3}'

  errorMessage:
    type: node
    usage: "shows red error-message div below the textarea"
    example: 'errorMessage={errors.description}'

  # secondary — situational

  helpText:
    type: node
    usage: "secondary hint shown below when no error is present"
    example: 'helpText="Max 500 characters"'

  tooltip:
    type: string | node
    usage: "shows a help-circle Tippy tooltip next to the label"
    example: 'tooltip="Appears on the customer invoice"'

  prefixElement:
    type: node
    usage: "node rendered in the slot before the textarea (rare)"
    example: 'prefixElement={<DocumentIcon className="h-4 w-4" />}'

  suffixElement:
    type: node
    usage: "node rendered in the slot after the textarea (rare)"
    example: 'suffixElement={<span className="text-xs text-gray-400">Markdown supported</span>}'

  name:
    type: string
    usage: "field name for Formik handleChange dispatch"
    example: 'name="bgDescription"'

---

## Anti-patterns

- ❌ Do not wrap ObTextArea in ObForm.Root — it renders its own Root; double-wrapping duplicates error/help divs.
- ❌ Do not omit `rows` for user-facing long-form text — the default height (min-h-[6rem]) is too short for comments or notes; use `rows={10}` for comment/notes panels.
- ❌ Do not use ObTextArea for single-line inputs — use ObInput instead.
- ❌ Do not pass `rows` as a number string for integer props (`rows="3"` works but `rows={3}` is preferred for type consistency).
