import Icon from './OBIcon';

export default function OBListIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.8 6.8h16.4M3.9 12h16.4M3.9 17.3h16.4"
      />
    </Icon>
  );
}
