import Icon from './OBIcon';

export default function OBEditIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m16.8 9.8-3.3-3.5M4 19.7l2.8-.4h.7l.4-.3.5-.4 11-11.4c.8-1 .8-2.5 0-3.5-1-1-2.5-1-3.4 0L5 15.1l-.4.5-.2.4v.8L4 19.7Z"
      />
    </Icon>
  );
}
