import { useContext } from 'react';
import { isNullOrUndefined } from 'util';
import { UserContext } from '../DataStore/Context';

const useFeature = () => {
  const userData = useContext(UserContext);
  const isFeatureEnabled = (featureName) => {
    if (isNullOrUndefined(userData?.features?.[featureName])) {
      return false;
    }
    return userData?.features?.[featureName];
  };
  return isFeatureEnabled;
};

export default useFeature;
