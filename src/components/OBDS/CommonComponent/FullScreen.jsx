import { ObButton } from '@/components';
import { OperationContext } from '@/DataStore/Context';
import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
} from '@heroicons/react/24/outline';
import Tippy from '@tippyjs/react';
import { useContext } from 'react';
import { FormattedMessage } from 'react-intl';

const FullScreen = () => {
  const { userOperation, setUserOperation } = useContext(OperationContext);
  return (
    <div>
      <ObButton
        onClick={() => {
          setUserOperation({
            ...userOperation,
            isNormalScreenView: !userOperation.isNormalScreenView,
          });
          !userOperation.isNormalScreenView
            ? document.exitFullscreen()
            : document.documentElement?.requestFullscreen();
        }}
      >
        <Tippy
          content={
            <p>
              <FormattedMessage id="_F11Tooltip_" />
            </p>
          }
          className="bg-white"
          allowHTML={true}
        >
          {userOperation.isNormalScreenView ? (
            <ArrowsPointingOutIcon className="h-5 w-5" />
          ) : (
            <ArrowsPointingInIcon className="h-5 w-5" />
          )}
        </Tippy>
      </ObButton>
    </div>
  );
};

export default FullScreen;
