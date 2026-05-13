import { Dialog, Transition } from '@headlessui/react';
import { cva, cx } from 'class-variance-authority';
import { Fragment } from 'react';
import { useOpenState } from '../../CustomHooks';
import CommonStateButton from '../core/CommonStateButton';
import { OBXCloseIcon } from '../obIcons';
// import './slider.scss'
const ObSlider = ({
  ButtonComponent = CommonStateButton,
  controlState,
  buttonChildren,
  sliderStyle,
  position = 'right',
  buttonProps = {},
  title,
  isCloseButton = true,
  isDefaultButton = false,
  className,
  children,
  closeButtonStyle,
  sliderInnerDivStyle,
  isBackgroundClick = true,
  titleStyle,
  bodyStyle,
  footerChildren,
  footerStyle,
  show,
  onClose,
  size = 'md',
  ...rest
}) => {
  const sliderWidth = cva([], {
    variants: {
      size: {
        sm: ['max-w-sm'],
        md: ['max-w-xl'],
        lg: ['max-w-3xl'],
        full: ['max-w-full'],
        custom: [className],
      },
    },
  });
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const openControls = controlState ?? useOpenState(show ?? false);

  return (
    <Fragment>
      {isDefaultButton && (
        <div>
          <ButtonComponent openControls={openControls} {...buttonProps}>
            {buttonChildren}
          </ButtonComponent>
        </div>
      )}

      <Transition show={show ?? openControls.isOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-20 overflow-hidden"
          onClose={() => {
            if (isBackgroundClick) {
              openControls.handleClose();
              onClose && onClose();
            }
          }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <Transition.Child
              as={Fragment}
              enter="ease-in-out duration-500"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in-out duration-500"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="ob-dialog-overlay">
                <div className="overlay-pattern">
                  <div className="vlines-pattern" />
                </div>
              </Dialog.Overlay>
            </Transition.Child>

            <div
              className={`fixed inset-y-0 flex max-w-full justify-end ${
                position === 'left' ? 'left-0 pr-14' : 'right-0 pl-14'
              } ${sliderStyle ?? ''}`}
            >
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom={` opacity-0  ${
                  position === 'left' ? '-translate-x-1/2' : 'translate-x-full'
                }`}
                enterTo={`opacity-100 translate-x-0`}
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom={`translate-x-0 opacity-100 translate-x-0`}
                leaveTo={`opacity-0 ${
                  position === 'left' ? '-translate-x-1/2' : 'translate-x-full'
                }`}
              >
                <Dialog.Panel
                  className={cx(
                    `relative w-screen`,
                    sliderWidth({ size: size })
                  )}
                  {...rest}
                >
                  {isCloseButton && (
                    <button
                      className={cx(
                        `absolute top-5 flex items-center justify-center rounded-full border-none bg-white p-2 hover:text-red-500 ${
                          position === 'left' ? '-right-14' : '-left-14'
                        } `,
                        closeButtonStyle ?? ''
                      )}
                      onClick={() => {
                        openControls.handleClose();
                        onClose && onClose();
                      }}
                    >
                      <OBXCloseIcon stroke={'ml-1 mt-1'} />
                    </button>
                  )}
                  <div
                    className={cx(
                      `flex h-full flex-col bg-surface-primary shadow-xl`,
                      sliderInnerDivStyle ?? ''
                    )}
                  >
                    {title && (
                      <Dialog.Title
                        as="h4"
                        className={cx(
                          `m-0 border-b border-gray-300`,
                          titleStyle ?? ''
                        )}
                      >
                        {title}
                      </Dialog.Title>
                    )}
                    <div
                      className={cx(
                        `h-0 flex-1 overflow-y-auto`,
                        bodyStyle ?? ''
                      )}
                    >
                      {children}
                    </div>
                    {footerChildren && (
                      <div
                        className={cx(
                          'border-t border-gray-300',
                          footerStyle ?? ''
                        )}
                      >
                        {footerChildren}
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </Fragment>
  );
};

export default ObSlider;
