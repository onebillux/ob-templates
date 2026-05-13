import api from '../api/API';

/**
 * Service for handling session-related API calls
 */
const SessionService = () => {
  function checkSession() {
    return api.get('ping').then((resp) => {
      return resp;
    }).catch((error) => {
      console.error('Error checking session:', error);
      throw error;
    });
  }

  function refreshSession() {
    return api.get('ping').then((resp) => {
      return resp;
    }).catch((error) => {
      console.error('Error refreshing session:', error);
      throw error;
    });
  }

  return Object.freeze({
    checkSession,
    refreshSession
  });
};

const sessionService = SessionService();
export default sessionService; 