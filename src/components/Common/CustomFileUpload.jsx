import React from 'react';
import { FormattedMessage } from 'react-intl';
import ObInput from '../OBDS/Input/ObInput';
import FlexBox from '../OBDS/FlexBox/FlexBox';
import OBEditIcon from '../obIcons/OBEditIcon';

const CustomFileUpload = ({
  id,
  name,
  accept,
  onChange,
  label = <FormattedMessage id="_ClickToUpload_" />,
  className = '',
  inputProps = {},
  previewSrc,
  previewAlt = 'Preview',
  supportText,
  children,
  onRemove,
}) => {
  const inputRef = React.useRef();
  const handleEditClick = (e) => {
    e.preventDefault();
    if (inputRef.current) inputRef.current.click();
  };
  return (
    <div>
      <FlexBox>
        {!previewSrc && (
          <label
            htmlFor={id}
            className={`ob-btn-link font-weight-bold h-10 w-fit cursor-pointer rounded-md transition-all duration-150 hover:scale-105 ${className}`}
          >
            <span className="mr-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="feather feather-upload-cloud"
              >
                <path d="m16 16-4-4-4 4M12 12v9" />
                <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                <path d="m16 16-4-4-4 4" />
              </svg>
            </span>
            <span className="whitespace-nowrap">{label}</span>
            <ObInput
              className="image-upload-btn font-weight-bold mr-2"
              id={id}
              name={name}
              style={{ display: 'none' }}
              type="file"
              accept={accept}
              onChange={onChange}
              ref={inputRef}
              {...inputProps}
            />
            {children}
          </label>
        )}
        {previewSrc && (
          <div className="group relative mt-2 flex h-14 w-14 gap-3">
            <img
              src={previewSrc}
              className="h-full w-full object-cover"
              alt={previewAlt}
            />
            <Tippy
              trigger={'mouseenter'}
              content={<FormattedMessage id="_Edit_" />}
              placement="top"
            >
              <label htmlFor={id + '-edit'} className="!m-0">
                <div className="ob-btn-neum ob-btn-small group scale-90 cursor-pointer !rounded-full !p-2">
                  <OBEditIcon className="stroke-gray-600 group-hover:animate-zoomOut" />
                </div>
                <ObInput
                  className="image-upload-btn font-weight-bold mr-2"
                  id={id + '-edit'}
                  name={name}
                  style={{ display: 'none' }}
                  type="file"
                  accept={accept}
                  onChange={onChange}
                  ref={inputRef}
                  {...inputProps}
                />
              </label>
            </Tippy>
            {onRemove && (
              <button
                type="button"
                className="absolute left-0 top-0 m-1 rounded-full bg-white p-1 shadow hover:bg-gray-100"
                onClick={onRemove}
                title="Remove image"
                tabIndex={-1}
              >
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}
      </FlexBox>
      {supportText && <div className="py-2 text-sm">{supportText}</div>}
    </div>
  );
};

export default CustomFileUpload;
