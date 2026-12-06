import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reportDirectory = path.join(repositoryRoot, 'reports', 'zero-byte-remediation');
const sourcePath = path.join(reportDirectory, '05_ZERO_BYTE_INVENTORY.source.csv');
const outputPath = path.join(reportDirectory, 'zero-byte-remediation-inventory.csv');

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
  return rows.map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])));
}

function quoteCsv(value) {
  const text = String(value ?? '');
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

const replacements = new Map([
  ['backend/middleware/pipeline/index.js', {
    successor: 'backend/middleware/pipeline.js',
    reference: 'backend/middleware/index.js:30 — require("./pipeline"); Node file resolution selects the adjacent pipeline.js file before the pipeline/ directory index.js.',
    test: 'NOT_RUN — path-resolution evidence recorded; runtime startup not verified.',
    reason: 'The directory index is an empty shadow candidate. The existing middleware registrar imports ./pipeline and a non-empty sibling pipeline.js is present; extension resolution selects the file before the directory index. The existing successor is retained; no replacement implementation was invented.'
  }],
  ['backend/modules/finance/services/interestAccrualService.js', {
    successor: 'backend/modules/finance/services/interestAccrualService.cjs',
    reference: 'backend/modules/finance/jobs/interestAccrualJob.js:11 — require("../services/interestAccrualService.cjs").',
    test: 'NOT_RUN — scheduled job execution and finance database integration not verified.',
    reason: 'The scheduled job explicitly consumes the non-empty .cjs service implementation. The empty .js candidate is not the currently referenced implementation; retain the established CommonJS successor instead of introducing a parallel finance service.'
  }],
  ['frontend/src/mocks/handlers/index.js', {
    successor: 'frontend/src/mocks/handlers.js',
    reference: 'frontend/src/testServer.js:23 — import { handlers } from "./mocks/handlers"; the sibling handlers.js is the concrete module.',
    test: 'NOT_RUN — frontend mock server not executed because Vite/MSW dependencies are not installed.',
    reason: 'The current test-server import has a non-empty sibling handlers.js module that exports the maintained handler list. The empty directory index is not needed by that import; keep the existing single handler authority.'
  }]
]);

const transactionRevenueTests = [
  'feeAssessment.service',
  'feeCalculation.service',
  'feeRule.service',
  'revenueEntry.service',
  'revenueReversal.service',
  'settlement.service',
  'transactionRevenue.service'
];
for (const name of transactionRevenueTests) {
  const isNewSuccessor = ['revenueEntry.service', 'revenueReversal.service', 'settlement.service'].includes(name);
  replacements.set(`backend/tests/unit/commercial/transactionRevenue/${name}.test.js`, {
    successor: `backend/tests/unit/commercial/transactionRevenue/${name}.test.mjs`,
    reference: `${isNewSuccessor ? 'Newly added' : 'Existing'} native Node test successor at ${`backend/tests/unit/commercial/transactionRevenue/${name}.test.mjs`}.`,
    test: 'PASS — included in node --test backend/tests/unit/commercial/transactionRevenue/*.test.mjs (49 passed, 0 failed, 0 skipped).',
    reason: isNewSuccessor
      ? 'This legacy empty Jest .test.js path was superseded by a newly implemented, focused native Node .test.mjs suite in this remediation. The new suite tests the existing canonical service and is included in the root test:ci chain. No placeholder or duplicate production service was created.'
      : 'The repository already maintains a non-empty native Node .test.mjs suite for this service. This legacy empty Jest .test.js path is documented as superseded; the .mjs suite is included in the root test:ci chain. No duplicate second suite was created.'
  });
}

const headers = [
  'relative_path', 'original_bytes', 'current_bytes', 'git_tracking_status', 'current_sha256',
  'original_classification', 'final_status', 'implementation_status', 'dependency_status',
  'import_references', 'runtime_registration', 'test_file_or_test_name', 'test_result',
  'security_review_status', 'financial_review_status', 'disposition_reason',
  'successor_path', 'evidence_reference'
];

if (!fs.existsSync(sourcePath)) throw new Error(`Missing source inventory: ${sourcePath}`);
const sourceRows = parseCsv(fs.readFileSync(sourcePath, 'utf8'));
if (sourceRows.length !== 206) throw new Error(`Expected 206 source entries; found ${sourceRows.length}.`);

const results = sourceRows.map((source) => {
  const relativePath = source.relative_path;
  const absolutePath = path.join(repositoryRoot, relativePath);
  const exists = fs.existsSync(absolutePath);
  const stat = exists ? fs.statSync(absolutePath) : null;
  const bytes = stat?.isFile() ? stat.size : '';
  const sha256 = stat?.isFile()
    ? crypto.createHash('sha256').update(fs.readFileSync(absolutePath)).digest('hex')
    : '';
  const replacement = replacements.get(relativePath);
  const marker = source.classification === 'A_INTENTIONAL_MARKER_CANDIDATE';
  const finalStatus = replacement ? 'REPLACED' : marker ? 'INTENTIONAL_EMPTY' : 'PRESERVE_OWNER_REVIEW';
  const implementationStatus = replacement ? 'SUCCESSOR_PRESENT' : marker ? 'INTENTIONAL_MARKER' : 'NOT_IMPLEMENTED_PRESERVED';
  const testPath = replacement?.successor?.endsWith('.test.mjs') ? replacement.successor : '';
  const isFinancialOrPayment = /finance|payment|ledger|commercial/i.test(relativePath);
  const securityStatus = marker ? 'NOT_APPLICABLE' : 'NOT_INDEPENDENTLY_REVIEWED';
  const financialStatus = marker ? 'NOT_APPLICABLE' : isFinancialOrPayment ? 'NOT_INDEPENDENTLY_VERIFIED' : 'NOT_APPLICABLE_OR_NOT_ASSESSED';
  const defaultReason = marker
    ? 'Conventional .gitkeep marker is intentionally zero-byte and is preserved as a directory-tracking artifact.'
    : exists && bytes === 0
      ? 'The source archive has no Git metadata or file history. No verified successor or safe owner disposition was established during this execution. Preserve the zero-byte path and require owner/history review; do not populate it with speculative code.'
      : 'The source inventory entry requires reconciliation; inspect existence, content and history before any change.';
  return {
    relative_path: relativePath,
    original_bytes: source.bytes,
    current_bytes: bytes,
    git_tracking_status: 'UNKNOWN_NO_GIT_METADATA',
    current_sha256: sha256,
    original_classification: source.classification,
    final_status: finalStatus,
    implementation_status: implementationStatus,
    dependency_status: replacement ? 'LOCAL_SUCCESSOR_PRESENT' : marker ? 'NO_RUNTIME_DEPENDENCY' : 'GIT_HISTORY_AND_OWNER_INTENT_UNAVAILABLE',
    import_references: replacement?.reference ?? (source.source_references || 'NOT_CONFIRMED_FROM_ARCHIVE; zero-byte source cannot expose exports'),
    runtime_registration: replacement?.reference ?? (marker ? 'NOT_APPLICABLE' : 'NOT_ESTABLISHED — no exports or Git lifecycle metadata in archive'),
    test_file_or_test_name: testPath || (replacement ? '' : 'No direct test identified for this empty path.'),
    test_result: replacement?.test ?? (marker ? 'NOT_APPLICABLE' : 'NOT_RUN — no verified implementation to exercise.'),
    security_review_status: securityStatus,
    financial_review_status: financialStatus,
    disposition_reason: replacement?.reason ?? defaultReason,
    successor_path: replacement?.successor ?? '',
    evidence_reference: replacement ? 'CHANGE_DISCOVERY.md; verification-results.json; test-summary.json' : marker ? 'CHANGE_DISCOVERY.md' : 'unresolved-items.md'
  };
});

const output = [headers.join(','), ...results.map((result) => headers.map((header) => quoteCsv(result[header])).join(','))].join('\n') + '\n';
fs.writeFileSync(outputPath, output);

const counts = Object.fromEntries(['REPLACED', 'INTENTIONAL_EMPTY', 'PRESERVE_OWNER_REVIEW', 'IMPLEMENTED', 'ALREADY_IMPLEMENTED', 'REMOVED_AS_OBSOLETE', 'BLOCKED_EXTERNAL', 'NOT_APPLICABLE'].map((status) => [status, results.filter((result) => result.final_status === status).length]));
const summary = { sourceEntries: sourceRows.length, scannedEntries: results.length, missingPaths: results.filter((result) => result.current_bytes === '').map((result) => result.relative_path), statusCounts: counts, output: path.relative(repositoryRoot, outputPath) };
if (results.length !== 206 || Object.values(counts).reduce((sum, value) => sum + value, 0) !== 206) throw new Error('Inventory reconciliation totals do not equal 206.');
console.log(JSON.stringify(summary, null, 2));
