# Startup verification

Source inspection confirms the root production `start` script delegates to `npm run start:backend`, the backend start uses the Node production entry `server.js`, and the development launcher remains separate. The server's canonical transport factory reads `process.env.HOST` and `process.env.PORT` and retains a development fallback only when environment values are absent.

Production startup was **not executed**. Backend ESM imports fail in this workspace because `pino` and the rest of backend dependencies are not installed. MongoDB/Redis availability, application bootstrap, process longevity, SIGTERM draining, WebSocket startup and graceful shutdown remain unverified.
