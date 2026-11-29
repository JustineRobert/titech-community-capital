import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PUBLIC_PRODUCT_DISCOVERY } from '../../frontend/src/navigation/navigationRegistry.js';
import TITECH_BRAND from '../../frontend/src/branding/brand.js';

const read = (relativePath) => readFile(new URL(relativePath, import.meta.url), 'utf8');

test('homepage publishes the canonical TITech service catalogue without creating a second registry', async () => {
  const page = await read('../../frontend/src/pages/public/InstitutionalPublicPages.jsx');
  const registry = await read('../../frontend/src/navigation/navigationRegistry.js');
  for (const id of ['groups', 'educationSupport', 'eduFinance', 'agriculture', 'ubuntuFloat', 'partnerSupport', 'inclusiveOnboarding', 'retirementSupport', 'donations', 'mindCare', 'bankConnect']) {
    assert.ok(PUBLIC_PRODUCT_DISCOVERY.some((item) => item.id === id), `missing discovery record ${id}`);
  }
  assert.match(page, /PUBLIC_PRODUCT_DISCOVERY\.map\(\(product\) =>/);
  assert.match(registry, /PUBLIC_PRODUCT_DISCOVERY = Object\.freeze\(/);
  assert.equal(TITECH_BRAND.tagline, 'Community Finance. Stronger Together.');
  assert.match(page, /TITECH_BRAND\.tagline/);
  assert.match(page, /BrandLogo variant=\"transparent\"/);
  assert.match(page, /TITECH_BRAND\.organization\.entityRegistrationNumber/);
  assert.match(page, /Licensed insurers and approved intermediaries/);
  assert.match(page, /refugee and host-community participants/);
  assert.match(page, /titech-public-principle-grid/);
  assert.match(page, /Connect · Verify · Reconcile · Control/);
  assert.match(page, /Start with one institutional workflow/);
  assert.doesNotMatch(page, /BUILD LESS\. PROVE MORE\./);
  assert.match(registry, /licence review, explicit participant consent, enrolment, premium-evidence and claims-reference workflows/);
});

test('protected service cards preserve the requested destination through the existing login route', async () => {
  const page = await read('../../frontend/src/pages/public/InstitutionalPublicPages.jsx');
  const login = await read('../../frontend/src/pages/Login.jsx');
  assert.match(page, /to=\{product\.requiresAuthentication \? '\/login' : product\.to\}/);
  assert.match(page, /state=\{product\.requiresAuthentication \? \{ from: \{ pathname: product\.to \} \} : undefined\}/);
  assert.match(login, /stateFromLocation/);
  assert.match(login, /storedTarget\?\.pathname/);
});

test('shared application footer renders the official tagline and official palette accents', async () => {
  const footer = await read('../../frontend/src/components/Footer.jsx');
  const css = await read('../../frontend/src/components/Footer.css');
  assert.match(footer, /TITECH_BRAND\.tagline/);
  assert.match(css, /--titech-footer-bg: var\(--titech-official-navy\)/);
  assert.match(css, /--titech-footer-accent: var\(--titech-official-cyan\)/);
  const homeCss = await read('../../frontend/src/pages/public/InstitutionalPublicPages.css');
  assert.match(homeCss, /var\(--titech-official-electric-blue\)/);
  assert.match(homeCss, /var\(--titech-color-surface\)/);
  assert.match(homeCss, /titech-public-principle-grid/);
  assert.match(homeCss, /@media \(max-width: 56rem\)/);
  assert.match(homeCss, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(homeCss, /#(?:[0-9a-fA-F]{3,8})\b/);
  assert.doesNotMatch(css, /#38bdf8|#0ea5e9|#0b1220|#111b2e/i);
});
