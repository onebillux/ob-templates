import Icon from './OBIcon';

export default function OBPlusIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11 4.4v14.2m-6.6-7.1h13.2"
      />
    </Icon>
  );
}
