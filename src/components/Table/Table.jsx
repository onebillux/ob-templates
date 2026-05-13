import { cx } from 'class-variance-authority';

import './table.scss';

const Table = ({ children, tableFooter, className, ...props }) => {
  return (
    <div className="ob-table-list-wrapper">
      <div className={cx('obds-table-wrap', className)} {...props}>
        {children}
      </div>
      {tableFooter}
    </div>
  );
};

export default Table;
