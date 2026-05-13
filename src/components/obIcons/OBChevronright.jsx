import Icon from './OBIcon';
export default function OBChevronright({ view, fill, stroke, ...rest }) {
  return view ? (
    <Icon
      className={stroke ?? 'cursor-pointer stroke-primary'}
      viewBox="1 1 24 24"
      {...rest}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </Icon>
  ) : (
    <Icon
      className={stroke ?? `${view ? 'stroke-primary' : ' '} cursor-pointer`}
      viewBox="1 1 24 24"
      {...rest}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 4.5l7.5 7.5-7.5 7.5"
      />
    </Icon>
  );
}
