# ObModal

import { ObModal } from '@/components';
Source: src/components/Modal/ObModal.jsx
Rule: Never render native <dialog>. All modal dialogs use ObModal.

---

## Props

  controlState:
    type: object
    usage: "Preferred open/close control — pass useOpenState() return value or {isOpen, handleClose}"
    mandatory_for: [controlled]
    note: "When passed, the 'show' prop is ignored. Use {isOpen: true, handleClose: fn} for programmatic-only modals"
    example: 'controlState={discardAlertModal}  or  controlState={{ isOpen: !!data, handleClose: hideData }}'

  show:
    type: boolean
    usage: "Uncontrolled visibility toggle — use when controlState is not available"
    example: 'show={showTierModal}'

  onClickSubmit:
    type: function
    usage: "Submit handler; receives (handleClose, event) — call handleClose() inside to auto-close"
    mandatory_for: [isSubmit=true]
    example: 'onClickSubmit={handleSave}  or  onClickSubmit={(close) => { submitForm(); close(); }}'

  title:
    type: ReactNode
    usage: "Header text — almost always a <FormattedMessage />"
    example: 'title={<FormattedMessage id="_EditAddress_" />}'

  size:
    type: "sm|md|2x|lg|xl|xxl|full|custom"
    default: "md"
    usage: "Controls max-width of the panel. Use custom + customModalSize for arbitrary widths"
    example: 'size="lg"  or  size="custom"'

  customModalSize:
    type: string
    usage: "Tailwind max-w class — only used when size='custom'"
    mandatory_for: [size=custom]
    example: 'customModalSize="max-w-[90vw]"  or  customModalSize="max-w-6xl max-h-[90vh]"'

  onClose:
    type: function
    usage: "Side-effect callback fired after the modal closes (cleanup, state reset)"
    example: 'onClose={handleModalClose}  or  onClose={closeModal}'

  isWarning:
    type: boolean
    default: false
    usage: "Switches title bar to orange warning style — for destructive confirmation dialogs"
    example: 'isWarning={true}'

  isFooter:
    type: boolean
    default: true
    usage: "Set false to suppress built-in footer (Cancel + Submit) and manage footer manually via children"
    example: 'isFooter={false}'

  isLoading:
    type: boolean
    default: false
    usage: "Shows spinner on the built-in Submit button during async submit"
    example: 'isLoading={isLoading}'

  footerChildren:
    type: ReactNode
    usage: "Extra content rendered before the Cancel/Submit buttons in the footer strip"
    example: 'footerChildren={<StatusBadge status={status} />}'

  submitButtonChildren:
    type: ReactNode
    usage: "Overrides the built-in Submit button label"
    example: 'submitButtonChildren={<FormattedMessage id="_Save_" />}'

  closeButtonChildren:
    type: ReactNode
    usage: "Overrides the built-in Cancel button label"
    example: 'closeButtonChildren={<FormattedMessage id="_Close_" />}'

  submitButtonProps:
    type: object
    usage: "Extra props forwarded to the built-in Submit ObButton (e.g. disabled)"
    example: 'submitButtonProps={{ disabled: !isValid }}'

  # secondary — layout / style overrides

  titleStyle:
    type: string
    usage: "Extra Tailwind classes on the title element"
    example: 'titleStyle="p-3.5"'

  bodyStyle:
    type: string
    usage: "Extra Tailwind classes on the scrollable body div"
    example: 'bodyStyle="p-4 space-y-6"'

  panelClassName:
    type: string
    usage: "Extra Tailwind classes on the Dialog.Panel — needed for constrained heights"
    example: 'panelClassName="max-h-[90vh] flex flex-col"'

  wrapperClassName:
    type: string
    usage: "Extra classes on the ob-modal root — used to override z-index in nested modals"
    example: 'wrapperClassName="!obds-z-[1000]"'

  position:
    type: "center|top-left|top-right|top-center|center-left|center-right|bottom-left|bottom-right|bottom-center"
    default: "center"
    usage: "Where the panel appears on screen — center covers >95% of cases"
    example: 'position="top-center"'

  isBackgroundClick:
    type: boolean
    default: true
    usage: "Set false to prevent closing when clicking the backdrop"
    example: 'isBackgroundClick={false}'

  isCloseIcon:
    type: boolean
    default: true
    usage: "Shows the X icon in the top-right corner of the panel"
    example: 'isCloseIcon={false}'

  isDefaultButton:
    type: boolean
    default: false
    usage: "Renders a built-in trigger button (CommonStateButton) inside the component. Rarely used — prefer controlling open state externally"
    example: 'isDefaultButton={true}'

  errorMessage:
    type: string
    usage: "Renders a danger ObAlert at the top of the modal body"
    example: 'errorMessage={apiError}'

  clearErrorMessage:
    type: function
    usage: "Clears errorMessage on close — required when errorMessage is used"
    mandatory_for: [errorMessage]
    example: 'clearErrorMessage={() => setApiError(null)}'

---

## Anti-patterns

- ❌ Passing both controlState and show — controlState takes precedence; show is ignored
- ❌ size="custom" without customModalSize — panel gets no max-width constraint
- ❌ isFooter={true} (default) without onClickSubmit — Submit button fires with no handler
- ❌ Using isDefaultButton={true} for most cases — manage open state with useOpenState() externally
- ❌ Native <dialog> or <div role="dialog"> anywhere in feature code
