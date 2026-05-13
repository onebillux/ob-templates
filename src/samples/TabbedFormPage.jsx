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

/**
 * Tabbed create/update form — the canonical pricing-studio wizard pattern.
 *
 * Matches `CreateProductMain.jsx`: a single Formik form whose sections are
 * distributed across `ObLayout.TabPanel`s. The `ObLayout.TabList` on top
 * drives which section is visible. Validation runs on the whole form so
 * errors in one tab light up a red dot on that tab's label via the
 * `errors` prop to TabList.
 */

const TAB_KEYS = ['Identity', 'PlanStep', 'NotesStep'];
const STEP_FIELDS = {
  0: ['name', 'email', 'role', 'region'],
  1: ['plan', 'seats'],
  2: ['bio', 'notify', 'enabled'],
};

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
  name: Yup.string().trim().required('Name is required').min(2, 'Too short'),
  email: Yup.string().trim().email('Invalid email').required('Email is required'),
  role: Yup.string().required('Pick a role'),
  region: Yup.string().required('Pick a region'),
  seats: Yup.number()
    .typeError('Seats must be a number')
    .min(1, 'Min 1')
    .max(1000, 'Max 1000')
    .required(),
  plan: Yup.string().oneOf(['standard', 'premium', 'enterprise']).required(),
});

const TabbedFormPage = () => {
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const handleSubmit = (values, { setSubmitting }) => {
    setTimeout(() => {
      setSubmittedPayload(values);
      setSubmitting(false);
      setSelectedIndex(TAB_KEYS.length - 1);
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
          setTouched,
          validateForm,
        }) => {
          // `errors` prop on TabList expects an array of booleans (one per
          // tab). We mark a tab red when any of its touched fields is
          // invalid. Pricing-studio's CreateProductMain uses the same idea.
          const stepErrors = TAB_KEYS.map((_, idx) =>
            STEP_FIELDS[idx].some((f) => touched[f] && errors[f])
          );

          const goNext = async () => {
            const stepFields = STEP_FIELDS[selectedIndex];
            const nextTouched = { ...touched };
            stepFields.forEach((f) => (nextTouched[f] = true));
            setTouched(nextTouched, true);
            const formErrors = await validateForm();
            const stepHasErrors = stepFields.some((f) => formErrors[f]);
            if (!stepHasErrors) {
              setSelectedIndex((i) => Math.min(i + 1, TAB_KEYS.length - 1));
            }
          };

          const goBack = () =>
            setSelectedIndex((i) => Math.max(i - 1, 0));

          const isLastStep = selectedIndex === TAB_KEYS.length - 1;

          return (
            <Form>
              <ObLayout.TabGroup
                selectedIndex={selectedIndex}
                onChange={setSelectedIndex}
              >
                <ObLayout.TabList tabList={TAB_KEYS} errors={stepErrors} />

                <ObLayout.TabPanels>
                  {/* Step 0 — Identity ------------------------------- */}
                  <ObLayout.TabPanel>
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
                          />
                        </ObForm.Root>
                        <ObForm.Root
                          required
                          errorMessage={touched.email && errors.email}
                        >
                          <ObForm.Label>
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
                          <ObForm.Option value="">Choose…</ObForm.Option>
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
                          <ObForm.Option value="">Choose…</ObForm.Option>
                          {regionOptions.map((o) => (
                            <ObForm.Option key={o.value} value={o.value}>
                              {o.label}
                            </ObForm.Option>
                          ))}
                        </ObSelect>
                      </div>
                    </div>
                  </ObLayout.TabPanel>

                  {/* Step 1 — Plan ----------------------------------- */}
                  <ObLayout.TabPanel>
                    <div className="ob-spacing p-5">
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
                    </div>
                  </ObLayout.TabPanel>

                  {/* Step 2 — Notes ---------------------------------- */}
                  <ObLayout.TabPanel>
                    <div className="ob-spacing p-5">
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
                      <ObToggle
                        checked={values.enabled}
                        onChange={(next) => setFieldValue('enabled', next)}
                        label="Active on save"
                        description="Off creates the user in a suspended state."
                      />
                    </div>
                  </ObLayout.TabPanel>
                </ObLayout.TabPanels>
              </ObLayout.TabGroup>

              {/* Sticky footer ------------------------------------------ */}
              <div className="FooterSticky">
                <FlexBox h-align="between" v-align="center">
                  <ObButton
                    variant="neum"
                    type="button"
                    disabled={selectedIndex === 0}
                    onClick={goBack}
                  >
                    <FormattedMessage id="_Back_" defaultMessage="Back" />
                  </ObButton>
                  {isLastStep ? (
                    <ObButton
                      variant="primary"
                      type="submit"
                      isLoading={isSubmitting}
                    >
                      <FormattedMessage id="_Save_" defaultMessage="Save" />
                    </ObButton>
                  ) : (
                    <ObButton
                      variant="primary"
                      type="button"
                      onClick={goNext}
                    >
                      <FormattedMessage id="_Next_" defaultMessage="Next" />
                    </ObButton>
                  )}
                </FlexBox>
              </div>
            </Form>
          );
        }}
      </Formik>
    </ObLayout.Root>
  );
};

export default TabbedFormPage;
