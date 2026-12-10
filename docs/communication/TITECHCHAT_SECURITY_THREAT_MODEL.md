# TITechChat security threat model

## Protected assets

Private conversation membership, message content, user identity, tenant boundaries, read state, attachment references and audit records.

## Trust boundaries and controls

| Threat | Control in current source | Remaining verification |
|---|---|---|
| Cross-tenant ID substitution | Tenant-scoped conversation queries and tenant-qualified message queries | Run authenticated API/browser abuse tests with two tenants |
| Non-member conversation access | Active participant membership checked before reads, writes and socket joins | Runtime test with real MongoDB and separate identities |
| Sender impersonation | Sender ID is taken from persisted authenticated identity, not request body | Authenticated API test |
| Arbitrary Socket.IO room join | Server validates membership and constructs tenant-scoped room | Multi-user WebSocket test |
| Duplicate message submission | Required key plus partial unique index and duplicate lookup | Execute migration on isolated replica set; concurrent request test |
| Partial message/audit write | MongoDB transaction covers message, conversation activity and audit | Replica-set integration and rollback test |
| Message edit/delete abuse | Only the authenticated sender can edit/soft-delete | Runtime authorization test |
| Private attachment disclosure | Attachments are explicitly disabled | Implement private storage, malware scanning and download authorization before enabling |
| Session revocation | Socket handshake reuses persisted identity/session-version checks | Live socket disconnect/revocation propagation is not implemented or verified |
| Multi-instance event leakage/loss | Tenant-qualified room naming | Redis adapter and two-instance tests remain blocked |
| Sensitive logging | Chat handlers do not log message bodies or tokens | Review full deployment logging and monitoring configuration |

## Privacy and moderation limitations

Administrative access to private message bodies is not added by this update. A separate lawful moderation policy and authorized access workflow are required before any privileged review capability is introduced. Retention, export/deletion policy, abuse reporting, spam controls and data-subject processes require institutional and legal review.

## Fail-closed flags

- Backend: `TITECH_CHAT_ENABLED=true`.
- Frontend: `VITE_TITECH_CHAT_ENABLED=true`.

Both default to disabled when unset. The flags are not production approval. Enable only in a controlled test/staging environment with required controls in place.
