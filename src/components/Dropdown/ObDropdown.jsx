import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { cx } from 'class-variance-authority';
import { ObButton } from '..';
import './_dropdown.scss';

export const ObDropdown = ({
  disabled,
  buttonChildren,
  children,
  buttonProps,
  className,
  menuClassName,
  menuProps,
  ...props
}) => {
  return (
    <DropdownMenu.Root className={cx('ob-dropdown-root', className)} {...props}>
      <DropdownMenu.Trigger asChild disabled={disabled}>
        <ObButton {...buttonProps}>{buttonChildren}</ObButton>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={cx('ob-dropdown-content', menuClassName)}
          sideOffset={5}
          loop="true"
          align="start"
          {...props}
          {...menuProps}
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
ObDropdown.defaultProps = {
  buttonChildren: 'Option',
};
export default ObDropdown;
