# Remaining gaps and required next actions

| Priority | Gap | Evidence / next action | Release impact |
|---|---|---|---|
| P0 | Supported runtime and clean install | Run under Node 24.15.0+ and npm 11+; install root/backend/frontend lockfiles with the safe installer; rerun build and full CI. | Blocks full build/release gate. |
| P0 | Render incident proof | Obtain full build/deploy logs and dashboard settings; verify root, branch, Node override, hosted installer flag, build/start commands and deployed SHA. | Root cause 127 is not confirmed. |
| P0 | Institutional onboarding | Consolidate legacy SACCO forms with canonical tenant provisioning, identity/consent, document review, maker-checker, invitations, roles, account mapping and audit; only then mount and run browser E2E. | Institution acquisition journey incomplete. |
| P0 | Runtime financial proof | Use isolated MongoDB replica-set and Redis; verify idempotency, concurrency, UNKNOWN outcomes, reversals, ledger balance, provider callbacks and reconciliation. | No live financial operations. |
| P0 | Browser E2E and visual verification | Run authenticated multi-tenant journeys and responsive light/dark screenshots after frontend dependencies are installed. | No UI operational sign-off. |
| P0 | Hosting and recovery | Verify Render and Vercel live deployments; perform backup/restore and rollback drills. | No production deployment approval. |
| P1 | External authorization | Obtain qualified Uganda legal/privacy review, institutional partner agreements, insurer licence/scope verification and any provider credentials/approvals. | Keep dependent capabilities disabled. |
| P1 | Empty-file ownership review | Resolve 189 historical zero-byte paths with owner/Git history; validate 10 successor mappings, pending generated hash, and intentional marker. | Repository completeness unresolved. |
| P1 | Import debt | `reports/runtime-import-audit.json` records 208 non-critical local import findings and zero critical findings under the current audit rules; triage each path, validate false positives/legacy paths and prioritize imports reachable from production bootstrap. | Requires targeted runtime review. |
| P2 | Commercial pilot proof | Conduct a controlled partner-approved pilot, measure reconciliation coverage/exceptions/operational benefit, and obtain signed acceptance/payment/continuation evidence. | No commercial readiness claim. |

Never convert a source gate, simulator harness or documentation artifact into a live partner, settlement or production approval claim.
