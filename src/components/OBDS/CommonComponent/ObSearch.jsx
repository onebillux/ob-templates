import { OBSearchIcon } from '@/components/obIcons';
import { useEvent } from '@/CustomHooks';
import { XMarkIcon } from '@heroicons/react/20/solid';
import { forwardRef, useRef } from 'react';
import ObInput from '../Input/ObInput';

const Search = (
  { searchString, setSearchString, controlState, slashNotRequired, ...rest },
  ref
) => {
  const searchRef = useRef();

  useEvent((event) => {
    if (ref) {
      searchRef.current = ref.current;
    }

    if (controlState) {
      if (controlState.isOpen)
        if (event.key === '/') {
          document.activeElement !== searchRef.current &&
            event.preventDefault();
          searchRef?.current && searchRef.current.focus();
        } else if (event.key === 'Escape') {
          setSearchString('');
        }
    } else {
      if (document.activeElement === document.body) {
        if (
          event.key === '/' &&
          !event.altKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.metaKey
        ) {
          document.activeElement !== searchRef?.current &&
            event.preventDefault();
          searchRef?.current && searchRef.current.focus();
        } else if (event.key === 'Escape') {
          setSearchString('');
        }
      }
    }
  }, 'keydown');

  return (
    <ObInput
      prefixElement={
        <OBSearchIcon
          className="h-6 w-5 cursor-pointer"
          stroke={'stroke-gray-500'}
          fill={'none'}
        />
      }
      ref={ref || searchRef}
      value={searchString}
      onChange={(e) => setSearchString(e.target.value)}
      suffixElement={
        searchString ? (
          <button
            className="flex items-center text-red-400 hover:text-red-600"
            onClick={() => setSearchString('')}
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        ) : !slashNotRequired ? (
          <div className="inline-flex items-center rounded bg-gray-200 px-2 py-1.5 font-sans text-xs text-gray-400">
            /
          </div>
        ) : null
      }
      {...rest}
    />
  );
};
const ObSearch = forwardRef(Search);
export default ObSearch;
