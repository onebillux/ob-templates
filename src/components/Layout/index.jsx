import useOuterEvent from '@/CustomHooks/useOuterEvent';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/20/solid';
import Tippy from '@tippyjs/react';
import { cx } from 'class-variance-authority';
import { useRef, useState } from 'react';
import { ObButton } from '..';

/**
 * Left-nav + content split wrapper.
 *
 * Use this as a BODY container inside a feature page (do NOT mount it as the
 * page root — the shell already renders `#content-section`). When given
 * `pageLeftNav`, it renders a two-column layout with a collapsing left panel
 * on mobile (hamburger toggle) and both panels visible side-by-side on `lg+`.
 *
 * Pattern references:
 *   - Rules split editor: `pricing-studio/src/pricing/pages/Rules/RulesMain.jsx`
 *   - Product create shell: `pricing-studio/src/pricing/pages/Products/Create/CreateProductMain.jsx`
 */
export default function Layout({
  children,
  pageLeftNav,
  className,
  leftNavClassName,
}) {
  const [state, setState] = useState({ showPanel: false });
  const ref = useRef();
  useOuterEvent(
    ref,
    () => {
      setState((prev) => ({ ...prev, showPanel: false }));
    },
    true,
    true
  );
  return (
    <section className={cx('relative flex h-full w-full flex-1 gap-5', className)}>
      {pageLeftNav && (
        <ObButton
          variant="primary"
          onClick={() => setState((prev) => ({ ...prev, showPanel: true }))}
          className="absolute left-2 top-1.5 z-10 block bg-surface-primary lg:!hidden"
        >
          <Tippy content="Open panel">
            <Bars3Icon className="h-5 w-5" />
          </Tippy>
        </ObButton>
      )}
      {pageLeftNav && (
        <nav
          className={cx(
            'left-nav-card',
            state.showPanel ? 'block' : 'hidden lg:block',
            leftNavClassName
          )}
          ref={ref}
          tabIndex={-1}
        >
          {state.showPanel ? (
            <div className="absolute -right-3 -top-3 z-10 lg:hidden">
              <ObButton
                variant="custom"
                className="close-left-nav inline-flex items-center justify-center rounded-full bg-red-50 p-1.5 hover:text-red-500"
                onClick={() =>
                  setState((prev) => ({ ...prev, showPanel: false }))
                }
              >
                <XMarkIcon className="h-5 w-5" />
              </ObButton>
            </div>
          ) : null}
          {pageLeftNav}
        </nav>
      )}
      {children}
    </section>
  );
}
