import { cx } from 'class-variance-authority';
import { useContext } from 'react';
import { FormElement, FormElementData } from '../Form';

export const TextAreaField = (
  { id, disabled, required, rows, className, ...props },
  ref
) => {
  const formData = useContext(FormElementData);
  FormElement().Root({
    id: id,
    disabled: disabled,
    required: required,
  });
  return (
    <textarea
      rows={rows || '2'}
      id={formData?.id}
      className={cx('ob-form-controls-textarea', className)}
      disabled={formData?.disabled}
      required={formData?.required}
      ref={ref}
      {...props}
    />
  );
};
