# TITech Community Capital — integration testing guide

## Supported local prerequisites

- Node.js `>=24.15.0` (repository `.nvmrc` currently pins `24.15.0`).
- npm `>=11`.
- Docker Engine/Desktop with the Compose plugin for the provided local validation services.
- No production database, provider credentials, or customer data.

The MongoDB test server must be a replica set for tests that require transactions. `mongosh` is a client; it does not provide the `mongod` server.

## Provision local MongoDB and Redis

From the repository root in PowerShell:

```powershell
docker compose -f docker-compose.validation.yml up -d --wait
docker compose -f docker-compose.validation.yml ps
```

The MongoDB container runs MongoDB 7 as replica set `rs0`. Its health check waits for both a writable primary and successful `replSetGetStatus`, not merely a successful ping. The `mongo-init` service initializes the one-member replica set for local host access.

Verify the replica set:

```powershell
docker compose -f docker-compose.validation.yml exec mongodb mongosh --quiet "mongodb://127.0.0.1:27017/admin?directConnection=true" --eval "db.hello().isWritablePrimary && db.adminCommand({replSetGetStatus:1}).ok === 1"
```

The expected result is `true`. If Docker is unavailable, provision a compatible MongoDB server yourself and initialise a replica set before running transaction-dependent tests. Do not substitute a standalone MongoDB server.

## Configure a disposable test database

```powershell
$env:NODE_ENV = "test"
$env:MONGO_URI_TEST = "mongodb://127.0.0.1:27017/community_savings_test?replicaSet=rs0"
$env:MONGO_URI = $env:MONGO_URI_TEST
```

The backend database helper validates that the database name is clearly test-scoped and rejects production-style names. Some database helper tests additionally require a loopback MongoDB host. Do not point any test variable at production.

## Install dependencies

```powershell
npm --prefix backend ci
```

Use the exact lockfile and supported Node/npm baseline. Do not use `--force` or `--ignore-scripts` as a normal setup path.

## Run tests

```powershell
npm run test:commercial
npm --prefix backend run test:commercial:stage01d
npm run test:financial
npm run check:financial
npm run test:integration -- --runInBand
```

`stage01d.behavioralParity.test.cjs` uses Node's built-in `node:test` runner and is deliberately excluded from Jest discovery. It has its own script. The full integration test command uses the backend's Jest configuration.

## Inspect open handles

Use the installed Jest version/configuration:

```powershell
npm --prefix backend test -- --testPathPatterns=tests/integration --runInBand --detectOpenHandles
```

Fix the owning resource lifecycle. Do not use `--forceExit` as a workaround.

## Stop local services

```powershell
docker compose -f docker-compose.validation.yml down
```

This command stops and removes the containers/network but does not remove named volumes. Do not add `-v` unless you deliberately intend to delete the disposable validation database and Redis data.

## Troubleshooting

- **`mongod` is not recognized:** only the shell may be installed. Use the provided Docker Compose service or install the MongoDB server separately.
- **`ECONNREFUSED` on `127.0.0.1:27017`:** confirm Docker services are up and healthy; check `docker compose ... ps` and the replica-set verification command.
- **Replica-set health never becomes healthy:** inspect `mongo-init` logs and confirm the replica set primary advertises `127.0.0.1:27017` to host clients.
- **`ReferenceError: require is not defined`:** the file is being evaluated as ESM but uses a CommonJS-only global. Convert that file to ESM or put a genuinely CommonJS-only file behind an explicit `.cjs` or local CommonJS package boundary. Do not inject a global shim.
- **Jest does not exit:** identify and await shutdown of the MongoDB/Mongoose sessions, HTTP servers, Redis clients, sockets, timers and workers owned by the tests.
