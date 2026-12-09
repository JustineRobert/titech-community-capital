# Known limitations and outstanding blockers

## P0 — deployment recovery

- Exact historical Render exit-127 failing command/log not available; root cause remains unconfirmed.
- Actual Render Build Command, Start Command, Root Directory, Node override, service environment and deployed SHA not verified.
- Supported Node/npm runtime and all three package installations not executed here.
- Full backend ESM build and frontend Vite production build not passed after deterministic install.
- Production server startup and live health/readiness not verified.

## P0 — core platform

- Legacy institutional onboarding route/screen remains unmounted pending canonical tenant/consent/RBAC/account provisioning integration.
- Savings, loans, payments, ledger posting and reconciliation not verified end to end against MongoDB transactions.
- Commercial billing remains short of the complete subscription/invoice/verified collection/settlement/receipt lifecycle.
- Tenant isolation and privilege escalation not independently tested against two live database tenants in this increment.

## P1 — infrastructure and operational proof

- MongoDB replica-set transactions, Redis queues/recovery, backup/restore, shutdown behavior, browser E2E, performance/load and deployment observability not verified.
- Vercel deployment and Socket.IO/WebSocket path not checked.
- Render HTTP endpoints could not be reached from this execution container.

## External authorization

- MTN MoMo, Airtel Money, banks, insurers, pension administrators, KYC providers and capital partners require their own contracts, credentials, certification and operational approval.
- Applicable Uganda regulatory, privacy and financial-service responsibilities require qualified legal/compliance review. Software implementation alone is not licensing or authorization.

The source archive retains 189 historical zero-byte entries requiring owner/Git-history review, 10 successor mappings for continued consumer validation, one build-hash artifact pending a verified build and one intentional `.gitkeep`. The regression gate passing means only that the current inventory matches its baseline; it does not mean the empty paths are all implemented.
