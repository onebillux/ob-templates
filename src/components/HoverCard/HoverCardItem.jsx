import * as HoverCard from '@radix-ui/react-hover-card';
import { cx } from 'class-variance-authority';

const ObHoverCardItem = ({ children, className, ...rest }) => {
  return (
    <HoverCard.Content
      className={cx('ob-hovercard-content', className)}
      {...rest}
    >
      {children}
      {/* <HoverCard.Arrow className="HoverCardArrow" /> */}
    </HoverCard.Content>
  );
};
ObHoverCardItem.defaultProps = {
  disabled: false,
};
export default ObHoverCardItem;
