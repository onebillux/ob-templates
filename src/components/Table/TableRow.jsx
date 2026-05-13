import { cx } from 'class-variance-authority';

const TableRow = ({ children, className, ...props }) => {
  return (
    <div className={cx('obds-table-row', className)} {...props}>
      {children}
    </div>
  );
};
export default TableRow;
