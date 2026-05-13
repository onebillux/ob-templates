import { ObButton, ObSlider } from '@/components';
import { OBSearchIcon } from '@/components/obIcons';
import { OperationContext } from '@/DataStore/Context';
import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';
import { useContext } from 'react';
import { FormattedMessage } from 'react-intl';
import FlexBox from '../FlexBox/FlexBox';
import ObSelect from '../Select/ObSelect';
import ObSearch from './ObSearch';

const GlobalSearchSlider = () => {
  const { userOperation, setUserOperation, globalFunction } =
    useContext(OperationContext);

  const handleGlobalSearch = () => {
    if (userOperation.globalSearchString?.length > 0) {
      setUserOperation((prev) => ({
        ...prev,
        isGlobalSearch: true,
      }));
      globalFunction.search();
    }
  };
  const resetGlobalSearch = () => {
    globalFunction.reset();
    setUserOperation((prev) => ({
      ...prev,
      globalSearchString: '',
      isGlobalSearch: false,
    }));
  };
  return (
    <ObSlider
      isDefaultButton
      buttonChildren={<OBSearchIcon />}
      buttonProps={{ variant: 'custom' }}
      position={'left'}
      title={<FormattedMessage id="_GlobalSearch_" />}
      titleStyle={'py-3 px-2 text-base shadow-drop'}
    >
      <div className="py-3">
        <FlexBox>
          <ObSearch
            controlState={{ isOpen: true }}
            placeholder="Search"
            setSearchString={(value) =>
              setUserOperation((prev) => ({
                ...prev,
                globalSearchString: value,
              }))
            }
            searchString={userOperation.globalSearchString}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleGlobalSearch();
              } else if (userOperation?.isGlobalSearch && e.key === 'Escape') {
                resetGlobalSearch();
              }
            }}
            onBlur={() =>
              setUserOperation((prev) => ({
                ...prev,
                show: !prev.show,
              }))
            }
            suffixElement={null}
            autoFocus
          />
          <ObSelect
            id="global-searchby"
            name="globalSearchby"
            // className="w-2/4"
            // className="block w-full  border-0 bg-transparent py-1.5 pr-7 text-gray-500 outline-none placeholder:text-sm placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
            value={userOperation.globalSearchBy}
            onChange={(e) =>
              setUserOperation((prev) => ({
                ...prev,
                globalSearchBy: e.target.value,
              }))
            }
          >
            {userOperation?.searchByTypes &&
              Object.entries(userOperation.searchByTypes).map((data) => (
                <option key={data[0]} value={data[0]}>
                  {data[1]}
                </option>
              ))}
          </ObSelect>
          <ObButton
            variant="primary"
            // className="w-full !rounded-none"
            // className="flex h-9 w-16 items-center justify-center bg-primary text-white group-focus-within:scale-x-95 group-focus-within:scale-y-90 "
            onClick={() => {
              handleGlobalSearch();
            }}
          >
            <MagnifyingGlassIcon className="h-5 w-5" />
          </ObButton>
          {userOperation?.isGlobalSearch ? (
            <ObButton
              variant="link"
              onClick={() => {
                resetGlobalSearch();
              }}
            >
              <FormattedMessage id="_Reset_" />
            </ObButton>
          ) : null}
        </FlexBox>
      </div>
    </ObSlider>
  );
};

export default GlobalSearchSlider;
