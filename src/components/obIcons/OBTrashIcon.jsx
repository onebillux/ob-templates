import Icon from './OBIcon';

export default function OBTrashIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        // d="M13.3 5v-.7l-.1-1.7-.8-.8-1.7-.1H9.3l-1.7.1-.8.8-.1 1.7V5m1.6 4.6v4.1m3.4-4.1v4.1M2.5 5h15m-1.7 0v9.3c0 1.4 0 2.1-.2 2.7-.3.4-.7.8-1.1 1-.6.3-1.3.3-2.7.3H8.2c-1.4 0-2.1 0-2.7-.2-.4-.3-.8-.7-1-1.1-.3-.6-.3-1.3-.3-2.7V5"
        d="M8.5 4H14M3 6.8h16.5m-1.8 0-.7 9.6c0 1.4-.1 2.2-.4 2.7-.3.5-.7.9-1.2 1.1-.6.3-1.3.3-2.8.3H10c-1.5 0-2.2 0-2.8-.3-.5-.2-.9-.6-1.2-1-.3-.6-.3-1.4-.4-2.8l-.7-9.6m4.6 4v4.7m3.7-4.6v4.6"
      />
    </Icon>
  );
}
