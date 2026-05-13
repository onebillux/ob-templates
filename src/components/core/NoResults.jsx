import React from 'react';
import { FormattedMessage } from 'react-intl';

const NoResults = () => (
  <div className="place-center h-full overflow-hidden">
    <div className="place-center">
      <div className="-mt-12 max-w-lg">
        {/* You can add an image here if needed, e.g. <img src={emptyStatus} ... /> */}
        <div
          id="trialUnavailable"
          className="-mt-32 text-center text-base text-gray-500"
        >
          <p>
            <FormattedMessage id={'_NoResultsFound_'} />
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default NoResults;