import Icon from './OBIcon';

export default function OBEyeIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.3 11.8c-.2-.1-.2-.2-.3-.4V11l.3-.4C3.3 9 6.6 5 11.5 5c5 0 8.2 4 9.3 5.6l.2.4v.4c0 .2 0 .3-.2.4-1 1.6-4.3 5.6-9.3 5.6-5 0-8.2-4-9.2-5.6Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.5 13.9c1.6 0 3-1.2 3-2.7 0-1.5-1.4-2.6-3-2.6s-2.9 1.1-2.9 2.6 1.3 2.7 3 2.7Z"
      />
    </Icon>
  );
}
