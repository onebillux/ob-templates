import { cx } from 'class-variance-authority';

export const PrefixElement = ({ children, className, ...props }) => {
  return (
    <div className={cx('ob-group-prepend', className)} {...props}>
      {children}
    </div>
  );
};
export const SuffixElement = ({ className, children, ...props }) => {
  return (
    <div className={cx('ob-group-append', className)} {...props}>
      {children}
    </div>
  );
};
