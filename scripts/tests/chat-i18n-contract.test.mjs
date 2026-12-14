import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const locales = ['en', 'sw', 'fr', 'ar'];
const requiredKeys = [
  'chat.dashboard.category',
  'chat.dashboard.eyebrow',
  'chat.dashboard.description',
  'chat.dashboard.status',
  'chat.dashboard.cta',
  'chat.dashboard.accessLabel',
  'chat.status.serverGated',
  'chat.status.disabledHeading',
  'chat.status.disabledBody',
  'chat.status.accessDeniedHeading',
  'chat.status.accessDeniedBody',
  'chat.status.note',
  'chat.status.retry',
];

const resources = Object.fromEntries(await Promise.all(locales.map(async (locale) => {
  const json = JSON.parse(await readFile(new URL(`../../frontend/src/i18n/locales/${locale}/common.json`, import.meta.url), 'utf8'));
  return [locale, json];
})));

test('TITechChat dashboard and availability strings exist in English, Kiswahili, French and Arabic', () => {
  for (const locale of locales) {
    for (const key of requiredKeys) {
      assert.equal(typeof resources[locale][key], 'string', `${locale} is missing ${key}`);
      assert.ok(resources[locale][key].trim(), `${locale} has an empty ${key}`);
    }
  }
});

test('TITechChat locale resources include distinct Arabic RTL-ready copy', () => {
  assert.notEqual(resources.ar['chat.status.disabledHeading'], resources.en['chat.status.disabledHeading']);
  assert.notEqual(resources.ar['chat.status.accessDeniedBody'], resources.en['chat.status.accessDeniedBody']);
});
