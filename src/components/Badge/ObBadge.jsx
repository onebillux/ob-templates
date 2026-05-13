import { cva, cx } from 'class-variance-authority';

import '../Badge/_badge.scss';
// import "./obdsBadge.css";
// import "./_badges.scss";
// export type BadgeProp = JSX.IntrinsicElements['div'] & {
//   variant?:
//     | 'info'
//     | 'secondary'
//     | 'success'
//     | 'danger'
//     | 'warning'
//     | 'custom';
//   prefixIcon?: ReactNode;
//   suffixIcon?: ReactNode;
//   prefixIconClassName?: string;
//   suffixIconClassName?: string;
// };

export const ObBadge = ({
  variant,
  size,
  // prefixIcon,
  // suffixIcon,
  children,
  className,
  ...props
  // prefixIconClassName,
  // suffixIconClassName
}) => {
  const badges = cva(['ob-badge'], {
    variants: {
      variant: {
        primary: ['ob-badge-blue'],
        secondary: ['ob-badge-gray'],
        success: ['ob-badge-green'],
        danger: ['ob-badge-red'],
        warning: ['ob-badge-yellow'],
        custom: [className],
      },
      size: {
        base: ['ob-badge-base'],
        small: ['ob-badge-small'],
      },
    },
  });
  return (
    <>
      <div
        className={cx(badges({ variant: variant, size: size }), className)}
        {...props}
      >
        <>{children}</>
      </div>
    </>
  );
};
ObBadge.defaultProps = {
  variant: 'primary',
  size: 'base',
};
export default ObBadge;
