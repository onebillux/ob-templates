import Icon from './OBIcon';

export default function OBUploadCloudIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        className={fill ?? 'fill-primary'}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m16 16-4-4-4 4M12 12v9"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m16 16-4-4-4 4" />
    </Icon>
  );
}
