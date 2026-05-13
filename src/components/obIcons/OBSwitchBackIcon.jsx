import Icon from './OBIcon';

export default function OBSwitchBackIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} viewBox="0 0 14 11" {...rest}>
      <path
        d="M1 3.5h9a3 3 0 110 6H7m-6-6L3.667.833M1 3.5l2.667 2.667"
        stroke="#fff"
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Icon>
  );
}
