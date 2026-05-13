import { Dialog, Transition } from '@headlessui/react';
import { cva, cx } from 'class-variance-authority';
import { Fragment } from 'react';
import { FormattedMessage } from 'react-intl';
import { useOpenState } from '../../CustomHooks';
import ObAlert from '../Alert/ObAlert';
import ObButton from '../Button/ObButton';
import CommonStateButton from '../core/CommonStateButton';
import './modal.scss';

const ObModal = ({
  ButtonComponent = CommonStateButton,
  show,
  controlState,
  title,
  isWarning = false,
  children,
  buttonProps = {},
  buttonChildren,
  isDefaultButton = false,
  isFooter,
  isClose,
  isSubmit,
  submitButtonProps = {},
  closeButtonProps = {},
  titleStyle,
  isBackgroundClick,
  bodyStyle,
  footerStyle,
  isCloseIcon,
  submitButtonChildren,
  closeButtonChildren,
  customModalSize,
  panelClassName,
  onClickSubmit,
  isLoading,
  position,
  size,
  onClose,
  footerChildren,
  innerFooterStyle,
  wrapperClassName,
  closeIconStyle,
  errorMessage,
  clearErrorMessage,
}) => {
  const modal = cva(['flex'], {
    variants: {
      position: {
        'top-left': ['ob-modal-top-left'],
        'top-right': ['ob-modal-top-right'],
        'top-center': ['ob-modal-top-center'],
        'center-left': ['ob-modal-center-left'],
        'center-right': ['ob-modal-center-right'],
        center: ['ob-modal-center'],
        'bottom-left': ['ob-modal-bottom-left'],
        'bottom-right': ['ob-modal-bottom-right'],
        'bottom-center': ['ob-modal-bottom-center'],
      },
    },
  });
  const modalSizes = cva(['w-full'], {
    variants: {
      size: {
        sm: ['max-w-sm'],
        md: ['max-w-xl'],
        '2x': ['max-w-2xl'],
        lg: ['max-w-3xl'],
        xl: ['max-w-4xl'],
        xxl: ['max-w-6xl'],
        full: ['max-w-full'],
        custom: [customModalSize],
      },
    },
  });

  const openControls = controlState ?? useOpenState(show ?? false);

  return (
    <Fragment>
      {isDefaultButton && (
        <ButtonComponent openControls={openControls} {...buttonProps}>
          {buttonChildren}
        </ButtonComponent>
      )}

      <Transition show={show ?? openControls.isOpen} as={Fragment}>
        <Dialog
          as="div"
          className={cx('ob-modal', wrapperClassName)}
          onClose={() => {
            if (isBackgroundClick) {
              clearErrorMessage?.();
              openControls.handleClose();
              onClose && onClose();
            }
          }}
        >
          <div className="ob-dialog-overlay">
            <div className="overlay-pattern">
              <div className="vlines-pattern" />
            </div>
          </div>
          <div className="ob-modal-body">
            <div
              className={cx('ob-modal-content', modal({ position: position }))}
            >
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              >
                <Dialog.Panel
                  id="ob-popup-panel"
                  className={cx(
                    `ob-dialog-pannel ${
                      isWarning ? 'warning-bar' : 'title-bar'
                    }`,
                    modalSizes({ size: size }),
                    panelClassName
                  )}
                >
                  {title && (
                    <Dialog.Title
                      as="h3"
                      className={cx(
                        `${
                          isWarning
                            ? 'ob-warning-modal-title'
                            : 'ob-modal-title'
                        }`,

                        titleStyle ?? ''
                      )}
                    >
                      {title}
                    </Dialog.Title>
                  )}
                  {isCloseIcon && (
                    <div
                      className={cx('ob-modal-icon', closeIconStyle)}
                      onClick={() => {
                        clearErrorMessage?.();
                        openControls.handleClose();
                        onClose && onClose();
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="h-6 w-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                  )}
                  <div
                    className={cx(
                      'flex-1 overflow-auto bg-surface-primary p-6 text-gray-800',
                      bodyStyle ?? '',
                      !isFooter ? '' : 'mb-16'
                    )}
                  >
                    {errorMessage && (
                      <ObAlert
                        variant={'danger'}
                        show={errorMessage}
                        title={errorMessage}
                        onClose={clearErrorMessage}
                        className="mx-2 mt-2"
                      />
                    )}
                    {children}
                  </div>

                  {isFooter && (
                    <div
                      id="ob-popup-footer"
                      className={cx('ob-modal-footer', footerStyle ?? '')}
                    >
                      {footerChildren && footerChildren}
                      <div
                        className={cx('innerfooter', innerFooterStyle ?? '')}
                      >
                        {isClose && (
                          <ObButton
                            {...closeButtonProps}
                            variant="neum"
                            onClick={() => {
                              clearErrorMessage?.();
                              openControls.handleClose();
                              onClose && onClose();
                            }}
                          >
                            {closeButtonChildren ?? (
                              <FormattedMessage id="_cancel_" />
                            )}
                          </ObButton>
                        )}
                        {isSubmit && (
                          <ObButton
                            className="whitespace-nowrap"
                            variant="primary"
                            {...submitButtonProps}
                            onClick={(e) => {
                              onClickSubmit &&
                                onClickSubmit(openControls.handleClose, e);
                            }}
                            isLoading={isLoading}
                          >
                            {submitButtonChildren ?? (
                              <FormattedMessage id="_Submit_" />
                            )}
                          </ObButton>
                        )}
                      </div>
                    </div>
                  )}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </Fragment>
  );
};
ObModal.defaultProps = {
  position: 'center',
  size: 'md',
  isFooter: true,
  isClose: true,
  isSubmit: true,
  isCloseIcon: true,
  isBackgroundClick: true,
  isCloseOnSubmit: false,
  isDefaultButton: false,
  isWarning: false,
};
export default ObModal;
