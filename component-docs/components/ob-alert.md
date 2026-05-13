# ObAlert

import { ObAlert } from '@/components';
Source: src/components/Alert/ObAlert.jsx
Rule: Always pass show prop explicitly — omitting it defaults to false and the alert never renders.
Common listing-page usage: inline inside `ObLayout.TabList` children for API or validation errors, while modals/sliders stay mounted separately under `ObLayout.Root`.

---

## Props

  variant:
    danger:
      usage: "API errors, validation failures, file format errors — most common"
      most_used: true
      mandatory: [show, title]
      example: '<ObAlert variant="danger" show={true} title={errorMessage} />'

    warning:
      usage: "Non-blocking cautions — informational warnings about side effects"
      mandatory: [show, title]
      example: '<ObAlert variant="warning" show title={<FormattedMessage id="_OpportunitiesWarningMessage_" />} />'

    success:
      usage: "Upload or operation confirmed successfully"
      mandatory: [show, title]
      example: '<ObAlert variant="success" show={true} title={<FormattedMessage id="_UploadSuccess_" />} />'

    info:
      usage: "General informational messages"
      mandatory: [show, title]
      example: '<ObAlert variant="info" show={true} title={infoMessage} />'

  show:
    type: boolean
    default: false
    usage: "Controls visibility. Pass show={true} for always-visible; pass show={!!errorMsg} for conditional"
    note: "Component is driven by internal useState seeded from this prop. Changing show to false after mount does re-hide via useEffect."
    example: 'show={true}  or  show={!!apiError}  or  show={errorMessage?.CREATE_OPPORTUNITY}'

  title:
    type: ReactNode
    usage: "Primary alert message — string, variable, or <FormattedMessage />"
    example: 'title={errorMessage}  or  title={<FormattedMessage id="_PleaseUploadSupportedFileFormatCSV_" />}'

  onClose:
    type: function
    usage: "Called when the user clicks the X icon — use to clear the error state in parent"
    example: 'onClose={clearErrorMessage}  or  onClose={() => setApiError(null)}'

  className:
    type: string
    usage: "Outer wrapper class — for margin/spacing around the alert"
    example: 'className="mx-2 mt-2"  or  className="mx-3.5 mb-4"'

  description:
    type: string
    usage: "Secondary help text rendered below title in smaller font"
    example: 'description="Max file size is 10MB"'

  # secondary — rarely overridden from defaults

  isCloseIcon:
    type: boolean
    default: true
    usage: "Set false to suppress the dismiss X icon — for alerts that should not be dismissible"
    example: 'isCloseIcon={false}'

  isIcon:
    type: boolean
    default: true
    usage: "Set false to hide the variant icon — for compact layouts"
    example: 'isIcon={false}'

  alertClassName:
    type: string
    usage: "Extra classes on the inner alert div (overrides obds-alert styles)"
    example: 'alertClassName="!rounded-none"'

---

## Anti-patterns

- ❌ Omitting show — alert never renders (default is false)
- ❌ Using variant="error" — not a valid variant; use "danger"
- ❌ Using variant="custom" without alertClassName — renders unstyled
- ❌ Passing show={errorMessage} when errorMessage is an object — coerce to boolean first: show={!!errorMessage}
