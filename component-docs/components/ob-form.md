# ObForm

import ObForm from '@/components/OBDS/Form/Form';
Source: src/components/OBDS/Form/Form.jsx
Rule: ObForm is a compound component — always use ObForm.Root as the outermost shell; ObForm.Label, ObForm.Wrapper, and input sub-components nest inside it. Never use ObForm as a JSX element directly.

---

## Props

  ObForm.Root:
    usage: "outermost field shell; owns disabled/error/required/helpText state via context"
    most_used: true
    mandatory: []
    optional: [id, disabled, required, errorMessage, helpText, tooltip, outer, className]
    example: '<ObForm.Root required errorMessage={errors.name} disabled={isLoading}>'

  ObForm.Label:
    usage: "label above the field; reads required/tooltip from Root context automatically"
    optional: [htmlFor, className, tooltip, required]
    note: "required asterisk and tooltip icon are injected from context — do not add them manually in children"
    example: '<ObForm.Label><FormattedMessage id="_Name_" /></ObForm.Label>'

  ObForm.Wrapper:
    usage: "horizontal flex container that wraps Prefix + Input/Select + Suffix; applies ob-form-wrapper styles and neumorphic shadow"
    optional: [className]
    example: '<ObForm.Wrapper>'

  ObForm.Input:
    usage: "plain text/number input inside ObForm.Wrapper; passes all native input props"
    optional: [type, value, onChange, name, className, placeholder, disabled, ref]
    example: '<ObForm.Input type="text" value={separator} onChange={onChangeSeparator} />'

  ObForm.Select:
    usage: "native <select> element inside ObForm.Wrapper; children are <option> or ObForm.Option elements"
    optional: [value, onChange, name, className, ref]
    example: '<ObForm.Select value={data.deviceId} onChange={handleChange}>'

  ObForm.Option:
    usage: "typed <option> element for use inside ObForm.Select"
    mandatory: [value]
    example: '<ObForm.Option value=""><FormattedMessage id="_Select_" /></ObForm.Option>'

  ObForm.ReactSelect:
    usage: "react-select instance for searchable or async option lists; most heavily used select variant (555 usages)"
    most_used: true
    mandatory: [options, value, onChange]
    optional: [className, classNamePrefix, isDisabled, isLoading, isMulti, isClearable, placeholder]
    note: "always set classNamePrefix='obds-react-select' to apply OBDS styling; onChange receives the selected option object (not a native event)"
    example: '<ObForm.ReactSelect options={discountTypeOptions} value={discountTypeOptions.find((x) => x.value === values.discountType)} onChange={(opt) => setFieldValue("discountType", opt.value)} classNamePrefix="obds-react-select" />'

  ObForm.CreatableSelect:
    usage: "react-select/creatable for freeform + list option inputs"
    optional: [options, value, onChange, classNamePrefix, isMulti]
    example: '<ObForm.CreatableSelect options={tagOptions} value={selected} onChange={setSelected} classNamePrefix="obds-react-select" />'

  ObForm.Flatpickr:
    usage: "date/datetime picker inside ObForm.Wrapper"
    mandatory: [options, value]
    optional: [id, onChange]
    example: '<ObForm.Flatpickr id="activeDate" options={getFlatpickrOptions()} value={activeDate} />'

  # secondary — slot elements

  ObForm.Prefix:
    usage: "icon or label rendered in the left slot inside ObForm.Wrapper"
    example: '<ObForm.Prefix><CurrencyDollarIcon className="h-4 w-4" /></ObForm.Prefix>'

  ObForm.Suffix:
    usage: "icon or unit label rendered in the right slot inside ObForm.Wrapper"
    example: '<ObForm.Suffix><span className="text-xs">%</span></ObForm.Suffix>'

  ObForm.TextArea:
    usage: "textarea inside ObForm.Root (without Wrapper); rare — prefer ObTextArea component for standalone fields"
    optional: [value, onChange, name, rows, ref]
    example: '<ObForm.TextArea value={notes} onChange={(e) => setNotes(e.target.value)} rows={10} />'

---

## Common children

  standard field: "ObForm.Root > ObForm.Label + ObForm.Wrapper > ObForm.Input"
  select field: "ObForm.Root > ObForm.Label + ObForm.Wrapper > ObForm.Select > ObForm.Option[]"
  searchable select: "ObForm.Root > ObForm.Label + ObForm.ReactSelect (no Wrapper)"
  date picker: "ObForm.Root > ObForm.Wrapper > ObForm.Flatpickr"
  input with icon: "ObForm.Root > ObForm.Label + ObForm.Wrapper > ObForm.Prefix + ObForm.Input"

---

## Anti-patterns

- ❌ Do not use ObForm as a JSX element (`<ObForm ...>`) — it is a plain object (frozen), not a React component; the entry point is always `<ObForm.Root>`.
- ❌ Do not use ObForm.Wrapper around ObForm.ReactSelect — react-select manages its own wrapper; Wrapper is only for native Input/Select/Flatpickr.
- ❌ Do not add a required asterisk or tooltip manually inside ObForm.Label children — they are injected automatically from Root context via the `required` and `tooltip` props on ObForm.Root.
- ❌ Do not import ObForm from `@/components` — the barrel export ships a different binding; always import from `@/components/OBDS/Form/Form`.
- ❌ Do not skip `classNamePrefix="obds-react-select"` on ObForm.ReactSelect — without it the neumorphic border and focus styles are not applied.
