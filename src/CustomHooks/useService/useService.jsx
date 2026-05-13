import { useMemo, useReducer } from 'react';
import createReducer from './reducers';
import ACTION_TYPES from './types';
import { toast } from 'react-toastify';

export const createServiceDispatch =
  (dispatch, successMessages) => (service, serviceType) => {
    dispatch({
      type: ACTION_TYPES.REQUEST,
      serviceType: serviceType,
    });
    return service()?.then(
      (response) => {
        const successMessage =
          successMessages?.(response)?.[serviceType] || null;
        dispatch({
          type: ACTION_TYPES.SUCCESS,
          serviceType: serviceType,
          data: response,
        });
        successMessage && toast['success'](successMessage);
        return true;
      },
      (error) => {
        dispatch({
          type: ACTION_TYPES.FAILURE,
          serviceType: serviceType,
          errorMessage: error.message || 'Something went wrong.',
        });
        return false;
      }
    );
  };

const useService = (dataReducer, initialState, successMessages = null) => {
  const combinedReducer = useMemo(
    () => createReducer(dataReducer),
    [dataReducer]
  );
  const [{ data, isLoading, errorMessage, successMessage }, dispatch] =
    useReducer(combinedReducer, initialState);

  const serviceDispatch = useMemo(
    () => createServiceDispatch(dispatch, successMessages),
    [dispatch, successMessages]
  );

  return {
    data,
    isLoading,
    errorMessage,
    successMessage,
    serviceDispatch,
    dispatch,
  };
};

export default useService;
