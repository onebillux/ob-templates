import { Switch } from '@headlessui/react';
import { cx } from 'class-variance-authority';
import '../ToggleSwitch/_toggleswitch.scss';

const ObToggle = ({
  checked,
  label,
  description,
  onChange,
  className,
  parentClassName,
  labelClassName,
  innerSwitchClassName,
  ...props
}) => {
  return (
    <>
      <Switch.Group as="div" className={cx('ob-switch', parentClassName)}>
        <Switch
          checked={checked}
          onChange={() => {
            onChange && onChange(!checked);
          }}
          className={cx(
            checked ? 'ob-toggle-active' : 'ob-toggle-inactive',
            'ob-toggle',
            typeof className === 'function' ? className({ checked }) : className
          )}
          {...props}
        >
          <span
            aria-hidden="true"
            className={cx(
              checked ? 'ob-switch-active' : 'ob-switch-inactive',
              'ob-toggle-switch',
              typeof innerSwitchClassName === 'function'
                ? innerSwitchClassName({ checked })
                : innerSwitchClassName
            )}
          />
        </Switch>
        {label && (
          <>
            <div className="switch-label ml-2">
              <Switch.Label
                as="div"
                className={cx('ob-label w-fit cursor-default', labelClassName)}
              >
                {label}
              </Switch.Label>
              {description && (
                <Switch.Description as="div" className="ob-helptext">
                  {description}
                </Switch.Description>
              )}
            </div>
          </>
        )}
      </Switch.Group>
    </>
  );
};
export default ObToggle;
