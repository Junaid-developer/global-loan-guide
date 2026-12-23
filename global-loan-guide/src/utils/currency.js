/**
 * Currency formatting helpers for Global Loan Guide.
 *
 * IMPORTANT: Currency selection changes display formatting ONLY.
 * It does NOT perform foreign exchange conversion.
 */

export const SUPPORTED_CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US' },
  { code: 'EUR', symbol: '€', name: 'Euro', locale: 'en-IE' },
  { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', locale: 'en-CA' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar', locale: 'en-NZ' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', locale: 'en-SG' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
];

export function getCurrencyMeta(code) {
  return SUPPORTED_CURRENCIES.find((c) => c.code === code) || SUPPORTED_CURRENCIES[0];
}

export function formatMoney(amount, currencyCode = 'USD', options = {}) {
  const { decimals = 2 } = options;
  const meta = getCurrencyMeta(currencyCode);
  if (!Number.isFinite(amount)) {
    return `${meta.symbol}0.00`;
  }
  try {
    return new Intl.NumberFormat(meta.locale, {
      style: 'currency',
      currency: meta.code,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(amount);
  } catch {
    return `${meta.symbol}${amount.toFixed(decimals)}`;
  }
}

export function formatPercent(value, decimals = 2) {
  if (!Number.isFinite(value)) return '0.00%';
  return `${value.toFixed(decimals)}%`;
}

export function formatMonthsAsYears(totalMonths) {
  if (!Number.isFinite(totalMonths) || totalMonths <= 0) return '0 months';
  const rounded = Math.round(totalMonths);
  const years = Math.floor(rounded / 12);
  const months = rounded % 12;
  if (years === 0) return `${months} ${months === 1 ? 'month' : 'months'}`;
  if (months === 0) return `${years} ${years === 1 ? 'year' : 'years'}`;
  return `${years} ${years === 1 ? 'yr' : 'yrs'} ${months} ${months === 1 ? 'mo' : 'mos'}`;
}
