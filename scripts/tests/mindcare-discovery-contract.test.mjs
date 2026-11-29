import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { NAVIGATION_REGISTRY, getNavigationItems } from '../../frontend/src/navigation/navigationRegistry.js';

const routeSource = await readFile(new URL('../../frontend/src/routes/AppRoutes.jsx', import.meta.url), 'utf8');
const pageSource = await readFile(new URL('../../frontend/src/pages/mindcare/MindCarePage.jsx', import.meta.url), 'utf8');
const cssSource = await readFile(new URL('../../frontend/src/pages/mindcare/MindCarePage.css', import.meta.url), 'utf8');
const envSource = await readFile(new URL('../../backend/.env.example', import.meta.url), 'utf8');

test('MindCare is a public discovery route and appears in the product catalogue', () => {
  const item = NAVIGATION_REGISTRY.find((entry) => entry.id === 'mindCare');
  assert.ok(item);
  assert.equal(item.to, '/mindcare');
  assert.equal(item.access, 'public');
  assert.equal(item.discovery.requiresAuthentication, false);
  assert.ok(getNavigationItems(false).some((entry) => entry.to === '/mindcare'));
  assert.match(routeSource, /MINDCARE: '\/mindcare'/);
  assert.match(routeSource, /path=\{ROUTES\.MINDCARE\} element=\{<MindCarePage \/>\}/);
});

test('MindCare discovery discloses non-operational clinical, crisis and telehealth boundaries', () => {
  for (const phrase of ['not yet enabled', 'emergency-response service', 'Do not send symptoms', 'nearest appropriate health facility', 'Under-18 access']) {
    assert.ok(pageSource.toLowerCase().includes(phrase.toLowerCase()), `missing disclosure: ${phrase}`);
  }
  assert.doesNotMatch(pageSource, /fetch\(|axios\.|localStorage|sessionStorage|<form/i);
});

test('MindCare uses the shared official brand and theme tokens rather than a parallel palette', () => {
  assert.match(pageSource, /TITECH_BRAND/);
  assert.match(pageSource, /TITECH_OFFICIAL_CONTACTS/);
  assert.match(cssSource, /var\(--titech-color-background\)/);
  assert.match(cssSource, /var\(--titech-brand-deep-blue\)/);
  assert.match(cssSource, /var\(--titech-brand-green\)/);
  assert.match(cssSource, /var\(--titech-brand-gold\)/);
  assert.match(cssSource, /data-theme='dark'/);
});

test('all MindCare service and external approval gates are documented as disabled by default', () => {
  for (const key of ['MINDCARE_ENABLED', 'MINDCARE_WELLNESS_ENABLED', 'MINDCARE_COMMUNITY_ENABLED', 'MINDCARE_PROVIDER_DIRECTORY_ENABLED', 'MINDCARE_APPOINTMENTS_ENABLED', 'MINDCARE_CLINICAL_ENABLED', 'MINDCARE_TELEHEALTH_ENABLED', 'MINDCARE_CRISIS_ESCALATION_ENABLED', 'MINDCARE_MINOR_ACCESS_ENABLED']) {
    assert.match(envSource, new RegExp(`^${key}=false$`, 'm'), `${key} must default to false`);
  }
  assert.match(envSource, /MINDCARE_PRODUCTION_APPROVED is intentionally not an environment override/);
});
