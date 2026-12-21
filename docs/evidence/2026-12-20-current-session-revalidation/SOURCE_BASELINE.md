# Source baseline and provenance

- Input archive: `titech-community-capital-main.zip`.
- Input archive SHA-256: `7fae6fc6a56da6b08b549bb80402a4bd2448b953fc492af774102b604a573540`.
- Archive entries: 4,829 regular files before current-session edits.
- The archive does not contain a `.git` directory or Git object database.
- The ZIP is therefore treated as an owner-supplied source snapshot, not as proof of a branch tip or commit.
- The source package declares Node.js `>=24.15.0` and npm `>=11.0.0`.
- Execution environment observed: Node.js `v22.16.0`, npm `10.9.2`.
- Dependency trees were not present in the archive (`backend/node_modules`, Jest, Pino and frontend Vite were unavailable).
- No production secrets, provider credentials, MongoDB/Redis connections, Git write credentials or deployment credentials were supplied to the execution environment.

The existing repository evidence files contain earlier ZIP hashes and earlier source snapshots. Those historical values are not silently overwritten: this report records the hash of the exact archive used in this session.

## Remote and deployment provenance

The public GitHub repository page was reachable, but the rendered view did not expose a verifiable full current `main` SHA corresponding to this uploaded archive. The retrieved public listing included earlier December evidence records; it does not establish that this ZIP's 20 December updates are pushed or deployed. The frontend public URL returned the JavaScript-required application shell, which is not authenticated browser proof. The live `/api/v1/health` and `/api/v1/ready` endpoints were not independently verified in this session.

No Git commit, push, pull request, merge, Vercel deployment, Render deployment or live-money/provider operation is claimed.
