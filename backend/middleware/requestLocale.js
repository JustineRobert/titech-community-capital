import { resolveRequestLocale } from '../utils/localePreferences.js';

function appendVaryHeader(res, value) {
  if (typeof res.vary === 'function') {
    res.vary(value);
    return;
  }
  const existing = String(res.getHeader?.('Vary') || '');
  const values = existing.split(',').map((item) => item.trim()).filter(Boolean);
  if (!values.some((item) => item.toLowerCase() === value.toLowerCase())) {
    values.push(value);
  }
  res.setHeader?.('Vary', values.join(', '));
}

/**
 * Establishes a request-scoped, allowlisted display locale for API handlers.
 * This middleware does not authenticate users, resolve tenants, or grant
 * access. Protected routes continue to use their existing auth/RBAC chain.
 */
export function requestLocaleMiddleware(req, res, next) {
  const header = req.headers || {};
  const explicitLocale = header['x-titech-locale'];
  const preferredLocale = req.user?.preferredLocale || req.auth?.user?.preferredLocale;
  const acceptLanguage = header['accept-language'];
  const resolveCurrentLocale = () => resolveRequestLocale({
    explicitLocale,
    preferredLocale: req.user?.preferredLocale || req.auth?.user?.preferredLocale || preferredLocale,
    acceptLanguage,
  });
  const locale = resolveCurrentLocale();

  // Resolve lazily as authenticated route middleware may hydrate req.user after
  // this application-level middleware has run. Explicit UI choice still wins.
  Object.defineProperty(req, 'locale', {
    configurable: true,
    enumerable: true,
    get: resolveCurrentLocale,
  });
  if (res.locals) res.locals.locale = locale;
  res.setHeader?.('Content-Language', locale);
  appendVaryHeader(res, 'Accept-Language');
  return next();
}

export default requestLocaleMiddleware;
