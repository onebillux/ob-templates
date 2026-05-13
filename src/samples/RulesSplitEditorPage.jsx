import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
} from '@heroicons/react/20/solid';
import { cx } from 'class-variance-authority';

import { ObButton, ObBadge, ObCard1 } from '@/components';
import ObLayout from '@/components/Layout/ObLayout';


/**
 * Rules split-editor layout — two side-by-side `ObLayout.Root`s.
 *
 * Pattern reference: pricing-studio's Rules pages
 *   - `Rules/RulesMain.jsx` (two panels composed via `Layout pageLeftNav`)
 *   - `Rules/RulesLeftPanel.jsx` (accordion of rule categories)
 *   - `Rules/RuleContentPanel.jsx` (cards + OR separators + footer actions)
 *
 * Use this when the Figma shows a left accordion / category tree with
 * expandable groups AND a right editor composed of stacked cards connected
 * by OR/AND separators. For a simpler split with a single-select category
 * list, use `/samples/split-pane-layout` instead.
 */

const RULE_GROUPS = [
  {
    id: 'gating',
    name: 'Gating Rules',
    items: [
      { id: 'g-1', name: 'Credit check passed', level: 'Required' },
      { id: 'g-2', name: 'Country eligible', level: 'Required' },
      { id: 'g-3', name: 'Age >= 18', level: 'Optional' },
    ],
  },
  {
    id: 'discount',
    name: 'Discount Rules',
    items: [
      { id: 'd-1', name: 'Loyalty tier discount', level: 'Optional' },
      { id: 'd-2', name: 'Volume discount', level: 'Optional' },
    ],
  },
  {
    id: 'approval',
    name: 'Approval Rules',
    items: [{ id: 'a-1', name: 'Manager approval > $10k', level: 'Required' }],
  },
];

const RulesSplitEditorPage = () => {
  const navigate = useNavigate();
  const [openGroups, setOpenGroups] = useState(new Set(['gating', 'discount']));
  const [selectedId, setSelectedId] = useState('g-1');

  const toggleGroup = (id) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectedRule = RULE_GROUPS.flatMap((g) => g.items).find(
    (r) => r.id === selectedId
  );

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

      <div className="flex h-full gap-4">
        {/* LEFT — category accordion ----------------------------------- */}
        <ObLayout.Root className="!basis-4/12">
          <ObLayout.TabGroup selectedIndex={0}>
            <ObLayout.TabList tabList={['RulesCategory']} />
            <ObLayout.TabPanels className="p-4">
              <div className="space-y-2">
                {RULE_GROUPS.map((group) => {
                  const isOpen = openGroups.has(group.id);
                  return (
                    <div
                      key={group.id}
                      className="overflow-hidden rounded-lg border border-gray-300 bg-white"
                    >
                      <ObButton
                        variant="custom"
                        className="flex w-full items-center gap-2 bg-gray-50 px-3 py-2 text-left text-sm font-semibold text-gray-800 hover:bg-gray-100"
                        onClick={() => toggleGroup(group.id)}
                      >
                        {isOpen ? (
                          <ChevronDownIcon className="h-4 w-4" />
                        ) : (
                          <ChevronRightIcon className="h-4 w-4" />
                        )}
                        <span className="flex-1">{group.name}</span>
                        <ObBadge variant="secondary" size="small">
                          {group.items.length}
                        </ObBadge>
                      </ObButton>
                      {isOpen && (
                        <ul className="divide-y divide-gray-100 p-1">
                          {group.items.map((item) => (
                            <li
                              key={item.id}
                              onClick={() => setSelectedId(item.id)}
                              className={cx(
                                'flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm transition-colors',
                                selectedId === item.id
                                  ? 'bg-primary/15 font-semibold text-primary'
                                  : 'text-gray-700 hover:bg-primary/5'
                              )}
                            >
                              <span>{item.name}</span>
                              <ObBadge
                                variant={
                                  item.level === 'Required'
                                    ? 'danger'
                                    : 'secondary'
                                }
                                size="small"
                              >
                                {item.level}
                              </ObBadge>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
                <ObButton variant="plainLink" className="w-full">
                  <PlusIcon className="h-4 w-4" /> Add category
                </ObButton>
              </div>
            </ObLayout.TabPanels>
          </ObLayout.TabGroup>
        </ObLayout.Root>

        {/* RIGHT — rule editor ----------------------------------------- */}
        <ObLayout.Root className="!basis-8/12">
          <ObLayout.TabGroup selectedIndex={0}>
            <ObLayout.TabList tabList={['ViewEdit']} />
            <ObLayout.TabPanels className="p-4">
              <div className="ob-spacing">
                <div className="section-header">
                  <div>
                    <h2 className="heading">
                      {selectedRule?.name ?? 'Select a rule'}
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Version 1.0.3 · last published 2 days ago
                    </p>
                  </div>
                  <ObButton variant="primary">
                    <PlusIcon className="h-4 w-4" /> Add condition
                  </ObButton>
                </div>

                {/* Stacked rule cards with OR separators */}
                <ObCard1 title="Condition 1">
                  <div className="space-y-2 p-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Field</span>
                      <span className="font-semibold text-gray-800">
                        Credit Score
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Operator</span>
                      <span className="font-semibold text-gray-800">
                        Greater than
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Value</span>
                      <span className="font-semibold text-gray-800">650</span>
                    </div>
                  </div>
                </ObCard1>

                <OrSeparator />

                <ObCard1 title="Condition 2">
                  <div className="space-y-2 p-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Field</span>
                      <span className="font-semibold text-gray-800">
                        Manual approval
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Operator</span>
                      <span className="font-semibold text-gray-800">
                        Equals
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Value</span>
                      <span className="font-semibold text-gray-800">
                        Approved
                      </span>
                    </div>
                  </div>
                </ObCard1>

                <div className="FooterSticky flex items-center justify-end gap-3 p-3">
                  <ObButton variant="neum">Discard</ObButton>
                  <ObButton variant="primary">Publish</ObButton>
                </div>
              </div>
            </ObLayout.TabPanels>
          </ObLayout.TabGroup>
        </ObLayout.Root>
      </div>
    </>
  );
};

const OrSeparator = () => (
  <div className="flex items-center gap-3">
    <div className="h-px flex-1 bg-gray-300" />
    <div className="rounded-full border-2 border-primary/40 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
      OR
    </div>
    <div className="h-px flex-1 bg-gray-300" />
  </div>
);

export default RulesSplitEditorPage;
