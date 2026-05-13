import Icon from './OBIcon';

export default function OBRuluesIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <g opacity="0.2" className={fill ?? 'fill-primary'}>
        <path d="M19 14a2 2 0 100-4 2 2 0 000 4zM5 6a2 2 0 100-4 2 2 0 000 4zM19 6a2 2 0 100-4 2 2 0 000 4zM19 22a2 2 0 100-4 2 2 0 000 4z" />
      </g>
      <path
        d="M12 4v11.2c0 1.68 0 2.52.327 3.162a3 3 0 001.311 1.311C14.28 20 15.12 20 16.8 20h.2m0 0a2 2 0 104 0 2 2 0 00-4 0zM7 4h10M7 4a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 104 0 2 2 0 00-4 0zm-5 8h5m0 0a2 2 0 104 0 2 2 0 00-4 0z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Icon>
  );
}
