import Icon from './OBIcon';

export default function OBFilterIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path d="M19.5 6c.6-.9 0-2-1-2H5.2c-1 0-1.7 1.1-1 2l6.3 7.2c.2.3.3.5.3.8v6.5c0 .2.3.3.4.2l1.4-1.2.2-.5v-5c0-.3 0-.5.2-.8L19.5 6Z" />
    </Icon>
  );
}
