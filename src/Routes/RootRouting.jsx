import { lazy, memo, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { FormattedMessage } from 'react-intl';
import { Link } from 'react-router-dom';

import AccessDenied from '@/components/404Page/AccessDenied';
import ObSpinner from '@/components/Spinner/ObSpinner';

const SamplesRouting = lazy(() => import('@/samples/SamplesRouting'));
const SettlementPolicyRouting = lazy(
  () => import('@/Routes/SettlementPolicy/SettlementPolicyRouting')
);

/**
 * Application routing root.
 *
 * Add your feature routes below. The structure mirrors pricing-studio — each
 * feature module gets a lazy-loaded routing component mounted at its own path.
 *
 * Example:
 *   const FeatureRouting = lazy(() => import('./MyFeature/MyFeatureRouting'));
 *   <Route
 *     path="ops/pricing/myFeature/*"
 *     element={
 *       <Suspense fallback={<ObSpinner />}>
 *         <FeatureRouting />
 *       </Suspense>
 *     }
 *   />
 */
const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="samples/*"
        element={
          <Suspense fallback={<ObSpinner />}>
            <SamplesRouting />
          </Suspense>
        }
      />
      <Route
        path="ops/pricing/settlement/*"
        element={
          <Suspense fallback={<ObSpinner />}>
            <SettlementPolicyRouting />
          </Suspense>
        }
      />
      {/* TODO: add your feature routes here */}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

const Home = () => (
  <div className="flex h-full flex-col items-center justify-center gap-4 rounded-xl border border-gray-300 bg-white/60 p-10 shadow-sm">
    <h1 className="font-display text-2xl text-primary brightness-[.4]">
      <FormattedMessage
        id="_WelcomeHeading_"
        defaultMessage="OneBill Shell Starter"
      />
    </h1>
    <p className="max-w-xl text-center text-sm text-gray-600">
      <FormattedMessage
        id="_WelcomeBody_"
        defaultMessage="The shell is ready. Add routes in src/Routes/RootRouting.jsx, add side-menu items in src/components/Layout/useSideMenuData.jsx, and start building. See component-docs/ for the OBDS component reference."
      />
    </p>
    <Link
      to="/samples"
      className="rounded-md bg-primary px-4 py-2 text-sm text-white shadow hover:brightness-110"
    >
      Explore sample pages →
    </Link>
  </div>
);

const PageNotFound = () => (
  <div className="flex h-full justify-center rounded-xl border border-gray-300 bg-white/60 shadow-sm">
    <div className="mt-24 flex w-full items-center justify-center">
      <div className="text-center">
        <div className="mb-4 font-display text-5xl font-extrabold text-gray-700">
          404 —{' '}
          <FormattedMessage
            id="_PageNotFound_"
            defaultMessage="Page not found"
          />
        </div>
        <p className="text-lg text-gray-500">
          <FormattedMessage
            id="_PageNotFoundPage_"
            defaultMessage="The page you were looking for doesn't exist."
          />
        </p>
      </div>
    </div>
  </div>
);

export { AccessDenied };

const RootRouting = memo(Routing);
export default RootRouting;
