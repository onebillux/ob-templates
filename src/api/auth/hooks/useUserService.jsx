import { useMemo } from 'react';
import ACTION_TYPES from '../../../CustomHooks/useService/types';
import useService from '../../../CustomHooks/useService/useService';
import UserService from '../UserService';

export const SERVICE_TYPES = Object.freeze({
  CLEAR_ERROR_MESSAGE: 'CLEAR_ERROR_MESSAGE',
  GET_USER_DETAILS: 'GET_USER_DETAILS',
  GET_BRANDING_DETAILS: 'GET_BRANDING_DETAILS',
  GET_ACCOUNT_NUMBER: 'GET_ACCOUNT_NUMBER',
  CREATE_FEEDBACK: 'CREATE_FEEDBACK',
  GET_PARTNER_BREADCRUMB_DETAILS: 'GET_PARTNER_BREADCRUMB_DETAILS',
});

// Reducers
const dataReducer = (state, action) => {
  if (action.type !== ACTION_TYPES.SUCCESS) {
    return state;
  }
  switch (action.serviceType) {
    case SERVICE_TYPES.GET_USER_DETAILS:
      return {
        ...state,
        ...action.data,
        tempLoggedInPartyRoleId: action?.data?.tempLoggedInPartyRoleId,
        proxyViewloggedInRoleName: action?.data?.proxyViewloggedInRoleName,
        partyRoleType: action?.data?.partyRoleType,
        proxyUserName: action?.data?.proxyUserName,
        accountId: action?.data?.accountId,
        businessprofileImageString: action?.data?.businessprofileImageString,
      };
    case SERVICE_TYPES.GET_BRANDING_DETAILS:
      return { ...state, ...action.data };
    case SERVICE_TYPES.GET_ACCOUNT_NUMBER:
      return {
        ...state,
        ...action.data,
      };
    case SERVICE_TYPES.GET_PARTNER_BREADCRUMB_DETAILS:
      return {
        ...state,
        ...action.data,
        proxyInfoList: action.data?.proxyInfoList ?? [],
      };
    case SERVICE_TYPES.CREATE_FEEDBACK:
      return action?.data;
    case SERVICE_TYPES.CLEAR_DATA:
      return null;
    default: {
      return state;
    }
  }
};

const successMessages = () => ({});

export const useUserService = (initialState) => {
  const { data, isLoading, errorMessage, serviceDispatch, dispatch } =
    useService(dataReducer, initialState, successMessages);

  const dispatcher = useMemo(
    () => ({
      [SERVICE_TYPES.GET_USER_DETAILS]: (handleAxiosHeaders) =>
        serviceDispatch(
          () => UserService.getUserDetails(handleAxiosHeaders),
          SERVICE_TYPES.GET_USER_DETAILS
        ),
      [SERVICE_TYPES.GET_BRANDING_DETAILS]: () =>
        serviceDispatch(
          () => UserService.getBranding(),
          SERVICE_TYPES.GET_BRANDING_DETAILS
        ),
      [SERVICE_TYPES.GET_ACCOUNT_NUMBER]: () =>
        serviceDispatch(
          () => UserService.getAccountNumber(),
          SERVICE_TYPES.GET_ACCOUNT_NUMBER
        ),

      [SERVICE_TYPES.CREATE_FEEDBACK]: (request) =>
        serviceDispatch(
          () => UserService.createFeedback(request),
          SERVICE_TYPES.CREATE_FEEDBACK
        ),
      [SERVICE_TYPES.GET_PARTNER_BREADCRUMB_DETAILS]: () =>
        serviceDispatch(
          () => UserService.getPartnersBreadcrumb(),
          SERVICE_TYPES.GET_PARTNER_BREADCRUMB_DETAILS
        ),
      [SERVICE_TYPES.CLEAR_ERROR_MESSAGE]: () =>
        dispatch({
          type: ACTION_TYPES.CLEAR_ERROR,
          serviceType: SERVICE_TYPES.CLEAR_ERROR_MESSAGE,
        }),
    }),

    [dispatch, serviceDispatch]
  );

  return { data, isLoading, errorMessage, dispatcher };
};
export default useUserService;
