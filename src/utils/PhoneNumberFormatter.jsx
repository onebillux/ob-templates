const PhoneNumberFormatterUtil = () => {
  var plainFormat = 'Plain';
  var phoneFormat;
  const init = (serverFormat) => {
    if (serverFormat === 'Plain') {
      phoneFormat = '';
    } else {
      phoneFormat = serverFormat;
    }
  };

  const getCustomFormattedPhoneNumber = (phoneNumber) => {
    if (phoneFormat === '') {
      return phoneNumber;
    } else if (null != phoneNumber) {
      var dummy_char = 'x';
      var numberFormat = phoneFormat.replace(/[9]/g, 'x');
      var phoneFormatArray = [...numberFormat];
      var phoneNumberArray = [...phoneNumber];
      for (
        let indexOfPhone = 0;
        indexOfPhone < phoneNumberArray.length;
        indexOfPhone++
      ) {
        let indexOfDummyChar = getIndexOfDummyChar(
          numberFormat,
          dummy_char,
          indexOfPhone + 1
        );
        if (indexOfDummyChar >= 0) {
          phoneFormatArray[indexOfDummyChar] = phoneNumberArray[indexOfPhone];
        }
      }
      var displayNumber = phoneFormatArray.join('').replace(/[x]/g, '_');

      return displayNumber;
    } else {
      return null;
    }
  };

  const getIndexOfDummyChar = (phoneNumberFormat, dummyChar, nthOccurance) => {
    var count = 0;
    var phoneNumberFormatArray = [...phoneNumberFormat];
    for (
      let indexOfFormat = 0;
      indexOfFormat < phoneNumberFormatArray.length;
      indexOfFormat++
    ) {
      if (phoneNumberFormatArray[indexOfFormat] === dummyChar) {
        count++;
        if (count === nthOccurance) {
          return indexOfFormat;
        }
      }
    }
  };

  const isPlainFormat = (format) => {
    if (format === plainFormat) {
      return true;
    } else {
      return false;
    }
  };

  const isNull = (phoneNumber) => {
    if (!phoneNumber) {
      return true;
    } else {
      return false;
    }
  };

  const getFormat = () => {
    return phoneFormat;
  };

  return Object.freeze({
    init,
    getCustomFormattedPhoneNumber,
    isPlainFormat,
    isNull,
    getFormat,
  });
};
const PhoneNumberFormatter = PhoneNumberFormatterUtil();
export default PhoneNumberFormatter;
