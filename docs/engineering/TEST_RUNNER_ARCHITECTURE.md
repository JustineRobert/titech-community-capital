# TITech test-runner architecture

**Status:** Partially restored; repository-wide module-boundary remediation is still outstanding.

## Runtime contract

The backend package is native ESM (`backend/package.json` declares `type: module`). The supported project baseline remains Node.js `>=24.15.0` and npm `>=11`; do not lower it to accommodate an older local environment.

## Runner ownership

| Runner | Owned tests | Execution path |
|---|---|---|
| Jest | Backend unit, integration, security and commercial suites assigned to Jest | `npm --prefix backend test -- ...` |
| Node built-in runner (`node:test`) | Native `.mjs`/`.cjs` suites intentionally authored with `node:test` | The owning package script, e.g. `npm --prefix backend run test:commercial:stage01d` |

Vitest and Mocha are not assigned by the Stage01D changes in this patch. Any suite using those APIs must continue to be inventoried and assigned an explicit runner; it must not be silently omitted from CI.

## Stage01D module boundary

`backend/services/commercial/package.json` declares a local CommonJS package scope because the Stage01D compatibility/configuration modules in that directory use `require()` and `module.exports`. This package scope is intentionally narrow and does not change the backend-wide ESM declaration.

The Stage01D configuration and two legacy-only modules use explicit `.cjs` extensions. `backend/services/tenantBillingService.js` is ESM and now uses native imports/exports. The synchronous Stage01D loader loads this ESM module through Node's CommonJS-to-ESM interoperability; that requires a supported Node runtime and a synchronous ESM dependency graph (no top-level `await`).

## Stage01D runner ownership

The behavioral parity suite at `backend/tests/commercial/stage01d/stage01d.behavioralParity.test.cjs` imports `node:test`. Jest explicitly ignores that one file. It is executed by:

```powershell
npm --prefix backend run test:commercial:stage01d
```

The commercial aggregate command uses `backend/scripts/runCommercialTests.mjs` to run the Jest-owned commercial tests and the Node-native Stage01D suite independently, capture both exit codes, and return a failing aggregate status if either fails. It still runs Stage01D when the Jest executable is unavailable:

```powershell
npm run test:commercial
```

If the first command fails, npm stops the aggregate script; run the Stage01D script independently to diagnose it. A suite excluded from Jest is not excluded from the test programme: it has the dedicated command above.

## Known module architecture debt

The repository-wide audit currently reports a large set of unresolved relative `require()` references and CommonJS-to-ESM boundaries. The Stage01D repair is deliberately scoped. It does not claim to fix application-wide ESM/CommonJS compatibility. Each remaining boundary must be reviewed against its actual consumer and converted or isolated without global `require` shims.

## Commands

From the repository root:

```powershell
node --version
npm --version
npm --prefix backend ci
npm run audit:modules
npm run audit:test-discovery
npm run test:commercial
npm run test:financial
npm run check:financial
```

Use the project-supported runtime before dependency installation or full verification. Do not use `--force`, `--ignore-scripts`, `--forceExit`, or test exclusions to manufacture a passing result.
