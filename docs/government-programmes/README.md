# Government & Community Development Programmes

This module adds an **initial, disabled-by-default programme orchestration foundation** for PDM and Emyooga to TITech Community Capital. It reuses the existing Express route registry, authentication, tenant context, action permissions, Mongoose transaction pattern, audit service, React router, API client and theme tokens.


## 12 December 2026 — programme discovery enhancement

PDM and Emyooga are now always presented as separate programme choices in the authenticated workspace, independent of whether a programme record has already been configured. Use `/programmes?programme=PDM` for Parish Development Model and `/programmes?programme=EMYOOGA` for Emyooga. Selection is URL-backed through the existing React Router and supports refresh and browser-history restoration. The workspace still remains gated by the canonical frontend/backend feature flags and action permissions. This is a visibility and navigation increment; it does not complete the seven PDM pillar workflows, Emyooga association/SACCO financial operations, government integration or live funding.

## Current release truth

- Source implementation: **present** for programme drafts, policy-source review, organisation records, beneficiary records, financing applications, independent review and funding-request references.
- Financial posting: **not implemented in this module**. No ledger entry, member balance mutation, payment initiation or funding receipt is created.
- External government/MSC/PDMIS/PBMIS integration: **not connected**; contract and authority approval remain required.
- Production feature flags: **false** in examples.
- Database-backed integration and browser E2E: **not established by this archive-only workspace**.
- Production approval: **false**.

## Reading order

1. [Baseline assessment](BASELINE_ASSESSMENT.md)
2. [Scope completeness matrix](SCOPE_COMPLETENESS_MATRIX.md)
3. [Implementation gap register](IMPLEMENTATION_GAP_REGISTER.md)
4. [Architecture](PROGRAMME_ENGINE_ARCHITECTURE.md)
5. [Policy configuration](PROGRAMME_POLICY_CONFIGURATION.md)
6. [PDM specification](PDM_IMPLEMENTATION_SPECIFICATION.md) and [Emyooga specification](EMYOOGA_IMPLEMENTATION_SPECIFICATION.md)
7. [PRF workflow](PRF_FINANCIAL_WORKFLOW.md) and [seed-capital workflow](EMYOOGA_SEED_CAPITAL_WORKFLOW.md)
8. [Security and data protection](SECURITY_AND_DATA_PROTECTION.md)
9. [API reference](API_REFERENCE.md)
10. [Testing](E2E_TEST_STRATEGY.md) and [results](E2E_TEST_RESULTS.md)
11. [Deployment runbook](DEPLOYMENT_AND_OPERATIONS_RUNBOOK.md)
12. [Final implementation report](FINAL_IMPLEMENTATION_REPORT.md)

## Enablement

The backend and Vite flags must both be deliberately enabled in an appropriate non-production test environment before the workspace is accessible. The independent external-approval flag must remain false unless owners have verified current official policy and external authority evidence. Enabling a UI flag does not authorize government decisions or activate the module's financial execution.
