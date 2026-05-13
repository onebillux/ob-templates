import { OBHelpcircleIcon } from '@/components/obIcons';
import Tippy from '@tippyjs/react';
import { cva, cx } from 'class-variance-authority';
import { createContext, forwardRef, useContext } from 'react';
import Flatpickr from 'react-flatpickr';
import ReactSelect from 'react-select';
import CreatableSelect from 'react-select/creatable';

import FlexBox from '../FlexBox/FlexBox';
import { PrefixElement, SuffixElement } from './Elements';
import { InputField } from './Input/Input';
import { Option as Opt, SelectField } from './Select/Select';
import { TextAreaField } from './TextArea/TextArea';

import './form.scss';

export const FormElementData = createContext();
export const FormElement = () => {
  const Root = ({
    id,
    children,
    disabled,
    className,
    required,
    helpText,
    errorMessage,
    tooltip,
    outer,
    ...props
  }) => {
    const formGroup = cva(['parent-root'], {
      variants: {
        disabled: {
          true: ['parent-root-disabled'],
          false: [''],
        },
        outer: {
          true: ['parent-root-out'],
          false: ['parent-root-in'],
          undefined: ['parent-root-in'],
        },
        error: {
          true: ['parent-root-error'],
        },
      },
    });
    return (
      <FormElementData.Provider
        value={{
          id: id,
          disabled: disabled,
          required: required,
          helpText: helpText,
          errorMessage: errorMessage,
          tooltip: tooltip,
        }}
      >
        <div
          className={cx(
            formGroup({
              disabled: disabled,
              outer: outer,
              error: !!errorMessage,
            }),
            className
          )}
          {...props}
        >
          {children}
          {helpText && !errorMessage ? (
            <div className={cx('help-message')}>{helpText}</div>
          ) : null}
          {errorMessage && !disabled ? (
            <div className={cx('error-message')}>{errorMessage}</div>
          ) : null}
        </div>
      </FormElementData.Provider>
    );
  };
  const Wrapper = ({
    children,

    className,
    ...rest
  }) => {
    return (
      <div className={cx('ob-form-wrapper', className)} {...rest}>
        {children}
      </div>
    );
  };

  const Label = ({
    htmlFor,
    children,
    required,
    tooltip,
    className,
    ...props
  }) => {
    const formData = useContext(FormElementData);
    return (
      <FlexBox h-align={'start'} v-align={'center'} className="mb-1.5">
        <label
          htmlFor={htmlFor || formData.id}
          className={cx('ob-form-label', className)}
          {...props}
        >
          {children}
          {formData.required || required ? (
            <span className="required-field">*</span>
          ) : null}
        </label>
        {formData.tooltip || tooltip ? (
          <Tippy content={formData.tooltip || tooltip}>
            <span>
              <OBHelpcircleIcon
                className="ml-2 h-3 w-3 cursor-help stroke-gray-600"
                fill={'none'}
              />
            </span>
          </Tippy>
        ) : null}
      </FlexBox>
    );
  };

  const Prefix = PrefixElement;
  const Suffix = SuffixElement;
  const Input = forwardRef(InputField);
  const Select = forwardRef(SelectField);
  const TextArea = forwardRef(TextAreaField);
  const Option = Opt;

  return Object.freeze({
    Root,
    Wrapper,
    Label,
    Prefix,
    Suffix,
    Input,
    Select,
    Option,
    TextArea,
    ReactSelect,
    CreatableSelect,
    Flatpickr,
  });
};
const ObForm = FormElement();
export default ObForm;
