import { cva, cx } from 'class-variance-authority';
import { memo } from 'react';
import './_checkbox.scss';

// export type CheckboxProps = JSX.IntrinsicElements['input'] & {
//   type: 'check' | 'minus';
//   label?: ReactNode;
//   ariaDescribedBy?: string;
//   description?: ReactNode;
// };
const ObCheckbox = ({
  label,
  type,
  id,
  className,
  ariaDescribedBy,
  description,
  parentClassName,
  labelClassName,
  ...props
}) => {
  const checkbox = cva([], {
    variants: {
      type: {
        check: ['ob-checkbox'],
        minus: ['ob-checkbox-minus'],
      },
    },
  });

  return (
    <div className={cx('ob-form-control', parentClassName)}>
      <div className="ob-wrapper">
        <input
          id={
            id ??
            label?.toLowerCase()?.replaceAll(' ', '-') ??
            'checkboxElement'
          }
          aria-describedby={ariaDescribedBy ?? 'checkboxElement-description'}
          type="checkbox"
          className={cx(checkbox({ type: type }), className)}
          {...props}
        />
      </div>
      {label && (
        <div className="ml-2.5">
          <label
            htmlFor={
              id ??
              label?.toLowerCase()?.replaceAll(' ', '-') ??
              'checkboxElement'
            }
            className={cx('ob-label', labelClassName)}
          >
            {label}
          </label>
          <span
            id={ariaDescribedBy ?? 'checkboxElement-description'}
            className="ob-helptext"
          >
            <span className="sr-only">{label} </span>
            {description && <div className="obds-helptext">{description}</div>}
          </span>
        </div>
      )}
    </div>
  );
};
ObCheckbox.defaultProps = {
  type: 'check',
};
export default memo(ObCheckbox);
