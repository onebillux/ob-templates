import Icon from './OBIcon';

export default function OBCheckIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  );
}
