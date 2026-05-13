import { cx } from 'class-variance-authority';

const ObCard1 = ({ title, children, className, titleClassName, ...props }) => {
  return (
    <fieldset
      className={cx('rounded-xl border-2 border-gray-600', className)}
      {...props}
    >
      <legend className="text-color flex border-t-2 border-transparent">
        <div className="flex -space-x-[1px]">
          <div
            className={cx(
              '-ml-[2px] flex items-center rounded-tl-lg bg-[#475569] px-4 py-1 uppercase text-white',
              titleClassName
            )}
          >
            {title}
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" width="27" height="30">
            <path
              className="fill-[#475569]"
              d="M0 0v30c4 0 7.4-3.4 7.4-7.4 0-4.2 3.3-7.6 7.5-7.6H27c0-8.3-5.5-15-12.3-15H0Z"
            />
            <defs>
              <linearGradient
                id="a"
                x1="25.4"
                x2="-50.1"
                y1="2"
                y2="21.3"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#667085" />
                <stop offset="1" stopColor="#667085" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </legend>
      <>{children}</>
    </fieldset>
  );
};

export default ObCard1;
