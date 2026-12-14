# Institutional onboarding status

This execution did not mount the legacy SACCO registration UI/API. Existing source truth and the supplied implementation requirements identify incomplete integration with canonical tenant provisioning, RBAC, purpose-bound consent, document handling, application review, invitation acceptance, draft persistence and canonical financial-account mapping. Exposing a legacy form without those controls would create an unsafe institutional-registration path.

SACCO/VSLA/Chama/ROSCA/cooperative registration, verification, approval, tenant provisioning, authorized administrator setup, group/member lifecycle and contribution-to-ledger lifecycle remain incomplete or unproven as full browser/database E2E journeys. Preserve fail-closed `GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED` behavior until canonical account mapping is established and verified.

This is a remaining P1/P0 product blocker; no institution or member data was fabricated.
