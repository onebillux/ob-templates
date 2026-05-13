import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { ChevronLeftIcon, FolderIcon } from '@heroicons/react/20/solid';
import { cx } from 'class-variance-authority';

import { ObButton, ObBadge } from '@/components';
import Layout from '@/components/Layout';
import ObLayout from '@/components/Layout/ObLayout';


/**
 * Split-pane layout — `Layout pageLeftNav` wrapper with a left category list
 * and a right detail panel wrapped in its own `ObLayout.Root`.
 *
 * Pattern reference: pricing-studio's Rules / Categories / Bundle editor.
 * Use this when the Figma shows a persistent left category tree or navigation
 * list with the main body changing based on which category is selected.
 *
 * Key detail: on desktop (`lg+`) both panes are always visible; on mobile a
 * hamburger button in the top-left toggles the left panel in/out.
 */

const CATEGORIES = [
  {
    id: 'business-policy',
    name: 'Business Policy Rules',
    count: 12,
    description: 'Rules that govern pricing, discounting, and approvals.',
  },
  {
    id: 'commission',
    name: 'Commission Rules',
    count: 7,
    description: 'Partner and agent commission calculation rules.',
  },
  {
    id: 'eligibility',
    name: 'Eligibility Rules',
    count: 4,
    description: 'Who can purchase what, under which conditions.',
  },
  {
    id: 'tax',
    name: 'Tax Rules',
    count: 9,
    description: 'Regional tax application and exemption rules.',
  },
  {
    id: 'usage',
    name: 'Usage Rating Rules',
    count: 15,
    description: 'Metered/consumption-based rating rules.',
  },
];

const SplitPaneLayoutPage = () => {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(CATEGORIES[0].id);
  const selected = CATEGORIES.find((c) => c.id === selectedId);

  return (
    <>
      <ObButton
        variant="plainLink"
        className="absolute left-3 top-1.5 z-10 inline-flex items-center gap-1 !text-white"
        onClick={() => navigate('/samples')}
      >
        <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
        <FormattedMessage id="_Back_" defaultMessage="Back" />
      </ObButton>

      <Layout
        pageLeftNav={<CategoryList selectedId={selectedId} onSelect={setSelectedId} />}
        leftNavClassName="!basis-4/12 rounded-xl border border-gray-300 bg-white shadow-sm"
      >
        <ObLayout.Root>
          <ObLayout.TabGroup selectedIndex={0}>
            <ObLayout.TabList tabList={[selected?.name ?? 'Detail']} />
            <ObLayout.TabPanels className="p-5">
              <div className="ob-spacing">
                <div>
                  <p className="text-sm text-gray-600">
                    {selected?.description}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <MetricCard label="Total rules" value={selected?.count} />
                  <MetricCard label="Active" value={Math.round((selected?.count ?? 0) * 0.75)} />
                  <MetricCard
                    label="Disabled"
                    value={Math.round((selected?.count ?? 0) * 0.25)}
                  />
                </div>

                <section className="rounded-xl border border-gray-300 bg-white p-5 shadow-sm">
                  <h3 className="mb-3 font-display text-base font-semibold text-gray-700">
                    Recent changes
                  </h3>
                  <ul className="divide-y divide-gray-200 text-sm">
                    {['Alice', 'Ben', 'Cara'].map((name, idx) => (
                      <li
                        key={name}
                        className="flex items-center justify-between py-2"
                      >
                        <span className="text-gray-700">
                          {name} edited rule #{1000 + idx}
                        </span>
                        <span className="text-xs text-gray-500">
                          2 day{idx === 0 ? '' : 's'} ago
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </ObLayout.TabPanels>
          </ObLayout.TabGroup>
        </ObLayout.Root>
      </Layout>
    </>
  );
};

// ---------------------------------------------------------------------------

const CategoryList = ({ selectedId, onSelect }) => (
  <div className="flex h-full flex-col">
    <div className="border-b border-gray-200 p-4">
      <h2 className="font-display text-base font-semibold text-gray-800">
        Categories
      </h2>
      <p className="mt-1 text-xs text-gray-500">
        Click a category to load its detail panel.
      </p>
    </div>
    <ul className="flex-1 overflow-y-auto p-2">
      {CATEGORIES.map((c) => (
        <li
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={cx(
            'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
            selectedId === c.id
              ? 'bg-primary/15 font-semibold text-primary'
              : 'text-gray-700 hover:bg-primary/5'
          )}
        >
          <FolderIcon
            className={cx(
              'h-4 w-4',
              selectedId === c.id ? 'text-primary' : 'text-gray-400'
            )}
          />
          <span className="flex-1">{c.name}</span>
          <ObBadge variant="secondary" size="small">
            {c.count}
          </ObBadge>
        </li>
      ))}
    </ul>
  </div>
);

const MetricCard = ({ label, value }) => (
  <div className="rounded-xl border border-gray-300 bg-white p-4 shadow-sm">
    <div className="text-xs text-gray-500">{label}</div>
    <div className="mt-1 font-display text-2xl font-semibold text-primary brightness-[.4]">
      {value ?? 0}
    </div>
  </div>
);

export default SplitPaneLayoutPage;
