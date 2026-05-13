import * as Toast from '@radix-ui/react-toast';
import { useEffect, useRef } from 'react';
import '../InlineToaster/_inlineToaster.scss';

const ObInlineToaster = ({ inlineToaster, setInlineToaster }) => {
  const timerRef = useRef(0);

  useEffect(() => {
    setTimeout(() => {
      setInlineToaster((prev) => prev.filter((data, index) => index !== 0));
    }, 3000);
    return () => clearTimeout(timerRef.current);
  }, [timerRef.current]);

  return (
    <>
      <Toast.Provider swipeDirection="right">
        {inlineToaster?.map((toast, index) => (
          <Toast.Root
            key={index + 1}
            className={`ob-toast-root`}
            open={toast?.open}
            onOpenChange={(bool) =>
              setInlineToaster((prev) =>
                prev.map((inlineToast, inlineToastIndex) => {
                  return inlineToastIndex === index
                    ? {
                        ...inlineToast,
                        open: bool,
                      }
                    : inlineToast;
                })
              )
            }
            type="foreground"
          >
            <Toast.Title className="ob-toast-title">
              <span>{toast?.title}</span>
              <span className="ml-1">{toast?.data}</span>
            </Toast.Title>
            {toast?.description && (
              <Toast.Description asChild>
                <p className="ob-toast-description">{toast?.description}</p>
              </Toast.Description>
            )}
            <Toast.Close aria-label="Close">
              <span aria-hidden>x</span>
            </Toast.Close>
          </Toast.Root>
        ))}

        <Toast.Viewport className={`ob-toast-viewport`} />
      </Toast.Provider>
    </>
  );
};

export default ObInlineToaster;
