import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { evaluateZeroByteBaseline } from './zero-byte-regression-gate.mjs';

const EMPTY_SHA256 = crypto.createHash('sha256').update(Buffer.alloc(0)).digest('hex');

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'titech-zero-byte-gate-'));
  fs.mkdirSync(path.join(root, 'backend'), { recursive: true });
  fs.writeFileSync(path.join(root, 'backend', 'known-empty.js'), '');
  const manifest = path.join(root, 'baseline.json');
  fs.writeFileSync(manifest, JSON.stringify({
    schemaVersion: 1,
    entries: [{
      path: 'backend/known-empty.js',
      expectedBytes: 0,
      expectedSha256: EMPTY_SHA256,
      status: 'BLOCKED_OWNER_AND_GIT_HISTORY_REVIEW',
      reason: 'Pre-existing archive path retained pending owner and Git history review.',
    }],
  }));
  return { root, manifest };
}

test('zero-byte gate accepts only exact documented baseline exceptions', () => {
  const { root, manifest } = fixture();
  try {
    const result = evaluateZeroByteBaseline(root, manifest);
    assert.equal(result.status, 'PASS');
    assert.deepEqual(result.unreviewedNewZeroByteFiles, []);
    assert.equal(result.discoveredZeroByteFiles, 1);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('zero-byte gate rejects newly introduced empty authored files', () => {
  const { root, manifest } = fixture();
  try {
    fs.writeFileSync(path.join(root, 'backend', 'new-empty-service.js'), '');
    const result = evaluateZeroByteBaseline(root, manifest);
    assert.equal(result.status, 'FAIL');
    assert.deepEqual(result.unreviewedNewZeroByteFiles, ['backend/new-empty-service.js']);
    assert.match(result.problems.join('\n'), /New zero-byte file is not reviewed/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('zero-byte gate rejects an exception whose file changed or disappeared', () => {
  const { root, manifest } = fixture();
  try {
    fs.writeFileSync(path.join(root, 'backend', 'known-empty.js'), 'implementation');
    const result = evaluateZeroByteBaseline(root, manifest);
    assert.equal(result.status, 'FAIL');
    assert.deepEqual(result.changedOrMissingBaselineEntries, ['backend/known-empty.js']);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('zero-byte gate rejects path traversal and incomplete exception metadata', () => {
  const { root, manifest } = fixture();
  try {
    fs.writeFileSync(manifest, JSON.stringify({ schemaVersion: 1, entries: [{
      path: '../outside.js', expectedBytes: 0, expectedSha256: EMPTY_SHA256,
      status: 'BLOCKED_OWNER_AND_GIT_HISTORY_REVIEW', reason: 'bad path',
    }] }));
    const result = evaluateZeroByteBaseline(root, manifest);
    assert.equal(result.status, 'FAIL');
    assert.match(result.problems.join('\n'), /Invalid or unsafe baseline path/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
