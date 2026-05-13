import Icon from './OBIcon';

export default function OBExpandIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.3 11.7 18 7m0 0h-4m4 0v4m-7.3 3.3L6 19m0 0h4m-4 0v-4"
      />
    </Icon>
  );
}
