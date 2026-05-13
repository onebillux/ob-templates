# ObPagination

import { ObPagination } from 'ob-ui-component-library';
Source: external package — ob-ui-component-library
Rule: The external ObPagination from ob-ui-component-library is not actively used in pricing-studio. A local clone (src/ordermanagement/common/components/DeviceIdsListing/ObPagination.jsx) was created to match the same API — use that local version for order management pagination, or adopt the local pattern for new listings.

---

## Props

  totalPosts:
    type: number
    usage: "total record count from the API response — drives page count calculation"
    most_used: true
    example: 'totalPosts={data?.resultCount}'

  onPageChange:
    type: function
    usage: "called on page navigation; receives { postsPerPage, startIndex, pageNumber }"
    most_used: true
    example: 'onPageChange={(data) => { /* update offset */ }}'

  postPerPageOption:
    type: number[]
    usage: "page size options; first element is used as the active page size"
    most_used: true
    example: 'postPerPageOption={[search?.resultCount]}'

  isPostPerPage:
    type: boolean
    default: false
    usage: "show the per-page size selector dropdown — set true when user should be able to change page size"
    example: 'isPostPerPage={false}'

  # secondary — layout / interaction

  className:
    type: string
    usage: "class on the inner button row"
    example: 'className="gap-4"'

  wrapperclassName:
    type: string
    usage: "class on the outer wrapper div"
    example: 'wrapperclassName="border-t border-gray-200"'

  isSimpleLayout:
    type: boolean
    usage: "renders a minimal prev/next layout without page number buttons"
    example: 'isSimpleLayout={true}'

  disableEvents:
    type: boolean
    usage: "disables prev/next buttons — use during loading or when results are pending"
    example: 'disableEvents={isLoading}'

---

## Anti-patterns

- Do not import ObPagination from 'ob-ui-component-library' in pricing-studio — the package export is not used; use the local clone or build a local equivalent following the same prop contract
- Do not render ObPagination when totalPosts <= postPerPageOption[0] — the component returns null in that case, but guarding in the parent makes intent clearer
