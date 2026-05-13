import Icon from './OBIcon';

export default function ObSortIcon({ type, stroke, ...rest }) {
  return (
    <Icon
      className={
        (stroke ?? type === 'disabled') ? 'stroke-gray-500' : 'stroke-primary'
      }
      {...rest}
      height={18}
      width={18}
    >
      {type === 'desc' ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
        />
      ) : type === 'disabled' ? (
        <>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
          />
        </>
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
        />
      )}
    </Icon>
  );
}
