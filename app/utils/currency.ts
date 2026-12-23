/**
 * Currency conversion & formatting utilities.
 *
 * City-specific pages use the city's country to decide currency.
 * Handles single prices ("KSh 300,000"), monthly retainers ("KSh 25,000/mo"),
 * and ranges ("KES 65,000 – 120,000", "KES 2,500,000+").
 */

const KES_TO_USD = 130; // 1 USD ≈ 130 KES

/**
 * Returns true when the country is Kenya (case-insensitive).
 */
export function isKenyanCountry(country: string): boolean {
    return country.toLowerCase() === 'kenya';
}

function roundFriendlyUsd(kesAmount: number): number {
    const raw = kesAmount / KES_TO_USD;
    if (raw >= 1000) return Math.round(raw / 50) * 50;
    if (raw >= 200) return Math.round(raw / 10) * 10;
    return Math.round(raw / 5) * 5;
}

/**
 * Convert a KSh / KES price string (including /mo and ranges) to USD.
 * Returns the original string unchanged for non-numeric strings (e.g. "Custom", "Contact for Rates").
 */
export function convertPriceToUSD(kshPrice: string): string {
    const trimmed = kshPrice.trim();

    // Match ranges like "KES 65,000 – 120,000" or "KSh 150,000 - 300,000+"
    const rangeMatch = trimmed.match(/^(?:KSh|KES)\s?([\d,]+)\s*[–-]\s*([\d,]+)(\+)?(\/mo)?$/i);
    if (rangeMatch) {
        const low = roundFriendlyUsd(parseInt(rangeMatch[1].replace(/,/g, ''), 10));
        const high = roundFriendlyUsd(parseInt(rangeMatch[2].replace(/,/g, ''), 10));
        const plus = rangeMatch[3] || '';
        const suffix = rangeMatch[4] || '';
        return `$${low.toLocaleString('en-US')} – $${high.toLocaleString('en-US')}${plus}${suffix}`;
    }

    // Match single values like "KSh 300,000", "KSh 25,000/mo", "KES 2,500,000+"
    const singleMatch = trimmed.match(/^(?:KSh|KES)\s?([\d,]+)(\+)?(\/mo)?$/i);
    if (singleMatch) {
        const amount = roundFriendlyUsd(parseInt(singleMatch[1].replace(/,/g, ''), 10));
        const plus = singleMatch[2] || '';
        const suffix = singleMatch[3] || '';
        return `$${amount.toLocaleString('en-US')}${plus}${suffix}`;
    }

    return trimmed;
}

/**
 * Returns true if the price string represents a concrete project price
 * that should display a "/project" billing suffix (excludes Custom, Contact, and /mo).
 */
export function shouldShowProjectSuffix(priceStr: string): boolean {
    const lower = priceStr.toLowerCase();
    if (lower.includes('custom') || lower.includes('contact') || lower.includes('/mo')) {
        return false;
    }
    return /\d/.test(priceStr);
}

/**
 * Extract numeric low/high bounds for Schema.org Offer / PriceSpecification.
 * Returns null if the price is "Custom" or non-numeric.
 */
export function parseNumericPriceBounds(
    kshPrice: string,
    currency: 'KES' | 'USD'
): { lowPrice: number; highPrice?: number; isMonthly: boolean } | null {
    const trimmed = kshPrice.trim();
    const isMonthly = /\/mo$/i.test(trimmed);

    const rangeMatch = trimmed.match(/^(?:KSh|KES)\s?([\d,]+)\s*[–-]\s*([\d,]+)/i);
    if (rangeMatch) {
        const lowKes = parseInt(rangeMatch[1].replace(/,/g, ''), 10);
        const highKes = parseInt(rangeMatch[2].replace(/,/g, ''), 10);
        if (currency === 'USD') {
            return { lowPrice: roundFriendlyUsd(lowKes), highPrice: roundFriendlyUsd(highKes), isMonthly };
        }
        return { lowPrice: lowKes, highPrice: highKes, isMonthly };
    }

    const singleMatch = trimmed.match(/^(?:KSh|KES)\s?([\d,]+)/i);
    if (singleMatch) {
        const valKes = parseInt(singleMatch[1].replace(/,/g, ''), 10);
        if (currency === 'USD') {
            return { lowPrice: roundFriendlyUsd(valKes), isMonthly };
        }
        return { lowPrice: valKes, isMonthly };
    }

    return null;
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
