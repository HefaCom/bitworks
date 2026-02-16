/**
 * Currency conversion utilities.
 *
 * City-specific pages use the city's country to decide currency.
 * The rate is approximate; exact quotes happen during consultation anyway.
 */

const KES_TO_USD = 130; // 1 USD ≈ 130 KES

/**
 * Returns true when the country is Kenya (case-insensitive).
 */
export function isKenyanCountry(country: string): boolean {
    return country.toLowerCase() === 'kenya';
}

/**
 * Convert a KSh price string (e.g. "KSh 150,000") to USD (e.g. "$1,150").
 * Returns the original string unchanged when it doesn't match the KSh pattern
 * (e.g. "Custom").
 */
export function convertPriceToUSD(kshPrice: string): string {
    const match = kshPrice.match(/^KSh\s?([\d,]+)$/);
    if (!match) return kshPrice; // "Custom" or other non-KSh strings
    const amount = parseInt(match[1].replace(/,/g, ''), 10);
    const usd = Math.round(amount / KES_TO_USD);
    return `$${usd.toLocaleString('en-US')}`;
}

/**
 * Convert a "Save KSh X+" savings string to USD.
 */
export function convertSavingsToUSD(savingsStr: string): string {
    const match = savingsStr.match(/^Save KSh\s?([\d,]+)\+?$/);
    if (!match) return savingsStr;
    const amount = parseInt(match[1].replace(/,/g, ''), 10);
    const usd = Math.round(amount / KES_TO_USD);
    return `Save $${usd.toLocaleString('en-US')}+`;
}

/**
 * Convert an anchored price string (e.g. "KSh 350,000") to USD.
 * Falls through to convertPriceToUSD.
 */
export function convertAnchoredPriceToUSD(anchoredPrice: string): string {
    return convertPriceToUSD(anchoredPrice);
}

/**
 * Given a country, return the appropriate currency label ("KSh" or "$").
 */
export function currencyLabel(country: string): string {
    return isKenyanCountry(country) ? 'KSh' : '$';
}
