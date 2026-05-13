import { lazy, useContext } from 'react';
import { Helmet } from 'react-helmet';
import { useIntl } from 'react-intl';

import { useEvent } from './CustomHooks';
import { OperationContext } from './DataStore/Context';
import SessionExpiryManager from './components/SessionExpiry/SessionExpiryManager';

const Loader = lazy(() => import('./components/Loader/Loader'));
const Footer = lazy(() => import('./components/Footer'));
const RootRouting = lazy(() => import('./Routes/RootRouting'));
const MainNav = lazy(() => import('./components/Layout/LeftNav'));
const Header = lazy(() => import('./components/Header'));

/**
 * Top-level app shell.
 *
 * Composition (top-to-bottom, left-to-right):
 *   <main> flex row
 *     └ <MainNav />               fixed left rail
 *     └ <section main-content-panel>
 *         ├ <Header />            top app bar
 *         ├ <section #content-section>
 *         │   └ <RootRouting />   feature routes render here
 *         └ <Footer />
 *
 * Feature stores (e.g. a ProductStore) should be mounted either here (wrapping
 * RootRouting) or scoped to their own feature routes. The starter does not
 * mount any feature store by default.
 */
function App() {
  const { userOperation, setUserOperation, opsToBSSLoading } =
    useContext(OperationContext);
  const intl = useIntl();

  useEvent((e) => {
    if (document.activeElement !== document.body) return;

    // `f` — toggle fullscreen mode for the content panel.
    if (
      e.key === 'f' &&
      !e.altKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.metaKey
    ) {
      setUserOperation((prev) => ({
        ...prev,
        isNormalScreenView: !prev.isNormalScreenView,
      }));
      if (userOperation.isNormalScreenView) {
        document.documentElement?.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    }

    // Escape — always return to the normal (non-fullscreen) view.
    if (e.key === 'Escape') {
      setUserOperation((prev) => ({ ...prev, isNormalScreenView: true }));
    }
  }, 'keydown');

  if (opsToBSSLoading) return <Loader />;

  return (
    <main id="main" className="flex min-h-screen gap-2 bg-surface-primary">
      <SessionExpiryManager />
      <MainNav />
      <Helmet>
        <title>
          {intl.formatMessage({
            id: '_AppName_',
            defaultMessage: 'OneBill Shell Starter',
          })}
        </title>
      </Helmet>
      <section id="main-content-panel" className="main-content-panel">
        <Header />
        <section
          id="content-section"
          className="main-container rounded-l-xl border border-r-0 border-gray-300 bg-primary/5 p-6"
        >
          <RootRouting />
        </section>
        <Footer />
      </section>
    </main>
  );
}

export default App;
