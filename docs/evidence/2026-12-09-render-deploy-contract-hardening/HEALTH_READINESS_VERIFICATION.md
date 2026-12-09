# Health and readiness verification

The canonical backend route registry declares `API_PREFIX='/api/v1'` and registers both `/api/v1/health` and `/api/v1/ready`. Health is a lightweight process/service response. Readiness obtains the application readiness state and returns 503 when the app is not ready; it is not a universal proof that every optional feature or external provider is active.

The new deployment gate statically verifies registration of both routes and Render's documented `/api/v1/health` check path. No live HTTP health/readiness response was obtained because the Render hostname could not be resolved from the execution container and the backend could not be started locally.

Feature availability, mandatory infrastructure readiness and third-party provider status remain separate concerns.
