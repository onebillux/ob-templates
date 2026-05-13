import { cx } from 'class-variance-authority';
import { forwardRef } from 'react';
import ObForm from '../Form/Form';

const SelectElement = (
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
    className,
    inputClassName,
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
      className={cx(className)}
    >
      {label ? <ObForm.Label tooltip={tooltip}>{label}</ObForm.Label> : null}
      <ObForm.Wrapper>
        {prefixElement ? <ObForm.Prefix>{prefixElement}</ObForm.Prefix> : null}
        <ObForm.Select ref={ref} className={cx(inputClassName)} {...props} />
        {suffixElement ? <ObForm.Suffix>{suffixElement}</ObForm.Suffix> : null}
      </ObForm.Wrapper>
    </ObForm.Root>
  );
};
const ObSelect = forwardRef(SelectElement);
export default ObSelect;
