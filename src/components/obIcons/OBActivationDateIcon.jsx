import Icon from './OBIcon';

export default function OBActivationDateIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 2v4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18" />
    </Icon>
  );
}
