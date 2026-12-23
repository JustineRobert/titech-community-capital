import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const registry = JSON.parse(await readFile(new URL('../frontend/src/i18n/locales/registry.json', import.meta.url), 'utf8'));
const catalogue = registry.rolloutCatalogue;
const expectedTags = [
  'lg', 'xog', 'nyn', 'ach', 'teo', 'lgg', 'koo', 'nyo', 'ttj', 'kdj', 'laj', 'alz', 'myx',
];

test('Ugandan local-language catalogue uses unique well-formed BCP 47 language tags', () => {
  const entries = catalogue.languages;
  assert.deepEqual(entries.map((entry) => entry.languageTag), expectedTags);
  assert.equal(new Set(entries.map((entry) => entry.code)).size, expectedTags.length);
  for (const entry of entries) {
    assert.equal(entry.code, entry.languageTag);
    assert.equal(Intl.getCanonicalLocales(entry.languageTag)[0], entry.languageTag);
    assert.ok(entry.nativeName.trim());
    assert.ok(entry.englishName.trim());
    assert.equal(entry.direction, 'ltr');
  }
});

test('catalogue-only languages cannot enter supported locales or the live language selector', async () => {
  assert.deepEqual(registry.supportedLocales, ['en', 'sw', 'fr', 'ar']);
  for (const entry of catalogue.languages) {
    assert.equal(registry.supportedLocales.includes(entry.code), false);
    assert.equal(entry.resourcesAvailable, false);
    assert.equal(entry.translationCoveragePercent, 0);
    assert.equal(entry.translationOrigin, 'not_started');
    assert.equal(entry.verificationStatus, 'not_reviewed');
    assert.equal(entry.nameVerificationStatus, 'pending_native_speaker_review');
    assert.equal(entry.selectable, false);
    assert.equal(entry.fallbackLanguage, 'en');
  }
  const resources = await readFile(new URL('../frontend/src/i18n/resources.js', import.meta.url), 'utf8');
  assert.match(resources, /export const LANGUAGE_OPTIONS/);
  for (const tag of expectedTags) assert.doesNotMatch(resources, new RegExp(`code: ['"]${tag}['"]`));
});

test('Runyoro and Rutooro use separate registry tags rather than a fabricated combined tag', () => {
  const group = catalogue.languageGroups.find((entry) => entry.id === 'runyoro-rutooro');
  assert.ok(group);
  assert.deepEqual(group.languageTags, ['nyo', 'ttj']);
  assert.equal(catalogue.languages.some((entry) => entry.languageTag === 'runyoro-rutooro'), false);
});
