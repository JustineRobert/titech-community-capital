#!/usr/bin/env node
/**
 * Dependency-free static contract for the existing Render API service and
 * separately hosted Vercel frontend. This validates repository intent only;
 * it cannot prove dashboard settings or a successful remote deployment.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function readJson(root, relativePath) {
  try {
    return JSON.parse(fs.readFileSync(path.join(root, relativePath), 'utf8'));
  } catch {
    return null;
  }
}

function readText(root, relativePath) {
  try {
    return fs.readFileSync(path.join(root, relativePath), 'utf8');
  } catch {
    return '';
  }
}

export function loadRenderContractSnapshot(root = ROOT) {
  return {
    rootPackage: readJson(root, 'package.json'),
    backendPackage: readJson(root, 'backend/package.json'),
    frontendPackage: readJson(root, 'frontend/package.json'),
    rootLock: readJson(root, 'package-lock.json'),
    backendLock: readJson(root, 'backend/package-lock.json'),
    frontendLock: readJson(root, 'frontend/package-lock.json'),
    nvmPin: readText(root, '.nvmrc').trim(),
    nodePin: readText(root, '.node-version').trim(),
    renderInstructions: readText(root, 'docs/deployment/RENDER_NODE_WEB_SERVICE_REMEDIATION.md'),
    installerSource: readText(root, 'scripts/safe-install.mjs'),
    installerPolicy: readText(root, 'scripts/safe-install-policy.mjs'),
    serverSource: readText(root, 'backend/bootstrap/server.js'),
    routeSource: readText(root, 'backend/routes/index.js'),
    vercelConfig: readJson(root, 'frontend/vercel.json'),
    vercelProxySource: readText(root, 'frontend/api/[...path].js'),
  };
}

export function validateRenderDeployContract(snapshot) {
  const checks = [];
  const add = (id, condition, detail) => checks.push({ id, status: condition ? 'PASS' : 'FAIL', detail });
  const packages = [
    ['root', snapshot.rootPackage, snapshot.rootLock],
    ['backend', snapshot.backendPackage, snapshot.backendLock],
    ['frontend', snapshot.frontendPackage, snapshot.frontendLock],
  ];

  for (const [name, manifest, lock] of packages) {
    add(`${name}-manifest-present`, Boolean(manifest), `${name} package.json is readable.`);
    add(`${name}-lock-present`, Boolean(lock), `${name} package-lock.json is readable.`);
    if (manifest) {
      add(`${name}-node-engine`, manifest.engines?.node === '>=24.15.0', `${name} declares Node >=24.15.0.`);
      add(`${name}-npm-engine`, manifest.engines?.npm === '>=11.0.0', `${name} declares npm >=11.0.0.`);
    }
    if (manifest && lock) {
      add(
        `${name}-lock-contract`,
        lock.lockfileVersion === 3 &&
          lock.packages?.['']?.name === manifest.name &&
          lock.packages?.['']?.engines?.node === manifest.engines?.node &&
          lock.packages?.['']?.engines?.npm === manifest.engines?.npm,
        `${name} lockfile v3 root package name and runtime engines match its manifest.`,
      );
    }
  }

  add('runtime-pins', snapshot.nvmPin === '24.15.0' && snapshot.nodePin === snapshot.nvmPin,
    '.nvmrc and .node-version both pin Node 24.15.0.');

  const rootScripts = snapshot.rootPackage?.scripts || {};
  const backendScripts = snapshot.backendPackage?.scripts || {};
  const frontendScripts = snapshot.frontendPackage?.scripts || {};

  add('production-root-start', rootScripts.start === 'npm run start:backend' &&
    rootScripts['start:backend'] === 'npm --prefix backend run start',
  'npm start delegates to the canonical backend production script.');
  add('backend-production-entry', typeof backendScripts.start === 'string' &&
    /node\s+.*server\.js/.test(backendScripts.start) && !/nodemon|vite/.test(backendScripts.start),
  'Backend production start invokes Node on server.js, not nodemon or Vite.');
  add('development-start-is-separate', rootScripts.dev === 'node scripts/dev.mjs' &&
    /nodemon/.test(backendScripts.dev || '') && /vite/.test(frontendScripts.dev || ''),
  'Development orchestration remains separate from the production process.');
  add('root-build-order', rootScripts.build === 'npm run build:backend && npm run build:frontend' &&
    rootScripts['build:backend'] === 'npm --prefix backend run build' &&
    rootScripts['build:frontend'] === 'npm --prefix frontend run build',
  'Root build validates backend before building the frontend.');
  add('backend-build-is-not-a-noop', backendScripts.build === 'npm run check:bootstrap' &&
    typeof backendScripts['check:bootstrap'] === 'string' &&
    /check:syntax/.test(backendScripts['check:bootstrap']) && /check:esm/.test(backendScripts['check:bootstrap']),
  'Backend build runs syntax and ESM bootstrap checks instead of only printing a success message.');
  add('frontend-production-build', frontendScripts.build === 'vite build',
    'Frontend production build uses Vite build, not the Vite development server.');
  add('safe-three-package-install', rootScripts['install:all'] === 'node scripts/safe-install.mjs' &&
    ['root', 'backend', 'frontend'].every((name) => snapshot.installerSource.includes(`name: '${name}'`)) &&
    snapshot.installerSource.includes("['ci']"),
  'The supported installer performs npm ci for root, backend and frontend.');
  add('hosted-install-is-explicit', snapshot.installerPolicy.includes("TITECH_HOSTED_BUILD === '1'") &&
    snapshot.installerPolicy.includes("RENDER ?? ''") &&
    snapshot.installerPolicy.includes("RENDER_SERVICE_ID ?? ''"),
  'Hosted process-inspection bypass requires explicit opt-in plus a Render marker.');

  const renderDoc = snapshot.renderInstructions;
  add('render-build-command-documented', renderDoc.includes('TITECH_HOSTED_BUILD=1 npm run install:all && npm run build'),
    'Render build instructions install all lockfiles before running the production build.');
  add('render-start-command-documented', renderDoc.includes('Start Command') && renderDoc.includes('`npm start`'),
    'Render start instructions select npm start.');
  add('render-health-path-documented', renderDoc.includes('`/api/v1/health`'),
    'Render health-check path is documented as /api/v1/health.');
  add('frontend-hosting-boundary-documented', /frontend on the configured Vercel project/i.test(renderDoc) &&
    /does not serve the Vite `dist` directory/i.test(renderDoc),
  'Documentation does not claim the Render API service serves the React frontend.');

  add('dynamic-host-and-port', /process\.env\.HOST/.test(snapshot.serverSource) &&
    /process\.env\.PORT/.test(snapshot.serverSource),
  'HTTP server configuration respects HOST and Render-provided PORT.');
  add('health-and-readiness-registered', /const API_PREFIX\s*=\s*['"]\/api\/v1['"]/.test(snapshot.routeSource) &&
    snapshot.routeSource.includes('${API_PREFIX}/health') &&
    snapshot.routeSource.includes('${API_PREFIX}/ready'),
  'Canonical route registry registers /api/v1/health and /api/v1/ready.');
  add('vercel-static-frontend', Array.isArray(snapshot.vercelConfig?.routes) &&
    snapshot.vercelConfig.routes.some((route) => route.dest === '/index.html') &&
    snapshot.vercelProxySource.includes('TITECH_API_ORIGIN'),
  'Vercel configuration provides SPA fallback and a server-only API origin.');
  add('vercel-proxy-is-path-bounded', snapshot.vercelProxySource.includes("url.pathname.startsWith('/api/')") &&
    snapshot.vercelProxySource.includes('new URL(`${url.pathname}${url.search}`, backendOrigin)'),
  'Vercel API bridge forwards API paths to a configured backend origin rather than accepting a client-supplied host.');

  const failures = checks.filter((item) => item.status !== 'PASS');
  return {
    gate: 'render-deployment-contract',
    status: failures.length ? 'FAIL' : 'PASS',
    checks,
    failures,
    note: 'This is a repository-side static contract; live Render dashboard settings, logs, deployed SHA and HTTP behavior require external verification.',
  };
}

function main() {
  const result = validateRenderDeployContract(loadRenderContractSnapshot());
  console.log(JSON.stringify(result, null, 2));
  if (result.status !== 'PASS') process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
