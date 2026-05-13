import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { cx } from 'class-variance-authority';

const ObDropdownItem = ({ children, className, ...rest }) => {
  return (
    <DropdownMenu.Item className={cx('ob-dropdown-item', className)} {...rest}>
      {children}
    </DropdownMenu.Item>
  );
};
ObDropdownItem.defaultProps = {
  disabled: false,
};
export default ObDropdownItem;
