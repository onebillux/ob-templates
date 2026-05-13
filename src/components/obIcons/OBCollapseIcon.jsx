import Icon from './OBIcon';

export default function OBCollapseIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="
          M18 11l-4 4m4-4h-4m4 0v4
          M6 13l4-4M6 13h4M6 13V9
        "
      />
    </Icon>
  );
}
