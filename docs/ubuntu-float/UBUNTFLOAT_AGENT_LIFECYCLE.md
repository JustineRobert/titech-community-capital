# UbuntuFloat agent lifecycle — current and target boundary

## Current source-supported foundation

The domain recognizes `HEAD_OFFICE`, `SUPER_AGENT`, `SUB_AGENT`, `AGENT`, and `OUTLET` levels with parent hierarchy validation. Agent/profile and position-observation models exist. Position observations are explicitly unverified; they must not be presented as provider-confirmed funds or made available for settlement. Agent identity and role remain tenant-scoped.

The current capability resolver only enables core agent management when the corresponding server flag is set. It keeps provider identity mapping, provider e-float inquiry/top-up, advances and all live-money operations disabled.

## Target controlled lifecycle (not yet E2E-proven)

Registration → identity/business evidence → due diligence → provider affiliation/agent ID verification → provider contract/authorization → tenant/agent account mapping → device and user authorization → independent activation decision → monitoring → suspension/revocation.

Every transition must be server-authorized and audited. A TITech-created profile is not proof that a network operator has appointed or activated the person as its agent.

## Missing acceptance evidence

- Provider-confirmed identity and agent ID for each network.
- Agent business/KYB review and beneficial ownership where required.
- Real test accounts and role-specific browser tests.
- Provider-confirmed cash/e-float balance inquiry, product limits and settlement semantics.
- Revocation and suspension propagation to devices and outstanding instructions.
- Daily position reconciliation and independent exception handling.
