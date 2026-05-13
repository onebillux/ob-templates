import { cva, cx } from 'class-variance-authority';
import { memo, useEffect, useState } from 'react';
import './alert.css';

export const ObAlert = ({
  variant,
  title,
  icon,
  className,
  alertClassName,
  description,
  show,
  isCloseIcon,
  isIcon,
  onClose,
}) => {
  const [showAlert, setShowAlert] = useState(show ?? false);
  useEffect(() => {
    setShowAlert(show);
  }, [show]);

  const alert = cva(['obds-alert'], {
    variants: {
      variant: {
        info: ['primary-alert'],
        success: ['success-alert'],
        danger: ['red-alert'],
        warning: ['warning-alert'],
        custom: [''],
      },
    },
  });
  return (
    showAlert && (
      <div className={cx(className)}>
        <div
          role="alert"
          className={cx(alert({ variant: variant }), alertClassName)}
        >
          {isIcon && (
            <div className="obds-alert-left-icon">
              {variant === 'info' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  height={25}
                  width={25}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                  />
                </svg>
              ) : variant === 'success' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  height={25}
                  width={25}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              ) : variant === 'danger' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  height={25}
                  width={25}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              ) : variant === 'warning' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  height={25}
                  width={25}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                  />
                </svg>
              ) : (
                icon
              )}
            </div>
          )}
          <div className="obds-alert-content break-words">
            {title && <div>{title}</div>}
            {description && <p className="helptext">{description}</p>}
          </div>
          {isCloseIcon && (
            <div
              className="close"
              onClick={(e) => {
                setShowAlert(false);
                onClose && onClose(e);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                height={20}
                width={20}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    )
  );
};
ObAlert.defaultProps = {
  isCloseIcon: true,
  isIcon: true,
  variant: 'info',
  title: 'Please provide your title here',
  onClose: () => {
    console.warn('perform your operation on close');
  },
};
export default memo(ObAlert);
