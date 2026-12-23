# Test results — 22 December 2026

## Main test chain

`npm run test:ci` exited 1 after **575 TAP tests passed, 0 failed, 0 skipped across 45 TAP summaries**. It stopped at the backend Jest command because `backend/node_modules/jest/bin/jest.js` is missing. Frontend Vitest and subsequent Chat/i18n human-review chain tasks were not reached by this command.

## Focused test batch

17 individually executed commands all exited 0, with 202 TAP tests passed. Areas: i18n, Ugandan locale catalogue, MindCare, UbuntuFloat, inclusive onboarding, USSD, offline outbox owner, organization profile, company contacts, FraudLog encryption, logging, Chat source readiness, navigation groups, dashboard branding, admin dashboard, pilot readiness and zero-byte regression. See current progress report for exact command list and overlap warning.

Supplementary: i18n/operating-journey/Platform Home 44/44; SACCO/VSLA contract 6/6; USSD contract 10/10; offline owner 10/10 (overlaps).

## Static gates

PASS: i18n structural parity (not production approval); official theme audit; financial static; RBAC; company contacts; Render deployment contract; USSD contract; zero-byte regression; canonical implementation contract. BLOCKED: i18n production human-review gate and production approval. `npm run release:gate` returns audit PASS with warnings including Node mismatch and 207 missing local imports. Enterprise remediation gate flags legacy files and dormant zero-byte source debt.

## Builds

Backend build fails to resolve uninstalled `pino`; frontend build reports `vite: not found`; root build stops on backend. `pino` and `vite` are declared but not installed. Clean install not run under unsupported Node 22.16/npm 10.9.
