import { cx } from 'class-variance-authority';

const TableHead = ({ children, className, ...props }) => {
  return (
    <div
      aria-current="theme"
      className={cx('obds-table1-head', className)}
      {...props}
    >
      {children}
    </div>
  );
};

export default TableHead;
