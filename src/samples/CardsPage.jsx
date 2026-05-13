import { useNavigate } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { ChevronLeftIcon } from '@heroicons/react/20/solid';

import { ObButton, ObCard1 } from '@/components';
import ObCard from '@/components/OBDS/Card/ObCard';
import { ObHoverCard } from '@/components/HoverCard/ObHoverCard';
import ObHoverCardItem from '@/components/HoverCard/HoverCardItem';
import ObLayout from '@/components/Layout/ObLayout';


const TITLE_TABS = ['Cards'];

/**
 * Card patterns available in pricing-studio.
 *
 * Every example below uses primitives / CSS classes that already exist in
 * `reactjs/pricing-studio`. Nothing new was added — open the demo, pick the
 * one that matches your Figma, copy the import + class names.
 */
const CardsPage = () => {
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
              <div>
                <h2 className="heading">Card patterns</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Every card style in pricing-studio — component primitives
                  and global SCSS classes. Pick the one that matches your
                  Figma; these are the only approved card containers.
                </p>
              </div>
            </div>

            {/* 1 — ObCard1 ------------------------------------------- */}
            <CardDemo
              title="1. ObCard1 — slate title tab (fieldset)"
              useIt="OBDS primitive. Signature slate-colored title tab jutting out of the top-left. Source: src/components/Card/ObCard1.jsx."
              importLine={`import { ObCard1 } from '@/components';`}
              doNot="Don't put padding on ObCard1 itself — wrap children in a padded div."
            >
              <ObCard1 title="Policy Details">
                <div className="p-5 text-sm text-gray-700">
                  Body content. Use any OBDS form fields, tables, or text —
                  `ObCard1` only provides the fieldset shell and the slate
                  title tab.
                </div>
              </ObCard1>
            </CardDemo>

            {/* 2 — ObCard compound ----------------------------------- */}
            <CardDemo
              title="2. ObCard — Root / Header / Body / Footer compound"
              useIt="OBDS deep-import primitive. Rounded white card with a subtle border + drop shadow. Slot areas for header, body, footer. Source: src/components/OBDS/Card/ObCard.jsx (uses .ob-card-medium + shadow-drop)."
              importLine={`import ObCard from '@/components/OBDS/Card/ObCard';`}
              doNot="Don't override the default shell — use className on Header/Body/Footer to style sections instead."
            >
              <ObCard.Root>
                <ObCard.Header className="priceplan-info-header">
                  <span className="font-semibold">Starter plan</span>
                  <span className="text-xs text-gray-600">$19 / month</span>
                </ObCard.Header>
                <ObCard.Body>
                  <div className="p-3 text-sm text-gray-700">
                    The `priceplan-info-header` utility (from
                    `components/OBDS/Card/card.scss`) gives the header a
                    tinted `bg-primary/10` band — pricing-studio uses it for
                    price plan summaries.
                  </div>
                </ObCard.Body>
                <ObCard.Footer className="border-t border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-end gap-2 p-2 text-sm">
                    <ObButton variant="neum" size="small">
                      Cancel
                    </ObButton>
                    <ObButton variant="primary" size="small">
                      Save
                    </ObButton>
                  </div>
                </ObCard.Footer>
              </ObCard.Root>
            </CardDemo>

            {/* 3 — fieldSet_style + fieldSet_legend ----------------- */}
            <CardDemo
              title="3. fieldSet_style — floating pill legend"
              useIt="Dense feature forms where the heading should float as a pill on the border. Global classes from src/index.scss."
              importLine={`// Global classes — no import.`}
              doNot="Don't combine with plain-card heading styles — pick one."
            >
              <fieldset className="fieldSet_style">
                <legend className="fieldSet_legend">Channel settings</legend>
                <div className="p-2 text-sm text-gray-700">
                  The legend pill sits on top of the border. The card body
                  has a tinted background (`bg-black-5`) and a stronger drop
                  shadow than the plain white variant.
                </div>
              </fieldset>
            </CardDemo>

            {/* 4 — Grants card -------------------------------------- */}
            <CardDemo
              title="4. grants-card — badge-tab + centered body"
              useIt="Promo / marketing / grants tiles. Slate badge at top-left, centered copy below. Global classes from src/index.scss: .grants-card / .grants-cardlogo / .grants-card-badge / .grants-card-body."
              importLine={`// Global classes — no import.`}
              doNot="Don't use this for data listings — it's designed for marketing copy."
            >
              <div className="grants-card max-w-sm">
                <div className="grants-cardlogo">
                  <div className="grants-card-badge">Grant</div>
                </div>
                <div className="grants-card-body">
                  <div className="text-base font-semibold text-gray-800">
                    Q4 Enterprise Grant
                  </div>
                  <p className="text-sm">
                    $10,000 available for partners who close three or more
                    enterprise deals this quarter.
                  </p>
                  <ObButton variant="primary">Apply now</ObButton>
                </div>
              </div>
            </CardDemo>

            {/* 5 — ObHoverCard -------------------------------------- */}
            <CardDemo
              title="5. ObHoverCard — hover-to-reveal floating card"
              useIt="Truncated text, user avatars, or any element that should reveal more detail on hover (radix under the hood). Source: src/components/HoverCard/ObHoverCard.jsx + HoverCardItem.jsx."
              importLine={`import ObHoverCard from '@/components/HoverCard/ObHoverCard';\nimport ObHoverCardItem from '@/components/HoverCard/HoverCardItem';`}
              doNot="Don't rely on hover alone for critical actions — mobile users can't reach it."
            >
              <div className="flex items-center gap-3">
                <ObHoverCard
                  buttonProps={{ variant: 'neum' }}
                  buttonChildren="Hover me"
                >
                  <ObHoverCardItem className="p-4" sideOffset={8}>
                    <div className="text-sm font-semibold">
                      Floating content
                    </div>
                    <p className="mt-1 text-xs">
                      The card uses `.ob-hovercard-content` — dark backdrop,
                      slide-fade animation on enter.
                    </p>
                  </ObHoverCardItem>
                </ObHoverCard>
                <span className="text-xs text-gray-500">
                  Hover the neum button to reveal the floating card.
                </span>
              </div>
            </CardDemo>
          </div>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>
  );
};

// ---------------------------------------------------------------------------

const CardDemo = ({ title, useIt, importLine, doNot, children }) => (
  <section className="space-y-3">
    <h3 className="heading text-sm font-semibold uppercase tracking-wide">
      {title}
    </h3>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>{children}</div>
      <aside className="space-y-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-3 text-xs text-gray-600">
        <div>
          <span className="font-semibold text-gray-800">Use when:</span>{' '}
          {useIt}
        </div>
        <div>
          <span className="font-semibold text-gray-800">Import:</span>
          <pre className="mt-1 whitespace-pre-wrap rounded bg-white px-2 py-1 font-mono text-[11px]">
            {importLine}
          </pre>
        </div>
        <div>
          <span className="font-semibold text-red-600">Don&apos;t:</span>{' '}
          {doNot}
        </div>
      </aside>
    </div>
  </section>
);

export default CardsPage;
