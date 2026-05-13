import { CommonConstants } from '@/constants/CommonConstants';
import { ConfigurationConstants } from '@/constants/Constants';
import { useConfiguration } from '@/CustomHooks';
export default function useStateDropDownHelper() {
  const configurationValue = useConfiguration();
  const getStateMetaOptions = (stateMetaData) => {
    return stateMetaData?.map((state) => ({
      name: state?.name,
      label: `${state?.name}(${
        state?.code ? state?.code : state?.name?.slice(0, 2)?.toUpperCase()
      })`,
      value: state?.code
        ? state?.code
        : state?.name?.slice(0, 2)?.toUpperCase(),
      code: state?.code ? state?.code : state?.name?.slice(0, 2)?.toUpperCase(),
    }));
  };
  const getStateNameFromCode = (code, stateMetaData) => {
    return stateMetaData?.find((state) =>
      state?.code
        ? state?.code === code
        : state?.name?.slice(0, 2)?.toUpperCase() === code
    )?.name;
  };

  const getStateOptionValue = (stateValue, stateMetaData) => {
    return stateValue
      ? {
          label: stateValue
            ? getStateNameFromCode(stateValue, stateMetaData) +
              ` (${stateValue})`
            : '',
          value: stateValue ?? '',
        }
      : '';
  };
  const isStateDropDownRequired = (countryHasStates=true) => {
    return (
      configurationValue?.(ConfigurationConstants.TAX_INTEGRATOR_EXTERNAL) !==
      CommonConstants.EZtax_AVALARA_TAX_FOR_COMMUNICATION && countryHasStates
    );
  };

  return {
    getStateMetaOptions,
    getStateNameFromCode,
    getStateOptionValue,
    isStateDropDownRequired,
  };
}
