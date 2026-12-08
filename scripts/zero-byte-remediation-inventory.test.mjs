import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_DIR = path.join(
  ROOT,
  'docs/evidence/2026-12-08-enterprise-reassessment',
);

test('zero-byte inventory reconciles all historical paths without inventing Git status', () => {
  execFileSync(process.execPath, ['scripts/zero-byte-remediation-inventory.mjs'], {
    cwd: ROOT,
    stdio: 'pipe',
  });

  const summary = JSON.parse(
    fs.readFileSync(path.join(OUTPUT_DIR, 'ZERO_BYTE_INVENTORY_SUMMARY.json'), 'utf8'),
  );
  const csv = fs.readFileSync(
    path.join(OUTPUT_DIR, 'ZERO_BYTE_FILE_INVENTORY.csv'),
    'utf8',
  );

  assert.equal(summary.historicalEntries, 206);
  assert.equal(summary.sourceArchiveHasGitMetadata, false);
  assert.ok(summary.reconciledEntries >= 206);
  assert.match(csv, /UNKNOWN_NO_GIT_METADATA/);
  assert.match(csv, /PRESERVE_OWNER_AND_GIT_HISTORY_REVIEW/);
  assert.match(csv, /DOCUMENTATION_AUTHORED_FROM_CANONICAL_CONTRACT/);
  assert.match(csv, /PRESERVE_INTENTIONAL_MARKER/);
});
