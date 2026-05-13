import Icon from './OBIcon';

export default function OBStarIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m10.5 4.6.3-.6h.4l.3.6 1.7 3.5v.2h.2l.2.1 3.6.6c.4 0 .6 0 .7.2l.1.3-.4.6-2.7 2.6-.1.2v.4l.6 3.8v.7l-.2.2c-.2 0-.3 0-.7-.3L11.3 16H10.7l-3.2 1.8-.7.3-.2-.2v-.7l.6-3.8v-.4l-.1-.2-2.7-2.6-.4-.6.1-.3c0-.1.3-.2.7-.2l3.6-.6h.2l.1-.1.1-.2 1.7-3.5Z"
      />
    </Icon>
  );
}
