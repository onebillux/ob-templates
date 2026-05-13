import { forwardRef } from 'react';
import ObForm from '../Form/Form';

const TextAreaElement = (
  {
    id,
    label,
    prefixElement,
    suffixElement,
    disabled,
    required,
    helpText,
    errorMessage,
    tooltip,
    ...props
  },
  ref
) => {
  return (
    <ObForm.Root
      disabled={disabled}
      required={required}
      errorMessage={errorMessage}
      helpText={helpText}
      id={id}
    >
      {label ? <ObForm.Label tooltip={tooltip}>{label}</ObForm.Label> : null}

      <ObForm.TextArea ref={ref} {...props} />
    </ObForm.Root>
  );
};
const ObTextArea = forwardRef(TextAreaElement);
export default ObTextArea;
