// import { toast } from 'react-toastify'
import { useEffect } from 'react';
import { Slide, ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import '../assets/style.scss'

const ToasterMessages = ({
  message,
  className,
  variant = 'success',
  position = 'top-center',
  onClose,
  ...props
}) => {
  useEffect(() => {
    message &&
      toast[variant](message, {
        onClose: () => {
          onClose && onClose();
        },
      });
  }, [message]);

  return (
    message && (
      <ToastContainer
        autoClose={3000}
        position={position}
        hideProgressBar={false}
        className={className}
        closeOnClick={true}
        pauseOnHover={true}
        draggable={true}
        transition={Slide}
        toastClassName={'!min-h-0'}
        limit={1}
        icon={false}
        closeButton={false}
        {...props}
      />
    )
  );
};

export default ToasterMessages;
