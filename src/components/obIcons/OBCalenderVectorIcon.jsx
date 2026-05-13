import Icon from './OBIcon';

export default function OBCalenderVectorIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.63 7.92H2.38M16.63 9.9V6.97c0-1.33 0-2-.26-2.5-.23-.45-.6-.82-1.04-1.04-.51-.26-1.17-.26-2.5-.26H6.16c-1.33 0-1.99 0-2.5.26-.45.22-.8.59-1.04 1.03-.25.51-.25 1.18-.25 2.5v6.66c0 1.33 0 2 .25 2.5.23.45.6.81 1.04 1.04.51.26 1.17.26 2.5.26H9.5m3.17-15.84v3.17M6.33 1.58v3.17m5.15 10.3 1.58 1.57 3.56-3.56"
      />
    </Icon>
  );
}
