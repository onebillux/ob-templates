import { ObButton } from '@/components';
import { cx } from 'class-variance-authority';
import { FormattedMessage } from 'react-intl';

const PopupFooter = ({
  className,
  isClose = true,
  closeButtonProps,
  clearErrorMessage,
  controlState,
  onClose,
  closeButtonChildren,
  isSubmit = true,
  submitButtonProps,
  onSubmit,
  isLoading,
  submitButtonChildren,
  innerClassName,
  children,
}) => {
  const footer = () => {
    return (
      <div
        id="ob-popup-footer"
        className={cx(
          'ob-modal-footer absolute bottom-0 left-0 z-10 w-full',
          className ?? ''
        )}
      >
        {children}
        {isClose || isSubmit ? (
          <div className={cx('innerfooter', innerClassName ?? '')}>
            {isClose && (
              <ObButton
                {...closeButtonProps}
                type="button"
                variant="neum"
                disabled={isLoading}
                onClick={() => {
                  clearErrorMessage?.();
                  controlState && controlState.handleClose();
                  onClose && onClose();
                }}
              >
                {closeButtonChildren ?? <FormattedMessage id="_cancel_" />}
              </ObButton>
            )}
            {isSubmit && (
              <ObButton
                type="button"
                className="whitespace-nowrap"
                variant="primary"
                {...submitButtonProps}
                onClick={(e) => {
                  onSubmit &&
                    (controlState
                      ? onSubmit(controlState.handleClose, e)
                      : onSubmit(e));
                }}
                isLoading={isLoading}
              >
                {submitButtonChildren ?? <FormattedMessage id="_Submit_" />}
              </ObButton>
            )}
          </div>
        ) : null}
      </div>
    );
  };
  return footer();
};

export default PopupFooter;
