import { useContext } from 'react';
import { FormattedMessage } from 'react-intl';
import * as Popover from '@radix-ui/react-popover';

import { OBHelpcircleIcon } from './obIcons';
import OBChevronDownIcon from './obIcons/OBChevronDownIcon';
import OBLoginUserIcon from './obIcons/OBLoginUserIcon';
import OBLogoutIcon from './obIcons/OBLogoutIcon';
import ObUserIcon from './obIcons/ObUserIcon';
import { ObButton } from '.';
import { UserContext } from '@/DataStore/Context';

/**
 * App shell header.
 *
 * Minimal shell-level header for the starter. It shows the brand strip,
 * the signed-in user (from `UserContext`), and a logout affordance.
 *
 * The original pricing-studio Header also ships a QuickFinder global search, a
 * proxy-login flow, a help-links dropdown tied to the current URL, and a
 * feedback modal. Port any of those across when you need them — they all live
 * in `pricing-studio/src/components/Header.jsx` and are wired through
 * `ProductStore`, `useProxyService`, and `useProductHelper`, which this starter
 * deliberately does not include.
 */
export default function Header() {
  const userData = useContext(UserContext);

  const handleLogout = () => {
    // Hook up your real logout flow here.
    window.location.href = '/logout';
  };

  return (
    <header className="main-header flex items-center justify-between border-b border-gray-300 bg-surface-primary px-4 py-2">
      <div className="flex items-center gap-3">
        <span className="font-display text-lg font-semibold text-primary brightness-[.4]">
          {userData?.branding?.businessName ?? (
            <FormattedMessage
              id="_AppName_"
              defaultMessage="OneBill Shell Starter"
            />
          )}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <ObButton
          variant="link"
          aria-label="Help"
          onClick={() => window.open('https://onebill.support/', '_blank')}
        >
          <OBHelpcircleIcon className="h-5 w-5" />
        </ObButton>

        <Popover.Root>
          <Popover.Trigger asChild>
            <ObButton
              variant="custom"
              className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-primary/10"
            >
              <ObUserIcon className="h-5 w-5" />
              <span className="max-w-[10rem] truncate text-sm">
                {userData?.userName ?? userData?.firstName ?? 'User'}
              </span>
              <OBChevronDownIcon className="h-4 w-4" />
            </ObButton>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              align="end"
              sideOffset={4}
              className="z-40 min-w-[10rem] rounded-md border border-gray-300 bg-white shadow-lg"
            >
              <ul className="py-1 text-sm">
                <li>
                  <ObButton
                    variant="custom"
                    className="flex w-full items-center gap-2 px-3 py-2 hover:bg-primary/5"
                  >
                    <OBLoginUserIcon className="h-4 w-4" />
                    <FormattedMessage
                      id="_Profile_"
                      defaultMessage="Profile"
                    />
                  </ObButton>
                </li>
                <li>
                  <ObButton
                    variant="custom"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50"
                  >
                    <OBLogoutIcon className="h-4 w-4" />
                    <FormattedMessage
                      id="_Logout_"
                      defaultMessage="Log out"
                    />
                  </ObButton>
                </li>
              </ul>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </header>
  );
}
