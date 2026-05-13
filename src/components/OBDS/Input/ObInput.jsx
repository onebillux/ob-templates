import { cx } from 'class-variance-authority';
import { forwardRef } from 'react';
import ObForm from '../Form/Form';
import { ObButton } from '@/components';

const InputElement = (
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
    outer,
    wrapperClassName,
    searchButton = false,
    onSearch,
    searchButtonLabel,
    loading = false,
    searchButtonVariant = 'black',
    ...props
  },
  ref
) => {
  const handleSearchClick = () => {
    if (onSearch && props.value) {
      onSearch(props.value);
    }
  };

  // Search Button Mode - Button inside wrapper (like SearchableSelect)
  if (searchButton) {
    return (
      <ObForm.Root
        disabled={disabled}
        required={required}
        errorMessage={errorMessage}
        helpText={helpText}
        outer={outer}
        id={id}
        tooltip={tooltip}
        className={cx(className)}
      >
        {label ? <ObForm.Label>{label}</ObForm.Label> : null}
        <ObForm.Wrapper className={cx(wrapperClassName ?? '', 'flex-1')}>
          {prefixElement ? (
            <ObForm.Prefix>{prefixElement}</ObForm.Prefix>
          ) : null}
          <ObForm.Input
            ref={ref}
            className={cx(inputClassName, '!rounded-r-none !border-r-0')}
            {...props}
          />
          {suffixElement ? (
            <ObForm.Suffix>{suffixElement}</ObForm.Suffix>
          ) : null}
          <ObButton
            variant={searchButtonVariant}
            onClick={handleSearchClick}
            disabled={disabled || (!props.value && !loading)}
            isLoading={loading}
            className="!my-0 mx-0 !h-full shrink-0 !rounded-l-none !border-l-0"
            tabIndex={-1}
            onMouseDown={(e) => {
              // Prevent button from taking focus - keep focus in input
              e.preventDefault();
            }}
            onFocus={(e) => {
              // If button somehow gets focus, immediately blur it
              e.target.blur();
            }}
          >
            {searchButtonLabel || 'Search'}
          </ObButton>
        </ObForm.Wrapper>
      </ObForm.Root>
    );
  }

  // Default Mode
  return (
    <ObForm.Root
      disabled={disabled}
      required={required}
      errorMessage={errorMessage}
      helpText={helpText}
      outer={outer}
      id={id}
      tooltip={tooltip}
      className={cx(className)}
    >
      {label ? <ObForm.Label>{label}</ObForm.Label> : null}
      <ObForm.Wrapper className={wrapperClassName ?? ''}>
        {prefixElement ? <ObForm.Prefix>{prefixElement}</ObForm.Prefix> : null}
        <ObForm.Input ref={ref} className={cx(inputClassName)} {...props} />
        {suffixElement ? <ObForm.Suffix>{suffixElement}</ObForm.Suffix> : null}
      </ObForm.Wrapper>
    </ObForm.Root>
  );
};
const ObInput = forwardRef(InputElement);
export default ObInput;
