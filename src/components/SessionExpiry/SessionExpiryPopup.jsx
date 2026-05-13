import { useCallback, useState, useEffect, useRef } from 'react';
import { ObModal } from '@/components';
import { FormattedMessage } from 'react-intl';
import './SessionExpiryPopup.css';
import { createPortal } from 'react-dom';
import Tippy from '@tippyjs/react';

const outIcon =
  'data:image/png;base64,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';
const loginIcon =
  'data:image/png;base64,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';

const BouncingPopup = ({ children, onBackgroundClick }) => {
  const [position, setPosition] = useState({ x: 350, y: 200 });
  const [direction, setDirection] = useState({ dx: 1, dy: 1 });
  const boxRef = useRef(null);
  const animationRef = useRef(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const animate = () => {
      if (!isPausedRef.current && boxRef.current) {
        const boxWidth = 350;
        const boxHeight = 200;
        const maxX = window.innerWidth - boxWidth;
        const maxY = window.innerHeight - boxHeight;

        setPosition((prev) => {
          let newX = prev.x + direction.dx;
          let newY = prev.y + direction.dy;
          let newDx = direction.dx;
          let newDy = direction.dy;

          if (newX <= 0 || newX >= maxX) {
            newDx *= -1;
          }
          if (newY <= 0 || newY >= maxY) {
            newDy *= -1;
          }

          if (newDx !== direction.dx || newDy !== direction.dy) {
            setDirection({ dx: newDx, dy: newDy });
          }

          return {
            x: Math.max(0, Math.min(newX, maxX)),
            y: Math.max(0, Math.min(newY, maxY)),
          };
        });
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [direction]);

  const handleMouseEnter = () => {
    isPausedRef.current = true;
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
  };

  const portalContent = (
    <>
      <div className="session-dimmed-background" onClick={onBackgroundClick} />
      <div
        ref={boxRef}
        className="bouncing-popup"
        style={{
          left: position.x,
          top: position.y,
          width: '350px',
          height: '200px',
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </div>
    </>
  );
  return createPortal(portalContent, document.body);
};

const SessionExpiryPopup = ({
  controlState,
  onStayLoggedIn,
  onLogout,
  remainingTime,
  isExpired,
}) => {
  const handleStayLoggedIn = useCallback(() => {
    onStayLoggedIn();
    controlState.handleClose();
  }, [onStayLoggedIn, controlState]);

  const handleLogout = useCallback(() => {
    onLogout();
    if (!isExpired) {
      controlState.handleClose();
    }
  }, [onLogout, controlState, isExpired]);

  const formatTime = (seconds) => {
    const totalSeconds = Math.floor(seconds);

    if (totalSeconds >= 3600) {
      const h = Math.floor(totalSeconds / 3600)
        .toString()
        .padStart(2, '0');
      const m = Math.floor((totalSeconds % 3600) / 60)
        .toString()
        .padStart(2, '0');
      const s = (totalSeconds % 60).toString().padStart(2, '0');
      return `${h}:${m}:${s}`;
    } else {
      const m = Math.floor(totalSeconds / 60)
        .toString()
        .padStart(2, '0');
      const s = (totalSeconds % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    }
  };

  if (!isExpired) {
    return (
      <BouncingPopup onBackgroundClick={handleStayLoggedIn}>
        <div
          className="session-popup flex h-full flex-col rounded-lg bg-white p-5"
          style={{ backgroundColor: '#fffff5' }}
        >
          <div className="session-popup__content flex h-full w-full flex-col justify-between text-center">
            <div
              className="flex flex-grow flex-col items-center justify-center"
              style={{ marginBottom: '10px' }}
            >
              <div className="session-popup__message mb-2 text-base font-medium text-gray-800">
                <FormattedMessage id="_SessionExpiryCountdown_" />
              </div>
              <div
                className="session-popup__timer text-6xl pb-5 font-mono font-bold text-red-600"
                style={{
                  fontFamily: 'digital, monospace',
                  letterSpacing: '4px',
                }}
              >
                {formatTime(remainingTime)}
              </div>
            </div>
            <div
              className="session-popup__actions mt-auto flex w-full"
              style={{
                justifyContent: 'space-between',
                height: '50px',
                padding: '12px',
              }}
            >
              <div
                style={{ position: 'absolute', left: '20px', bottom: '20px' }}
              >
                <button
                  onClick={handleStayLoggedIn}
                  className="session-popup__stay-button"
                  variant="outlined"
                  style={{
                    border: '2px solid #e2d8e5',
                    color: '#4b5563',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    backgroundColor: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    boxShadow: '0 0 2px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  <img
                    src={loginIcon}
                    alt="Stay Logged In"
                    className="mr-2 h-6 w-6"
                    style={{
                      filter:
                        'invert(32%) sepia(15%) saturate(380%) hue-rotate(182deg) brightness(90%) contrast(87%)',
                    }}
                  />
                  <FormattedMessage id="_StayLoggedIn_" />
                </button>
              </div>
              <div
                style={{ position: 'absolute', right: '20px', bottom: '20px' }}
              >
                <Tippy
                  content={<FormattedMessage id="_LogoutNow_" />}
                  placement="top"
                  zIndex={11000}
                >
                  <button
                    onClick={handleLogout}
                    className="session-popup__logout-button"
                    variant="text"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'white',
                      padding: '8px',
                      minWidth: 'auto',
                      color: 'red',
                    }}
                  >
                    <img
                      src={outIcon}
                      alt="Logout"
                      className="h-8 w-8"
                      style={{
                        filter:
                          'invert(13%) sepia(94%) saturate(7466%) hue-rotate(0deg) brightness(95%) contrast(118%)',
                      }}
                    />
                  </button>
                </Tippy>
              </div>
            </div>
          </div>
        </div>
      </BouncingPopup>
    );
  }

  // Use portal for the expired session modal
  return createPortal(
    <ObModal
      size="md"
      titleStyle="header_style p-3.5"
      footerStyle="footer_style space-x-2"
      bodyStyle="!overflow-visible p-9"
      backdrop="static"
      position="center"
      title={<FormattedMessage id="_SessionExpiredTitle_" />}
      controlState={controlState}
      isDefaultButton={false}
      isCloseIcon={false}
      isFooter={true}
      isBackgroundClick={false}
      isSubmit={false}
      closeButtonChildren={<FormattedMessage id="_LoginAgain_" />}
      onClose={handleLogout}
    >
      <div className="flex flex-col items-center space-y-4">
        <div className="text-lg text-center font-bold text-red-600">
          <FormattedMessage id="_SessionExpiredMessage_" />
        </div>
      </div>
    </ObModal>,
    document.body
  );
};

export default SessionExpiryPopup;
