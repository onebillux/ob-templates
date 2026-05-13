import Tippy from '@tippyjs/react';
import { FormattedMessage } from 'react-intl';
import { OBHelpcircleIcon } from '../obIcons';

export default function ObHelpText({
  title,
  placement,
  helpText,
  className,
  ...rest
}) {
  return title ? (
    <div className={'flex items-center gap-2'} {...rest}>
      <h1 className={className ?? 'heading'}>
        {<FormattedMessage id={title} />}
      </h1>
      {helpText ? (
        <div className="ob-helptext">
          <Tippy
            content={<FormattedMessage id={helpText} />}
            placement={placement ?? 'right'}
          >
            <div>
              <OBHelpcircleIcon
                className="h-4 w-4 cursor-help stroke-gray-500"
                fill={'none'}
              />
            </div>
          </Tippy>
        </div>
      ) : null}
    </div>
  ) : null;
}
