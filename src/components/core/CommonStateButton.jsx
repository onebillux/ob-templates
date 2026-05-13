import ObButton from '../Button/ObButton';

const CommonStateButton = ({ openControls, children, ...props }) => {
  return (
    <ObButton
      onClick={openControls.handleOpen}
      data-toggle="transition"
      aria-haspopup="true"
      aria-expanded={openControls.isOpen ? 'true' : 'false'}
      {...props}
    >
      {children}
    </ObButton>
  );
};
CommonStateButton.defaultProps = {
  children: 'Open',
};
export default CommonStateButton;
