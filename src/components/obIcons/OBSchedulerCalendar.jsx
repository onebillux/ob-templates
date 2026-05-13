import Icon from './OBIcon';

export default function OBSchedulerCalendar({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        stroke={stroke ?? 'stroke-primary'}
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.3"
        d="M17.5 9.6V7.3c0-1.4 0-2-.3-2.6q-.4-.8-1-1-.7-.5-2.7-.4h-7q-2 0-2.6.3Q3 4 2.8 4.7q-.4.6-.3 2.6v7q0 2 .3 2.7.4.6 1 1 .8.4 2.7.3h4m7-10h-15m10.8-6.6V5M6.7 1.7V5M15 17.5v-5M12.5 15h5"
      />
    </Icon>
  );
}
