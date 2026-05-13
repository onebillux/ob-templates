import { useEffect } from 'react';

const useEvent = (handler, eventType, element) => {
  const el = element ?? window;

  useEffect(() => {
    const listener = (event) => {
      handler(event);
    };
    el.addEventListener(eventType, listener);
    return () => {
      el.removeEventListener(eventType, listener);
    };
  }, [el, element, eventType, handler]);
};

export default useEvent;
