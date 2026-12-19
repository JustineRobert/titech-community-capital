/**
 * Canonical backend locale contract for user display preferences.
 * Locale preferences affect presentation only; they never determine tenant,
 * authorization, currency, payment or financial state.
 */
export const SUPPORTED_DISPLAY_LOCALES = Object.freeze(['en', 'sw', 'fr', 'ar']);

export function normalizeDisplayLocale(value) {
  if (typeof value !== 'string') return null;
  const normalized = value.trim().replaceAll('_', '-').toLowerCase();
  if (!normalized) return null;
  const baseLocale = normalized.split('-')[0];
  return SUPPORTED_DISPLAY_LOCALES.includes(baseLocale) ? baseLocale : null;
}

/**
 * Parse Accept-Language without allowing unsupported locales or wildcard
 * ranges to become application locales. Highest q-value wins; original header
 * order breaks ties, as specified by HTTP language negotiation conventions.
 */
export function parseAcceptLanguage(header) {
  if (typeof header !== 'string' || !header.trim()) return [];
  return header.split(',').map((entry, index) => {
    const [rangePart, ...parameters] = entry.trim().split(';');
    const locale = normalizeDisplayLocale(rangePart);
    const qualityPart = parameters.find((value) => /^\s*q\s*=/i.test(value));
    const rawQuality = qualityPart ? Number(qualityPart.split('=')[1]) : 1;
    const quality = Number.isFinite(rawQuality) && rawQuality >= 0 && rawQuality <= 1
      ? rawQuality
      : 0;
    return { locale, quality, index };
  }).filter((item) => item.locale && item.quality > 0)
    .sort((left, right) => right.quality - left.quality || left.index - right.index)
    .map((item) => item.locale)
    .filter((locale, index, all) => all.indexOf(locale) === index);
}

/**
 * Resolve request presentation locale in documented precedence order:
 * explicit TITech locale header, authenticated profile preference, then
 * Accept-Language, finally English. The explicit header is deliberately
 * presentation-only and never participates in identity/tenant authorization.
 */
export function resolveRequestLocale({ explicitLocale, preferredLocale, acceptLanguage } = {}) {
  return normalizeDisplayLocale(explicitLocale)
    || normalizeDisplayLocale(preferredLocale)
    || parseAcceptLanguage(acceptLanguage)[0]
    || 'en';
}
