import Icon from './OBIcon';

export default function OBContactIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 2v2M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M8 2v2M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 4h18v18H3V4Z"
      />
    </Icon>
  );
}
