import { Tab } from '@headlessui/react';
import { cx } from 'class-variance-authority';
import { FormattedMessage } from 'react-intl';
import Tippy from '@tippyjs/react';
import './layout.css';

const Layout = () => {
  const Root = ({ className, children, ...rest }) => {
    return (
      <div className={cx('ob-layout', className)} {...rest}>
        {children}
      </div>
    );
  };
  const TabGroup = ({ children, className, ...rest }) => {
    return (
      <Tab.Group {...rest} as="div" className={cx('ob-tab-group', className)}>
        {children}
      </Tab.Group>
    );
  };
  const Tabs = ({ className, children, tabList, ...rest }) => {
    return (
      <Tab
        className={({ selected }) =>
          cx(
            'ob-tab',
            selected ? 'ob-tab-active' : 'ob-tab-inactive',
            typeof className === 'function'
              ? className({ selected })
              : className
          )
        }
        {...rest}
      >
        {({ selected }) => (
          <div
            className={cx(
              'ob-tab-title',
              selected || !(tabList?.length > 1)
                ? 'ob-tab-title-active'
                : 'ob-tab-title-inactive'
            )}
          >
            {typeof children === 'function' ? children({ selected }) : children}
          </div>
        )}
      </Tab>
    );
  };

  const TabList = ({
    errors,
    tabList,
    disabled,
    className,
    tabClassNames,
    children,
    ...rest
  }) => {
    return (
      <Tab.List
        className={cx('ob-tab-list branding-strip', className)}
        {...rest}
      >
        <div
          className={cx(
            'my-2 flex rounded-full px-2 py-1.5',
            'bg-black-50',
            'text-white'
          )}
        >
          {tabList?.map((tab, index) => (
            <Tabs key={index + 1} disabled={disabled} tabList={tabList}>
              <>
                {tabClassNames?.[tab] ? (
                  <Tippy content={<FormattedMessage id={`_${tab}_`} />}>
                    <span className={tabClassNames[tab]}>
                      <FormattedMessage id={`_${tab}_`} />
                    </span>
                  </Tippy>
                ) : (
                  <FormattedMessage id={`_${tab}_`} />
                )}
                {errors?.[index] ? (
                  <span className="required-field">*</span>
                ) : null}
              </>
            </Tabs>
          ))}
          {children}
        </div>
      </Tab.List>
    );
  };

  const TabPanels = ({ className, children, ...rest }) => {
    return (
      <Tab.Panels className={cx('ob-tab-panels', className)} {...rest}>
        {children}
      </Tab.Panels>
    );
  };
  const SubTab = ({ disabled, className, children, ...rest }) => {
    return (
      <Tab
        disabled={disabled}
        className={({ selected }) =>
          cx(
            'ob-sub-tab',
            selected ? 'ob-sub-tab-active' : 'ob-sub-tab-inactive',
            typeof className === 'function'
              ? className({ selected })
              : className
          )
        }
        {...rest}
      >
        {({ selected }) => (
          <>
            {typeof children === 'function' ? children({ selected }) : children}
          </>
        )}
      </Tab>
    );
  };
  const SubTabList = ({
    tabList,
    disabled,
    className,
    children,
    resultCount,
    resultCountRequired = true,
    ...rest
  }) => {
    return (
      <Tab.List className={cx('ob-sub-tab-list', className)} {...rest}>
        <div className="-mb-3 flex hidden lg:block">
          {tabList?.map((tab, index) => (
            <SubTab key={index + 1} disabled={disabled}>
              {({ selected }) => (
                <div className="flex items-center">
                  <span>
                    <FormattedMessage id={`_${tab}_`} />
                  </span>
                  {selected && resultCountRequired ? (
                    <span className="badge ml-1.5 !bg-primary/10 !text-primary">
                      {!disabled ? (resultCount ?? '0') : '0'}
                    </span>
                  ) : null}
                </div>
              )}
            </SubTab>
          ))}
        </div>

        {children}
      </Tab.List>
    );
  };

  const NeoTab = ({ disabled, className, children, ...rest }) => {
    return (
      <Tab
        disabled={disabled}
        className={({ selected }) =>
          cx(
            'ob-neo-tab',
            selected ? 'ob-neo-tab-active' : 'ob-neo-tab-inactive',
            typeof className === 'function'
              ? className({ selected })
              : className
          )
        }
        {...rest}
      >
        {({ selected }) => (
          <>
            {typeof children === 'function' ? children({ selected }) : children}
          </>
        )}
      </Tab>
    );
  };
  const NeoTabList = ({ tabList, disabled, className, children, ...rest }) => {
    return (
      <Tab.List className={cx('ob-neo-tab-list', className)} {...rest}>
        {tabList?.length > 0 ? (
          <div className="flex gap-3">
            {tabList?.map((tab, index) => (
              <NeoTab key={index + 1} disabled={disabled}>
                <FormattedMessage id={`_${tab}_`} />
              </NeoTab>
            ))}
          </div>
        ) : null}

        {children}
      </Tab.List>
    );
  };
  const TabPanel = ({ className, children, ...rest }) => {
    return (
      <Tab.Panel className={cx('ob-tab-panel', className)} {...rest}>
        {children}
      </Tab.Panel>
    );
  };

  return Object.freeze({
    Root,
    TabGroup,
    TabList,
    TabPanels,
    SubTabList,
    TabPanel,
    Tab: Tabs,
    SubTab,
    NeoTabList,
    NeoTab,
  });
};
const ObLayout = Layout();
export default ObLayout;
