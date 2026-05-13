import { cx } from 'class-variance-authority';

import '../Radiobutton/_radiobutton.scss';

const ObRadiobutton = ({
  label,
  id,
  className,
  ariaDescribedBy,
  description,
  labelClassName,
  ...props
}) => {
  return (
    <div className="ob-form-control">
      <div className="ob-wrapper">
        <input
          id={
            id ??
            label?.toString()?.toLowerCase()?.replaceAll(' ', '-') ??
            'radioElement'
          }
          aria-describedby={ariaDescribedBy ?? 'radioElement-description'}
          type="radio"
          className={cx('ob-radiobutton', className)}
          {...props}
        />
      </div>
      {label && (
        <div className="ml-2.5">
          <label
            htmlFor={
              id ??
              label?.toString()?.toLowerCase()?.replaceAll(' ', '-') ??
              'radioElement'
            }
            className={cx('ob-label', labelClassName)}
          >
            {label}
          </label>
          {description && (
            <div
              id={ariaDescribedBy ?? 'radioElement-description'}
              className="ob-helptext"
            >
              {description}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ObRadiobutton;
