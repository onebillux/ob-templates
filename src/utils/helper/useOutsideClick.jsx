import { useEffect } from 'react';

const useClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (
        event &&
        (!ref?.current ||
          ref?.current?.contains(event?.target) ||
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

export default useClickOutside;
