# Known limitations and outstanding work

1. No `.git` metadata; current GitHub remote SHA, branch synchronization, push or ancestry cannot be verified.
2. No Render dashboard/log access; historical exit 127 root cause, effective environment, original build command, deployment SHA and current service state remain unknown.
3. DNS resolution for the Render host failed from the execution environment; live `GET /`, `/api/v1/health` and `/api/v1/ready` were not completed.
4. Node/npm runtime is below the repository contract; clean lockfile installation not attempted.
5. `npm run build` stops on missing package `pino`; frontend Vite production build was not reached.
6. MongoDB and Redis are not connected; no database-backed tenant or ledger E2E was run.
7. No browser runtime; browser E2E and accessibility checks were not run.
8. Institutional onboarding remains incomplete; legacy SACCO registration screens/routes stay unmounted until canonical tenant/RBAC/consent/document/approval/provisioning/account mapping is completed.
9. PDM and Emyooga reference discovery is not equivalent to official government integration, programme approval, funding approval or disbursement. Source freshness/official terms must be verified with the responsible authority.
10. BankConnect remains statement import/reconciliation infrastructure unless actual bank connectivity and partner authorization are separately demonstrated. PensionConnect/Zamara live access remains unverified.
11. Live MTN/Airtel, collection, settlement, automated financial posting and commercial billing operations have not been activated or proven.
12. Recovery drills, independent penetration testing, legal/regulatory opinion, and formal institutional/insurer/provider approvals remain outstanding.
13. 201 historical zero-byte files remain in their prior classifications; 189 still require owner/Git-history review. No bulk deletion was performed.
