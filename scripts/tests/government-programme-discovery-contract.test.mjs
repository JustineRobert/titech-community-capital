import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getNavigationItems } from '../../frontend/src/navigation/navigationRegistry.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');

const page = read('frontend/src/pages/government-programmes/GovernmentProgrammesPage.jsx');
const pageCss = read('frontend/src/pages/government-programmes/GovernmentProgrammesPage.css');
const navigation = read('frontend/src/navigation/navigationRegistry.js');
const routes = read('frontend/src/routes/AppRoutes.jsx');
const backendRoutes = read('backend/modules/government-programmes/governmentProgramme.routes.js');

test('PDM and Emyooga have persistent independently selectable programme destinations', () => {
  assert.match(page, /code:\s*'PDM'[\s\S]*label:\s*'Parish Development Model'/);
  assert.match(page, /code:\s*'EMYOOGA'[\s\S]*label:\s*'Emyooga — Occupational Groups and SACCO Development'/);
  assert.match(page, /aria-label="Select government development programme"/);
  assert.match(page, /aria-pressed=\{selected\}/);
  assert.match(page, /selectProgramme\(programme\.code\)/);
});

test('programme selection is represented in the URL and supports router history restoration', () => {
  assert.match(page, /useSearchParams/);
  assert.match(page, /searchParams\.get\('programme'\)/);
  assert.match(page, /next\.set\('programme', nextCode\)/);
  assert.match(page, /setSelectedCode\(requestedProgrammeCode\)/);
  assert.match(page, /setSearchParams\(\(current\)/);
});

test('an unconfigured programme remains selectable rather than being replaced by the first configured row', () => {
  assert.match(page, /Not configured — create a draft to begin/);
  assert.doesNotMatch(page, /rows\[0\]\?\.programmeCode/);
  assert.match(page, /selectedProgramme\?\.name \|\| selectedCode/);
});

test('authorized users can discover programmes while operational APIs remain backend-gated', () => {
  assert.match(navigation, /label: 'Government & Community Development Programmes'/);
  assert.match(navigation, /to: '\/programmes'/);
  assert.match(navigation, /roles: \[TITECH_ROLES\.PLATFORM_ADMIN, TITECH_ROLES\.TENANT_ADMIN/);
  assert.doesNotMatch(navigation, /id: 'governmentProgrammes'[^\n]*featureFlag:/);
  assert.match(routes, /path=\{ROUTES\.GOVERNMENT_PROGRAMMES\}[\s\S]{0,700}element=\{<GovernmentProgrammesPage \/>\}/);
  assert.doesNotMatch(routes, /VITE_GOVERNMENT_PROGRAMMES_ENABLED/);
  assert.match(backendRoutes, /requirePermission\('programmes:read'\)/);
  assert.match(backendRoutes, /requireCapabilityFlag\('TITECH_GOVERNMENT_PROGRAMMES_ENABLED'\)/);
  assert.match(page, /programme operations are disabled/);
  assert.match(page, /CAPABILITY_DISABLED/);
});


test('read-only programme discovery remains available while operational mutations stay gated', () => {
  assert.match(backendRoutes, /router\.get\('\/capabilities', requirePermission\('programmes:read'\), controller\.capabilities\)/);
  assert.match(backendRoutes, /router\.get\('\/catalogue', requirePermission\('programmes:read'\), controller\.catalogue\)/);
  assert.match(backendRoutes, /router\.get\('\/summary', requirePermission\('programmes:read'\), controller\.summary\)/);
  assert.match(backendRoutes, /router\.get\('\/', requirePermission\('programmes:read'\), controller\.listProgrammes\)/);
  assert.doesNotMatch(backendRoutes, /router\.get\('\/(?:capabilities|catalogue|summary)', enabled/);
  assert.match(backendRoutes, /router\.post\('\/', enabled, requirePermission\('programmes:manage'\)/);
  assert.match(backendRoutes, /router\.post\('\/:programmeCode\/activate', enabled, externalApprovalGate/);
});

test('disabled operations view still renders read-only reference content and truthful caveats', () => {
  assert.match(page, /get\(`\$\{API\}\/capabilities`\)/);
  assert.match(page, /capabilities\?\.operationsEnabled !== true/);
  assert.match(page, /PDM and Emyooga reference areas/);
  assert.match(page, /Promise\.allSettled\(\[/);
  assert.match(page, /Persisted tenant records/);
  assert.match(page, /Current official programme policy must be reviewed/);
  assert.match(page, /does not initiate funding or post to a ledger/);
});

test('the canonical dashboard directory exposes programmes only to its approved role set', () => {
  const platformAdminItems = getNavigationItems(true, ['platform_admin']);
  const programmeReviewerItems = getNavigationItems(true, ['PROGRAMME_REVIEWER']);
  const memberItems = getNavigationItems(true, ['member']);
  const signedOutItems = getNavigationItems(false, ['platform_admin']);

  assert.ok(platformAdminItems.some((item) => item.id === 'governmentProgrammes'));
  assert.ok(programmeReviewerItems.some((item) => item.id === 'governmentProgrammes'));
  assert.ok(!memberItems.some((item) => item.id === 'governmentProgrammes'));
  assert.ok(!signedOutItems.some((item) => item.id === 'governmentProgrammes'));
});

test('programme selector uses shared semantic colors and responsive layout', () => {
  assert.doesNotMatch(pageCss, /#[0-9a-f]{3,8}\b|rgba?\(/i);
  assert.match(pageCss, /\.titech-programme-selector__options[\s\S]*grid-template-columns/);
  assert.match(pageCss, /@media \(max-width: 760px\)/);
  assert.match(pageCss, /var\(--titech-official-electric-blue\)/);
});

test('programme record counts are not incorrectly exposed as non-functional ARIA tabs', () => {
  assert.match(page, /<ul className="titech-programme-subnav" aria-label="Selected programme record counts">/);
  assert.doesNotMatch(page, /role="tablist" aria-label="Programme workspace sections"/);
});


test('programme draft selector shares the workspace selection and the empty catalogue fallback is stable', () => {
  assert.match(page, /const EMPTY_OPTIONS = Object\.freeze\(\[\]\)/);
  assert.match(page, /programmeForm\.programmeCode\} onChange=\{\(event\) => selectProgramme\(event\.target\.value\)\}/);
});
