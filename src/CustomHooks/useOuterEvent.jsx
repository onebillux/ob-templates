import { useEffect } from 'react';

const useOuterEvent = (
  containerRef,
  onOuterEvent,
  triggerOnOuterClick,
  triggerOnEsc,
  triggerOnOuterFocus,
  triggerOnOuterScroll,
  triggerOnWindowResize
) => {
  const containerEl = containerRef.current;
  useEffect(() => {
    const handleOuterActions = (e) => {
      onOuterEvent(e);
    };

    const handleOutsideClick = (e) => {
      //   const containerEl = containerRef.current
      const isDescendantOfRoot =
        e.target && containerEl && containerEl.contains(e.target);

      if (!isDescendantOfRoot) {
        onOuterEvent(e);
      }
    };

    const handleEscKeydown = (e) => {
      if (e.key === 'Escape') {
        onOuterEvent(e);
      }
    };

    const handleFocus = (e) => {
      if (!document || !window) {
        return;
      }
      //   const containerEl = containerRef.current

      const isDescendantOfRoot =
        !!document.activeElement &&
        containerEl &&
        containerEl.contains(document.activeElement);

      if (!!document.activeElement && !isDescendantOfRoot) {
        onOuterEvent(e);
      }
    };

    if (triggerOnOuterFocus) {
      document.body.addEventListener('focus', handleFocus, true);
    }
    if (triggerOnOuterClick) {
      document.body.addEventListener('click', handleOutsideClick, true);
    }
    if (triggerOnEsc) {
      document.addEventListener('keydown', handleEscKeydown, true);
    }
    if (triggerOnOuterScroll) {
      window.addEventListener('scroll', handleOuterActions, true);
    }
    if (triggerOnWindowResize) {
      window.addEventListener('resize', handleOuterActions, true);
    }

    return () => {
      //   if (!document || !window) {
      //     // SSR
      //     return
      //   }
      document.body.removeEventListener('focus', handleFocus, true);
      document.body.removeEventListener('click', handleOutsideClick, true);
      document.removeEventListener('keydown', handleEscKeydown, true);
      window.removeEventListener('scroll', handleOuterActions, true);
      window.removeEventListener('resize', handleOuterActions, true);
    };
  }, [
    containerRef,
    onOuterEvent,
    triggerOnOuterClick,
    triggerOnOuterFocus,
    triggerOnOuterScroll,
    triggerOnWindowResize,
    triggerOnEsc,
    containerEl,
  ]);
};

export default useOuterEvent;
