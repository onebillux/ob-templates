import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormattedMessage, useIntl } from 'react-intl';
import {
  ChevronLeftIcon,
  PencilSquareIcon,
  PlusIcon,
} from '@heroicons/react/20/solid';

import {
  ObBadge,
  ObButton,
  Table,
  TableCell,
  TableHead,
  TableRow,
  TableRowGroup,
} from '@/components';
import ObLayout from '@/components/Layout/ObLayout';
import ObSearch from '@/components/OBDS/CommonComponent/ObSearch';
import FlexBox from '@/components/OBDS/FlexBox/FlexBox';

import { sampleProducts } from './sampleData';

/**
 * Main-tabs + sub-tabs listing pattern.
 *
 * Matches the shape used by `pricing-studio/src/pricing/pages/Products/View/
 * ListingMainView.jsx`:
 *
 *   ObLayout.Root
 *     └─ ObLayout.TabGroup (MAIN tabs — e.g. Product type)
 *         ├─ ObLayout.TabList tabList={['Base','AddOn','System','BUNDLE']}
 *         └─ ObLayout.TabPanels
 *             └─ ObLayout.TabGroup (SUB tabs — e.g. status)
 *                 ├─ ObLayout.SubTabList tabList={['All','Active',...]} resultCount={N}>
 *                 │     {/* right-side controls: refresh, filters, properties, export, CTA *\/}
 *                 │  </SubTabList>
 *                 └─ ObLayout.TabPanels
 *                     └─ Table
 *
 * SubTabList renders underline-style tabs with a count badge on the active
 * tab. The `resultCount` shows beside the active tab's label.
 *
 * `ObLayout.TabList` looks up labels from `_${tab}_` i18n keys — make sure
 * every string in your `tabList` has a translation registered (see
 * `src/samples/sampleMessages.js`).
 */

const MAIN_TABS = ['Products', 'AddOn', 'System']; // resolves to _Products_, _AddOn_, _System_
const STATUS_TABS = ['All', 'Active', 'YetToStart', 'Expired', 'InActive'];

const MAIN_TAB_FILTER = {
  Products: (p) => p.type === 'Base',
  AddOn: (p) => p.type === 'AddOn',
  System: () => false, // no system products in sample data
};

const STATUS_FILTER = {
  All: () => true,
  Active: (p) => p.status === 'Active',
  YetToStart: (p) => p.status === 'YetToStart',
  Expired: (p) => p.status === 'Expired',
  InActive: (p) => p.status === 'Inactive',
};

const ListingWithTabsPage = () => {
  const intl = useIntl();
  const navigate = useNavigate();

  const [mainTabIndex, setMainTabIndex] = useState(0);
  const [statusTabIndex, setStatusTabIndex] = useState(1); // "Active" by default
  const [searchString, setSearchString] = useState('');

  const filtered = useMemo(() => {
    const mainKey = MAIN_TABS[mainTabIndex];
    const statusKey = STATUS_TABS[statusTabIndex];
    const q = searchString.trim().toLowerCase();
    return sampleProducts.filter((p) => {
      if (!MAIN_TAB_FILTER[mainKey](p)) return false;
      if (!STATUS_FILTER[statusKey](p)) return false;
      if (q && !`${p.code} ${p.name}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [mainTabIndex, statusTabIndex, searchString]);

  return (
    <ObLayout.Root className="relative">
      <ObButton
        variant="plainLink"
        className="absolute left-3 top-1.5 z-10 inline-flex items-center gap-1 !text-white"
        onClick={() => navigate('/samples')}
      >
        <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
        <FormattedMessage id="_Back_" defaultMessage="Back" />
      </ObButton>

      {/* MAIN tabs — product type ----------------------------------------- */}
      <ObLayout.TabGroup
        selectedIndex={mainTabIndex}
        onChange={(idx) => {
          setMainTabIndex(idx);
          setStatusTabIndex(1); // reset to "Active" when switching types
          setSearchString('');
        }}
      >
        <ObLayout.TabList tabList={MAIN_TABS} />

        <ObLayout.TabPanels className="p-4">
          {/* SUB tabs — status ------------------------------------------ */}
          <ObLayout.TabGroup
            selectedIndex={statusTabIndex}
            onChange={setStatusTabIndex}
          >
            <ObLayout.SubTabList
              tabList={STATUS_TABS}
              resultCount={filtered.length}
            >
              {/* Right-side controls sit inside the SubTabList children.
                  Put refresh / filters / properties / export / primary CTA
                  here — this matches the shape in ListingMainView.jsx. */}
              <FlexBox
                v-align="center"
                hAlign="right"
                className="flex-1 gap-3"
              >
                <div className="w-64">
                  <ObSearch
                    searchString={searchString}
                    setSearchString={setSearchString}
                    placeholder={intl.formatMessage({
                      id: '_SearchItems_',
                      defaultMessage: 'Search products',
                    })}
                    slashNotRequired
                  />
                </div>
                <ObButton
                  variant="primary"
                  onClick={() => alert('Create clicked')}
                >
                  <PlusIcon className="h-4 w-4" aria-hidden="true" />
                  <FormattedMessage
                    id="_CreateProduct_"
                    defaultMessage="Create product"
                  />
                </ObButton>
              </FlexBox>
            </ObLayout.SubTabList>

            {/* Body — the table ------------------------------------------ */}
            <ObLayout.TabPanels className="pt-4">
              <ObLayout.TabPanel>
                <ProductsTable rows={filtered} />
              </ObLayout.TabPanel>
              <ObLayout.TabPanel>
                <ProductsTable rows={filtered} />
              </ObLayout.TabPanel>
              <ObLayout.TabPanel>
                <ProductsTable rows={filtered} />
              </ObLayout.TabPanel>
              <ObLayout.TabPanel>
                <ProductsTable rows={filtered} />
              </ObLayout.TabPanel>
              <ObLayout.TabPanel>
                <ProductsTable rows={filtered} />
              </ObLayout.TabPanel>
            </ObLayout.TabPanels>
          </ObLayout.TabGroup>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>
  );
};

// ---------------------------------------------------------------------------

const ProductsTable = ({ rows }) => {
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 bg-white py-10 text-center">
        <div className="text-base font-semibold text-gray-700">
          No products in this tab
        </div>
        <div className="text-sm text-gray-500">
          Try another type/status combination, or clear the search.
        </div>
      </div>
    );
  }
  return (
    <Table>
      <TableHead>
        <TableCell className="font-semibold">Code</TableCell>
        <TableCell className="font-semibold">Name</TableCell>
        <TableCell className="font-semibold">Type</TableCell>
        <TableCell className="text-right font-semibold">
          Price (USD)
        </TableCell>
        <TableCell className="font-semibold">Status</TableCell>
        <TableCell className="text-right font-semibold">Actions</TableCell>
      </TableHead>
      <TableRowGroup>
        {rows.map((p) => (
          <TableRow key={p.code}>
            <TableCell>
              <code className="text-xs text-gray-500">{p.code}</code>
            </TableCell>
            <TableCell>{p.name}</TableCell>
            <TableCell>
              <ObBadge
                variant={p.type === 'Base' ? 'primary' : 'secondary'}
                size="small"
              >
                {p.type}
              </ObBadge>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {p.price.toFixed(2)}
            </TableCell>
            <TableCell>
              <span className={`StatusBadge ${p.status}Status`}>
                {p.status}
              </span>
            </TableCell>
            <TableCell className="text-right">
              <ObButton
                variant="link"
                aria-label={`Edit ${p.name}`}
                onClick={() => alert(`Edit ${p.code}`)}
              >
                <PencilSquareIcon className="h-4 w-4" />
              </ObButton>
            </TableCell>
          </TableRow>
        ))}
      </TableRowGroup>
    </Table>
  );
};

export default ListingWithTabsPage;
