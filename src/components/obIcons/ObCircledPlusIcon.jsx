import Icon from './OBIcon';

export default function ObCircledPlusIcon({ stroke, circleStroke, ...rest }) {
  return (
    <Icon
      className={stroke ?? 'fill-primary/50 stroke-primary stroke-[1.5]'}
      {...rest}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        className={circleStroke ?? 'stroke-primary/100'}
      ></circle>
      <line x1="12" y1="8" x2="12" y2="16" className="stroke-white"></line>
      <line x1="8" y1="12" x2="16" y2="12" className="stroke-white"></line>
    </Icon>
  );
}
