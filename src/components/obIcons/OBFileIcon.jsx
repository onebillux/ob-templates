import Icon from './OBIcon';

export default function OBFileIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m16.5 6.5-7 7a2 2 0 0 1-2.83-2.83l7-7a4 4 0 0 1 5.66 5.66l-7 7a6 6 0 0 1-8.49-8.49l7-7"
      />
    </Icon>
  );
}
