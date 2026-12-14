# Environment-variable inventory (no secret values)

No Render dashboard environment-variable values were available to inspect. No secret values are reproduced in this evidence package.

The repository source and deployment templates indicate configuration groups for:

- Mandatory infrastructure: MongoDB URI and required database settings; Redis URL where enabled/required by the selected process.
- Runtime: `NODE_ENV`, Render-provided `PORT`, `HOST`.
- Authentication/session: JWT signing material, refresh-token cookie controls, CORS/CSRF settings.
- Providers: MTN MoMo, Airtel Money and other mobile-money credentials/callback verification.
- Optional communications and integrations: email, SMS, AI, storage, banking, pension and KYC provider settings.
- Feature/approval controls: government programme operations and external approvals, mobile-money/payment flags, direct bank/pension/insurer operations.

Treat the above as variable families discovered in project configuration—not a verified deployment inventory. The live service values, presence, provenance and secret-manager ownership are unknown. Keep optional integrations disabled until contracts, credentials, callback verification, sandbox tests, partner authorization and operational controls are proven. Do not place actual secret values in this report or commit them to source control.
