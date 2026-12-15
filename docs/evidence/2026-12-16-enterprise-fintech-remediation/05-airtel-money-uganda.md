# 05 — Airtel Money Uganda assessment

## Public official evidence reviewed

- Airtel Africa's developer portal login currently presents country selection including Uganda and states that applications are managed per OpCo/country. See [Airtel Africa Developer Portal login](https://developers.airtel.africa/login).
- Airtel's official 2021 Developer Portal overview states that businesses register on the portal, inspect the API library after login, register an application, add products for one or more countries, and then complete onboarding/integration before going live. It describes APIs for collections from Airtel Money customers and disbursements to Airtel Money wallets. See [Airtel Africa Developer Portal announcement](https://www.airtel.africa/assets/pdf/press-release/Airtel-Africa-Developer-Portal_ENGLISH.pdf).
- Airtel Uganda's public information describes a separate Airtel Money Pay merchant onboarding flow for merchants accepting customer payments. See [Airtel Uganda business/payment information](https://www.airtel.africa/ug/about/driving-financial_inclusion_in_uganda).
- The Airtel Enterprise Portal separately requests entity category, company profile, settlement details and company KYC documents during onboarding. See [Airtel Enterprise Portal registration](https://enterprise.airtel.africa/register).

These public pages were checked on 16 December 2026. They are discovery/onboarding sources, not the authenticated Uganda API specification; they do not prove that TITech has an Airtel merchant account or API product approval. The official Developer Portal overview describes the API product process, including collections and wallet disbursements, but the exact country-specific contracts are visible after login: [Airtel Developer Portal announcement](https://www.airtel.africa/assets/pdf/press-release/Airtel-Africa-Developer-Portal_ENGLISH.pdf).

## Technical status from the supplied repository

The archive contains several Airtel-specific and generic provider candidates, including more than one adapter/configuration path. Source review does not establish one verified live Uganda integration, merchant application, client credential, collection product, disbursement product, callback registration, settlement statement source or sandbox certification. The public authenticated portal documentation was not available to this archive execution.

## What was not implemented or claimed

- No Uganda API endpoint, path, header, payload, OAuth grant, signature protocol or callback schema was guessed.
- No client secret, access token, disbursement PIN or merchant ID was invented.
- No collections/disbursements UAT transaction was submitted.
- No webhook signature was verified.
- No settlement or bank receipt evidence was ingested.
- No canonical ledger posting or reconciliation was represented as completed.
- No Airtel production capability was enabled.

## Required next evidence

1. TITECH CAPITAL - SMC LTD. authorized onboarding in the correct Airtel Uganda channel (Airtel Money developer API product and/or Airtel Money Pay merchant product, depending on the operating model).
2. Authenticated Uganda-specific product/API contract exported from the authorized Airtel Developer Portal account.
3. Product approval and UAT credentials for each capability (collections, disbursements, status inquiry, callbacks, refunds if supported).
4. Verified callback and request authentication requirements, merchant and settlement account mapping, limits/fees and operational contacts.
5. Successful sandbox journeys with redacted request/response evidence.
6. Balanced canonical TITech journal, provider clearing/settlement evidence and independently reviewed reconciliation.
7. Airtel production go-live approval and relevant legal/regulatory review.

**Airtel status:** EXTERNAL_APPROVAL_PENDING / IMPLEMENTATION_UNVERIFIED. Keep all Airtel flags disabled and do not process live funds.
