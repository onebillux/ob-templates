import { useEffect } from 'react';

const useOnClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (
        !ref.current ||
        ref.current.contains(event.target) ||
        (typeof event.target.parentNode?.parentNode?.className !== 'object' &&
          event.target.parentNode?.parentNode?.className?.includes('flatpickr'))
      ) {
        return;
      }
      handler(event);
    };
    document.addEventListener('mousedown', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
    };
  }, [handler, ref]);
};

export default useOnClickOutside;
