import Icon from './OBIcon';

export default function ObCircleStackIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 6.7c4.1 0 7.5-1.2 7.5-2.5 0-1.4-3.4-2.5-7.5-2.5s-7.5 1-7.5 2.5c0 1.3 3.4 2.5 7.5 2.5ZM17.5 10c0 1.4-3.3 2.5-7.5 2.5S2.5 11.4 2.5 10"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.5 4.2v11.6c0 1.4 3.3 2.5 7.5 2.5s7.5-1 7.5-2.5V4.2"
      />
    </Icon>
  );
}
