import Icon from './OBIcon';

export default function OBCalendarCheckIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <g>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18 10.2H3m10.8-7v3.5M7.1 3v3.6m.9 8.8 1.6 1.7 3.8-4M7 20.8h7c1.4 0 2 0 2.6-.3.5-.2.8-.6 1-1.1.4-.6.4-1.3.4-2.8V9.1c0-1.4 0-2.2-.3-2.8-.3-.4-.6-.9-1.1-1.1-.5-.3-1.2-.3-2.6-.3H7c-1.4 0-2.1 0-2.6.3-.5.2-.9.7-1.1 1.1C3 7 3 7.7 3 9.1v7.4c0 1.5 0 2.2.3 2.8.2.5.6.9 1 1.1.6.3 1.3.3 2.7.3Z"
        />
      </g>
      <defs>
        <clipPath id="a">
          <path d="M0 0h19v20H0z" />
        </clipPath>
      </defs>
    </Icon>
  );
}
