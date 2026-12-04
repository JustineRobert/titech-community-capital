# USSD Gap Register

| ID | Gap / gate | Current state | Required closure evidence |
|---|---|---|---|
| USS-01 | Canonical ESM callback route | SOURCE PRESENT / MOUNTED | Supported runtime route test with injected real adapter |
| USS-02 | Provider adapter contract | Contract tests PASS | Adapter test against the actual provider specification |
| USS-03 | Callback authentication | Dependency-injected/fail-closed | Actual provider signature scheme and adversarial callback tests |
| USS-04 | Redis session persistence | NOT VERIFIED | Redis-backed session service injected into canonical ESM service; restart test |
| USS-05 | Session replay/timeout/concurrency | Contract-level tests PARTIAL | Redis integration, duplicate and concurrent callback tests |
| USS-06 | Subscriber identity mapping | NOT VERIFIED end to end | Verified MSISDN-to-member mapping and authorization tests |
| USS-07 | Menu engine / capabilities | Contract tests PASS | Full provider menu E2E and tenant capability checks |
| USS-08 | `ussdChannelService` integration | REQUIRED INJECTION NOT PROVEN | Running app service container proves handler wired and ready |
| USS-09 | Canonical financial service path | NOT LIVE / FAIL-CLOSED | Authorized financial integration E2E, ledger, receipt, reconciliation |
| USS-10 | Mock/test gateway E2E | NOT RUN | Running application + callback gateway browser/API integration |
| USS-11 | MTN/Airtel provider sandbox E2E | EXTERNAL BLOCKER | Contract, credentials, shortcode, authorized sandbox tests |
| USS-12 | Translation approval | Partial source | Human review and encoding tests for each enabled locale |
| USS-13 | Provider operational support | NOT VERIFIED | SLA, support escalation, timeout/retry and incident runbook |

Keep global USSD and each provider/capability independently disabled until its own release gates pass. No live provider adapter or shortcode was added in this execution.
