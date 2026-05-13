import { useContext } from 'react';
import { isNullOrUndefined } from 'util';
import { UserContext } from '../DataStore/Context';

const useConfiguration = () => {
  const userData = useContext(UserContext);
  return (configurationName) => {
    if (isNullOrUndefined(userData?.configuration?.[configurationName])) {
      return false;
    }
    return userData?.configuration?.[configurationName];
  };
};

export default useConfiguration;
