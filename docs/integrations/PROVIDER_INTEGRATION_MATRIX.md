# TITech provider integration matrix — current evidence

| Provider/domain | Source footprint | Verified operations in this run | Status / boundary |
|---|---|---|---|
| MTN Mobile Money payments | Existing canonical payment/provider modules | No sandbox call or settlement statement executed | No new provider authorization claimed; production operations remain disabled until merchant/product credentials, callback verification and settlement UAT |
| MTN USSD gateway | Generic USSD provider adapter contract only | 10 provider/menu tests and static callback gate pass | No MTN-specific signed adapter, shortcode, test SIM or UAT verified |
| Airtel Money/USSD | Existing provider-neutral boundary references only | No country/product-specific adapter UAT | BLOCKED; keep disabled until current Uganda product specification, credentials, merchant/shortcode and UAT evidence |
| M-Pesa | Provider-neutral expansion reference only | No adapter operation tested | NOT VERIFIED; requires country and product-specific contract and UAT |
| Banks | Existing BankConnect and finance integration footprint | Source/theme contracts only | Not equivalent to connected production bank accounts or settlement/statement reconciliation |
| UbuntuFloat agent e-float | Capability registry recognizes provider codes | Rules/permissions tests | Provider ID mapping, balance inquiry and float top-up disabled |
| Liquidity/loan providers | Application/domain types exist | No lender API or loan decision executed | No lender, funding agreement, approved product or disbursement authorization verified |
| MindCare service providers | Feature policy has verification switches | Policy tests only | No verified clinical/facility provider directory or appointment service |
| Insurance partners | Inclusive onboarding and insurer-related source contracts | No insurer production validation | No insurer appointment, delegated authority, coverage decision or claims settlement authorized here |

## Release rule

An adapter interface, sandbox stub or provider name is not a live connection. Keep each provider capability disabled until contractual authority, environment-specific credentials, documented API semantics, callback authentication, status inquiry, settlement evidence, reconciliation, incident handling and UAT acceptance have been recorded independently.
