import { CommonErrorConstants } from '@/constants/CommonErrorConstants';
import { CommonConstants } from '@/constants/CommonConstants';
import { URLConstants } from '@/constants/URLConstants';
import { removeDuplicatesByProperty } from '@/utils/helper/ObUtils';
import axios from 'axios';
import { isNullOrUndefined } from 'util';

// Global loader state management
let globalLoaderState = false;
let heldApiCalls = [];

export const setGlobalLoaderState = (state) => {
  globalLoaderState = state;
  if (!state) {
    // Execute all held API calls when global loader is turned off
    executeHeldApiCalls();
  }
};

export const getGlobalLoaderState = () => {
  return globalLoaderState;
};
// List of proxy-related APIs that should be allowed during global loading
const ALLOWED_PROXY_APIS = [
  'userprofile', // getUserDataApi
  'proxy', // GET_PARTNER_PROXY_INFO
  'partners/validateRequestAndProxy', // VALIDATE_AND_PROXY
];
const isProxyApi = (url) => {
  return ALLOWED_PROXY_APIS.some((api) => url.includes(api));
};

const executeHeldApiCalls = () => {
  console.warn('Executing held API calls:', heldApiCalls.length);
  heldApiCalls.forEach(({ config, resolve, reject }) => {
    const updatedConfig = {
      ...config,
      headers: {
        ...config.headers,
        [CommonConstants.OB_PARTY_ROLE_ID]:
          axios.defaults.headers.common[CommonConstants.OB_PARTY_ROLE_ID] ||
          null,
        [CommonConstants.OB_TEMP_LOGGEDIN_PARTY_ROLE_ID]:
          axios.defaults.headers.common[
            CommonConstants.OB_TEMP_LOGGEDIN_PARTY_ROLE_ID
          ] || null,
      },
    };
    resolve(updatedConfig);
  });
  heldApiCalls = [];
};

// Session activity tracking
let sessionActivityCallback = null;
let lastApiActivityTimestamp = 0;
const API_ACTIVITY_THROTTLE_MS = 10000; // 10 seconds throttle

// Function to register a callback for session activity
export const registerSessionActivityCallback = (callback) => {
  sessionActivityCallback = callback;
};

// Internal function to notify about API activity
const notifyApiActivity = () => {
  if (sessionActivityCallback) {
    const now = Date.now();
    if (now - lastApiActivityTimestamp > API_ACTIVITY_THROTTLE_MS) {
      sessionActivityCallback();
      lastApiActivityTimestamp = now;
    }
  }
};

// Add request interceptor for activity tracking
axios.interceptors.request.use(
  (config) => {
    notifyApiActivity();
    // Hold API calls when global loader is active, except for proxy APIs
    if (globalLoaderState && !isProxyApi(config.url)) {
      console.warn('API call held due to global loader:', config.url);
      return new Promise((resolve, reject) => {
        heldApiCalls.push({ config: config || {}, resolve, reject });
      });
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

if (document.head.querySelector('[name~=_csrf_header][content]') !== null) {
  const csrfHeader = document.head.querySelector(
    '[name~=_csrf_header][content]'
  ).content;
  const csrfToken = document.head.querySelector(
    '[name~=_csrf][content]'
  ).content;
  axios.defaults.headers.common[`${csrfHeader}`] = `${csrfToken}`;
}

//handle and throw error
const validateResponse = (resp) => {
  //302 redirect case
  const requestUrl =
    window.location.origin + encodeURI(decodeURI(resp?.config?.url));
  const isRedirected =
    !isNullOrUndefined(resp?.request?.responseURL) &&
    resp?.request?.responseURL !== requestUrl;
  if (
    isNullOrUndefined(resp?.data?.status) &&
    !isNullOrUndefined(resp?.request?.responseURL) &&
    isRedirected &&
    resp?.request?.responseURL?.includes('1b_login.jsp')
  ) {
    if (import.meta.env.VITE_APP_NODE_ENV === 'production') {
      window.location.href = resp.request.responseURL;
    } else {
      // To handle dev mode (if the session is expired, automatically page will reload)
      window.location.reload();
    }
    return null;
  }

  if (
    isNullOrUndefined(resp) ||
    isNullOrUndefined(resp.data) ||
    isNullOrUndefined(resp.data.status) ||
    resp.data.status === 'OK' ||
    resp.data.status === '200'
  ) {
    return null;
  }

  let error = '';
  if (
    (!isNullOrUndefined(resp.data.validationResponse) &&
      !isNullOrUndefined(resp.data.validationResponse.validationErrorInfo)) ||
    (!isNullOrUndefined(resp.data.wsValidationResponse) &&
      !isNullOrUndefined(resp.data.wsValidationResponse.validationErrorInfo))
  ) {
    error = resp.data.validationResponse
      ? removeDuplicatesByProperty(
          resp.data.validationResponse.validationErrorInfo,
          'code',
          ''
        ).reduce(
          (acc, errorInfo) =>
            (acc === '' ? acc : acc + ' ') + errorInfo.message,
          ''
        )
      : resp.data.wsValidationResponse.validationErrorInfo.reduce(
          (acc, errorInfo) =>
            (acc === '' ? acc : acc + ' ') + errorInfo.message,
          ''
        );

    throw new Error(error);
  } else if (!isNullOrUndefined(resp.data.errorMessage)) {
    error = resp.data.errorMessage;
    throw new Error(error);
  }
};

export const API = () => {
  const serviceUrl = 'GatewayService/';
  let baseUrl;
  //Default timeout is 5 minutes
  axios.defaults.timeout = 300000;
  if (import.meta.env.VITE_APP_NODE_ENV === 'production') {
    baseUrl = '/ui-rest/' + serviceUrl;
    if (document.head.querySelector('[name~=_csrf_header][content]') !== null) {
      const csrfHeader = document.head.querySelector(
        '[name~=_csrf_header][content]'
      ).content;
      const csrfToken = document.head.querySelector(
        '[name~=_csrf][content]'
      ).content;
      axios.defaults.headers.common[`${csrfHeader}`] = `${csrfToken}`;
    }
  } else {
    baseUrl = '/rest/' + serviceUrl;
  }

  const setToken = (token) => {
    if (import.meta.env.VITE_APP_NODE_ENV !== 'production') {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  };

  const validateProxySession = (resp) => {
    if (
      resp?.data?.validationErrorInfo?.[0]?.code ===
      CommonErrorConstants.PROXY_CURRENT_SESSION_NOT_UPDATED
    ) {
      window.location.href = `${window.origin}/${URLConstants.PROXY_ACTION}`;
    }
  };

  const get = (resourceURL, toGet) => {
    if (toGet) {
      return axios.get(baseUrl + resourceURL, toGet).then(
        (resp) => {
          validateProxySession(resp);
          validateResponse(resp);
          return resp.data;
        },
        (error) => {
          console.log(error);
        }
      );
    } else {
      return axios.get(baseUrl + resourceURL).then(
        (resp) => {
          validateProxySession(resp);
          validateResponse(resp);
          return resp.data;
        },
        (error) => {
          console.log(error);
        }
      );
    }
  };

  const create = (resourceURL, toCreate = {}) => {
    return axios.post(baseUrl + resourceURL, toCreate).then(
      (resp) => {
        validateProxySession(resp);
        validateResponse(resp);
        return resp;
      },
      (error) => {
        console.log(error);
      }
    );
  };

  const update = (resourceURL, toUpdate = {}, config = {}) => {
    return axios.put(baseUrl + resourceURL, toUpdate, config).then(
      (resp) => {
        validateProxySession(resp);
        validateResponse(resp);
        return resp;
      },
      (error) => {
        console.log(error);
      }
    );
  };

  const toDelete = (resourceURL = {}) => {
    return axios.delete(baseUrl + resourceURL).then(
      (resp) => {
        validateProxySession(resp);
        validateResponse(resp);
        return resp;
      },
      (error) => {
        console.log(error);
      }
    );
  };

  const getToken = (resourceURL) => {
    return axios.post(resourceURL).then(
      (resp) => {
        validateResponse(resp);
        if (resp.data) {
          setToken(resp.data.access_token);
        }
        return resp;
      },
      (error) => {
        console.log(error);
      }
    );
  };

  const getAccessToken = () => {
    if (import.meta.env.VITE_APP_NODE_ENV !== 'production') {
      return axios.defaults.headers.common.Authorization.split('Bearer ')[1];
    } else {
      return axios.defaults.headers.common['X-XSRF-TOKEN'];
    }
  };

  const createServlet = (resourceURL, toCreate, config = null) => {
    const baseUrl = window.location.origin + '/onebill/';
    return axios.post(baseUrl + resourceURL, toCreate, config).then(
      (resp) => {
        validateResponse(resp);
        return resp;
      },
      (error) => {
        console.log(error);
      }
    );
  };

  return Object.freeze({
    get,
    create,
    getToken,
    update,
    toDelete,
    createServlet,
    getAccessToken,
  });
};

// export { createAPI }
const createAPI = API();
export default createAPI;
