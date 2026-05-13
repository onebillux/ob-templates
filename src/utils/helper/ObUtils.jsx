import moment from 'moment';
import { formatAmount } from 'ob-ui-component-library/utils';
import { FormattedMessage } from 'react-intl';
import { isNullOrUndefined } from 'util';
import { toast } from 'react-toastify';

const format2decimals = (data, rounding) => {
  rounding = isNullOrUndefined(rounding) ? 2 : rounding;
  return parseFloat(Math.round((data + Number.EPSILON) * 100) / 100).toFixed(
    rounding
  );
};

const isObjectEmpty = (objectName) => {
  return (
    objectName &&
    Object.keys(objectName).length === 0 &&
    objectName.constructor === Object
  );
};

const sortArrayByKey = (data, key) => {
  return data?.sort((a, b) => a?.[key] - b?.[key]);
};

function getEncodedValue(code) {
  return code?.includes('/') ? btoa(code) : encodeURIComponent(code);
}

const cleanObject = (obj, removeEmpty = false) => {
  for (const propName in obj) {
    if (removeEmpty) {
      if (
        obj[propName] === null ||
        obj[propName] === undefined ||
        obj[propName] === ''
      ) {
        delete obj[propName];
      }
    } else {
      if (obj[propName] === null || obj[propName] === undefined) {
        delete obj[propName];
      }
    }
  }
  return isObjectEmpty(obj) ? null : obj;
};

const getOptions = (data, labelKey, valueKey) => {
  return data
    ?.map((option) => {
      return labelKey && valueKey
        ? { label: option?.[labelKey], value: option?.[valueKey] }
        : labelKey
          ? { label: option?.[labelKey], value: option?.[labelKey] }
          : { label: option, value: option };
    })
    .sort((a, b) =>
      a.label?.toString()?.toUpperCase() > b.label?.toString()?.toUpperCase()
        ? 1
        : b.label?.toString()?.toUpperCase() >
            a.label?.toString()?.toUpperCase()
          ? -1
          : 0
    );
};

const getMetaData = (obj) => {
  return (
    obj &&
    metaDataDefaultFilter(obj, false).map((option) => {
      return {
        label: option[1] && <FormattedMessage id={option[1]} />,
        value: option[0],
      };
    })
  );
};

const getRelativeTime = (date) => {
  let diffInMilliSeconds = Math.abs(new Date(date) - new Date()) / 1000;
  const diffDate = moment.parseZone(new Date()).isAfter(date);
  const days = Math.floor(diffInMilliSeconds / 86400);
  diffInMilliSeconds -= days * 86400;

  // calculate hours
  const hours = Math.floor(diffInMilliSeconds / 3600) % 24;
  diffInMilliSeconds -= hours * 3600;

  // calculate minutes
  const minutes = Math.floor(diffInMilliSeconds / 60) % 60;
  diffInMilliSeconds -= minutes * 60;

  let difference = '';
  if (days > 0) {
    difference += days === 1 ? `${days}d ` : `${days}d `;
    var months = Math.floor(days / 31);
    var years = Math.floor(months / 12);
  }
  if (hours > 0) {
    difference += hours === 0 || hours === 1 ? `${hours}h ` : `${hours}h `;
  }
  difference +=
    minutes === 0 || minutes === 1 ? `${minutes} min ` : `${minutes} mins `;

  if (days === 1) {
    difference = `yesterday `;
  }

  if (years > 0) {
    difference = years === 1 ? `${years} year ` : `${years} years `;
  } else if (months > 0) {
    difference = months === 1 ? `${months} month ` : `${months} months `;
  } else if (days > 0) {
    difference = days === 1 ? `yesterday` : `${days} days `;
  }
  return difference === 'yesterday'
    ? `${difference} `
    : diffDate
      ? `${difference} ago`
      : `${difference} in`;
};

const groupByFields = function (xs, key) {
  return xs.reduce(function (rv, x) {
    (rv[x[key]] = rv[x[key]] || []).push(x);
    return rv;
  }, {});
};

const metaDataDefaultFilter = (obj, isDefault = true) => {
  return obj
    ? isDefault
      ? Object.entries(obj).filter((data) => data[0] === '__Default')?.[0]?.[1]
      : Object.entries(obj).filter((data) => data[0] !== '__Default')
    : null;
};
const getCurrentDate = (currentDate) => {
  const today = currentDate?.split(' ');
  const todayDate = today?.[0]?.split('-');
  return new Date(todayDate?.[2], todayDate?.[1] - 1, todayDate?.[0]);
};

const addMonths = (date, months) => {
  const newDate = new Date(date);
  newDate.setMonth(newDate.getMonth() + months);
  return newDate;
};
const handleOnlyNumbers = (event) => {
  const keyCode = event.which ? event.which : event.keyCode;
  const isValidKey =
    (keyCode >= 48 && keyCode <= 57) ||
    ((keyCode === 46) === -1 && keyCode !== 69);
  if (!isValidKey) {
    event.preventDefault();
  }
};

const filterSurchargeObject = (array) => {
  return array.filter(function (arr) {
    return typeof arr !== 'string' || !!arr.trim();
  });
};
function hexToRgbA(hex) {
  if (hex) {
    if (hex.includes('rgb')) {
      const rgbArray = hex.split('(');
      if (rgbArray.length && rgbArray.length > 1) {
        const rgbValue = rgbArray[1].split(',');
        return `${rgbValue[0] ? rgbValue[0] : '0'},${
          rgbValue[1] ? rgbValue[1] : '0'
        },${rgbValue[2] ? rgbValue[2].replaceAll(')', '') : '255'}`;
      }
    } else if (hex.includes('#')) {
      let code;
      if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
        code = hex.substring(1).split('');
        if (code.length == 3) {
          code = [code[0], code[0], code[1], code[1], code[2], code[2]];
        }
        code = '0x' + code.join('');
        return `${[(code >> 16) & 255, (code >> 8) & 255, code & 255].join(
          ','
        )}`;
      }
    }
  }
  return `241,83,35`;
}
// Restricting Special characters (Allowing space,backspace and "-")
const handleOnlyAlphabetsNumbers = (event) => {
  const keyCode = event.which ? event.which : event.keyCode;

  const isValidKey =
    (keyCode > 64 && keyCode < 91) ||
    (keyCode > 96 && keyCode < 123) ||
    keyCode == 8 ||
    keyCode == 32 ||
    keyCode === 45 ||
    (keyCode >= 48 && keyCode <= 57);
  if (!isValidKey) {
    event.preventDefault();
  }
};

const removeDuplicates = (array) => {
  const lookup = {};
  return array.filter(
    (obj) =>
      !lookup[obj.currencyConversionConfigId] &&
      (lookup[obj.currencyConversionConfigId] = true)
  );
};

const getFirstLetter = (name) => {
  return name
    ?.split(' ')
    .map((name) => name[0])
    .join('')
    .toUpperCase();
};

function base64ToBlob(base64) {
  const binary = atob(base64);
  const array = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    array[i] = binary.charCodeAt(i);
  }
  return URL.createObjectURL(new Blob([array]));
}

// AI-ASSISTED: Cursor
// PROMPT: Add common fileToBase64 utility function following the getBase64 pattern used across the codebase
// ACCEPTED-BY: saranya
/**
 * Converts a File object to base64 string
 * @param {File} file - The file to convert
 * @returns {Promise<string>} Promise that resolves to the base64 data URL string
 */
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      resolve(reader.result);
    };
    reader.onerror = (error) => {
      reject(error);
    };
  });
};

const addOrRemoveValueInArray = (Value, toggleGroup) => {
  const arr = [...toggleGroup.id];
  const index = arr.indexOf(Value);
  if (index > -1) {
    arr.splice(index, 1);
  } else {
    arr.push(Value);
  }
  return arr;
};

const getHighlightedText = (text, search) => {
  if (search?.searchString?.length > 0) {
    const regexFlags = search.caseSensitive ? 'g' : 'gi';
    const regex = new RegExp(
      `(${search.startsWithSearch ? '^' : ''}${search.searchString})`,
      regexFlags
    );
    return text
      ?.toString()
      ?.split(regex)
      .map((part, index) =>
        part.match(regex) ? <mark key={index}>{part}</mark> : part
      );
  } else {
    return text;
  }
};
const trimTimeinDate = (data) => {
  //trim the time from the date seperated by space
  return String(data).split(' ')[0];
};

const amountSeperation = (amountData) => {
  let decimalAmount = 0;
  let amount = 0;
  if (amountData) {
    const splitAmount = amountData.toString().split('.');
    amount = splitAmount[0];
    decimalAmount = splitAmount[1];
  }
  return { amount, decimalAmount };
};

const removeDuplicatesByProperty = (arrayOfObjects, property) => {
  const uniqueSet = new Set();
  return arrayOfObjects.filter((obj) => {
    const value = obj[property];
    if (!uniqueSet.has(value)) {
      uniqueSet.add(value);
      return true;
    }
    return false;
  });
};
const getOS = () => {
  const appVersion = navigator.appVersion.toLowerCase();
  let os = null;
  if (appVersion.indexOf('mac') !== -1) {
    os = 'Mac';
  } else if (appVersion.indexOf('win') !== -1) {
    os = 'Windows';
  } else if (appVersion.indexOf('linux') !== -1) {
    os = 'Linux';
  } else if (appVersion.indexOf('ipad') !== -1) {
    os = 'IOS';
  }
  return os;
};
function parseBool(val) {
  return val === true || val === 'true';
}

const containsLetterOrNumber = (value) => {
  const regex = /[a-zA-Z0-9]/;
  return regex.test(value);
};
const getAdditionalChargeType = (chargeType) => {
  return chargeType === 'Cancellation'
    ? 'Cancellation Charge'
    : chargeType === 'Suspension'
      ? 'Suspension Charge'
      : 'Surcharge';
};
const handleFormatAmount = (amount, rounding, isFromOneView = false) => {
  let formattedAmount;

  if (amount > 0) {
    if (!amount.toString().includes('.')) {
      formattedAmount = formatAmount(amount, {
        rounding: 2,
      });
    } else {
      formattedAmount = rounding
        ? formatAmount(amount, {
            rounding: rounding,
          })
        : formatAmount(amount);
    }
  } else {
    formattedAmount = formatAmount(amount, {
      rounding: isFromOneView ? 0 : 2,
    });
  }

  return formattedAmount
    ?.replace(/^(-)?\s*[^\d.,-]+/, '$1')
    .replace(/[^\d.,-]+$/, '')
    .trim();
};

const numberFormatter = (
  number,
  {
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    locale = 'en-US',
  } = {}
) => {
  const isDecimal =
    number?.toString().includes(`.`) || number?.toString().includes(`,`);
  const formatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: isDecimal ? minimumFractionDigits : 0,
    maximumFractionDigits: isDecimal ? maximumFractionDigits : 2,
  });
  return formatter.format(number || 0);
};

const handleNumberFormatter = (number, locale, rounding) => {
  return numberFormatter(number, {
    minimumFractionDigits: 0,
    maximumFractionDigits: rounding ? rounding : 0,
    locale: locale,
  });
};
const isNumber = (val) => {
  return Number.isFinite(Number(val));
};
const reArrangeArray = (array, referenceArray, key = 'title') => {
  // Create a map of reference items for quick lookup
  const referenceMap = new Map();
  referenceArray.forEach((ref) => {
    const refKey = typeof ref === 'string' ? ref : ref?.[key];
    referenceMap.set(refKey, ref);
  });

  // Merge properties from reference into original array items
  const mergedArray = array.map((item) => {
    const refItem = referenceMap.get(item[key]);
    return refItem ? { ...item, ...refItem } : item;
  });

  // Sort based on referenceArray order
  return mergedArray.sort((a, b) => {
    const indexA = referenceArray.findIndex(
      (ref) => (typeof ref === 'string' ? ref : ref[key]) === a[key]
    );
    const indexB = referenceArray.findIndex(
      (ref) => (typeof ref === 'string' ? ref : ref[key]) === b[key]
    );
    return indexA - indexB;
  });
};
const isNotNullOrUndefined = (value) => {
  return !(typeof value === 'undefined' || value == null);
};

const handleNumberInput = (event, inputRef, isAmount = false) => {
  const { value } = inputRef?.current || event.target;

  const keyCode = event.which ? event.which : event.keyCode;
  if (!isAmount) {
    const isValidKey =
      (keyCode >= 48 && keyCode <= 57) ||
      (keyCode === 46 && value.indexOf('.') === -1 && keyCode !== 69);
    if (!isValidKey) {
      event.preventDefault();
    }
  } else {
    const isValidKeyForAmout =
      (keyCode >= 48 && keyCode <= 57) ||
      (keyCode === 46 && value.indexOf('.') === -1 && keyCode !== 69) ||
      (keyCode === 45 && value.indexOf('-') === -1 && value.indexOf('-') !== 0);

    if (!isValidKeyForAmout) {
      event.preventDefault();
    }
  }
};

// AI-ASSISTED: Cursor
// PROMPT: Add common utility for document file type icon CSS classes
// ACCEPTED-BY: saranya
/**
 * Get file type icon className for sprite sheet positioning
 * @param {string} contentType - The content type of the file (e.g., 'PDF', 'PNG', 'DOCX', 'image/png', 'application/pdf')
 * @returns {string} CSS className for the file type icon
 */
const getFileTypeIconClassName = (contentType, fileName) => {
  // Helper function to extract extension from filename
  const getExtensionFromFileName = (name) => {
    if (!name) return '';
    const fileNameParts = String(name).split('.');
    if (fileNameParts.length > 1) {
      return fileNameParts[fileNameParts.length - 1].toUpperCase();
    }
    return '';
  };

  // Always try filename first if available (most reliable)
  let type = '';
  if (fileName) {
    type = getExtensionFromFileName(fileName);
  }

  // If filename didn't give us a type, try contentType
  if (!type && contentType) {
    type = String(contentType).trim().toUpperCase();

    // Handle MIME types (e.g., "IMAGE/PNG", "APPLICATION/PDF")
    // Extract file extension from MIME type
    if (type.includes('/')) {
      const mimeParts = type.split('/');
      if (mimeParts.length === 2) {
        // Extract the extension part from MIME type (e.g., "IMAGE/PNG" -> "PNG")
        type = mimeParts[1];
      }
    }
  }

  // Map content types to CSS class names
  const classMap = {
    PDF: 'file-type-icon-pdf',
    JPEG: 'file-type-icon-jpeg',
    JPG: 'file-type-icon-jpg',
    PNG: 'file-type-icon-png',
    DOC: 'file-type-icon-doc',
    DOCX: 'file-type-icon-docx',
    XLS: 'file-type-icon-xls',
    XML: 'file-type-icon-xml',
    XLSX: 'file-type-icon-xlsx',
    CSV: 'file-type-icon-csv',
    TIFF: 'file-type-icon-tiff',
    MSG: 'file-type-icon-msg',
    XSL: 'file-type-icon-xsl',
  };
  //eml,docx is not given in icons so we are using default position

  const className = classMap[type] || 'file-type-icon-default';

  return `file-type-icon ${className}`;
};

const toastifyCall = (successMessage, values, type) => {
  successMessage &&
    toast[type ?? 'success'](
      <FormattedMessage id={successMessage} values={values} />,
      { containerId: 'myContainer' }
    );
};

const buildQueryParams = (params) => {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      queryParams.append(key, value);
    }
  });

  return queryParams.toString();
};
const cleanObjects = (obj) => {
  for (const propName in obj) {
    if (
      obj[propName] === null ||
      obj[propName] === undefined ||
      obj[propName] === ''
    ) {
      delete obj[propName];
    }
  }
  return obj;
};

const getSystemDate = (systemDate) => {
  const today = systemDate.split(' ');
  const todayDate = today[0].split('-');
  return new Date(todayDate[2], todayDate[1] - 1, todayDate[0]);
};

const getLocalStorageItem = (objectName) => {
  return localStorage.getItem(objectName);
};
const setLocalStorageItem = (objectName, object) => {
  localStorage.setItem(objectName, object);
};
function handleDecimalInput(value, rounding) {
  const decimalIndex = value.indexOf('.');
  const totalAmtLength = value.length;
  if (decimalIndex !== -1) {
    const decimalLength = value.substring(
      decimalIndex + 1,
      totalAmtLength + 1
    ).length;
    return decimalLength > rounding;
  }
}

export {
  addMonths,
  addOrRemoveValueInArray,
  amountSeperation,
  base64ToBlob,
  cleanObject,
  containsLetterOrNumber,
  fileToBase64,
  filterSurchargeObject,
  format2decimals,
  getAdditionalChargeType,
  getCurrentDate,
  getEncodedValue,
  getFileTypeIconClassName,
  getFirstLetter,
  getHighlightedText,
  getMetaData,
  getOptions,
  getOS,
  getRelativeTime,
  groupByFields,
  handleFormatAmount,
  handleNumberFormatter,
  handleOnlyAlphabetsNumbers,
  handleOnlyNumbers,
  hexToRgbA,
  isNumber,
  isObjectEmpty,
  metaDataDefaultFilter,
  numberFormatter,
  parseBool,
  removeDuplicates,
  removeDuplicatesByProperty,
  sortArrayByKey,
  trimTimeinDate,
  reArrangeArray,
  isNotNullOrUndefined,
  handleNumberInput,
  toastifyCall,
  buildQueryParams,
  cleanObjects,
  getSystemDate,
  getLocalStorageItem,
  setLocalStorageItem,
  handleDecimalInput,
};
