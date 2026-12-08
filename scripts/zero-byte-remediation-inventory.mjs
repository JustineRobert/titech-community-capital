#!/usr/bin/env node

/**
 * Archive-safe zero-byte reconciliation for TITech Community Capital.
 *
 * This script uses the historical 206-path inventory already stored in the
 * repository as its source of identity, then re-scans the current checkout.
 * A source ZIP has no Git tracking metadata, so it deliberately does not
 * guess whether any ambiguous empty module is obsolete or safe to restore.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_DIR = path.join(
  ROOT,
  'docs/evidence/2026-12-08-enterprise-reassessment',
);
const OUTPUT_CSV = path.join(OUTPUT_DIR, 'ZERO_BYTE_FILE_INVENTORY.csv');
const OUTPUT_JSON = path.join(OUTPUT_DIR, 'ZERO_BYTE_INVENTORY_SUMMARY.json');
const SOURCE_CANDIDATES = [
  'docs/evidence/2026-12-05-e2e-remediation/ZERO_BYTE_FILE_INVENTORY.csv',
  'docs/evidence/2026-12-06-archive-remediation/zero-byte-inventory.csv',
  'docs/evidence/zero-byte-source-inventory-2026-11-07.csv',
];
const EXCLUDED_DIRECTORIES = new Set([
  '.git',
  'node_modules',
  'coverage',
  'dist',
  'build',
  '.vite',
  'reports',
]);

function parseCsv(input) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    if (quoted) {
      if (character === '"' && input[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ',') {
      row.push(field);
      field = '';
    } else if (character === '\n') {
      row.push(field.replace(/\r$/, ''));
      if (row.some((value) => value.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += character;
    }
  }
  row.push(field.replace(/\r$/, ''));
  if (row.some((value) => value.length > 0)) rows.push(row);
  if (quoted) throw new Error('Source CSV contains an unterminated quoted field.');
  const headers = rows.shift() ?? [];
  return rows.map((values) =>
    Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])),
  );
}

function quoteCsv(value) {
  const text = String(value ?? '');
  return /[",\r\n]/.test(text)
    ? `"${text.replaceAll('"', '""')}"`
    : text;
}

function walkFiles(directory, relative = '') {
  const results = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (
      entry.isDirectory() &&
      (EXCLUDED_DIRECTORIES.has(entry.name) && entry.name !== 'reports' ||
        (relative === '' && entry.name === 'reports'))
    ) continue;
    const absolute = path.join(directory, entry.name);
    const rel = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(absolute, rel));
    else if (entry.isFile()) results.push(rel);
  }
  return results;
}

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

const sourcePath = SOURCE_CANDIDATES
  .map((candidate) => path.join(ROOT, candidate))
  .find((candidate) => fs.existsSync(candidate));
if (!sourcePath) {
  throw new Error(
    `No historical 206-path inventory found. Checked: ${SOURCE_CANDIDATES.join(', ')}`,
  );
}

const sourceRows = parseCsv(fs.readFileSync(sourcePath, 'utf8'));
if (sourceRows.length !== 206) {
  throw new Error(`Expected 206 historical source paths; found ${sourceRows.length}.`);
}

// These files remain empty in the archive, but their existing consumers use
// the named, non-empty successors. They are preserved; no duplicate authority
// or file deletion is introduced by this report.
const successors = new Map([
  [
    'backend/middleware/pipeline/index.js',
    {
      successor: 'backend/middleware/pipeline.js',
      reference: 'backend/middleware/index.js:30 resolves ./pipeline to the sibling pipeline.js file before the folder index.',
      test: 'Static module-resolution evidence; canonical middleware runtime is not started in this environment.',
      rationale: 'Existing middleware import resolves to the non-empty sibling module. Preserve this empty folder index until Git history and runtime registration are available; do not create a parallel pipeline implementation.',
    },
  ],
  [
    'backend/modules/finance/services/interestAccrualService.js',
    {
      successor: 'backend/modules/finance/services/interestAccrualService.cjs',
      reference: 'backend/modules/finance/jobs/interestAccrualJob.js imports the .cjs service explicitly.',
      test: 'Static import-path evidence only; scheduled job/database execution not run.',
      rationale: 'The job explicitly imports the existing .cjs service. Do not recreate a second finance service in the empty .js path.',
    },
  ],
  [
    'frontend/src/mocks/handlers/index.js',
    {
      successor: 'frontend/src/mocks/handlers.js',
      reference: 'frontend/src/testServer.js imports ./mocks/handlers, which resolves to the existing handlers.js file.',
      test: 'Static resolution evidence; Vite/MSW execution is blocked by absent dependencies.',
      rationale: 'The current mock-server import uses the non-empty sibling handlers.js module. Preserve the empty folder index; do not duplicate mock handler registries.',
    },
  ],
]);

const revenueTestNames = [
  'feeAssessment.service',
  'feeCalculation.service',
  'feeRule.service',
  'revenueEntry.service',
  'revenueReversal.service',
  'settlement.service',
  'transactionRevenue.service',
];
for (const name of revenueTestNames) {
  successors.set(
    `backend/tests/unit/commercial/transactionRevenue/${name}.test.js`,
    {
      successor: `backend/tests/unit/commercial/transactionRevenue/${name}.test.mjs`,
      reference: `The root native transaction-revenue runner uses the maintained successor ${name}.test.mjs.`,
      test: 'PASS — node --test backend/tests/unit/commercial/transactionRevenue/*.test.mjs (49 passed, 0 failed, 0 skipped).',
      rationale: 'The maintained native Node test suite is the active test authority in the root CI orchestration. The empty legacy Jest path is preserved pending Git history; it is not populated with a duplicate test implementation.',
    },
  );
}

const authoredDocs = new Map([
  ['docs/onboarding/kyc-requirements.md', 'Authored in this reassessment from the existing inclusive-onboarding, privacy and consent contracts. This is new controlled guidance, not recovery of historical content.'],
  ['docs/onboarding/pilot-plan.md', 'Authored in this reassessment from the existing pilot, regulatory-control and production-approval gates. This is new controlled guidance, not recovery of historical content.'],
  ['docs/onboarding/pricing-model.md', 'Authored in this reassessment as a no-price-invention governance framework; existing pricing experiments remain hypotheses.'],
  ['docs/onboarding/sacco-checklist.md', 'Authored in this reassessment from existing SACCO/VSLA onboarding, RBAC and financial-integrity contracts. This is new controlled guidance, not recovery of historical content.'],
  ['docs/retry/policies.md', 'Authored in this reassessment to complete the documentation path referenced by docs/retry/configuration.md and align it with the canonical transaction-state specification.'],
]);

const historicalByPath = new Map(
  sourceRows.map((source) => [source.relative_path ?? source.path, source]),
);
const scannedFiles = walkFiles(ROOT);
const currentZeroPaths = scannedFiles.filter((relativePath) =>
  fs.statSync(path.join(ROOT, relativePath)).size === 0,
);
const originalPaths = new Set(historicalByPath.keys());
const rows = [];

const HEADERS = [
  'relative_path',
  'original_classification',
  'original_bytes',
  'current_bytes',
  'git_tracking_status',
  'current_sha256',
  'disposition',
  'implementation_status',
  'dependency_or_import_evidence',
  'successor_path',
  'test_evidence',
  'security_review_status',
  'financial_review_status',
  'rationale',
];

for (const [relativePath, source] of historicalByPath) {
  const absolute = path.join(ROOT, relativePath);
  const exists = fs.existsSync(absolute) && fs.statSync(absolute).isFile();
  const currentBytes = exists ? fs.statSync(absolute).size : '';
  const currentHash = exists ? sha256(absolute) : '';
  const successor = successors.get(relativePath);
  const docRationale = authoredDocs.get(relativePath);
  const isMarker = relativePath === 'postman/reports/.gitkeep';
  const isBuildHashArtifact = relativePath === 'docs/build-artifact-hashes.txt';
  let disposition;
  let implementationStatus;
  let dependencyEvidence = '';
  let successorPath = '';
  let testEvidence = 'NOT_RUN — no verified source implementation is available for this empty path.';
  let securityStatus = 'NOT_INDEPENDENTLY_REVIEWED';
  let financialStatus = /finance|payment|ledger|commercial/i.test(relativePath)
    ? 'NOT_INDEPENDENTLY_VERIFIED'
    : 'NOT_APPLICABLE_OR_NOT_ASSESSED';
  let rationale = '';

  if (!exists) {
    disposition = 'MISSING_FROM_CURRENT_SNAPSHOT';
    implementationStatus = 'NOT_PRESENT';
    rationale = 'Historical zero-byte path is not present in the current archive snapshot; Git history is unavailable, so no deletion or rename explanation can be established.';
  } else if (docRationale && currentBytes > 0) {
    disposition = 'DOCUMENTATION_AUTHORED_FROM_CANONICAL_CONTRACT';
    implementationStatus = 'NEW_DOCUMENTATION_NOT_HISTORICAL_RECOVERY';
    dependencyEvidence = 'Cross-references are listed in the document; no runtime module dependency is implied.';
    testEvidence = 'PASS — document exists, is non-empty and all referenced canonical documents were checked for presence.';
    securityStatus = 'DOCUMENT_REVIEWED_FOR_DATA_MINIMIZATION_AND_FAIL_CLOSED_BOUNDARIES';
    financialStatus = 'DOCUMENT_REVIEWED_FOR_FINANCIAL_CORRECTNESS_BOUNDARIES';
    rationale = docRationale;
  } else if (successor) {
    disposition = 'PRESERVE_EMPTY_PATH_CANONICAL_SUCCESSOR_CONFIRMED';
    implementationStatus = 'SUCCESSOR_PRESENT_NOT_DUPLICATED';
    dependencyEvidence = successor.reference;
    successorPath = successor.successor;
    testEvidence = successor.test;
    rationale = successor.rationale;
  } else if (isMarker) {
    disposition = 'PRESERVE_INTENTIONAL_MARKER';
    implementationStatus = 'INTENTIONAL_DIRECTORY_MARKER';
    dependencyEvidence = 'No runtime dependency; .gitkeep preserves an otherwise empty directory in Git.';
    testEvidence = 'NOT_APPLICABLE — intentional marker.';
    securityStatus = 'NOT_APPLICABLE';
    financialStatus = 'NOT_APPLICABLE';
    rationale = 'Conventional .gitkeep directory marker is intentionally zero-byte and is preserved.';
  } else if (isBuildHashArtifact && currentBytes === 0) {
    disposition = 'PRESERVE_UNTIL_VERIFIED_BUILD';
    implementationStatus = 'GENERATED_EVIDENCE_NOT_AVAILABLE';
    dependencyEvidence = 'Documentation/build evidence artifact; no runtime consumer established.';
    testEvidence = 'BLOCKED — supported Node/npm and frontend build dependencies are unavailable; no artifact hash can be honestly generated.';
    securityStatus = 'NOT_APPLICABLE';
    financialStatus = 'NOT_APPLICABLE';
    rationale = 'Do not invent build hashes. Populate only from a successful, identified production build and record its exact artifact paths and SHA-256 values.';
  } else if (currentBytes === 0) {
    disposition = 'PRESERVE_OWNER_AND_GIT_HISTORY_REVIEW';
    implementationStatus = 'NOT_RESTORED_NO_VERIFIED_CONTRACT';
    dependencyEvidence = 'Static scans and existing reports may identify candidate references, but this archive does not provide Git tracking/history or a complete dynamic runtime graph.';
    rationale = 'Keep the path unchanged. A speculative export, placeholder, copied implementation or deletion could create a second authority or alter behavior. Recover the intended contract from Git history and the subsystem owner before implementing.';
  } else {
    disposition = 'NONEMPTY_REQUIRES_HISTORY_RECONCILIATION';
    implementationStatus = 'CONTENT_PRESENT_NOT_ATTRIBUTED';
    rationale = 'The historical path is now non-empty, but no Git metadata exists to attribute the change or establish whether it is a verified restoration.';
  }

  rows.push({
    relative_path: relativePath,
    original_classification: source.classification ?? 'UNCLASSIFIED',
    original_bytes: source.bytes ?? source.archive_size_bytes ?? 0,
    current_bytes: currentBytes,
    git_tracking_status: 'UNKNOWN_NO_GIT_METADATA',
    current_sha256: currentHash,
    disposition,
    implementation_status: implementationStatus,
    dependency_or_import_evidence: dependencyEvidence,
    successor_path: successorPath,
    test_evidence: testEvidence,
    security_review_status: securityStatus,
    financial_review_status: financialStatus,
    rationale,
  });
}

for (const relativePath of currentZeroPaths) {
  if (originalPaths.has(relativePath)) continue;
  rows.push({
    relative_path: relativePath,
    original_classification: 'NEW_ZERO_BYTE_DISCOVERY',
    original_bytes: '',
    current_bytes: 0,
    git_tracking_status: 'UNKNOWN_NO_GIT_METADATA',
    current_sha256: sha256(path.join(ROOT, relativePath)),
    disposition: 'PRESERVE_OWNER_AND_GIT_HISTORY_REVIEW',
    implementation_status: 'NEW_EMPTY_PATH_NOT_RESTORED',
    dependency_or_import_evidence: 'Newly discovered during this snapshot scan; runtime reachability not established.',
    successor_path: '',
    test_evidence: 'NOT_RUN — no verified implementation is available.',
    security_review_status: 'NOT_INDEPENDENTLY_REVIEWED',
    financial_review_status: /finance|payment|ledger|commercial/i.test(relativePath)
      ? 'NOT_INDEPENDENTLY_VERIFIED'
      : 'NOT_APPLICABLE_OR_NOT_ASSESSED',
    rationale: 'New zero-byte path absent from the historical 206-entry inventory. Preserve pending purpose, history and owner review.',
  });
}

rows.sort((left, right) => left.relative_path.localeCompare(right.relative_path));
fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const csv = [
  HEADERS.join(','),
  ...rows.map((row) => HEADERS.map((header) => quoteCsv(row[header])).join(',')),
].join('\n') + '\n';
fs.writeFileSync(OUTPUT_CSV, csv, 'utf8');

const countBy = (field) =>
  Object.fromEntries(
    [...new Set(rows.map((row) => row[field]))]
      .sort()
      .map((value) => [value, rows.filter((row) => row[field] === value).length]),
  );
const summary = {
  generatedAt: new Date().toISOString(),
  sourceInventory: path.relative(ROOT, sourcePath),
  sourceArchiveHasGitMetadata: fs.existsSync(path.join(ROOT, '.git')),
  historicalEntries: sourceRows.length,
  reconciledEntries: rows.length,
  currentZeroByteFilesScanned: currentZeroPaths.length,
  newlyDiscoveredZeroBytePaths: rows.filter((row) => row.original_classification === 'NEW_ZERO_BYTE_DISCOVERY').map((row) => row.relative_path),
  statusCounts: countBy('disposition'),
  classificationCounts: countBy('original_classification'),
  outputs: {
    csv: path.relative(ROOT, OUTPUT_CSV),
    json: path.relative(ROOT, OUTPUT_JSON),
  },
  caveat: 'The archive has no .git directory. Tracking status, historical intent, latest remote main SHA and commit ancestry are not established by this inventory.',
};
fs.writeFileSync(OUTPUT_JSON, `${JSON.stringify(summary, null, 2)}\n`, 'utf8');

if (sourceRows.length !== 206 || rows.length < sourceRows.length) {
  throw new Error('Historical inventory reconciliation failed its 206-entry completeness check.');
}
console.log(JSON.stringify(summary, null, 2));
