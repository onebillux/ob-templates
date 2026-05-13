import Icon from './OBIcon';

export default function OBXCloseIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.7 17 17 5.7M17 17 5.7 5.7"
      />
    </Icon>
  );
}
