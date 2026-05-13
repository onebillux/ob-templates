export default function LayoutContent({ children, className, ...rest }) {
  return (
    <>
      <div
        {...rest}
        className={`${className ?? ''} flex h-full flex-1 flex-col rounded-b-xl rounded-t-md rounded-tr-xl border bg-white shadow-lg lg:rounded-tl-none lg:rounded-tr-md lg:border-t-0`}
      >
        {children}
      </div>
    </>
  );
}
