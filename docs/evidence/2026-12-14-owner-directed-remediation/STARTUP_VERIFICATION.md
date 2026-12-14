# Production startup verification

The repository contract gate verifies that root `npm start` selects the canonical backend production start, the backend entry runs Node on `server.js`, and development orchestration remains separate. The static Render deployment contract gate passed 31/31.

The production server was not started because its dependency installation is absent and the runtime is below the declared minimum. Port binding, `HOST=0.0.0.0`, dynamic `PORT`, graceful SIGTERM, request draining and process survival were not exercised in this run.
