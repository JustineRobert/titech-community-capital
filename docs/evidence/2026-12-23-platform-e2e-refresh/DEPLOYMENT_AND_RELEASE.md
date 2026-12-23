# Deployment and release status

## Public repository

The repository is publicly reachable at https://github.com/JustineRobert/titech-community-capital. The uploaded archive identifies source revision `93ebe649efa17fc12aae32fcf81585568f7a3639`, and the corresponding public commit page verifies that commit object. A shell `git ls-remote` call could not resolve `github.com` from this execution host, so the live `refs/heads/main` pointer is not independently refreshed. No push, PR, merge or tag was created.

## Vercel frontend

URL: https://titech-community-capital.vercel.app/

The web retrieval path returned the JavaScript-required shell. This confirms the public URL returns an HTML shell, but it does not exercise the React application, authenticated routes, API requests, dashboard data or browser rendering. Vercel deployment SHA, build logs, runtime variables and post-deployment smoke tests remain unknown.

## Render backend

Base URL: https://titech-community-capital.onrender.com

The execution host could not resolve the Render domain during direct requests. Web retrieval for `/api/v1/health` and `/api/v1/ready` did not return inspectable endpoint content. Do not interpret this network/DNS restriction as proof of a Render outage or as proof of health. Backend deployed SHA, startup logs, live environment, MongoDB and Redis state remain unverified.

## Repository deployment contract

`node scripts/render-deploy-contract-gate.mjs` passed. It validates repository configuration (runtime pins, backend start/build commands, dynamic port handling, canonical health/readiness registration and Vercel proxy bounds). It does not inspect the live Vercel/Render control panels or prove the running deployment is current.

## Release classification

**PARTIALLY COMPLETED — TECHNICAL BLOCKERS OPEN / NOT READY.**

- `productionApproved=false` remains unchanged.
- USSD provider/transaction flags remain disabled pending provider UAT.
- Offline sync/reconciliation stays gated until device/database/browser security evidence is complete.
- MindCare clinical, telehealth, crisis and minor-related capabilities remain disabled pending licensed partner, clinical governance and safeguarding controls.
- UbuntuFloat provider mapping, credit, disbursement, repayment and live transfer remain disabled pending provider/lender authorization and evidence.
- Insurer, refugee/host partner financial and other regulated operations remain subject to authorized partners, contractual and regulatory decisions.

No deployment or production action was taken.
