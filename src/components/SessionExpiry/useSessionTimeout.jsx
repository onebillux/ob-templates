import { useState, useEffect, useCallback, useRef } from 'react';

// Session timeout configuration
const SESSION_CONFIG = {
  MIN_WARNING_TIME: 30,
  WARNING_PERCENTAGE: 0.10,
  CHECK_INTERVAL: 1000,
  STORAGE: {
    LAST_ACTIVITY: 'ob_session_last_activity',
    SESSION_SYNC: 'ob_session_sync',
  },
};

export const useSessionTimeout = (dispatcher) => {
  const [timeoutState, setTimeoutState] = useState({
    state: 'active',
    timeoutDuration: null,
    remainingTime: Infinity,
    lastActivityTime: Date.now(),
  });

  const checkTimeoutRef = useRef(null);

  const updateTimeout = useCallback((duration) => {
    const currentTime = Date.now();

    setTimeoutState((prev) => {
      if (
        prev.timeoutDuration !== duration ||
        currentTime - prev.lastActivityTime > 5000
      ) {
        localStorage.setItem(
          SESSION_CONFIG.STORAGE.LAST_ACTIVITY,
          currentTime.toString()
        );
        localStorage.setItem(
          SESSION_CONFIG.STORAGE.SESSION_SYNC,
          JSON.stringify({
            action: 'activity',
            timestamp: currentTime,
            duration: duration,
          })
        );

        return {
          state: 'active',
          timeoutDuration: duration,
          remainingTime: duration,
          lastActivityTime: currentTime,
        };
      }
      return prev;
    });
  }, []);

  const getWarningThreshold = useCallback((duration) => {
    return Math.max(
      SESSION_CONFIG.MIN_WARNING_TIME,
      Math.round(duration * SESSION_CONFIG.WARNING_PERCENTAGE)
    );
  }, []);

  const useDebounce = (fn, delay) => {
    const timeoutRef = useRef(null);
    const lastCallTimeRef = useRef(0);

    return useCallback(
      async (...args) => {
        const now = Date.now();

        if (now - lastCallTimeRef.current >= delay) {
          lastCallTimeRef.current = now;
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
          }
          return fn(...args);
        } else {
          return new Promise((resolve) => {
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
            }

            timeoutRef.current = setTimeout(
              async () => {
                lastCallTimeRef.current = Date.now();
                const result = await fn(...args);
                resolve(result);
              },
              delay - (now - lastCallTimeRef.current)
            );
          });
        }
      },
      [fn, delay]
    );
  };

  const checkSessionBase = useCallback(async () => {
    try {
      const response = await dispatcher.CHECK_SESSION();

      if (response?.sessionTimeoutSeconds) {
        updateTimeout(response.sessionTimeoutSeconds);
        return true;
      }
      return false;
    } catch (error) {
      console.error('[useSessionTimeout] Error checking session:', error);
      return false;
    }
  }, [dispatcher, updateTimeout]);

  const checkSession = useDebounce(checkSessionBase, 2000);

  const refreshSessionBase = useCallback(async () => {
    try {
      const response = await dispatcher.REFRESH_SESSION();

      if (response?.sessionTimeoutSeconds) {
        updateTimeout(response.sessionTimeoutSeconds);
        return true;
      }
      return false;
    } catch (error) {
      console.error('[useSessionTimeout] Error refreshing session:', error);
      return false;
    }
  }, [dispatcher, updateTimeout]);

  const refreshSession = useDebounce(refreshSessionBase, 2000);

  const handleStorageChange = useCallback((event) => {
    if (event.key === SESSION_CONFIG.STORAGE.SESSION_SYNC && event.newValue) {
      try {
        const data = JSON.parse(event.newValue);
        if (data && data.action === 'activity') {
          setTimeoutState((prev) => {
            if (data.timestamp > prev.lastActivityTime) {
              return {
                state: 'active',
                timeoutDuration: data.duration,
                remainingTime: data.duration,
                lastActivityTime: data.timestamp,
              };
            }
            return prev;
          });
        } else if (data && data.action === 'expired') {
          setTimeoutState((prev) => {
            if (prev.state !== 'expired') {
              return { ...prev, state: 'expired', remainingTime: 0 };
            }
            return prev;
          });
        }
      } catch (error) {
        console.error(
          '[useSessionTimeout] Error parsing storage event:',
          error
        );
      }
    }
  }, []);

  useEffect(() => {
    const checkTimeout = () => {
      const currentTime = Date.now();
      const elapsed = (currentTime - timeoutState.lastActivityTime) / 1000;
      const remaining = timeoutState.timeoutDuration - elapsed;

      if (remaining <= 0) {
        setTimeoutState((prev) => ({
          ...prev,
          state: 'expired',
          remainingTime: 0,
        }));

        localStorage.setItem(
          SESSION_CONFIG.STORAGE.SESSION_SYNC,
          JSON.stringify({
            action: 'expired',
            timestamp: currentTime,
          })
        );
      } else if (
        remaining <= getWarningThreshold(timeoutState.timeoutDuration)
      ) {
        setTimeoutState((prev) => ({
          ...prev,
          state: 'warning',
          remainingTime: remaining,
        }));
      } else {
        setTimeoutState((prev) => ({ ...prev, remainingTime: remaining }));
      }
    };

    if (checkTimeoutRef.current) {
      clearInterval(checkTimeoutRef.current);
    }

    if (timeoutState.timeoutDuration) {
      checkTimeoutRef.current = setInterval(
        checkTimeout,
        SESSION_CONFIG.CHECK_INTERVAL
      );
      checkTimeout();
    }

    return () => {
      if (checkTimeoutRef.current) {
        clearInterval(checkTimeoutRef.current);
      }
    };
  }, [
    timeoutState.timeoutDuration,
    timeoutState.lastActivityTime,
    getWarningThreshold,
  ]);

  useEffect(() => {
    const lastActivity = localStorage.getItem(
      SESSION_CONFIG.STORAGE.LAST_ACTIVITY
    );
    if (lastActivity) {
      const lastActivityTime = parseInt(lastActivity, 10);
      if (!isNaN(lastActivityTime)) {
        setTimeoutState((prev) => ({
          ...prev,
          lastActivityTime: Math.max(prev.lastActivityTime, lastActivityTime),
        }));
      }
    }

    window.addEventListener('storage', handleStorageChange);

    const initialCheck = async () => {
      await checkSession();
    };
    initialCheck();

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return {
    timeoutState,
    checkSession,
    refreshSession,
  };
}; 