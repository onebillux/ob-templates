import { FormattedMessage } from 'react-intl';
import { ObAlert, ObModal } from '.';

export const DeleteConfirmationModal = ({
  controlState,
  saveAction,
  errorMessage,
  clearErrorMessage,
  onClose,
  isLoading,
  children,
  title,
  confirmationText,
  showConfirmationText = true,
  submitButtonChildren,
}) => {
  return (
    <>
      <ObModal
        size={'md'}
        controlState={controlState}
        isDefaultButton={false}
        title={title || <FormattedMessage id="_DeleteConfirmation_" />}
        onClickSubmit={() => saveAction?.()}
        onClose={() => {
          clearErrorMessage?.();
          onClose?.();
        }}
        isFooter={true}
        submitButtonChildren={
          submitButtonChildren || <FormattedMessage id="_YesDelete_" />
        }
        closeButtonProps={{ block: true }}
        submitButtonProps={{ block: true, variant: 'danger' }}
        footerStyle={'!border-none'}
        isLoading={isLoading}
      >
        {errorMessage ? (
          <ObAlert
            variant="danger"
            show={true}
            title={errorMessage}
            className={'mainAlert mx-3 mt-3'}
            onClose={() => {
              clearErrorMessage?.();
            }}
          />
        ) : null}
        <div className="py-3 text-gray-600">
        {showConfirmationText && (
          <span>
            {confirmationText || (
              <FormattedMessage id="_DeleteConfirmationText_" />
            )}
          </span>
          )}
          {children}
        </div>
      </ObModal>
    </>
  );
};
