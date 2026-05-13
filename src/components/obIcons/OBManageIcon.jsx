import Icon from './OBIcon';

export default function OBManageIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} viewBox="0 0 20 20" {...rest}>
      <path opacity="0.2" d="M2.5 6.667h10m-5 6.666h10" />
      <path
        className={fill ?? 'fill-none'}
        d="M15 9.167a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM5 15.833a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
      />
    </Icon>
  );
}
