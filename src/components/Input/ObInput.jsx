import { cva, cx } from 'class-variance-authority';
import { forwardRef, memo } from 'react';
import '../Input/_input.scss';

// export type InputPropsBase = {
//   label?: ReactNode;
//   prefixElement?: ReactNode;
//   suffixElement?: ReactNode;
//   errorMessage?: ReactNode;
//   successMessage?: ReactNode;
//   helpText?: ReactNode;
//   clear?: boolean;
//   labelClassName?: string;
//   prefixClassName?: string;
//   suffixClassName?: string;
//   parentClassName?: string;
//   type: 'text' | 'email' | 'password' | 'number' | 'file' | 'tel' | 'search';
// };
// export type InputProps<T extends AnyTag> = PropsWithTagProps<
//   T,
//   InputPropsBase & { Component?: T }
// >;
// export type InputRefObject = RefObject<HTMLInputElement>;

export const ObInput = (
  {
    label,
    prefixElement,
    suffixElement,
    clear,
    size,
    errorMessage,
    successMessage,
    helpText,
    type,
    id,
    className,
    labelClassName,
    prefixClassName,
    suffixClassName,
    parentClassName,
    inputClassName,
    ...props
  },
  ref
) => {
  const error = errorMessage ? true : false;
  const success = successMessage ? true : false;
  const inputGroup = cva(['ob-input-group'], {
    variants: {
      error: { true: ['ob-is-invalid'] },
      success: { true: ['ob-is-valid'] },
      clear: { true: ['ob-input-group-clear'] },
    },
  });
  const input = cva([], {
    variants: {
      size: { small: ['ob-input-small'], base: ['ob-input-base'] },
    },
    defaultVariants: { size: 'base' },
  });
  return (
    <div className={cx('w-full', parentClassName)}>
      {label && (
        <label
          htmlFor={
            id ??
            label?.toString()?.toLowerCase()?.replaceAll(' ', '-') ??
            'obds-input'
          }
          className={cx(labelClassName, 'ob-label mb-1.5')}
        >
          {label}
        </label>
      )}
      <div
        className={cx(
          inputClassName,
          inputGroup({ error: error, success: success, clear: clear })
        )}
      >
        {prefixElement && (
          <div
            id="prefix"
            className={cx(prefixClassName, 'ob-input-group-prepend')}
          >
            {prefixElement}
          </div>
        )}
        <input
          type={type ?? 'text'}
          id={
            id ??
            label?.toString()?.toLowerCase()?.replaceAll(' ', '-') ??
            'obds-input'
          }
          ref={ref}
          className={cx('ob-form-input', input({ size: size }), className)}
          {...props}
        />
        {suffixElement ? (
          <div
            id="suffix"
            className={cx(suffixClassName, 'ob-input-group-append')}
          >
            {suffixElement}
          </div>
        ) : null}
      </div>
      {helpText && !errorMessage && !successMessage ? (
        <div className={cx('ob-helptext')}>{helpText}</div>
      ) : null}
      {errorMessage ? (
        <div className={cx('ob-invalid-feedback')}>{errorMessage}</div>
      ) : null}
      {successMessage ? (
        <div className={cx('ob-valid-feedback')}>{successMessage}</div>
      ) : null}
    </div>
  );
};

export default memo(forwardRef(ObInput));
