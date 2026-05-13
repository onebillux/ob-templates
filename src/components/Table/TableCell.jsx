import { cx } from 'class-variance-authority';

const TableCell = ({ children, className, ...props }) => {
  return (
    <div className={cx('obds-cell', className)} {...props}>
      {children}
    </div>
  );
};

export default TableCell;
