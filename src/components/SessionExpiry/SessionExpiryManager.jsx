import { useEffect, useCallback, useRef } from 'react';
import { useOpenState } from '@/CustomHooks';
import SessionExpiryPopup from './SessionExpiryPopup';
import useSessionService from '@/hooks/useSessionService';
import { registerSessionActivityCallback } from '@/api/API';
import { useSessionTimeout } from './useSessionTimeout';

const SessionExpiryManager = () => {
  
  const { dispatcher } = useSessionService();
  const expiryModal = useOpenState(false);
  
  const sessionCallbackRegisteredRef = useRef(false);
  const { timeoutState, checkSession, refreshSession } = useSessionTimeout(dispatcher);

  // Handle popup visibility based on timeout state
  useEffect(() => {
    if (timeoutState.state === 'warning' && !expiryModal.isOpen) {
      expiryModal.handleOpen();
    } else if (timeoutState.state === 'active' && expiryModal.isOpen) {
      expiryModal.handleClose();
    }
  }, [timeoutState.state, expiryModal]);

  // Register session activity callback
  useEffect(() => {
    if (!sessionCallbackRegisteredRef.current) {
      
      const handleActivity = () => {
        if (!expiryModal.isOpen) {
          checkSession();
        }
      };

      registerSessionActivityCallback(handleActivity);
      sessionCallbackRegisteredRef.current = true;

      return () => {
        registerSessionActivityCallback(null);
        sessionCallbackRegisteredRef.current = false;
      };
    }
  }, [expiryModal.isOpen, checkSession]);

  const handleStayLoggedIn = useCallback(async () => {
    await refreshSession();
  }, [refreshSession]);

  const handleLogout = useCallback(() => {
    window.location.href = '/onebill/j_spring_security_logout';
  }, []);

  return expiryModal.isOpen ? (
    <SessionExpiryPopup
      controlState={expiryModal}
      onStayLoggedIn={handleStayLoggedIn}
      onLogout={handleLogout}
      remainingTime={timeoutState.remainingTime}
      isExpired={timeoutState.state === 'expired'}
    />
  ) : null;
};

export default SessionExpiryManager;
