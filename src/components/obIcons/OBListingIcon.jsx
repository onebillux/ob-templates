import Icon from './OBIcon';

export default function OBListingIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        opacity="0.2"
        className={fill ?? 'fill-primary'}
        d="M21 9V7.8c0-1.7 0-2.5-.3-3.2a3 3 0 0 0-1.3-1.3c-.7-.3-1.5-.3-3.2-.3H7.8c-1.7 0-2.5 0-3.2.3a3 3 0 0 0-1.3 1.3C3 5.3 3 6.1 3 7.8V9h18Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
        d="M17.5 17h-11m11-4h-11M3 9h18M7.8 3h8.4c1.7 0 2.5 0 3.2.3.5.3 1 .8 1.3 1.3.3.7.3 1.5.3 3.2v8.4c0 1.7 0 2.5-.3 3.2a3 3 0 0 1-1.3 1.3c-.7.3-1.5.3-3.2.3H7.8c-1.7 0-2.5 0-3.2-.3a3 3 0 0 1-1.3-1.3c-.3-.7-.3-1.5-.3-3.2V7.8c0-1.7 0-2.5.3-3.2.3-.5.8-1 1.3-1.3C5.3 3 6.1 3 7.8 3Z"
      />
    </Icon>
  );
}
