# Create/Update Page Pattern

Form pages for creating or updating entities, typically with multi-step tabs.

## Structure

```
content-section (p-6, provided by shell)
└── ObLayout.Root
    └── ObLayout.TabGroup
        ├── ObLayout.TabList (branding strip with step tabs)
        └── ObLayout.TabPanels
            └── ObLayout.TabPanel
                ├── Form content (ObForm + ObInput/ObSelect)
                └── FooterSticky (Save/Cancel buttons)
```

## Example

```jsx
import ObLayout from '@/components/Layout/ObLayout';
import ObForm from '@/components/OBDS/Form/Form';
import ObInput from '@/components/OBDS/Input/ObInput';
import ObSelect from '@/components/OBDS/Select/ObSelect';
import FlexBox from '@/components/OBDS/FlexBox/FlexBox';
import { ObButton } from '@/components';
import { Formik, Form } from 'formik';
import * as yup from 'yup';
import { FormattedMessage } from 'react-intl';

const MyCreatePage = () => {
  return (
    <ObLayout.Root>
      <ObLayout.TabGroup>
        <ObLayout.TabList tabList={['General', 'Configuration']} />
        <ObLayout.TabPanels>
          <ObLayout.TabPanel>
            <Formik
              initialValues={{ name: '', type: '' }}
              validationSchema={yup.object({
                name: yup.string().required(),
              })}
              onSubmit={handleSubmit}
            >
              {({ values, handleChange }) => (
                <Form>
                  <div className="ob-spacing p-5">
                    <FlexBox className="gap-4">
                      <ObForm label={<FormattedMessage id="_Name_" />} required>
                        <ObInput name="name" value={values.name} onChange={handleChange} />
                      </ObForm>
                      <ObForm label={<FormattedMessage id="_Type_" />}>
                        <ObSelect name="type" value={values.type} onChange={handleChange}>
                          <option value="">Select</option>
                        </ObSelect>
                      </ObForm>
                    </FlexBox>
                  </div>
                  <div className="FooterSticky">
                    <FlexBox h-align="right" className="gap-3">
                      <ObButton variant="secondary">
                        <FormattedMessage id="_Cancel_" />
                      </ObButton>
                      <ObButton variant="primary" type="submit">
                        <FormattedMessage id="_Save_" />
                      </ObButton>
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
```
