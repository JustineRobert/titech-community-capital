import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = async (relativePath) => readFile(new URL(relativePath, root), 'utf8');
const locales = ['en', 'sw', 'fr', 'ar'];
const requiredKeys = [
  'eyebrow', 'title', 'description', 'disclaimer', 'criticalGate',
  'stage1Title', 'stage1Detail', 'stage2Title', 'stage2Detail',
  'stage3Title', 'stage3Detail', 'stage4Title', 'stage4Detail',
  'stage5Title', 'stage5Detail', 'stage6Title', 'stage6Detail',
];

const component = await read('frontend/src/components/operating-journey/OperatingJourney.jsx');
const page = await read('frontend/src/pages/platform/PlatformHomePage.jsx');
const resources = await read('frontend/src/i18n/resources.js');
const styles = await read('frontend/src/components/operating-journey/OperatingJourney.css');

test('Platform Home mounts the intended institutional operating journey without a second route', () => {
  assert.match(page, /<OperatingJourney\s*\/>/);
  assert.match(page, /getNavigationItems\(Boolean\(user\), roles\)/);
  assert.match(component, /data-testid="titech-operating-journey"/);
  assert.match(component, /aria-labelledby="titech-operating-journey-title"/);
  assert.match(resources, /journey:\s*enJourney/);
  assert.match(resources, /journey:\s*swJourney/);
  assert.match(resources, /journey:\s*frJourney/);
  assert.match(resources, /journey:\s*arJourney/);
});

test('the six displayed stages preserve the supplied TITech operating sequence', () => {
  const orderedStages = ['institution', 'groups', 'member', 'readiness', 'financial', 'pilot'];
  const positions = orderedStages.map((key) => component.indexOf(`id: '${key}'`));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  assert.match(component, /stage5/);
  assert.match(component, /proofGate:\s*true/);
  assert.match(component, /journey\.criticalGate/);
});

test('the journey is informational and does not create a client-side completion or financial authority', () => {
  assert.match(component, /read-only explanation/i);
  assert.match(component, /not connected to a client-side completion state/i);
  assert.doesNotMatch(component, /fetch\s*\(|axios\.|\b(post|put|patch|delete)\s*\(/i);
  assert.doesNotMatch(component, /localStorage|sessionStorage|productionApproved\s*=\s*true/);
});

test('all journey messages are structurally available in English, Kiswahili, French and Arabic', async () => {
  const translations = await Promise.all(locales.map(async (locale) => {
    const source = await read(`frontend/src/i18n/locales/${locale}/journey.json`);
    return [locale, JSON.parse(source)];
  }));
  for (const [locale, values] of translations) {
    for (const key of requiredKeys) {
      assert.equal(typeof values[key], 'string', `${locale}.${key} must be a string`);
      assert.ok(values[key].trim().length > 0, `${locale}.${key} must not be blank`);
    }
  }
  assert.match(translations.find(([locale]) => locale === 'en')[1].disclaimer, /not a live completion indicator/i);
});

test('journey styling uses the existing semantic theme, responsive layout and reduced-motion contract', () => {
  assert.match(styles, /var\(--titech-color-surface\)/);
  assert.match(styles, /var\(--titech-shadow-sm\)/);
  assert.match(styles, /var\(--titech-color-text\)/);
  assert.match(styles, /var\(--titech-state-success\)/);
  assert.match(styles, /var\(--titech-success-surface\)/);
  assert.match(styles, /@media\s*\(max-width:\s*600px\)/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(styles, /#[0-9a-f]{3,8}\b|rgba?\s*\(/i);
});
