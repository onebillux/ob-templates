import { useState } from 'react';
import { Form, Formik } from 'formik';
import { useNavigate } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { ChevronLeftIcon } from '@heroicons/react/20/solid';
import * as Yup from 'yup';

import {
  ObAlert,
  ObButton,
  ObCheckbox,
  ObInput,
  ObRadiobutton,
  ObToggle,
} from '@/components';
import ObLayout from '@/components/Layout/ObLayout';
import ObForm from '@/components/OBDS/Form/Form';
import ObSelect from '@/components/OBDS/Select/ObSelect';
import ObTextArea from '@/components/OBDS/TextArea/ObTextArea';
import FlexBox from '@/components/OBDS/FlexBox/FlexBox';

import { regionOptions, roleOptions } from './sampleData';

const TITLE_TABS = ['Invite'];

/**
 * Create / update form pattern.
 *
 * Matches `component-docs/patterns/create-update-page.md`:
 *
 *   ObLayout.Root
 *     └─ ObLayout.TabGroup
 *         ├─ ObLayout.TabList tabList={['Invite']}
 *         └─ ObLayout.TabPanels
 *             └─ ObLayout.TabPanel
 *                 ├─ body (.ob-spacing, p-5)
 *                 │    Formik + Yup + every OBDS input primitive
 *                 └─ .FooterSticky (Save / Cancel aligned right)
 *
 * Every OBDS input primitive appears at least once: ObInput (text/email/
 * number), ObSelect, ObTextArea, ObCheckbox, ObRadiobutton, ObToggle.
 */
const initialValues = {
  name: '',
  email: '',
  role: '',
  region: '',
  bio: '',
  seats: 1,
  notify: false,
  plan: 'standard',
  enabled: true,
};

const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Name is required')
    .min(2, 'Name is too short'),
  email: Yup.string()
    .trim()
    .email('Enter a valid email')
    .required('Email is required'),
  role: Yup.string().required('Pick a role'),
  region: Yup.string().required('Pick a region'),
  seats: Yup.number()
    .typeError('Seats must be a number')
    .min(1, 'At least 1 seat')
    .max(1000, 'Max 1000 seats')
    .required(),
  plan: Yup.string().oneOf(['standard', 'premium', 'enterprise']).required(),
});

const FormPage = () => {
  const navigate = useNavigate();
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const handleSubmit = (values, { setSubmitting }) => {
    setTimeout(() => {
      setSubmittedPayload(values);
      setSubmitting(false);
    }, 600);
  };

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

        <ObLayout.TabPanels>
          <ObLayout.TabPanel>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                isSubmitting,
                handleChange,
                setFieldValue,
                handleBlur,
                resetForm,
              }) => (
                <Form>
                  {/* Body ---------------------------------------------- */}
                  <div className="ob-spacing p-5">
                    {submittedPayload && (
                      <ObAlert
                        show
                        variant="success"
                        title="Form submitted"
                        description={
                          <pre className="mt-1 whitespace-pre-wrap text-xs">
                            {JSON.stringify(submittedPayload, null, 2)}
                          </pre>
                        }
                        onClose={() => setSubmittedPayload(null)}
                      />
                    )}

                    {/* Identity --------------------------------------- */}
                    <section className="space-y-3">
                      <h3 className="heading">
                        <FormattedMessage
                          id="_Identity_"
                          defaultMessage="Identity"
                        />
                      </h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <ObForm.Root
                          required
                          errorMessage={touched.name && errors.name}
                        >
                          <ObForm.Label>
                            <FormattedMessage
                              id="_FullName_"
                              defaultMessage="Full name"
                            />
                          </ObForm.Label>
                          <ObInput
                            name="name"
                            value={values.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="e.g. Alice Johnson"
                          />
                        </ObForm.Root>

                        <ObForm.Root
                          required
                          errorMessage={touched.email && errors.email}
                        >
                          <ObForm.Label tooltip="We only use this for sign-in.">
                            <FormattedMessage
                              id="_EmailLabel_"
                              defaultMessage="Email"
                            />
                          </ObForm.Label>
                          <ObInput
                            type="email"
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="alice@acme.co"
                          />
                        </ObForm.Root>

                        <ObSelect
                          label={
                            <FormattedMessage
                              id="_RoleLabel_"
                              defaultMessage="Role"
                            />
                          }
                          required
                          name="role"
                          value={values.role}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          errorMessage={touched.role && errors.role}
                        >
                          <ObForm.Option value="">Choose a role…</ObForm.Option>
                          {roleOptions.map((o) => (
                            <ObForm.Option key={o.value} value={o.value}>
                              {o.label}
                            </ObForm.Option>
                          ))}
                        </ObSelect>

                        <ObSelect
                          label={
                            <FormattedMessage
                              id="_RegionLabel_"
                              defaultMessage="Region"
                            />
                          }
                          required
                          name="region"
                          value={values.region}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          errorMessage={touched.region && errors.region}
                        >
                          <ObForm.Option value="">
                            Choose a region…
                          </ObForm.Option>
                          {regionOptions.map((o) => (
                            <ObForm.Option key={o.value} value={o.value}>
                              {o.label}
                            </ObForm.Option>
                          ))}
                        </ObSelect>
                      </div>
                    </section>

                    {/* Plan ------------------------------------------- */}
                    <section className="space-y-3">
                      <h3 className="heading">
                        <FormattedMessage
                          id="_PlanStep_"
                          defaultMessage="Plan"
                        />
                      </h3>
                      <fieldset className="space-y-2">
                        <legend className="ob-label mb-1">
                          Subscription plan
                        </legend>
                        {[
                          { v: 'standard', l: 'Standard — $19/mo' },
                          { v: 'premium', l: 'Premium — $49/mo' },
                          { v: 'enterprise', l: 'Enterprise — custom' },
                        ].map(({ v, l }) => (
                          <ObRadiobutton
                            key={v}
                            name="plan"
                            label={l}
                            value={v}
                            checked={values.plan === v}
                            onChange={() => setFieldValue('plan', v)}
                          />
                        ))}
                      </fieldset>

                      <div className="grid gap-4 md:grid-cols-2">
                        <ObForm.Root
                          errorMessage={touched.seats && errors.seats}
                        >
                          <ObForm.Label>
                            <FormattedMessage
                              id="_SeatsLabel_"
                              defaultMessage="Seats"
                            />
                          </ObForm.Label>
                          <ObInput
                            type="number"
                            name="seats"
                            min={1}
                            max={1000}
                            value={values.seats}
                            onChange={handleChange}
                            onBlur={handleBlur}
                          />
                        </ObForm.Root>
                        <div className="flex items-center">
                          <ObToggle
                            checked={values.enabled}
                            onChange={(next) => setFieldValue('enabled', next)}
                            label="Active on save"
                            description="Off creates the user in a suspended state."
                          />
                        </div>
                      </div>
                    </section>

                    {/* Notes ------------------------------------------ */}
                    <section className="space-y-3">
                      <h3 className="heading">
                        <FormattedMessage
                          id="_NotesStep_"
                          defaultMessage="Notes"
                        />
                      </h3>
                      <ObTextArea
                        label={
                          <FormattedMessage
                            id="_BioLabel_"
                            defaultMessage="Bio"
                          />
                        }
                        name="bio"
                        rows={3}
                        value={values.bio}
                        onChange={handleChange}
                        helpText="Shown on the user's profile card (optional)."
                      />
                      <ObCheckbox
                        name="notify"
                        label="Email this user their invitation"
                        description="They'll receive a sign-in link valid for 24 hours."
                        checked={values.notify}
                        onChange={(e) =>
                          setFieldValue('notify', e.target.checked)
                        }
                      />
                    </section>
                  </div>

                  {/* Sticky footer -------------------------------------- */}
                  <div className="FooterSticky">
                    <FlexBox h-align="between" v-align="center">
                      <ObButton
                        variant="plainLink"
                        type="button"
                        onClick={() => {
                          resetForm();
                          setSubmittedPayload(null);
                        }}
                      >
                        <FormattedMessage
                          id="_Reset_"
                          defaultMessage="Reset"
                        />
                      </ObButton>
                      <FlexBox hAlign="right" className="gap-3">
                        <ObButton variant="neum" type="button">
                          <FormattedMessage
                            id="_Cancel_"
                            defaultMessage="Cancel"
                          />
                        </ObButton>
                        <ObButton
                          variant="primary"
                          type="submit"
                          isLoading={isSubmitting}
                        >
                          <FormattedMessage
                            id="_Save_"
                            defaultMessage="Save"
                          />
                        </ObButton>
                      </FlexBox>
                    </FlexBox>
                  </div>
                </Form>
              )}
            </Formik>
          </ObLayout.TabPanel>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>
    </ObLayout.Root>
  );
};

export default FormPage;
