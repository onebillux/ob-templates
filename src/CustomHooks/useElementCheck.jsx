import { useEffect } from 'react';

const useElementCheck = (children, parentId, id, sibling) => {
  useEffect(() => {
    const element = document.getElementById(id);
    const parentElement = document.getElementById(parentId);
    const isParent = element?.parentElement === parentElement;
    if (children) {
      if (element && parentElement && !isParent) {
        throw new Error('Parent Element is invalid');
      }
      if (sibling === 'next') {
        if (element?.nextSibling ?? false) {
          throw new Error('Invalid Syntax');
        }
      } else if (sibling === 'previous' || sibling === 'prev') {
        if (element?.previousSibling ?? false) {
          throw new Error('Invalid Syntax');
        }
      }
    }
  }, [children, id, parentId, sibling]);
};

export default useElementCheck;
