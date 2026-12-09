import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { evaluateRuntime } from '../titech-supported-runtime-gate.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const readJson = (relative) => JSON.parse(fs.readFileSync(path.join(ROOT, relative), 'utf8'));

test('production start selects the canonical backend process, not the dev orchestrator', () => {
  const scripts = readJson('package.json').scripts;
  assert.equal(scripts.start, 'npm run start:backend');
  assert.equal(scripts['start:backend'], 'npm --prefix backend run start');
  assert.equal(scripts.dev, 'node scripts/dev.mjs');
});

test('root build validates backend then builds the production frontend', () => {
  const scripts = readJson('package.json').scripts;
  assert.equal(scripts.build, 'npm run build:backend && npm run build:frontend');
  assert.equal(scripts['build:backend'], 'npm --prefix backend run build');
  assert.equal(scripts['build:frontend'], 'npm --prefix frontend run build');
});

test('Render and local Node version pins remain aligned', () => {
  const nvmPin = fs.readFileSync(path.join(ROOT, '.nvmrc'), 'utf8').trim();
  const nodePin = fs.readFileSync(path.join(ROOT, '.node-version'), 'utf8').trim();
  assert.equal(nvmPin, '24.15.0');
  assert.equal(nodePin, nvmPin);
});

test('runtime gate rejects drift between deployment and local Node pins', () => {
  const result = evaluateRuntime({ nodeVersion: '24.15.0', npmVersion: '11.0.0', root: ROOT });
  assert.equal(result.status, 'PASS', result.failures.join('\n'));
});
