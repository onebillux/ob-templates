import { Link } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';

import ObLayout from '@/components/Layout/ObLayout';


const TITLE_TABS = ['Samples'];

const LISTING_SAMPLES = [
  {
    path: '/samples/listing',
    title: 'Listing page (single-pill shell)',
    description:
      '`ObLayout.Root` + single-pill `TabList` + section-header + search + filter selects + `Table` with pagination footer + row actions + empty state + `DeleteConfirmationModal`.',
  },
  {
    path: '/samples/listing-with-tabs',
    title: 'Listing with main + sub tabs',
    description:
      'The heavier Products/Bundles pattern from pricing-studio: main `TabList` (type) on the branding strip + `SubTabList` (status) with result count + right-aligned filter row and CTA, then the `Table` body.',
  },
  {
    path: '/samples/listing-card',
    title: 'Listing in enclosed card (Table1)',
    description:
      'Same `ObLayout.Root` shell; the table is swapped for `Table1` inside `ObCard1`. Use when the design shows a rounded, bordered, card-enclosed grid.',
  },
];

const FORM_SAMPLES = [
  {
    path: '/samples/form',
    title: 'Create / update form',
    description:
      '`ObLayout.Root` single-pill shell + Formik + Yup + every OBDS input primitive + sticky `.FooterSticky` with Cancel / Save.',
  },
  {
    path: '/samples/tabbed-form',
    title: 'Tabbed wizard form',
    description:
      '`ObLayout.TabList` with per-step labels + error dots via the `errors` prop, single Formik state spanning all `TabPanel`s, Back / Next / Save in a sticky footer.',
  },
];

const LAYOUT_SAMPLES = [
  {
    path: '/samples/split-pane-layout',
    title: 'Split-pane (left nav + content)',
    description:
      '`Layout pageLeftNav={...}` wrapper with a left category list and a right `ObLayout.Root` detail panel. Responsive: left panel collapses on mobile behind a hamburger toggle.',
  },
  {
    path: '/samples/rules-split-editor',
    title: 'Rules split editor',
    description:
      'Two side-by-side `ObLayout.Root`s — left accordion of rule groups, right editor with stacked `ObCard1`s and OR separators. Pattern used by pricing-studio Rules pages.',
  },
  {
    path: '/samples/overlay-child-layout',
    title: 'Overlay child (drawer + modal)',
    description:
      'Listing where "View" opens an `ObSlider` drawer and "Create" opens an `ObModal` — secondary actions stay on top of the parent list instead of navigating away.',
  },
  {
    path: '/samples/cards',
    title: 'Card patterns',
    description:
      'Every card container that exists in pricing-studio — `ObCard1` slate-tab primitive, `ObCard` Root/Header/Body/Footer compound, `fieldSet_style` + legend pill, `grants-card` promo tile, `ObHoverCard` hover-to-reveal. Each with a "use when / import / don\'t" aside.',
  },
];

const OTHER_SAMPLES = [
  {
    path: '/samples/gallery',
    title: 'Component gallery',
    description:
      'Every primitive at a glance, inside the same page shell — buttons, badges, alerts, inputs, toggles, modal, slider, dropdown, tooltip, card, spinner.',
  },
];

const SamplesHome = () => {
  return (
    <ObLayout.Root className="relative">
      <ObLayout.TabGroup selectedIndex={0}>
        <ObLayout.TabList tabList={TITLE_TABS} />

        <ObLayout.TabPanels className="p-4">
          <div className="ob-spacing">
            <div className="section-header">
              <div>
                <h2 className="heading">
                  <FormattedMessage
                    id="_Samples_"
                    defaultMessage="OBDS sample pages"
                  />
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  End-to-end worked examples for the OBDS component library.
                  Each page is self-contained — open the source, copy what
                  you need, adapt to your feature. Patterns mirror the docs
                  in{' '}
                  <code className="rounded bg-gray-200 px-1">
                    component-docs/patterns/
                  </code>
                  .
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  Looking for the Figma-derived pages? Open{' '}
                  <strong>Figma</strong> in the left nav — Commission Policy
                  and Create Settlement Policy live under their own feature
                  folder (
                  <code className="rounded bg-gray-200 px-1">
                    src/pages/SettlementPolicy/
                  </code>
                  ) and route family (
                  <code className="rounded bg-gray-200 px-1">
                    /ops/pricing/settlement/*
                  </code>
                  ), mirroring pricing-studio&apos;s structure.
                </p>
              </div>
            </div>

            <SampleGroup heading="Listing patterns" samples={LISTING_SAMPLES} />
            <SampleGroup heading="Form patterns" samples={FORM_SAMPLES} />
            <SampleGroup heading="Layout patterns" samples={LAYOUT_SAMPLES} />
            <SampleGroup heading="Reference" samples={OTHER_SAMPLES} />
          </div>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>
  );
};

const SampleGroup = ({ heading, samples }) => (
  <section className="space-y-3">
    <h3 className="heading border-b border-gray-200 pb-1 text-sm uppercase tracking-wide">
      {heading}
    </h3>
    <ul className="grid gap-4 md:grid-cols-2">
      {samples.map((s) => (
        <li key={s.path}>
          <Link
            to={s.path}
            className="block rounded-xl border border-gray-300 bg-white p-4 shadow-sm transition hover:border-primary hover:shadow-md"
          >
            <div className="mb-1 font-display text-base font-semibold text-primary brightness-[.4]">
              {s.title}
            </div>
            <div className="text-sm text-gray-600">{s.description}</div>
            <div className="mt-2 text-xs text-gray-400">
              <code>{s.path}</code>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default SamplesHome;
