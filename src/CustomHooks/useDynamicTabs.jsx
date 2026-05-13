import { useCallback, useEffect, useState } from 'react';

const useDynamicTabs = (object) => {
  const [tabRoute, setTabRoute] = useState({
    array: [],
    valueToIndex: {},
    indexToValue: {},
    isLoading: true,
  });

  const getResult = useCallback(() => {
    let arr = [];
    let valueToIndex = {};
    let indexToValue = {};
    object &&
      Object.entries(object).map((data) => {
        if (data[1]) {
          arr = [...arr, data[0]];
          valueToIndex = {
            ...valueToIndex,
            [data[0]]: arr.indexOf(data[0]),
          };
          indexToValue = {
            ...indexToValue,
            [arr.indexOf(data[0])]: data[0],
          };
        }
      });
    return {
      arr,
      valueToIndex,
      indexToValue,
    };
  }, [object]);

  useEffect(() => {
    JSON.stringify(getResult()?.arr) !== JSON.stringify(tabRoute.array) &&
      setTabRoute((prev) => ({
        ...prev,
        array: getResult()?.arr,
        valueToIndex: getResult()?.valueToIndex,
        indexToValue: getResult()?.indexToValue,
        isLoading: false,
      }));
  }, [getResult, tabRoute.array]);

  return {
    list: tabRoute.array,
    valueToIndex: tabRoute.valueToIndex,
    indexToValue: tabRoute.indexToValue,
    isLoading: tabRoute.isLoading,
  };
};

export default useDynamicTabs;
