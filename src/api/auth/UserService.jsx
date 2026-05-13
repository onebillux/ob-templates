import api, { setGlobalLoaderState } from '../API';

const UserServiceObjectfactory = () => {
  function getUserDetails(handleAxiosHeaders) {
    const resourceURL = 'userprofile';
    return api
      .get(resourceURL)
      .then((resp) => {
        if (resp) {
          handleAxiosHeaders &&
            handleAxiosHeaders(
              resp?.partyRoleId,
              resp?.tempLoggedInPartyRoleId
            );
        }
        // Set global loader to false after successful user profile API call
        setGlobalLoaderState(false);
        return resp;
      })
      .catch((error) => {
        // Set global loader to false in case of error
        setGlobalLoaderState(false);
        throw error;
      });
  }

  function getBranding() {
    const resourceURL = 'brandingThemeDetails';
    return api.get(resourceURL).then((resp) => {
      return resp;
    });
  }

  function getAccountNumber() {
    const resourceURL = 'partner/myAccount';
    return api.get(resourceURL, {}).then((resp) => {
      return resp;
    });
  }

  function getParentHierarchy() {
    const resourceURL = 'partners/parentHierarchy';
    return api.get(resourceURL).then((resp) => {
      return resp;
    });
  }

  function createFeedback(request) {
    const resourceURL = 'v1/feedback';
    return api.create(resourceURL, request).then((resp) => {
      return resp;
    });
  }

  function getPartnersBreadcrumb() {
    const resourceURL = `partners/breadCrumb`;
    return api.get(resourceURL).then((resp) => {
      return resp;
    });
  }
  return Object.freeze({
    getUserDetails,
    getBranding,
    getAccountNumber,
    getParentHierarchy,
    createFeedback,
    getPartnersBreadcrumb,
  });
};
const UserService = UserServiceObjectfactory();
export default UserService;
