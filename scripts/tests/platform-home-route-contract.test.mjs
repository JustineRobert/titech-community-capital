import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { NAVIGATION_REGISTRY, getNavigationItems } from '../../frontend/src/navigation/navigationRegistry.js';
import { TITECH_ROLES } from '../../frontend/src/security/rbacPolicy.js';

const routeSource = await readFile(new URL('../../frontend/src/routes/AppRoutes.jsx', import.meta.url), 'utf8');
const pageSource = await readFile(new URL('../../frontend/src/pages/platform/PlatformHomePage.jsx', import.meta.url), 'utf8');
const routePagePath = fileURLToPath(new URL('../../frontend/src/pages/platform/PlatformHomePage.jsx', import.meta.url));

 test('the canonical authenticated router registers /platform and keeps /platform/billing separate', () => {
  assert.match(routeSource, /PLATFORM_HOME:\s*'\/platform'/);
  assert.match(routeSource, /PLATFORM_BILLING:\s*'\/platform\/billing'/);
  assert.match(routeSource, /<Route\s+path=\{ROUTES\.PLATFORM_HOME\}\s+element=\{<PlatformHomePage\s*\/>\}\s*\/>/);
  const billingGuardStart = routeSource.indexOf('<Route element={<BillingRoleRoute');
  const billingGuardEnd = routeSource.indexOf('</Route>', billingGuardStart);
  const billingGuardBlock = routeSource.slice(billingGuardStart, billingGuardEnd);
  assert.ok(billingGuardStart >= 0, 'billing role guard must remain registered');
  assert.match(billingGuardBlock, /TITECH_ROLES\.PLATFORM_ADMIN/);
  assert.match(billingGuardBlock, /TITECH_ROLES\.FINANCE_OFFICER/);
  assert.match(billingGuardBlock, /TITECH_ROLES\.FINANCE_AUDITOR/);
  assert.match(billingGuardBlock, /path=\{ROUTES\.PLATFORM_BILLING\}/);
  assert.ok(existsSync(routePagePath), 'Platform Home lazy import target must exist');
});

test('Platform Home uses the canonical role-filtered navigation registry', () => {
  assert.match(pageSource, /getNavigationItems\(Boolean\(user\), roles\)/);
  assert.match(pageSource, /item\.platformDiscovery \|\| item\.discovery/);
  assert.match(pageSource, /Route registered/);
  assert.match(pageSource, /id="platform-service-search"/);
  assert.match(pageSource, /Filter by service category/);
  assert.match(pageSource, /canonical navigation registry/);
  assert.match(pageSource, /does not independently establish live provider connectivity/);
  assert.match(pageSource, /backend remains authoritative for every protected action/);
});

test('billing and administration discovery remain role-filtered', () => {
  const platformAdminItems = getNavigationItems(true, [TITECH_ROLES.PLATFORM_ADMIN]);
  const memberItems = getNavigationItems(true, [TITECH_ROLES.MEMBER]);
  assert.ok(platformAdminItems.some((item) => item.to === '/platform/billing'));
  assert.ok(platformAdminItems.some((item) => item.to === '/admin'));
  assert.ok(!memberItems.some((item) => item.to === '/platform/billing'));
  assert.ok(!memberItems.some((item) => item.to === '/admin'));
  assert.ok(NAVIGATION_REGISTRY.some((item) => item.to === '/platform/billing'));
});

test('Platform Home uses the official TITech identity and tagline', () => {
  assert.match(pageSource, /TITECH_BRAND\.organizationName/);
  assert.match(pageSource, /TITECH_BRAND\.fullName/);
  assert.match(pageSource, /TITECH_BRAND\.tagline/);
  assert.match(pageSource, /whatsapp\.replace\(\/\\D\/g, ''\)/);
  assert.match(pageSource, /TITECH_BRAND\.assets\.icon192/);
});


test('inclusive onboarding discovery remains partner-governed and does not claim insurer underwriting authority', async () => {
  const registry = await readFile(new URL('../../frontend/src/navigation/navigationRegistry.js', import.meta.url), 'utf8');
  const backendEnvironment = await readFile(new URL('../../backend/.env.production.example', import.meta.url), 'utf8');
  const item = NAVIGATION_REGISTRY.find((entry) => entry.id === 'inclusiveOnboarding');
  assert.ok(item?.discovery, 'inclusive onboarding is part of the canonical discovery catalogue');
  assert.match(item.discovery.description, /refugee and host-community participants through legitimate partners/i);
  assert.match(item.discovery.description, /underwriting and coverage decisions remain with the authorized insurer/i);
  assert.match(registry, /id: 'inclusiveOnboarding'[\s\S]*?underwriting and coverage decisions remain with the authorized insurer/);
  assert.match(backendEnvironment, /TITECH_REFUGEE_ONBOARDING_ENABLED=false/);
  assert.match(backendEnvironment, /TITECH_INSURANCE_ONBOARDING_ENABLED=false/);
});


test('Platform Home includes the institutional operating journey as informational guidance', async () => {
  const operatingJourney = await readFile(new URL('../../frontend/src/components/operating-journey/OperatingJourney.jsx', import.meta.url), 'utf8');
  assert.match(pageSource, /<OperatingJourney\s*\/>/);
  assert.match(operatingJourney, /The target operating sequence|read-only explanation/i);
  assert.match(operatingJourney, /journey\.disclaimer/);
  assert.match(operatingJourney, /dir=\{direction\}/);
});
