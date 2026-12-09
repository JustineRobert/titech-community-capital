#!/usr/bin/env node

/**
 * Fail closed on newly introduced empty authored files.
 *
 * The baseline lists only the exact empty paths already present in the
 * supplied 2026-12-08 source archive. Its entries remain unresolved
 * exceptions, not completed remediation. A path must be removed from the
 * baseline only after a separately documented and verified disposition.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(SCRIPT_DIR, '..');
const DEFAULT_MANIFEST = path.join(SCRIPT_DIR, 'config', 'zero-byte-baseline.json');
const EMPTY_SHA256 = crypto.createHash('sha256').update(Buffer.alloc(0)).digest('hex');
const EXCLUDED_DIRECTORIES = new Set(['.git', 'node_modules', 'coverage', 'dist', 'build', '.vite']);
const VALID_STATUSES = new Set([
  'PRESERVE_SUCCESSOR_CONFIRMED',
  'INTENTIONAL_MARKER',
  'GENERATED_BUILD_EVIDENCE_PENDING',
  'BLOCKED_OWNER_AND_GIT_HISTORY_REVIEW',
]);

function toPosix(value) {
  return value.split(path.sep).join('/');
}

function walkFiles(root, directory = root, relative = '') {
  const results = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      if (EXCLUDED_DIRECTORIES.has(entry.name)) continue;
      if (relative === '' && entry.name === 'reports') continue;
      results.push(...walkFiles(root, path.join(directory, entry.name), path.join(relative, entry.name)));
    } else if (entry.isFile()) {
      results.push(toPosix(path.join(relative, entry.name)));
    }
  }
  return results;
}

function safeManifestPath(root, value) {
  if (typeof value !== 'string' || !value.trim() || path.isAbsolute(value)) return null;
  const normalized = path.posix.normalize(value.replaceAll('\\', '/'));
  if (normalized === '.' || normalized === '..' || normalized.startsWith('../')) return null;
  const absolute = path.resolve(root, ...normalized.split('/'));
  const relative = path.relative(root, absolute);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return null;
  return { normalized: toPosix(relative), absolute };
}

export function evaluateZeroByteBaseline(root = DEFAULT_ROOT, manifestPath = DEFAULT_MANIFEST) {
  const resolvedRoot = path.resolve(root);
  const rawManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (rawManifest.schemaVersion !== 1 || !Array.isArray(rawManifest.entries)) {
    throw new Error('Zero-byte baseline manifest has an unsupported schema or missing entries array.');
  }

  const problems = [];
  const baseline = new Map();
  for (const entry of rawManifest.entries) {
    const safe = safeManifestPath(resolvedRoot, entry.path);
    if (!safe) {
      problems.push(`Invalid or unsafe baseline path: ${String(entry.path)}`);
      continue;
    }
    if (baseline.has(safe.normalized)) {
      problems.push(`Duplicate baseline entry: ${safe.normalized}`);
      continue;
    }
    if (entry.expectedBytes !== 0 || entry.expectedSha256 !== EMPTY_SHA256) {
      problems.push(`Baseline entry is not an exact zero-byte fingerprint: ${safe.normalized}`);
    }
    if (!VALID_STATUSES.has(entry.status)) {
      problems.push(`Baseline entry has an unsupported status: ${safe.normalized}`);
    }
    if (typeof entry.reason !== 'string' || !entry.reason.trim()) {
      problems.push(`Baseline entry is missing a review reason: ${safe.normalized}`);
    }
    baseline.set(safe.normalized, { ...entry, absolute: safe.absolute });
  }

  let discoveredFiles = [];
  try {
    discoveredFiles = walkFiles(resolvedRoot).filter((relative) => {
      const absolute = path.join(resolvedRoot, ...relative.split('/'));
      return fs.statSync(absolute).size === 0;
    });
  } catch (error) {
    problems.push(`Unable to scan repository: ${error.message}`);
  }

  const discovered = new Set(discoveredFiles);
  const unlisted = discoveredFiles.filter((relative) => !baseline.has(relative));
  const resolvedOrMissing = [...baseline.entries()]
    .filter(([relative, entry]) => {
      try {
        return !fs.existsSync(entry.absolute) || !fs.statSync(entry.absolute).isFile() || fs.statSync(entry.absolute).size !== 0;
      } catch {
        return true;
      }
    })
    .map(([relative]) => relative);

  for (const relative of unlisted) problems.push(`New zero-byte file is not reviewed/allowlisted: ${relative}`);
  for (const relative of resolvedOrMissing) problems.push(`Baseline exception changed or disappeared; update it with verified evidence: ${relative}`);

  const statusCounts = {};
  for (const entry of baseline.values()) statusCounts[entry.status] = (statusCounts[entry.status] ?? 0) + 1;

  return {
    status: problems.length ? 'FAIL' : 'PASS',
    root: resolvedRoot,
    baselineEntries: baseline.size,
    discoveredZeroByteFiles: discovered.size,
    unreviewedNewZeroByteFiles: unlisted,
    changedOrMissingBaselineEntries: resolvedOrMissing,
    statusCounts,
    problems,
  };
}

function parseArgs(argv) {
  const args = { root: DEFAULT_ROOT, manifest: DEFAULT_MANIFEST };
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--root') args.root = path.resolve(argv[++index] ?? '');
    else if (argv[index] === '--manifest') args.manifest = path.resolve(argv[++index] ?? '');
    else if (argv[index] === '--help') args.help = true;
    else throw new Error(`Unknown argument: ${argv[index]}`);
  }
  return args;
}

const isDirectExecution = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (isDirectExecution) {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
      console.log('Usage: node scripts/zero-byte-regression-gate.mjs [--root <repo>] [--manifest <json>]');
    } else {
      const result = evaluateZeroByteBaseline(args.root, args.manifest);
      console.log(JSON.stringify(result, null, 2));
      if (result.status !== 'PASS') process.exitCode = 1;
    }
  } catch (error) {
    console.error(`Zero-byte regression gate failed: ${error.message}`);
    process.exitCode = 1;
  }
}
