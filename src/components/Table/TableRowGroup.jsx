import { cx } from 'class-variance-authority';

const TableRowGroup = ({ children, className, ...props }) => {
  return (
    <div className={cx('obds-table-row-group', className)} {...props}>
      {children}
    </div>
  );
};

export default TableRowGroup;
