import { cx } from 'class-variance-authority';

const TableRow = ({ children, className, ...props }) => {
  return (
    <div className={cx('obds-table1-row', className)} {...props}>
      {children}
    </div>
  );
};
export default TableRow;
