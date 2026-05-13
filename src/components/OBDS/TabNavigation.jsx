import { ObButton } from '@/components';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid';
import Tippy from '@tippyjs/react';
import { useEffect } from 'react';
import { FormattedMessage } from 'react-intl';

/**
 * Prev/Next navigation for a linear tab/step flow.
 *
 * Pass `tabArray` (the ordered list of step names), `selectedPath` (the
 * currently active name), and `onChange` (called with `{ index, current,
 * previousPath | nextPath }`). Scrolls the window to the top on every step
 * change so long forms don't strand the user mid-page.
 */
const TabNavigation = ({ tabArray, selectedPath, onChange }) => {
  const pathIndex = tabArray.findIndex((data) => data === selectedPath);
  const currentPath = tabArray.find((data) => data === selectedPath);
  const nextPath = tabArray.find((data, index) => index === pathIndex + 1);
  const previousPath = tabArray.find((data, index) => index === pathIndex - 1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  if (!tabArray?.length || tabArray.length <= 1) return null;

  return (
    <div className="flex items-center gap-3">
      <Tippy
        content={previousPath && <FormattedMessage id={`_${previousPath}_`} />}
        trigger="mouseenter"
        disabled={pathIndex <= 0}
      >
        <ObButton
          variant="neum"
          disabled={pathIndex <= 0}
          onClick={() =>
            onChange({
              index: pathIndex - 1,
              current: currentPath,
              previousPath,
            })
          }
        >
          <ChevronLeftIcon /> <FormattedMessage id="_Previous_" />
        </ObButton>
      </Tippy>
      <Tippy
        content={nextPath && <FormattedMessage id={`_${nextPath}_`} />}
        trigger="mouseenter"
        disabled={pathIndex === tabArray.length - 1}
      >
        <ObButton
          variant="neum"
          disabled={pathIndex === tabArray.length - 1}
          onClick={() =>
            onChange({
              index: pathIndex + 1,
              current: currentPath,
              nextPath,
            })
          }
        >
          <FormattedMessage id="_Next_" />
          <ChevronRightIcon />
        </ObButton>
      </Tippy>
    </div>
  );
};

export default TabNavigation;
