import * as HoverCard from '@radix-ui/react-hover-card';
import { cx } from 'class-variance-authority';
import { ObButton } from '..';
import './_hovercard.scss';

export const ObHoverCard = ({
  disabled,
  buttonChildren,
  children,
  buttonProps,
  className,
  menuClassName,
  menuProps,
  buttonClassName,
  content,
  ...props
}) => {
  return (
    <HoverCard.Root
      openDelay={200}
      closeDelay={100}
      className={cx('ob-hovercard-root', className)}
    >
      <HoverCard.Trigger asChild>
        <div className={buttonClassName}>
          <ObButton {...buttonProps}>{buttonChildren}</ObButton>
          <div className="menu-label"> {content}</div>
        </div>
      </HoverCard.Trigger>
      <HoverCard.Portal>{children}</HoverCard.Portal>
    </HoverCard.Root>
  );
};
