import Icon from './OBIcon';

export default function OBMoreVerticalIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} viewBox="1 0 20 20" {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10.9 11.4a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8ZM10.9 5.3a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8ZM10.9 17.5a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Z"
      />
    </Icon>
  );
}
