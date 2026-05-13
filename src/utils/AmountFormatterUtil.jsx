import { formatAmount } from 'ob-ui-component-library/utils';
import { numberFormatter } from './helper/ObUtils';
const AmountFormatter = () => {
  let deciamlSeparator;
  let locale;
  const init = (countryLocale) => {
    const number = '1233.45';
    const separator = Intl.NumberFormat(countryLocale)
      .formatToParts(number)
      .find((part) => part.type === 'decimal').value;
    deciamlSeparator = separator;
    locale = countryLocale;
  };

  const getDecimalSepartor = () => {
    return deciamlSeparator;
  };

  const getCountryLocale = () => {
    return locale;
  };

  const getThousandSeparator = () => {
    const number = '11233.45';
    return Intl.NumberFormat(locale)
      .formatToParts(number)
      .find((part) => part.type === 'group').value;
  };
  const handleFormatAmountWithCurrencyCode = (
    amount,
    currencyCode,
    rounding
  ) => {
    return formatAmount(amount, {
      rounding: rounding || 2,
      ...(currencyCode && { currency: currencyCode }),
    });
  };
  const handleNumberFormatter = (number, rounding, customLocale) => {
    return numberFormatter(number, {
      rounding: rounding || 2,
      locale: customLocale || locale,
    });
  };

  // Get number of decimal digits in a price value
  const getDecimalPrecision = (priceValue) => {
    if (!priceValue) return 0;
    const priceStr = Number(priceValue).toString();
    const dotIndex = priceStr.indexOf('.');
    if (dotIndex === -1) return 0;
    return priceStr.length - dotIndex - 1;
  };

  return Object.freeze({
    init,
    getDecimalSepartor,
    getCountryLocale,
    getThousandSeparator,
    handleFormatAmountWithCurrencyCode,
    handleNumberFormatter,
    getDecimalPrecision,
  });
};
const AmountFormatterUtil = AmountFormatter();
export default AmountFormatterUtil;
