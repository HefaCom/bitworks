/**
 * Currency conversion utilities based on routing:
 * - Default / -> KES (KSh)
 * - /us -> USD ($)
 * - /uk -> GBP (£)
 */

const KES_TO_USD = 130; // 1 USD ≈ 130 KES
const KES_TO_GBP = 170; // 1 GBP ≈ 170 KES

export type RouteCurrency = 'KES' | 'USD' | 'GBP';

/**
 * Determine active currency from the current URL pathname.
 */
export function getCurrencyFromPath(pathname?: string | null): RouteCurrency {
  if (!pathname) return 'KES';
  if (pathname === '/us' || pathname.startsWith('/us/')) return 'USD';
  if (pathname === '/uk' || pathname.startsWith('/uk/')) return 'GBP';
  return 'KES';
}

/**
 * Returns true when the country is Kenya (case-insensitive).
 */
export function isKenyanCountry(country: string): boolean {
  return country.toLowerCase() === 'kenya';
}

/**
 * Convert a KSh price string (e.g. "KSh 150,000", "KSh 40,000/mo", "From KSh 85,000/mo")
 * to US Market dynamic pricing ($).
 */
export function convertPriceToUSD(kshPrice: string): string {
  const match = kshPrice.match(/^(From\s+)?(?:KSh|KES)\s?([\d,]+)(\/mo)?$/i);
  if (!match) return kshPrice; // "Custom", "Custom Quote", etc.
  const prefix = match[1] || '';
  const amount = parseInt(match[2].replace(/,/g, ''), 10);
  const isMonthly = !!match[3];

  let usdAmount: number;
  if (isMonthly) {
    if (amount <= 25000) usdAmount = 450;
    else if (amount <= 45000) usdAmount = 850;
    else if (amount <= 75000) usdAmount = 1450;
    else if (amount <= 120000) usdAmount = 2250;
    else usdAmount = Math.round((amount / 130) * 2.5);
  } else {
    // Project-based tiers calibrated for US Market dynamics
    if (amount <= 40000) usdAmount = 1250;
    else if (amount <= 50000) usdAmount = 1500;
    else if (amount <= 75000) usdAmount = 2200;
    else if (amount <= 100000) usdAmount = 2950;
    else if (amount <= 150000) usdAmount = 4250;
    else if (amount <= 200000) usdAmount = 5600;
    else if (amount <= 250000) usdAmount = 6800;
    else if (amount <= 350000) usdAmount = 8900;
    else usdAmount = Math.round((amount / 130) * 3.5);
  }

  return `${prefix}$${usdAmount.toLocaleString('en-US')}${isMonthly ? '/mo' : ''}`;
}

/**
 * Convert a KSh price string to UK Market dynamic pricing (£).
 */
export function convertPriceToGBP(kshPrice: string): string {
  const match = kshPrice.match(/^(From\s+)?(?:KSh|KES)\s?([\d,]+)(\/mo)?$/i);
  if (!match) return kshPrice;
  const prefix = match[1] || '';
  const amount = parseInt(match[2].replace(/,/g, ''), 10);
  const isMonthly = !!match[3];

  let gbpAmount: number;
  if (isMonthly) {
    if (amount <= 25000) gbpAmount = 350;
    else if (amount <= 45000) gbpAmount = 650;
    else if (amount <= 75000) gbpAmount = 1150;
    else if (amount <= 120000) gbpAmount = 1750;
    else gbpAmount = Math.round((amount / 170) * 2.5);
  } else {
    // Project-based tiers calibrated for UK Market dynamics
    if (amount <= 40000) gbpAmount = 950;
    else if (amount <= 50000) gbpAmount = 1150;
    else if (amount <= 75000) gbpAmount = 1750;
    else if (amount <= 100000) gbpAmount = 2350;
    else if (amount <= 150000) gbpAmount = 3350;
    else if (amount <= 200000) gbpAmount = 4400;
    else if (amount <= 250000) gbpAmount = 5400;
    else if (amount <= 350000) gbpAmount = 6900;
    else gbpAmount = Math.round((amount / 170) * 3.5);
  }

  return `${prefix}£${gbpAmount.toLocaleString('en-GB')}${isMonthly ? '/mo' : ''}`;
}

/**
 * Format price automatically based on current URL route pathname.
 */
export function formatPriceForPath(kshPrice: string, pathname?: string | null): string {
  const curr = getCurrencyFromPath(pathname);
  if (curr === 'USD') return convertPriceToUSD(kshPrice);
  if (curr === 'GBP') return convertPriceToGBP(kshPrice);
  return kshPrice;
}

/**
 * Convert a "Save KSh X+" savings string to USD.
 */
export function convertSavingsToUSD(savingsStr: string): string {
  const match = savingsStr.match(/^Save KSh\s?([\d,]+)\+?$/i);
  if (!match) return savingsStr;
  const amount = parseInt(match[1].replace(/,/g, ''), 10);
  const usd = Math.round(amount / KES_TO_USD);
  return `Save $${usd.toLocaleString('en-US')}+`;
}

/**
 * Convert a "Save KSh X+" savings string to GBP.
 */
export function convertSavingsToGBP(savingsStr: string): string {
  const match = savingsStr.match(/^Save KSh\s?([\d,]+)\+?$/i);
  if (!match) return savingsStr;
  const amount = parseInt(match[1].replace(/,/g, ''), 10);
  const gbp = Math.round(amount / KES_TO_GBP);
  return `Save £${gbp.toLocaleString('en-GB')}+`;
}

/**
 * Convert anchored price string to USD.
 */
export function convertAnchoredPriceToUSD(anchoredPrice: string): string {
  return convertPriceToUSD(anchoredPrice);
}

/**
 * Given a country or pathname, return the appropriate currency label ("KSh", "$", or "£").
 */
export function currencyLabel(countryOrPath: string): string {
  if (countryOrPath.startsWith('/')) {
    const curr = getCurrencyFromPath(countryOrPath);
    return curr === 'USD' ? '$' : curr === 'GBP' ? '£' : 'KSh';
  }
  return isKenyanCountry(countryOrPath) ? 'KSh' : '$';
}
