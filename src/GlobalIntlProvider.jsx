import { useEffect } from 'react';
import { IntlProvider } from 'react-intl';

import AmountFormatterUtil from './utils/AmountFormatterUtil';
import DateFormatter from './utils/DateFormatter';
import ObSpinner from './components/Spinner/ObSpinner';
import PhoneNumberFormatter from './utils/PhoneNumberFormatter';
import useTranslation from './hooks/useTranslation';

/**
 * Installs `react-intl` for the app and primes the shared formatter utilities
 * (date, phone, amount) once the user's locale is known.
 */
const GlobalIntlProvider = ({ userData, children }) => {
  const { messages, locale, countryLocale } = useTranslation(userData);

  useEffect(() => {
    if (userData?.locale) {
      DateFormatter.init(userData?.locale?.dateFormat, countryLocale);
      PhoneNumberFormatter.init(userData?.locale?.phoneFormat);
      AmountFormatterUtil.init(countryLocale);
    }
  }, [countryLocale, userData?.locale]);

  if (!messages || Object.keys(messages).length === 0) {
    return (
      <div className="flex h-screen items-center justify-center">
        <ObSpinner className="!h-12 !w-12" />
      </div>
    );
  }

  return (
    <IntlProvider
      defaultLocale={locale.split('_')?.[0]}
      locale={countryLocale || locale.split('_')?.[0]}
      defaultMessages={messages}
      messages={messages}
    >
      {children}
    </IntlProvider>
  );
};

export default GlobalIntlProvider;
