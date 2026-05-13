import Icon from './OBIcon';

export default function OBXCircleCloseIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <circle cx="12.3" cy="11.3" r="9.3" className={fill ?? 'fill-primary'} />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m16 8-7 7m0-7 7 7"
      />
    </Icon>
  );
}
