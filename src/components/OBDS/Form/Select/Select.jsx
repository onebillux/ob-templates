import { cx } from 'class-variance-authority';
import { useContext } from 'react';
import { FormElement, FormElementData } from '../Form';

export const SelectField = (
  { children, id, disabled, required, className, ...props },
  ref
) => {
  const formData = useContext(FormElementData);
  FormElement().Root({
    id: id,
    disabled: disabled,
    required: required,
  });
  return (
    <select
      id={formData?.id}
      className={cx('ob-form-controls-select', className)}
      disabled={formData?.disabled}
      required={formData?.required}
      ref={ref}
      {...props}
    >
      {children}
    </select>
  );
};

export const Option = ({ children, ...props }) => {
  return <option {...props}>{children}</option>;
};
