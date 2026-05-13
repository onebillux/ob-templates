import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import Tippy from '@tippyjs/react';
import {
  BellIcon,
  ChevronLeftIcon,
  Cog6ToothIcon,
} from '@heroicons/react/20/solid';

import {
  ObAlert,
  ObBadge,
  ObButton,
  ObCard1,
  ObCheckbox,
  ObDropdown,
  ObDropdownItem,
  ObInput,
  ObModal,
  ObRadiobutton,
  ObSlider,
  ObToggle,
} from '@/components';
import ObLayout from '@/components/Layout/ObLayout';
import ObSpinner from '@/components/Spinner/ObSpinner';
import FlexBox from '@/components/OBDS/FlexBox/FlexBox';
import { useOpenState } from '@/CustomHooks';


const TITLE_TABS = ['Gallery'];

const Section = ({ title, children }) => (
  <section className="space-y-3">
    <h3 className="heading">{title}</h3>
    <div className="rounded-xl border border-gray-300 bg-white p-5 shadow-sm">
      {children}
    </div>
  </section>
);

/**
 * Component gallery — every primitive inside the ObLayout.Root shell.
 *
 * Mirrors the listing / create-update page shell so you can see how each
 * primitive sits inside the standard page frame (white card, branding
 * strip, body padding).
 */
const GalleryPage = () => {
  const navigate = useNavigate();
  const modal = useOpenState();
  const slider = useOpenState();
  const [toggle, setToggle] = useState(true);
  const [checkbox, setCheckbox] = useState(true);
  const [radio, setRadio] = useState('a');
  const [inputValue, setInputValue] = useState('');

  return (
    <ObLayout.Root className="relative">
      <ObButton
        variant="plainLink"
        className="absolute left-3 top-1.5 z-10 inline-flex items-center gap-1 !text-white"
        onClick={() => navigate('/samples')}
      >
        <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
        <FormattedMessage id="_Back_" defaultMessage="Back" />
      </ObButton>

      <ObLayout.TabGroup selectedIndex={0}>
        <ObLayout.TabList tabList={TITLE_TABS} />
        <ObLayout.TabPanels className="p-4">
          <div className="ob-spacing">
            {/* Buttons ------------------------------------------------ */}
            <Section title="Buttons">
              <FlexBox v-align="center" className="flex-wrap gap-3">
                <ObButton variant="primary">Primary</ObButton>
                <ObButton variant="secondary">Secondary</ObButton>
                <ObButton variant="danger">Danger</ObButton>
                <ObButton variant="neum">Neumorphic</ObButton>
                <ObButton variant="black">Black</ObButton>
                <ObButton variant="link">Link</ObButton>
                <ObButton variant="plainLink">Plain link</ObButton>
                <ObButton variant="primary" isLoading>
                  Loading
                </ObButton>
                <ObButton variant="primary" disabled>
                  Disabled
                </ObButton>
                <ObButton variant="primary" size="small">
                  Small
                </ObButton>
              </FlexBox>
            </Section>

            {/* Badges + status --------------------------------------- */}
            <Section title="Badges & status">
              <FlexBox v-align="center" className="flex-wrap gap-3">
                <ObBadge variant="primary">Primary</ObBadge>
                <ObBadge variant="secondary">Secondary</ObBadge>
                <ObBadge variant="success">Success</ObBadge>
                <ObBadge variant="warning">Warning</ObBadge>
                <ObBadge variant="danger">Danger</ObBadge>
                <ObBadge size="small" variant="primary">
                  Small
                </ObBadge>
              </FlexBox>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="StatusBadge ActiveStatus">Active</span>
                <span className="StatusBadge YetToStartStatus">
                  Yet to start
                </span>
                <span className="StatusBadge ExpriedStatus">Expired</span>
                <span className="StatusBadge InActiveStatus">Inactive</span>
              </div>
            </Section>

            {/* Alerts ------------------------------------------------- */}
            <Section title="Alerts">
              <div className="space-y-3">
                <ObAlert
                  show
                  variant="info"
                  title="Heads up"
                  description="Info alerts are used for neutral notices."
                  isCloseIcon={false}
                />
                <ObAlert
                  show
                  variant="success"
                  title="Saved"
                  description="Your changes have been saved."
                  isCloseIcon={false}
                />
                <ObAlert
                  show
                  variant="warning"
                  title="Careful"
                  description="You're about to do something that affects billing."
                  isCloseIcon={false}
                />
                <ObAlert
                  show
                  variant="danger"
                  title="Something went wrong"
                  description="The request failed. Try again in a moment."
                  isCloseIcon={false}
                />
              </div>
            </Section>

            {/* Inputs ------------------------------------------------- */}
            <Section title="Inputs">
              <div className="grid gap-4 md:grid-cols-2">
                <ObInput
                  label="Default input"
                  placeholder="Type something…"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  helpText="This is help text."
                />
                <ObInput
                  label="With error"
                  value="bad-email"
                  errorMessage="Enter a valid email address."
                  onChange={() => {}}
                />
                <ObInput
                  label="With success"
                  value="ok"
                  successMessage="Looks good."
                  onChange={() => {}}
                />
                <ObInput
                  label="Disabled"
                  value="Can't touch this"
                  disabled
                  onChange={() => {}}
                />
              </div>
            </Section>

            {/* Toggles + choice ------------------------------------- */}
            <Section title="Toggle, checkbox, radio">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-10">
                <ObToggle
                  checked={toggle}
                  onChange={setToggle}
                  label="Enable feature"
                  description="Controls whether the thing is on."
                />
                <ObCheckbox
                  label="I agree to the terms"
                  description="You can change this later."
                  checked={checkbox}
                  onChange={(e) => setCheckbox(e.target.checked)}
                />
                <div>
                  <div className="ob-label mb-2">Pick one:</div>
                  {['a', 'b', 'c'].map((v) => (
                    <ObRadiobutton
                      key={v}
                      name="demo-radio"
                      label={`Option ${v.toUpperCase()}`}
                      value={v}
                      checked={radio === v}
                      onChange={() => setRadio(v)}
                    />
                  ))}
                </div>
              </div>
            </Section>

            {/* Overlays --------------------------------------------- */}
            <Section title="Modal, slider, dropdown, tooltip">
              <FlexBox v-align="center" className="flex-wrap gap-3">
                <ObButton variant="primary" onClick={modal.handleOpen}>
                  Open modal
                </ObButton>
                <ObButton variant="primary" onClick={slider.handleOpen}>
                  Open slider
                </ObButton>
                <ObDropdown
                  buttonProps={{ variant: 'neum' }}
                  buttonChildren={
                    <span className="flex items-center gap-1">
                      <Cog6ToothIcon className="h-4 w-4" /> Actions
                    </span>
                  }
                >
                  <ObDropdownItem onSelect={() => alert('Rename')}>
                    Rename
                  </ObDropdownItem>
                  <ObDropdownItem onSelect={() => alert('Duplicate')}>
                    Duplicate
                  </ObDropdownItem>
                  <ObDropdownItem
                    className="text-red-600"
                    onSelect={() => alert('Delete')}
                  >
                    Delete
                  </ObDropdownItem>
                </ObDropdown>
                <Tippy content="I'm a Tippy tooltip">
                  <span className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2 py-1 text-sm">
                    <BellIcon className="h-4 w-4" /> Hover me
                  </span>
                </Tippy>
              </FlexBox>

              <ObModal
                controlState={modal}
                title="Sample modal"
                onClickSubmit={(close) => {
                  alert('Submitted');
                  close();
                }}
                submitButtonChildren="Confirm"
                closeButtonChildren="Cancel"
              >
                <p className="text-sm text-gray-700">
                  Modals come with a built-in title, close icon, scrollable
                  body, and a footer with cancel/submit buttons. Override any
                  of it via props.
                </p>
              </ObModal>

              <ObSlider
                controlState={slider}
                title={
                  <span className="p-4 font-semibold">Sample drawer</span>
                }
                size="md"
              >
                <div className="p-4 text-sm text-gray-700">
                  Sliders are right-side drawers by default. Pass{' '}
                  <code>position=&quot;left&quot;</code> to flip. Footer via{' '}
                  <code>footerChildren</code>.
                </div>
              </ObSlider>
            </Section>

            {/* Cards + misc ---------------------------------------- */}
            <Section title="Cards & loaders">
              <div className="grid gap-4 md:grid-cols-2">
                <ObCard1 title="Card title">
                  <div className="p-4 text-sm text-gray-700">
                    The enclosed card (`ObCard1`) pairs well with `Table1`
                    inside.
                  </div>
                </ObCard1>
                <div className="flex items-center gap-3 rounded-lg border border-gray-300 p-4">
                  <ObSpinner />
                  <span className="text-sm text-gray-700">
                    Default spinner — use while data loads.
                  </span>
                </div>
              </div>
            </Section>
          </div>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>
  );
};

export default GalleryPage;
