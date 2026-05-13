import { useMemo } from 'react';

import en_US from '../translations/en_US.json';
import sampleMessages_en_US from '../samples/sampleMessages';

/**
 * Minimal translation hook for the starter.
 *
 * Resolves the user's locale and returns the bundled messages for it. The
 * pricing-studio version of this hook adds IndexedDB caching, encrypted
 * storage, BroadcastChannel cross-tab sync, and remote fetch of translations.
 * Port those over if/when the starter needs them — the starter ships with a
 * single bundled locale so the surface is deliberately small.
 *
 * To add another locale: drop the JSON file into `src/translations/`, import
 * it below, and extend the `bundledMessages` map.
 */
const bundledMessages = {
  // Main app translations + sample-page local keys (merged; samples do not
  // overwrite existing keys). Delete the `...sampleMessages_en_US` spread if
  // you remove the `src/samples/` folder.
  en_US: { ...en_US, ...sampleMessages_en_US },
};

const useTranslation = (userData) => {
  const locale = useMemo(
    () => userData?.locale?.userLocale || userData?.locale?.locale || 'en_US',
    [userData?.locale?.locale, userData?.locale?.userLocale]
  );

  const countryLocale = useMemo(
    () =>
      userData?.locale?.countryLocale?.replace(/_/g, '-') ||
      locale.replace(/_/g, '-'),
    [locale, userData?.locale?.countryLocale]
  );

  const messages = useMemo(
    () => bundledMessages[locale] ?? bundledMessages.en_US,
    [locale]
  );

  return {
    messages,
    isInitializing: false,
    errorMessage: null,
    businessDomain: userData?.locale?.businessDomain ?? null,
    locale,
    countryLocale,
    // Kept as a no-op so existing consumers that call loadTranslations don't throw.
    loadTranslations: () => {},
  };
};

export default useTranslation;
