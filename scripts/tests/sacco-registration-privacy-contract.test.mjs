import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const legacyRegistrationPath = path.join(
  ROOT,
  'frontend/src/pages/onboarding/SaccoRegistration.jsx',
);
const appRoutesPath = path.join(ROOT, 'frontend/src/routes/AppRoutes.jsx');
const appEntryPath = path.join(ROOT, 'frontend/src/App.jsx');

test('legacy SACCO registration does not persist institution or identity drafts in browser storage', async () => {
  const source = await readFile(legacyRegistrationPath, 'utf8');

  assert.doesNotMatch(source, /\b(?:localStorage|sessionStorage)\s*\./);
  assert.doesNotMatch(source, /\b(?:saveDraft|clearDraft)\b/);
});

test('legacy SACCO registration remains unmounted until a governed onboarding workflow is approved', async () => {
  const routeRegistry = await readFile(appRoutesPath, 'utf8');
  const appEntry = await readFile(appEntryPath, 'utf8');

  assert.doesNotMatch(routeRegistry, /SaccoRegistration|OnboardingDashboard/);
  assert.doesNotMatch(appEntry, /SaccoRegistration|OnboardingDashboard/);
});
