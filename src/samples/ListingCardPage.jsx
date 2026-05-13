import { useNavigate } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { ChevronLeftIcon } from '@heroicons/react/20/solid';

import { ObBadge, ObButton, ObCard1 } from '@/components';
import ObLayout from '@/components/Layout/ObLayout';
import Table1 from '@/components/Table1/Table1';
import Table1Cell from '@/components/Table1/TableCell';
import Table1Head from '@/components/Table1/TableHead';
import Table1Row from '@/components/Table1/TableRow';
import Table1RowGroup from '@/components/Table1/TableRowGroup';

import { sampleProducts } from './sampleData';

const TITLE_TABS = ['ProductsCatalog'];

/**
 * Enclosed-card listing — uses `Table1` inside `ObCard1`.
 *
 * Same `ObLayout.Root` page shell as `ListingPage.jsx`; only the table family
 * changes. Use `Table1` when the design shows a small, bordered, rounded
 * table inside a card/modal/drawer. Use `Table` for full-bleed listings.
 * See `component-docs/components/index.md` §3.
 */
const ListingCardPage = () => {
  const navigate = useNavigate();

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

      <ObLayout.TabGroup selectedIndex={0}>
        <ObLayout.TabList tabList={TITLE_TABS} />

        <ObLayout.TabPanels className="p-4">
          <div className="ob-spacing">
            <div className="section-header">
              <h2 className="heading">
                <FormattedMessage
                  id="_ProductsCatalog_"
                  defaultMessage="Products catalog"
                />
              </h2>
            </div>

            <ObCard1 title="Catalog">
              <div className="p-4">
                <Table1>
                  <Table1Head>
                    <Table1Cell className="font-semibold">Code</Table1Cell>
                    <Table1Cell className="font-semibold">Name</Table1Cell>
                    <Table1Cell className="font-semibold">Type</Table1Cell>
                    <Table1Cell className="text-right font-semibold">
                      Price (USD)
                    </Table1Cell>
                    <Table1Cell className="font-semibold">Status</Table1Cell>
                  </Table1Head>
                  <Table1RowGroup>
                    {sampleProducts.map((p) => (
                      <Table1Row key={p.code}>
                        <Table1Cell>
                          <code className="text-xs text-gray-500">
                            {p.code}
                          </code>
                        </Table1Cell>
                        <Table1Cell>{p.name}</Table1Cell>
                        <Table1Cell>
                          <ObBadge
                            variant={
                              p.type === 'Base' ? 'primary' : 'secondary'
                            }
                            size="small"
                          >
                            {p.type}
                          </ObBadge>
                        </Table1Cell>
                        <Table1Cell className="text-right tabular-nums">
                          {p.price.toFixed(2)}
                        </Table1Cell>
                        <Table1Cell>
                          <span className={`StatusBadge ${p.status}Status`}>
                            {p.status}
                          </span>
                        </Table1Cell>
                      </Table1Row>
                    ))}
                  </Table1RowGroup>
                </Table1>
              </div>
            </ObCard1>
          </div>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>
  );
};

export default ListingCardPage;
