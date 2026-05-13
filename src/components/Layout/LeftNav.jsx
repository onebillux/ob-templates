import { Transition } from '@headlessui/react';
import {
  Bars3Icon,
  HomeIcon,
  PaintBrushIcon,
  Squares2X2Icon,
  SwatchIcon,
} from '@heroicons/react/20/solid';
import { Fragment, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cx } from 'class-variance-authority';

import { ObButton } from '..';
import { OperationContext } from '../../DataStore/Context';
import OBLeftArrowIcon from '../obIcons/OBLeftArrowIcon';
import useSideMenuData from './useSideMenuData';
import './_leftnav.scss';

/**
 * App shell left navigation rail.
 *
 * Renders an icon rail that expands on hover (styling in `_leftnav.scss`,
 * ported verbatim from pricing-studio). Menu data comes from
 * `useSideMenuData`. Add nested submenus only when you have real features to
 * group — pricing-studio does this via HoverCard sub-panels inside each
 * menu item's data, not via expand/collapse UI.
 */
const iconMap = {
  home: HomeIcon,
  samples: SwatchIcon,
  figma: PaintBrushIcon,
  default: Squares2X2Icon,
};

export default function MainNav() {
  const { userOperation, handleNavigateToGWT } = useContext(OperationContext);
  const { items } = useSideMenuData();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <Transition show={userOperation.isNormalScreenView} as={Fragment}>
      <Transition.Child
        as={'aside'}
        id="menuaside"
        className="left-nav !overflow-x-hidden"
        enter="transform transition ease-in-out duration-500 sm:duration-700"
        enterFrom={` opacity-0 -translate-x-1/2`}
        enterTo={`opacity-100 translate-x-0`}
        leave="transform transition ease-in-out duration-500 sm:duration-700"
        leaveFrom={`translate-x-0 opacity-100 translate-x-0`}
        leaveTo={`opacity-0 -translate-x-1/2`}
      >
        <div className="navbar">
          <div className="menubar">
            {/* Back to host shell */}
            <div className="homeMenu">
              <div
                className="Home nav-item gap-3"
                onClick={handleNavigateToGWT}
              >
                <ObButton variant="link">
                  <OBLeftArrowIcon />
                </ObButton>
                <div className="menu-label">Back</div>
              </div>
            </div>

            <div className="my-2.5 h-0 w-full border-b border-dashed border-primary/30" />

            <div className="flex flex-1 flex-col space-y-3">
              {items.length === 0 ? (
                <div className="nav-item gap-3">
                  <ObButton variant="link">
                    <Bars3Icon className="h-5 w-5" />
                  </ObButton>
                  <div className="menu-label text-xs italic text-gray-500">
                    Add items in useSideMenuData.jsx
                  </div>
                </div>
              ) : (
                items.map((item) => {
                  const Icon = iconMap[item.iconName] ?? iconMap.default;
                  const active = isActive(item.path);
                  return (
                    <div
                      key={item.id}
                      className={cx(
                        item.id,
                        'nav-item gap-3',
                        active && 'ob-active-menu'
                      )}
                      onClick={() => item.path && navigate(item.path)}
                    >
                      <ObButton variant="link">
                        <Icon className="h-5 w-5" />
                      </ObButton>
                      <div className="menu-label">{item.label}</div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </Transition.Child>
    </Transition>
  );
}
