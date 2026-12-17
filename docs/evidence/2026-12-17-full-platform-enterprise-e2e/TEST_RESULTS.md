# Test and gate results — 17 December 2026

## Executed commands

| Command | Actual result | Classification |
|---|---|---|
| `node --test scripts/tests/safe-install-policy.test.mjs scripts/tests/process-listener-inspection.test.mjs` | 10 passed, 0 failed, 0 skipped | Native unit tests |
| `node scripts/official-theme-audit.mjs` | 25/25 checks PASS | Static theme/source audit |
| `node scripts/organization-profile-gate.mjs` | 14/14 checks PASS | Static organization-profile contract |
| `node scripts/official-company-contact-gate.mjs` | 9/9 checks PASS | Static contact/active-tagline audit; 381 source/config files scanned |
| `node scripts/financial-static-gate.mjs` | PASS; 12 canonical files checked | Static financial contract, not transaction E2E |
| `node scripts/ussd-contract-gate.mjs` | 10/10 checks PASS | USSD source contract, not gateway/provider UAT |
| `node scripts/render-deploy-contract-gate.mjs` | 32/32 checks PASS | Repository deployment contract, not live Render verification |
| `node scripts/rbac-security-gate.mjs` | PASS | Static RBAC contract, not adversarial live E2E |
| `node scripts/titech-implementation-gate.mjs` | PASS | Static bootstrap/theme implementation contract |
| `node scripts/verify-titech-legal-branding.mjs` | 13/13 checks PASS | Static legal/branding route contract |
| `node --test scripts/tests/core-dashboard-brand-contract.test.mjs scripts/official-company-contact-gate.test.mjs scripts/organization-profile-gate.test.mjs scripts/zero-byte-regression-gate.test.mjs` | 13 passed, 0 failed, 0 skipped | Focused native source-contract tests |
| `node --test backend/modules/ussd/tests/*.test.mjs scripts/tests/offline-outbox-owner.test.mjs backend/tests/unit/inclusive-onboarding/offline-contract.test.mjs` | 27 passed, 0 failed, 0 skipped | Focused USSD/offline unit and contract tests |
| `node scripts/enterprise-gate.mjs --syntax` | PASS; 2,714 JS/TS-family files parsed | Syntax/source gate |
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED: observed Node 22.16.0/npm 10.9.2 | Runtime gate |

## Not run / blocked

| Test layer | Result | Reason |
|---|---|---|
| Clean `npm ci` for root/backend/frontend | NOT RUN | The execution container is below the declared engines; no installed dependencies supplied |
| Backend Jest / backend CI | BLOCKED | Jest executable/dependencies not installed; supported runtime unavailable |
| Frontend Vitest / frontend CI | BLOCKED | Dependencies not installed |
| Backend production build/start | NOT RUN | Dependency-backed runtime unavailable |
| Frontend Vite production build | NOT RUN | Vite not installed in the workspace |
| Docker Compose / offline services | NOT RUN | Docker unavailable in the execution container |
| MongoDB replica-set/transaction integration | NOT RUN | No isolated MongoDB service configured |
| Redis integration / Socket.IO multi-instance | NOT RUN | No Redis service configured |
| Authenticated browser E2E | NOT RUN | No project dependencies/services and no externally reachable app from container |
| Two-tenant institutional financial golden path | NOT RUN | No controlled staging environment, synthetic tenant fixtures or integration services |
| Live MTN/Airtel UAT and settlement | BLOCKED_EXTERNAL | Credentials, merchant UAT and written approval not supplied |
| Production Vercel/Render SHA verification | BLOCKED | No dashboard/CI credentials; external DNS/network unavailable in container |
| Backup/restore and disaster-recovery drill | NOT RUN | No authorized staging backup environment |
| Legal, regulatory and institutional pilot sign-off | BLOCKED_EXTERNAL | Requires competent authorities, qualified professionals and signed partner evidence |

## Runtime evidence

Observed `node --version`: `v22.16.0`  
Observed `npm --version`: `10.9.2`  
Required `.nvmrc` / `.node-version`: `24.15.0`  
Required package engines: Node `>=24.15.0`, npm `>=11.0.0`

The runtime gate failure is a real blocker, not a test pass. Static checks executed under Node 22.16.0 are explicitly classified as source-level checks only.
