import Icon from './OBIcon';

export default function OBChevronIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 15.75L13.46 11.03L8 6.31"
      />
    </Icon>
  );
}
