import { useState } from 'react';

const useOpenState = (
  isOpenDefaultState = false,
  closeOperation,
  openOperation
) => {
  const [isOpen, setOpenState] = useState(isOpenDefaultState);
  const [data, setData] = useState(null);

  const handleClose = (val) => {
    setOpenState(false);
    setData(val);
    closeOperation?.();
  };
  const handleOpen = (val) => {
    setOpenState(true);
    setData(val);
    openOperation?.();
  };
  const handleToggle = (val) => {
    setOpenState(!isOpen);
    setData(val);
    isOpen ? closeOperation?.() : openOperation?.();
  };
  return {
    isOpen,
    setOpenState,
    handleClose,
    handleOpen,
    handleToggle,
    setData,
    data,
  };
};
export default useOpenState;
