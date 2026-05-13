import { useEvent, useOpenState } from '@/CustomHooks';
import useOuterEvent from '@/CustomHooks/useOuterEvent';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import * as Popover from '@radix-ui/react-popover';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ObCheckbox } from '..';
import { OBSearchIcon, OBXCloseIcon } from '../obIcons';
import FlexBox from './FlexBox/FlexBox';
import ObForm from './Form/Form';

const RSelect = ({
  options,
  onChange,
  isMulti,
  filterOption,
  selected,
  closeOnSelect = isMulti ? false : true,
  optionKeys = ['label', 'value'],
  isSearchaable = true,
  disabled,
  onInputChange,
  value,
  onOpenChange,
}) => {
  const [operaton, setOperation] = useState({
    selected: [],
    searchString: '',
    isRemove: false,
  });

  const dropdownState = useOpenState();
  const ulRef = useRef();
  const searchRef = useRef();
  const triggerRef = useRef();
  const closeRef = useRef();
  const filteredList = useMemo(() => {
    return filterOption
      ? options.filterOption(options, operaton.searchString)
      : options?.filter((option) =>
          option?.[optionKeys[0]]
            ?.toString()
            ?.toUpperCase()
            ?.includes(operaton.searchString?.toString()?.toUpperCase())
        );
  }, [filterOption, operaton.searchString, optionKeys, options]);
  useOuterEvent(
    ulRef,
    () => {
      if (
        !operaton.isRemove &&
        searchRef.current !== document.activeElement &&
        !ulRef?.current?.contains(document.activeElement)
      ) {
        dropdownState.handleClose();
        setOperation((prev) => ({ ...prev, searchString: '' }));
      }
    },
    true,
    true
  );

  useEvent((e) => {
    if (e.key === 'Escape') {
      dropdownState.handleClose();
      setOperation((prev) => ({ ...prev, searchString: '' }));
    }
  }, 'keydown');
  useEffect(() => {
    if (isMulti) {
      if (selected?.length > 0) {
        setOperation((prev) => ({
          ...prev,
          selected: options.filter((data) =>
            selected.some((s) => s === data?.[optionKeys[1]])
          ),
        }));
      }
    } else {
      if (selected?.toString()?.length > 0) {
        setOperation((prev) => ({
          ...prev,
          selected: Array.isArray(selected)
            ? selected
            : [options.find((data) => data?.[optionKeys[1]] === selected)],
        }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMulti, options, selected]);

  useEffect(() => {
    setOperation((prev) => ({
      ...prev,
      searchString: value,
    }));
  }, [value]);
  return (
    <div className="container relative w-full">
      <Popover.Root open={dropdownState.isOpen} onOpenChange={onOpenChange}>
        <Popover.Trigger ref={triggerRef} asChild>
          <button
            className={`flex !h-auto min-h-[2.2rem] w-full items-center justify-between gap-2 rounded-md bg-black/5 px-3 py-2 focus-within:bg-primary/10 ${
              disabled
                ? 'cursor-not-allowed border border-gray-300/60 bg-gray-300/20 text-gray-500/80'
                : 'shadow-inner'
            }`}
            onClick={() => {
              !disabled && !operaton.isRemove && dropdownState.handleOpen();
            }}
          >
            <FlexBox className={'flex-wrap gap-2'}>
              {operaton.selected?.length > 0 ? (
                isMulti ? (
                  operaton.selected.map((data, index) => (
                    <div
                      key={index + 1}
                      className="m-1 inline-flex items-center gap-2 rounded-full bg-black/5 px-2 py-0.5 shadow-inner-small"
                    >
                      <span className="p-2">{data?.[optionKeys[0]]}</span>

                      <span
                        className="cursor-pointer p-2"
                        ref={closeRef}
                        tabIndex={-1}
                        onMouseEnter={() =>
                          setOperation((prev) => ({
                            ...prev,
                            isRemove: true,
                          }))
                        }
                        onMouseLeave={() =>
                          setOperation((prev) => ({
                            ...prev,
                            isRemove: false,
                          }))
                        }
                        onClick={() => {
                          setOperation((prev) => ({
                            ...prev,
                            selected: prev.selected.filter(
                              (c) =>
                                c !==
                                options.find(
                                  (option) =>
                                    option?.[optionKeys[1]] ===
                                    data?.[optionKeys[1]]
                                )
                            ),
                            isRemove: false,
                          }));
                          onChange?.(
                            operaton.selected
                              .filter(
                                (c) =>
                                  c !==
                                  options.find(
                                    (option) =>
                                      option?.[optionKeys[1]] ===
                                      data?.[optionKeys[1]]
                                  )
                              )
                              .map((data) => data?.[optionKeys[1]])
                          );
                        }}
                      >
                        <OBXCloseIcon className="h-4 w-4 stroke-red-500" />
                      </span>
                    </div>
                  ))
                ) : (
                  <div
                    style={{
                      width: triggerRef?.current?.offsetWidth - 70 || 100,
                    }}
                    className="truncate"
                  >
                    {operaton.selected?.[0]?.[optionKeys[0]]}
                  </div>
                )
              ) : (
                <span className="px-3 py-1 text-gray-600">Select</span>
              )}
            </FlexBox>
            <span>
              <ChevronDownIcon className="h-5 w-5" />
            </span>
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="start"
            className={`z-30 w-full min-w-[20rem] rounded-md border border-gray-300 bg-surface-primary py-5 shadow-drop`}
            style={{ width: triggerRef?.current?.offsetWidth || 100 }}
            sideOffset={5}
            ref={ulRef}
            tabIndex={-1}
            onKeyDown={(e) => {
              if (
                isMulti &&
                e.key === 'Backspace' &&
                !(operaton.searchString?.length > 0)
              ) {
                const arr = operaton.selected?.slice(
                  0,
                  operaton.selected?.length - 1
                );
                setOperation((prev) => ({
                  ...prev,
                  selected: arr,
                }));
              }
            }}
          >
            {isSearchaable ? (
              <ObForm.Root
                className={'ob-container mb-5 px-5'}
                id="option-search-input"
              >
                <ObForm.Wrapper tabIndex={-1}>
                  <ObForm.Prefix>
                    <OBSearchIcon
                      stroke={'stroke-black'}
                      fill={'fill-none'}
                      className="h-5 w-5"
                    />
                  </ObForm.Prefix>
                  <ObForm.Input
                    type="search"
                    ref={searchRef}
                    value={value || operaton.searchString}
                    onChange={(e) => {
                      setOperation((prev) => ({
                        ...prev,
                        searchString: e.target.value,
                      }));
                      onInputChange(e);
                    }}
                  />
                </ObForm.Wrapper>
              </ObForm.Root>
            ) : null}
            <ul className="max-h-56 min-h-[5rem] w-full space-y-2 overflow-auto p-2">
              {filteredList?.length > 0 ? (
                filteredList?.map((option, index) =>
                  isMulti ? (
                    <li key={index + 1} className={`p-2.5`}>
                      <div className="flex justify-between">
                        <label
                          htmlFor={option?.[optionKeys[1]] + index}
                          className="w-full"
                        >
                          <span>{option?.[optionKeys[0]]}</span>
                        </label>

                        <ObCheckbox
                          id={option.id + index}
                          checked={operaton.selected.some(
                            (data) =>
                              data?.[optionKeys[1]] === option?.[optionKeys[1]]
                          )}
                          onChange={() => {
                            setOperation((prev) => ({
                              ...prev,
                              selected: prev.selected?.some(
                                (data) =>
                                  data?.[optionKeys[1]] ===
                                  option?.[optionKeys[1]]
                              )
                                ? prev.selected?.filter(
                                    (data) =>
                                      data?.[optionKeys[1]] !==
                                      option?.[optionKeys[1]]
                                  )
                                : [...prev.selected, option],
                            }));
                            onChange?.(
                              operaton.selected?.some(
                                (data) =>
                                  data?.[optionKeys[1]] ===
                                  option?.[optionKeys[1]]
                              )
                                ? operaton.selected
                                    ?.filter(
                                      (data) =>
                                        data?.[optionKeys[1]] !==
                                        option?.[optionKeys[1]]
                                    )
                                    .map((data) => data?.[optionKeys[1]])
                                : [
                                    ...operaton.selected.map(
                                      (data) => data?.[optionKeys[1]]
                                    ),
                                    option?.[optionKeys[1]],
                                  ]
                            );
                            closeOnSelect && dropdownState.handleClose();
                          }}
                        />
                      </div>
                    </li>
                  ) : (
                    <li
                      key={index + 1}
                      className={`rounded-full ${
                        operaton.selected?.[0]?.[optionKeys[1]] ===
                        option?.[optionKeys[1]]
                          ? 'shadow-drop'
                          : 'hover:shadow-inner-small'
                      }`}
                      onClick={() => {
                        setOperation((prev) => ({
                          ...prev,
                          selected: [option],
                        }));
                        onChange?.(option?.[optionKeys[1]]);
                        closeOnSelect && dropdownState.handleClose();
                      }}
                    >
                      <div className="px-3 py-2.5">
                        {option?.[optionKeys[0]]}
                      </div>
                    </li>
                  )
                )
              ) : (
                <li className="place-center py-10">
                  <div className="">
                    No results found for &quot;{operaton.searchString}&quot;
                  </div>
                </li>
              )}
            </ul>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
};

export default RSelect;
