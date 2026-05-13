import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';

import ObSpinner from '@/components/Spinner/ObSpinner';

const SamplesHome = lazy(() => import('./SamplesHome'));
const ListingPage = lazy(() => import('./ListingPage'));
const ListingWithTabsPage = lazy(() => import('./ListingWithTabsPage'));
const ListingCardPage = lazy(() => import('./ListingCardPage'));
const FormPage = lazy(() => import('./FormPage'));
const TabbedFormPage = lazy(() => import('./TabbedFormPage'));
const GalleryPage = lazy(() => import('./GalleryPage'));
const CardsPage = lazy(() => import('./CardsPage'));
const SplitPaneLayoutPage = lazy(() => import('./SplitPaneLayoutPage'));
const RulesSplitEditorPage = lazy(() => import('./RulesSplitEditorPage'));
const OverlayChildLayoutPage = lazy(() => import('./OverlayChildLayoutPage'));

/**
 * Sub-router for the `/samples/*` showcase pages.
 *
 * Feature pages derived from real Figma designs live OUTSIDE this folder
 * (see `src/pages/SettlementPolicy/*` + `src/Routes/SettlementPolicy/*`)
 * so they follow the same structure pricing-studio uses. This sub-router
 * only hosts generic pattern references.
 */
const SamplesRouting = () => (
  <Suspense
    fallback={
      <div className="flex h-40 items-center justify-center">
        <ObSpinner />
      </div>
    }
  >
    <Routes>
      <Route index element={<SamplesHome />} />
      <Route path="listing" element={<ListingPage />} />
      <Route path="listing-with-tabs" element={<ListingWithTabsPage />} />
      <Route path="listing-card" element={<ListingCardPage />} />
      <Route path="form" element={<FormPage />} />
      <Route path="tabbed-form" element={<TabbedFormPage />} />
      <Route path="gallery" element={<GalleryPage />} />
      <Route path="cards" element={<CardsPage />} />
      <Route path="split-pane-layout" element={<SplitPaneLayoutPage />} />
      <Route path="rules-split-editor" element={<RulesSplitEditorPage />} />
      <Route path="overlay-child-layout" element={<OverlayChildLayoutPage />} />
    </Routes>
  </Suspense>
);

export default SamplesRouting;
