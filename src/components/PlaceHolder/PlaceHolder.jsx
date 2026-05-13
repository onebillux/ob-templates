import { cx } from 'class-variance-authority';

import './placeHolder.css';

const PlaceHolder = ({ className, ...props }) => {
  // return <div className={cx(className, 'linear-background')} {...props} />
  return (
    <div
      className={cx(
        'mx-auto my-2 w-full max-w-3xl rounded-md border border-gray-300 p-3 opacity-50 shadow',
        className
      )}
      {...props}
    >
      <div className="flex animate-pulse items-center space-x-4">
        <div className="h-10 w-10 rounded-full bg-gray-400"></div>
        <div className="flex-1 space-y-3 py-1">
          <div className="h-4 rounded bg-gray-300"></div>
          <div className="h-4 rounded bg-gray-300"></div>
        </div>
      </div>
    </div>
  );
};

export default PlaceHolder;
