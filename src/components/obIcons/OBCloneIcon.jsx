import Icon from './OBIcon';

export default function OBCloneIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.5 8.7V6.5c0-.9 0-1.3.2-1.6.1-.3.3-.6.6-.7.3-.2.8-.2 1.6-.2h5.7c.8 0 1.3 0 1.6.2.3.1.5.4.6.7.2.3.2.7.2 1.6v6c0 .8 0 1.3-.2 1.6-.1.3-.3.5-.6.7-.3.2-.8.2-1.6.2h-2.1m-8.1 4.7h5.7c.8 0 1.3 0 1.6-.2.3-.2.5-.4.6-.7.2-.3.2-.8.2-1.6v-6c0-.9 0-1.3-.2-1.6-.1-.3-.3-.6-.6-.7-.3-.2-.8-.2-1.6-.2H7.4c-.8 0-1.3 0-1.6.2-.3.1-.5.4-.6.7-.2.3-.2.7-.2 1.6v6c0 .8 0 1.3.2 1.6.1.3.3.5.6.7.3.2.8.2 1.6.2Z"
      />
    </Icon>
  );
}
