import { useEffect, useState } from 'react';

function useKeyPress(targetKey, onKeyPressed) {
  // State for keeping track of whether key is pressed
  const [keyPressed, setKeyPressed] = useState(false);

  // Add event listeners
  useEffect(() => {
    function downHandler(event) {
      if (event.key === targetKey) {
        setKeyPressed(true);
        onKeyPressed?.(event);
      }
    }

    function upHandler({ key }) {
      if (key === targetKey) {
        setKeyPressed(false);
      }
    }

    window.addEventListener('keydown', downHandler);
    window.addEventListener('keyup', upHandler);

    // Remove event listeners on cleanup
    return () => {
      window.removeEventListener('keydown', downHandler);
      window.removeEventListener('keyup', upHandler);
    };
  }, [onKeyPressed, targetKey]); // Only re-run if targetKey changes

  return keyPressed;
}
export default useKeyPress;
