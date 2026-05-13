import { useState, useEffect } from 'react';
import { OBXCloseIcon } from '@/components/obIcons';
import { ObButton } from '@/components';

const CommonNeumToaster = ({
  message,
  title,
  children,
  isVisible,
  onClose,
  autoClose = 3000,
  position = 'top-right',
}) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        handleClose();
      }, autoClose);
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoClose]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 200);
  };

  if (!isVisible) return null;

  const getPositionClass = () => {
    const positionMap = {
      'top-right': 'fixed right-6 top-20',
      'top-left': 'fixed left-6 top-20',
      'top-center': 'fixed left-1/2 top-20 -translate-x-1/2',
      'bottom-right': 'fixed right-6 bottom-6',
      'bottom-left': 'fixed left-6 bottom-6',
      'bottom-center': 'fixed left-1/2 bottom-6 -translate-x-1/2',
    };
    return positionMap[position] || 'fixed right-6 top-20';
  };

  return (
    <div className={`${getPositionClass()} z-50 w-96`}>
      <div
        className={`rounded-lg border shadow-lg transition-all duration-200 ${
          isClosing
            ? 'translate-y-2 scale-95 opacity-0'
            : 'translate-y-0 scale-100 opacity-100'
        }`}
        style={{
          backgroundColor: 'rgba(239, 243, 246, 0.6)',
          backdropFilter: 'blur(15px)',
          WebkitBackdropFilter: 'blur(15px)',
        }}
      >
        <div className="p-0">
          <div className="mb-2 flex items-center justify-between p-4 pb-2">
            <div>
              {title && <h3 className="text-sm font-semibold">{title}</h3>}
            </div>
            <ObButton
              size="sm"
              className="h-6 w-6 !rounded-full p-0"
              variant="neum"
              onClick={handleClose}
            >
              <OBXCloseIcon className="h-4 w-4 flex-shrink-0 text-black" />
            </ObButton>
          </div>

          <div className="px-4 pb-4">
            {message && <p className="text-sm">{message}</p>}
            {children && <div className="mt-2">{children}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonNeumToaster;
