import { useContext } from 'react';
import { isNullOrUndefined } from 'util';
import { UserContext } from '../DataStore/Context';

const usePermission = () => {
  const userData = useContext(UserContext);
  const isAccessAvailable = (permission, action, isProxy) => {
    if (
      isNullOrUndefined(
        userData?.permissions?.permissionAuthoritiesMap[permission]
      )
    ) {
      return false;
    }
    let accessLevel =
      userData?.permissions?.isProxied || isProxy
        ? userData.permissions.permissionAuthoritiesMap[permission]
            .proxyAccessLevel
        : userData.permissions.permissionAuthoritiesMap[permission].accessLevel;

    switch (action) {
      case 'create':
        if (accessLevel.charAt(0) === '1') return true;
        else return false;
      case 'read':
        if (accessLevel.charAt(1) === '1') return true;
        else return false;
      case 'update':
        if (accessLevel.charAt(2) === '1') return true;
        else return false;
      case 'delete':
        if (accessLevel.charAt(3) === '1') return true;
        else return false;
      default:
        return false;
    }
  };
  return isAccessAvailable;
};

export default usePermission;
