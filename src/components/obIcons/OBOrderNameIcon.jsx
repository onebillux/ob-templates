import Icon from './OBIcon';

export default function OBOrderNameIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 2v4a2 2 0 0 0 2 2h4"
      />
    </Icon>
  );
}

