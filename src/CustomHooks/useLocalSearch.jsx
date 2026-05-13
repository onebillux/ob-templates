import { useMemo } from 'react';

const useLocalSearch = (
  array = [],
  searchString = '',
  columns = [],
  caseSensitive = false,
  startsWith = false
) => {
  const resultList = useMemo(() => {
    let resultData =
      searchString?.length > 0
        ? columns?.length > 0
          ? columns?.map((value) =>
              startsWith && caseSensitive
                ? array?.filter((data) =>
                    data[value]?.toString().startsWith(searchString)
                  )
                : startsWith
                  ? array?.filter((data) =>
                      data[value]
                        ?.toString()
                        .toUpperCase()
                        .startsWith(searchString.toUpperCase())
                    )
                  : caseSensitive
                    ? array?.filter((data) =>
                        data[value]?.toString().includes(searchString)
                      )
                    : array?.filter((data) =>
                        data[value]
                          ?.toString()
                          .toUpperCase()
                          .includes(searchString.toUpperCase())
                      )
            )
          : startsWith && caseSensitive
            ? array?.filter((data) => data?.toString().startsWith(searchString))
            : startsWith
              ? array?.filter((data) =>
                  data
                    ?.toString()
                    .toUpperCase()
                    .startsWith(searchString.toUpperCase())
                )
              : caseSensitive
                ? array?.filter((data) =>
                    data.toString().includes(searchString)
                  )
                : array?.filter((data) =>
                    data
                      ?.toString()
                      .toUpperCase()
                      .includes(searchString.toUpperCase())
                  )
        : array;
    resultData = resultData
      ?.flat(4)
      ?.map(JSON.stringify)
      .filter((e, i, a) => i === a.indexOf(e))
      .map(JSON.parse);

    return resultData;
  }, [searchString, columns, array, startsWith, caseSensitive]);

  return resultList;
};

export default useLocalSearch;
