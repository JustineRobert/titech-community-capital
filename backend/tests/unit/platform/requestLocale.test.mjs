import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  normalizeDisplayLocale,
  parseAcceptLanguage,
  resolveRequestLocale,
} from '../../../utils/localePreferences.js';
import { requestLocaleMiddleware } from '../../../middleware/requestLocale.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');

function createResponse() {
  const headers = new Map();
  return {
    locals: {},
    setHeader(name, value) { headers.set(String(name).toLowerCase(), value); },
    getHeader(name) { return headers.get(String(name).toLowerCase()); },
    headers,
  };
}

test('normalizes only the four supported display locales', () => {
  assert.equal(normalizeDisplayLocale('SW_UG'), 'sw');
  assert.equal(normalizeDisplayLocale('fr-FR'), 'fr');
  assert.equal(normalizeDisplayLocale('AR'), 'ar');
  assert.equal(normalizeDisplayLocale('de-DE'), null);
  assert.equal(normalizeDisplayLocale('*'), null);
  assert.equal(normalizeDisplayLocale(null), null);
});

test('parses Accept-Language by valid quality values and stable order', () => {
  assert.deepEqual(
    parseAcceptLanguage('de-DE, fr-FR;q=0.8, sw-UG;q=0.9, ar;q=0, en;q=0.8'),
    ['sw', 'fr', 'en'],
  );
  assert.deepEqual(parseAcceptLanguage('*, de;q=1, ar;q=0.5'), ['ar']);
  assert.deepEqual(parseAcceptLanguage('en;q=2, sw;q=-1, fr;q=0'), []);
});

test('request locale precedence is explicit choice, profile, Accept-Language, English', () => {
  assert.equal(resolveRequestLocale({ explicitLocale: 'fr', preferredLocale: 'sw', acceptLanguage: 'ar' }), 'fr');
  assert.equal(resolveRequestLocale({ preferredLocale: 'sw', acceptLanguage: 'ar' }), 'sw');
  assert.equal(resolveRequestLocale({ acceptLanguage: 'ar;q=1, fr;q=0.8' }), 'ar');
  assert.equal(resolveRequestLocale({ explicitLocale: 'de', preferredLocale: 'de', acceptLanguage: 'de' }), 'en');
});

test('middleware sets request and response locale without changing authorization context', () => {
  const req = { headers: { 'x-titech-locale': 'fr', 'accept-language': 'sw;q=0.9' } };
  const res = createResponse();
  let nextCalls = 0;
  requestLocaleMiddleware(req, res, () => { nextCalls += 1; });
  assert.equal(req.locale, 'fr');
  assert.equal(res.locals.locale, 'fr');
  assert.equal(res.getHeader('Content-Language'), 'fr');
  assert.equal(res.getHeader('Vary'), 'Accept-Language');
  assert.equal(nextCalls, 1);
  assert.equal(req.tenantId, undefined);
});

test('profile preference is picked up after downstream authentication hydrates req.user', () => {
  const req = { headers: { 'accept-language': 'fr, en;q=0.8' } };
  const res = createResponse();
  requestLocaleMiddleware(req, res, () => {});
  assert.equal(req.locale, 'fr');
  req.user = { preferredLocale: 'sw' };
  assert.equal(req.locale, 'sw');
});

test('canonical frontend clients propagate the active UI locale to business and auth APIs', () => {
  const apiSource = fs.readFileSync(path.join(ROOT, 'frontend/src/services/api.js'), 'utf8');
  assert.match(apiSource, /function getActiveDisplayLocale\(\)/);
  assert.equal((apiSource.match(/ensureHeader\(config, 'Accept-Language', getActiveDisplayLocale\(\)\)/g) || []).length, 2);
  assert.equal((apiSource.match(/ensureHeader\(config, 'x-titech-locale', getActiveDisplayLocale\(\)\)/g) || []).length, 2);
  assert.match(apiSource, /ensureHeader\(config, 'Accept-Language', getActiveDisplayLocale\(\)\)/);
  assert.match(apiSource, /ensureHeader\(config, 'x-titech-locale', getActiveDisplayLocale\(\)\)/);
});

test('canonical route registry mounts locale negotiation once ahead of API routers', () => {
  const source = fs.readFileSync(path.join(ROOT, 'backend/routes/index.js'), 'utf8');
  assert.match(source, /import requestLocaleMiddleware from '\.\.\/middleware\/requestLocale\.js';/);
  assert.equal((source.match(/app\.use\('\/api', requestLocaleMiddleware\)/g) || []).length, 1);
  assert.ok(source.indexOf("app.use('/api', requestLocaleMiddleware)") < source.indexOf("app.use(\n        '/api/auth'"));
});
