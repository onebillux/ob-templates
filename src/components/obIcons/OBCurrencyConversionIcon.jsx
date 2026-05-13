import Icon from './OBIcon';

export default function OBCurrencyConversionIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <g opacity="0.2" className={fill ?? 'fill-primary'}>
        <path d="M8 22a6 6 0 100-12 6 6 0 000 12z" />
      </g>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 6l2-2m0 0L6 2m2 2H6a4 4 0 00-4 4m16 10l-2 2m0 0l2 2m-2-2h2a4 4 0 004-4m-8.583-2.583a6 6 0 10-2.834-2.834M14 16a6 6 0 11-12 0 6 6 0 0112 0z"
      />
    </Icon>
  );
}
