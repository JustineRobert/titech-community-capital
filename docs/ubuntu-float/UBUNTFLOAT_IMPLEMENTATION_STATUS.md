# UbuntuFloat implementation status — 22 December 2026

**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD.  
**Active corporate tagline:** Community Finance. Stronger Together.  
**Financial principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## Implemented source foundations

- Tenant-aware UbuntuFloat module and route/controller/service files under `backend/modules/ubuntu-float/`.
- Agent hierarchy/profile and position-observation persistence models.
- Integer minor-unit validation rules; agent-reported/observed balances are not automatically provider-confirmed.
- Server-reported capability registry in `domain/capabilities.js`.
- Frontend workspace at `frontend/src/pages/ubuntu-float/UbuntuFloatPage.jsx` with shared TITech theme tokens.
- Focused `npm run test:ubuntu-float`: 13 tests PASS (source/unit contract only).

## Explicit disabled boundaries from the current capability registry

- Advance applications disabled because the legacy advance workflow refers to a different UbuntuFloatAgent model and is not mounted in active routes; migration required.
- Provider identity mapping disabled (MTN/Airtel/M-Pesa agent IDs not maintained in the active profile service).
- Credit approval disabled; no lender policy/approval evidence.
- Live disbursement disabled; partner authorization, provider settlement proof, approval controls and ledger mapping are unverified.
- Repayment collection disabled; no authorized collection mandate and partner settlement workflow.
- Community savings recovery disabled.
- Swap and Grid live transfers disabled; legal fund flow/counterparty/country clearing/settlement not verified.
- MTN/Airtel agent e-float balance inquiry and top-up disabled.

## What this is not

The existence of agent, position or advance-application models does not establish a licensed mobile-money agent network, provider-authorized agent status, verified float, credit approval, lender relationship, lending licence, disbursement, repayment, settlement or reconciled revenue. No provider or live-money test was executed in this run.

## Required next evidence

1. Complete active model/service identity migration for advance applications.
2. Verify provider agent identifiers and contracts separately for MTN, Airtel and M-Pesa products.
3. Establish lender/provider agreement, product terms, underwriting responsibilities and disclosures.
4. Establish canonical account mapping, maker-checker, settlement and repayment mandates.
5. Run database-backed concurrency/replay/reversal/reconciliation tests and browser E2E.
6. Obtain applicable Uganda legal/regulatory and provider approvals before activation.
