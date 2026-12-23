import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  formatCurrency,
  formatDate,
  formatNumber,
  getLocaleDirection,
  normalizeLocale,
  resolveBrowserLocale,
  resolveLocale,
  resolveTranslation,
  selectPluralCategory,
  translateResource,
} from '../frontend/src/i18n/i18nCore.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOCALE_ROOT = path.join(ROOT, 'frontend/src/i18n/locales');
const namespaces = fs.readdirSync(path.join(LOCALE_ROOT, 'en'))
  .filter((file) => file.endsWith('.json'))
  .map((file) => file.replace(/\.json$/, ''))
  .sort();
const resources = {};
for (const locale of ['en', 'sw', 'fr', 'ar']) {
  resources[locale] = {};
  for (const namespace of namespaces) {
    resources[locale][namespace] = JSON.parse(fs.readFileSync(path.join(LOCALE_ROOT, locale, `${namespace}.json`), 'utf8'));
  }
}

test('English remains the default and invalid stored locales fall back safely', () => {
  assert.equal(resolveLocale(), 'en');
  assert.equal(resolveLocale({ savedPreference: 'invalid', explicitPreference: 'zz-ZZ' }), 'en');
  assert.equal(resolveLocale({ savedPreference: 'fr-CA', explicitPreference: 'sw' }), 'fr');
});

test('locale normalization accepts regional variants without inventing unsupported languages', () => {
  assert.equal(normalizeLocale('ar-SA'), 'ar');
  assert.equal(normalizeLocale('SW_KE'), 'sw');
  assert.equal(normalizeLocale('lg'), null);
});

test('first-visit browser language selects the first supported browser preference only', () => {
  assert.equal(resolveBrowserLocale(['de-DE', 'sw-UG', 'fr-FR']), 'sw');
  assert.equal(resolveBrowserLocale(['ar-EG', 'en-GB']), 'ar');
  assert.equal(resolveBrowserLocale(['de-DE', 'pt-BR']), null);
  assert.equal(resolveBrowserLocale('fr-CA'), 'fr');
  assert.equal(resolveBrowserLocale(['lg', 'xog', 'nyn']), null, 'future catalogue entries are not enabled locales');
});

test('I18nProvider applies browser fallback only when no account or saved preference exists', () => {
  const provider = fs.readFileSync(path.join(ROOT, 'frontend/src/i18n/I18nProvider.jsx'), 'utf8');
  assert.match(provider, /resolveBrowserLocale\(browserLanguages \?\? readBrowserLanguages\(\)\)/);
  assert.match(provider, /if \(authenticated && userId && accountLocale\) return accountLocale/);
  assert.match(provider, /if \(!stored\) return accountLocale \|\| browserLocale \|\| 'en'/);
  assert.match(provider, /accountLocale \|\| browserLocale \|\| 'en'/);
  assert.match(provider, /const browserLocale = !canMigrateStoredPreference \? resolveBrowserLocale\(readBrowserLanguages\(\)\) : null/);
  assert.match(provider, /const initialPreference = canMigrateStoredPreference/);
  assert.match(provider, /storedPreference\.locale/);
  assert.match(provider, /browserLocale \|\| 'en'/);
});

test('Arabic is RTL and the other initial locales are LTR', () => {
  assert.equal(getLocaleDirection('ar'), 'rtl');
  assert.equal(getLocaleDirection('en'), 'ltr');
  assert.equal(getLocaleDirection('sw'), 'ltr');
  assert.equal(getLocaleDirection('fr'), 'ltr');
});

test('translation returns locale content with parameter interpolation', () => {
  assert.equal(translateResource(resources, 'sw', 'common', 'nav.openAccountMenu', { name: 'Amina' }), 'Fungua menyu ya akaunti ya Amina');
});

test('missing locale keys use English fallback without returning undefined', () => {
  assert.equal(translateResource(resources, 'sw', 'common', 'states.ready'), 'Huduma iko tayari');
  assert.equal(translateResource(resources, 'sw', 'common', 'not.present'), '');
  assert.notEqual(translateResource(resources, 'fr', 'common', 'states.loading'), undefined);
});

test('completely unknown translation keys do not leak raw identifiers', () => {
  assert.equal(translateResource(resources, 'sw', 'common', 'not.real.key'), '');
});

test('locale number and currency formatting are presentation-only', () => {
  assert.equal(formatNumber(1234.5, 'fr'), new Intl.NumberFormat('fr').format(1234.5));
  assert.ok(formatCurrency(1200, 'UGX', 'en').length > 0);
  assert.equal(formatNumber(Number.NaN, 'ar'), '');
});

test('invalid dates fail safely and valid dates format deterministically', () => {
  assert.equal(formatDate('not-a-date', 'ar'), '');
  assert.equal(formatDate('2026-01-15T00:00:00.000Z', 'en', { timeZone: 'UTC', year: 'numeric' }), '2026');
  assert.notEqual(formatDate('2026-01-15T00:00:00.000Z', 'en', { timeZone: 'Not/A_Timezone' }), '');
});

test('financial state keys explicitly distinguish request accepted from settled', () => {
  assert.notEqual(resources.en.financial['payments.status.accepted'], resources.en.financial['payments.status.settled']);
  assert.match(resources.en.financial['payments.errors.unknownOutcome'], /unknown/i);
  assert.match(resources.en.financial['consent.unapprovedTranslation'], /Do not record consent/i);
});


test('every bundled namespace has matching non-empty keys and interpolation variables in all draft locales', () => {
  assert.deepEqual(namespaces, ['auth', 'common', 'education', 'financial', 'inclusive', 'journey', 'meetings', 'payroll']);
  for (const namespace of namespaces) {
    const source = resources.en[namespace];
    for (const locale of ['sw', 'fr', 'ar']) {
      const target = resources[locale][namespace];
      assert.deepEqual(Object.keys(target).sort(), Object.keys(source).sort(), `${locale}/${namespace} key parity`);
      for (const key of Object.keys(source)) {
        assert.equal(typeof target[key], 'string', `${locale}/${namespace}.${key} must be a string`);
        assert.ok(target[key].trim(), `${locale}/${namespace}.${key} must not be empty`);
        const placeholders = (value) => [...String(value).matchAll(/\{\{\s*([\w.-]+)\s*\}\}/g)].map((match) => match[1]).sort();
        assert.deepEqual(placeholders(target[key]), placeholders(source[key]), `${locale}/${namespace}.${key} interpolation`);
      }
    }
  }
});


test('translation resolution reports English fallback instead of concealing missing target language content', () => {
  const result = resolveTranslation({ en: { common: { ready: 'Ready' } }, sw: { common: {} } }, 'sw', 'common', 'ready');
  assert.equal(result.value, 'Ready');
  assert.equal(result.status, 'ENGLISH_FALLBACK');
  assert.equal(result.usedFallback, true);
  assert.equal(result.resolvedLocale, 'en');
  const missing = resolveTranslation({ en: { common: {} }, sw: { common: {} } }, 'sw', 'common', 'missing');
  assert.equal(missing.status, 'MISSING');
  assert.equal(missing.value, '');
});

test('Arabic interpolation isolates mixed-direction identifiers without reversing their content', () => {
  const result = translateResource({ ar: { common: { transaction: 'مرجع المعاملة {{transactionId}}' } } }, 'ar', 'common', 'transaction', { transactionId: 'TX-UG-2026-001' });
  assert.equal(result, 'مرجع المعاملة \u2068TX-UG-2026-001\u2069');
});

test('Arabic plural rules expose zero, one, two, few, many and other categories', () => {
  const categories = [0, 1, 2, 3, 11, 100].map((count) => selectPluralCategory(count, 'ar'));
  assert.deepEqual(categories, ['zero', 'one', 'two', 'few', 'many', 'other']);
});

test('Payroll workspace uses the canonical locale provider and all referenced payroll labels exist', () => {
  const source = fs.readFileSync(path.join(ROOT, 'frontend/src/pages/Payroll.jsx'), 'utf8');
  assert.match(source, /useI18n/);
  assert.match(source, /t\(`payroll\.\$\{key\}`/);
  const referenced = [...source.matchAll(/p\('([^']+)'/g)].map((match) => match[1]);
  const payroll = resources.en.payroll;
  for (const key of new Set(referenced)) {
    assert.equal(typeof payroll[key], 'string', `payroll.${key} must exist in English`);
    assert.ok(payroll[key].trim(), `payroll.${key} must not be empty`);
    for (const locale of ['sw', 'fr', 'ar']) {
      assert.equal(typeof resources[locale].payroll[key], 'string', `${locale}/payroll.${key} must exist`);
      assert.ok(resources[locale].payroll[key].trim(), `${locale}/payroll.${key} must not be empty`);
    }
  }
});
