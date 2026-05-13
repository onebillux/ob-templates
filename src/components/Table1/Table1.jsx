import { cx } from 'class-variance-authority';

import './table1.scss';

const Table1 = ({ children, className, ...props }) => {
  return (
    <div className={cx('obds-table1-wrap', className)} {...props}>
      {children}
    </div>
  );
};

export default Table1;
