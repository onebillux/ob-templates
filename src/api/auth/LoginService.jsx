import api from '../API';

const LoginServiceObjectfactory = () => {
  function login() {
    let resourceURL = '/oauth/token';
    resourceURL =
      resourceURL +
      '?grant_type=password&client_id=' +
      import.meta.env.VITE_APP_CLIENT_ID +
      '&client_secret=' +
      import.meta.env.VITE_APP_CLIENT_SECRET +
      '&username=' +
      import.meta.env.VITE_APP_ONEBILL_USERNAME +
      '&password=' +
      import.meta.env.VITE_APP_ONEBILL_PASSWORD +
      '&scope=trust';

    return api.getToken(resourceURL).then((resp) => {
      return resp;
    });
  }

  return Object.freeze({
    login,
  });
};
const LoginService = LoginServiceObjectfactory();
export default LoginService;
