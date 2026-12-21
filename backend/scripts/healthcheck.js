
#!/usr/bin/env node

/**
 * backend/scripts/healthcheck.js
 *
 * Dependency-free operational readiness probe.
 *
 * Default endpoint:
 *   http://127.0.0.1:5000/api/v1/ready
 *
 * Usage:
 *   node backend/scripts/healthcheck.js
 *   node backend/scripts/healthcheck.js /api/v1/ready
 *   node backend/scripts/healthcheck.js /api/v1/health
 *
 * Environment:
 *   TITECH_HEALTHCHECK_URL
 *   TITECH_HEALTHCHECK_BASE_URL
 *   TITECH_HEALTHCHECK_TIMEOUT_MS
 *   PORT
 *
 * Requires Node.js 18+ (Node.js 24.15.0 recommended).
 */

const DEFAULT_TIMEOUT_MS = 5000;
const MIN_TIMEOUT_MS = 250;

function resolveUrl() {
  const explicitUrl = process.env.TITECH_HEALTHCHECK_URL;

  if (explicitUrl) {
    return new URL(explicitUrl).toString();
  }

  const port = process.env.PORT || '5000';

  const baseUrl =
    process.env.TITECH_HEALTHCHECK_BASE_URL ||
    `http://127.0.0.1:${port}`;

  const base = new URL(baseUrl);

  if (!['http:', 'https:'].includes(base.protocol)) {
    throw new Error('Healthcheck URL must use HTTP or HTTPS.');
  }

  const requestedPath = process.argv[2] || '/api/v1/ready';

  const normalizedPath = requestedPath.startsWith('/')
    ? requestedPath
    : `/${requestedPath}`;

  // BASE_URL is treated as the server origin.
  return new URL(normalizedPath, `${base.origin}/`).toString();
}

function resolveTimeout() {
  const raw = process.env.TITECH_HEALTHCHECK_TIMEOUT_MS;

  if (raw === undefined || raw.trim() === '') {
    return DEFAULT_TIMEOUT_MS;
  }

  const parsed = Number(raw);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(
      'TITECH_HEALTHCHECK_TIMEOUT_MS must be a positive number.'
    );
  }

  return Math.max(MIN_TIMEOUT_MS, Math.floor(parsed));
}

async function main() {
  let url;

  try {
    url = resolveUrl();

    const timeoutMs = resolveTimeout();
    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      timeoutMs
    );

    const startedAt = Date.now();

    try {
      const response = await fetch(url, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          accept: 'application/json',
        },
      });

      const elapsedMs = Date.now() - startedAt;

      if (!response.ok) {
        console.error(
          `TITech healthcheck failed: HTTP ${response.status} ` +
          `(${elapsedMs}ms) — ${url}`
        );

        process.exitCode = 1;
        return;
      }

      console.log(
        `TITech healthcheck passed: HTTP ${response.status} ` +
        `(${elapsedMs}ms) — ${url}`
      );
    } catch (error) {
      if (controller.signal.aborted) {
        console.error(
          `TITech healthcheck timed out after ${timeoutMs}ms — ${url}`
        );
      } else {
        console.error(
          `TITech healthcheck failed: ${error?.message || error} — ${url}`
        );
      }

      process.exitCode = 1;
    } finally {
      clearTimeout(timeout);
    }
  } catch (error) {
    console.error(
      `TITech healthcheck configuration error: ${
        error?.message || error
      }`
    );

    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(
    `TITech healthcheck fatal error: ${error?.message || error}`
  );

  process.exitCode = 1;
});
