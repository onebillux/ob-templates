import Icon from './OBIcon';

export default function OBChevronRightIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        // d="M12.5 13.2 7.6 9l4.9-4.4"
        d="m14 6-7 6 7 6"
      />
    </Icon>
  );
}
