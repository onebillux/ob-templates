import { cx } from 'class-variance-authority';
import { useContext } from 'react';
import { FormElement, FormElementData } from '../Form';

export const InputField = (
  { id, disabled, required, className, ...props },
  ref
) => {
  const formData = useContext(FormElementData);
  FormElement().Root({
    id: id,
    disabled: disabled,
    required: required,
  });

  return (
    <input
      id={formData?.id}
      className={cx('ob-form-controls-input', className)}
      disabled={formData?.disabled}
      required={formData?.required}
      ref={ref}
      {...props}
      autoComplete="off"
    />
  );
};
