import { cx } from 'class-variance-authority';

const TableRowGroup = ({ children, className, ...props }) => {
  return (
    <div className={cx('obds-table1-row-group', className)} {...props}>
      {children}
    </div>
  );
};

export default TableRowGroup;
