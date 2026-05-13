import moment from 'moment';
import { DateConstants } from '@/constants/Constants';

/*
 * DateFormatter is being used as we have separate date format configuration in OneBill
 * If the configured date format is dd/MM/yyyy, then we will use en-GB locale
 * else we will use US format
 */
const DateFormatterUtil = () => {
  let dateTimeFormat;
  let dateFormat;

  const init = (serverFormat, serverLocale) => {
    let locale;
    if (serverFormat === 'dd/MM/yyyy') {
      locale = 'en-GB';
    } else if (serverFormat === 'Use Locale') {
      locale = serverLocale.replace('_', '-');
    } else {
      locale = 'en-US';
    }
    const dateFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    };
    dateTimeFormat = new Intl.DateTimeFormat(locale, dateFormatOptions);
    dateFormat = serverFormat;
  };

  const format = (date) => {
    try {
      let formattedDate = '';
      if (date) {
        const newDate = new Date(
          moment.parseZone(date).format('YYYY-MM-DDTHH:mm:ss')
        );
        formattedDate = dateTimeFormat.format(newDate);
      }
      return formattedDate;
    } catch (error) {
      console.log(error);
    }
  };
  const formatWithTime = (date) => {
    try {
      let formattedDate = '';
      if (date) {
        const newDate = new Date(
          moment.parseZone(date).format('YYYY-MM-DDTHH:mm:ss')
        );
        formattedDate = new Intl.DateTimeFormat({
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: 'numeric',
          minute: 'numeric',
          second: 'numeric',
        }).format(newDate);
      }
      return formattedDate;
    } catch (error) {
      console.log(error);
    }
  };
  const getDateFormat = () => {
    return dateFormat;
  };

  const getNextDay = (date) => {
    let formattedDate = '';
    if (date) {
      const currentDate = new Date(date);
      currentDate.setDate(currentDate.getDate() + 1);
      formattedDate = currentDate;
    }
    return formattedDate;
  };

  const getFormattedDate = (date) => {
    return moment.parseZone(date).format('YYYY-MM-DDTHH:mm:ss');
  };

  const getDateObjWithDateFormat = (date, isRequired) => {
    if (date && isRequired) {
      if (getDateFormat() === 'dd/MM/yyyy') {
        const datearray = date.split('/');
        const newdate = datearray[1] + '/' + datearray[0] + '/' + datearray[2];
        return new Date(newdate);
      } else {
        return new Date(date);
      }
    } else {
      return date;
    }
  };
  const getFormattedDateWithTime = (date, businessFormat = getDateFormat()) => {
    const parts = businessFormat?.split('/');
    const formattedDateString =
      parts[0].toUpperCase() +
      '/' +
      parts[1].toUpperCase() +
      '/' +
      parts[2].toUpperCase();
    const dateFormat = formattedDateString + ' HH:mm:ss';
    return moment.parseZone(date).format(dateFormat);
  };

  const formatDateWithCustomFormat = (
    date,
    format = DateConstants.EVENT_CATEGORY_DATE_FORMAT
  ) => {
    if (!date) return date;
    return moment.parseZone(date).format(format);
  };

  /**
   * Converts a date from configured format (UI format) to standard format (backend format)
   * For activation dates, returns: dd-MM-yyyy 00:00:00
   * @param {string|Date} date - Date in configured format (MM/dd/yyyy) or Date object
   * @returns {string} Date in standard format (dd-MM-yyyy 00:00:00)
   */
  const toStandardFormat = (date) => {
    if (!date) return '';
    try {
      let parsedDate;
      if (typeof date === 'string') {
        // If it's already in activation date format (dd-MM-yyyy 00:00:00), return as is
        if (/^\d{2}-\d{2}-\d{4} \d{2}:\d{2}:\d{2}$/.test(date)) {
          const datePart = date.split(' ')[0];
          return `${datePart} 00:00:00`;
        }
        // If it's in standard format (YYYY-MM-DDTHH:mm:ss), parse it
        if (/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2})?/.test(date)) {
          parsedDate = moment.parseZone(date).toDate();
        } else if (dateFormat && date.includes('/')) {
          // Parse from configured format
          const momentFormat = dateFormat
            .replace(/dd/gi, 'DD')
            .replace(/MM/gi, 'MM')
            .replace(/yyyy/gi, 'YYYY');
          const parsed = moment(date, momentFormat, true);
          if (parsed.isValid()) {
            parsedDate = parsed.toDate();
          } else {
            // Fall back to automatic parsing
            parsedDate = new Date(moment.parseZone(date).toDate());
          }
        } else {
          parsedDate = new Date(moment.parseZone(date).toDate());
        }
      } else {
        // Date object
        parsedDate = date;
      }
      // Format as dd-MM-yyyy 00:00:00
      return moment(parsedDate).format('DD-MM-YYYY 00:00:00');
    } catch (error) {
      console.log(error);
      return '';
    }
  };
  /**
   * Converts a date from activation date format (dd-MM-yyyy HH:mm:ss) to ISO format (YYYY-MM-DDTHH:mm:ss)
   * @param {string} date - Date in activation format (dd-MM-yyyy HH:mm:ss) or other formats
   * @returns {string} Date in ISO format (YYYY-MM-DDTHH:mm:ss), or null if invalid
   */
  const activationDateToISO = (date) => {
    if (!date) return null;
    try {
      let parsedMoment;

      // If already in ISO format, return as is
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(date)) {
        return date;
      }

      // Handle activation date format (dd-MM-yyyy HH:mm:ss)
      if (/^\d{2}-\d{2}-\d{4} \d{2}:\d{2}:\d{2}$/.test(date)) {
        parsedMoment = moment(date, 'DD-MM-YYYY HH:mm:ss', true);
      }
      // Handle ISO format (YYYY-MM-DDTHH:mm:ss or YYYY-MM-DD)
      else if (/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2})?/.test(date)) {
        parsedMoment = moment.parseZone(date);
      }
      // Fallback to automatic parsing
      else {
        parsedMoment = moment.parseZone(date);
      }

      if (!parsedMoment.isValid()) {
        return null;
      }

      return parsedMoment.format('YYYY-MM-DDTHH:mm:ss');
    } catch (error) {
      console.error('DateFormatter.activationDateToISO error:', error);
      return null;
    }
  };

  /**
   * Formats a date from activation date format (dd-MM-yyyy HH:mm:ss) to configured display format
   * @param {string} date - Date in activation format (dd-MM-yyyy HH:mm:ss) or other formats
   * @returns {string} Formatted date in configured format, or empty string if invalid
   */
  const formatActivationDate = (date) => {
    try {
      if (!date) return '';
      if (!dateTimeFormat) {
        console.warn('DateFormatter not initialized. Call init() first.');
        return '';
      }

      let parsedMoment;

      // Handle activation date format (dd-MM-yyyy HH:mm:ss)
      if (/^\d{2}-\d{2}-\d{4} \d{2}:\d{2}:\d{2}$/.test(date)) {
        parsedMoment = moment(date, 'DD-MM-YYYY HH:mm:ss', true);
      }
      // Handle ISO format (YYYY-MM-DDTHH:mm:ss or YYYY-MM-DD)
      else if (/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2})?/.test(date)) {
        parsedMoment = moment.parseZone(date);
      }
      // Fallback to automatic parsing
      else {
        parsedMoment = moment.parseZone(date);
      }

      if (!parsedMoment.isValid()) {
        return '';
      }

      const isoString = parsedMoment.format('YYYY-MM-DDTHH:mm:ss');
      const newDate = new Date(isoString);

      if (isNaN(newDate.getTime())) {
        return '';
      }

      const formattedDate = dateTimeFormat.format(newDate);
      return formattedDate || '';
    } catch (error) {
      console.error(
        'DateFormatter.formatActivationDate error:',
        error,
        'Input date:',
        date
      );
      return '';
    }
  };

  /**
   * Parses a date string in configured format (DD/MM/YYYY or DD-MM-YYYY) to Date object
   * Used for Flatpickr parseDate callback - returns null for invalid dates (unlike getDateObjWithDateFormat)
   * @param {string} dateStr - Date string in configured format (DD/MM/YYYY or DD-MM-YYYY)
   * @returns {Date|null} Parsed Date object or null if invalid
   */
  const parseDate = (dateStr) => {
    if (!dateStr) return null;

    try {
      // Get configured date format
      const configuredFormat = dateFormat || 'dd/MM/yyyy';

      // Convert format to moment format (dd -> DD, MM -> MM, yyyy -> YYYY)
      const momentFormat = configuredFormat
        .replace(/dd/gi, 'DD')
        .replace(/MM/gi, 'MM')
        .replace(/yyyy/gi, 'YYYY');

      // Try parsing with configured format (handles both / and - separators)
      const normalizedDateStr = dateStr.replace(/-/g, '/');
      const normalizedFormat = momentFormat.replace(/-/g, '/');

      const parsed = moment(normalizedDateStr, normalizedFormat, true);

      if (parsed.isValid()) {
        return parsed.toDate();
      }

      // Fallback: try parsing with common patterns
      const datePattern = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/u;
      const match = dateStr.match(datePattern);

      if (match) {
        const day = parseInt(match[1], 10);
        const month = parseInt(match[2], 10) - 1; // Month is 0-indexed
        const year = parseInt(match[3], 10);

        // Create date and validate it's actually valid
        const date = new Date(year, month, day);
        if (
          date.getFullYear() === year &&
          date.getMonth() === month &&
          date.getDate() === day
        ) {
          return date;
        }
      }

      // Final fallback to default parsing
      const fallbackDate = new Date(dateStr);
      return isNaN(fallbackDate.getTime()) ? null : fallbackDate;
    } catch (error) {
      console.error('DateFormatter.parseDate error:', error, 'Input:', dateStr);
      return null;
    }
  };
  return Object.freeze({
    init,
    format,
    formatActivationDate,
    formatWithTime,
    getDateFormat,
    getNextDay,
    getFormattedDate,
    getDateObjWithDateFormat,
    getFormattedDateWithTime,
    formatDateWithCustomFormat,
    parseDate,
    toStandardFormat,
    activationDateToISO,
  });
};
const DateFormatter = DateFormatterUtil();
export default DateFormatter;
