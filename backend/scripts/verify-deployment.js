
#!/usr/bin/env node

/**
 * ============================================================================
 * TITech Community Capital
 * Deployment Verification Suite
 * ============================================================================
 *
 * File:
 *   backend/scripts/verify-deployment.js
 *
 * Runtime:
 *   Native ES modules. Requires Node.js 18+.
 *   TITech recommended runtime: Node.js 24.15.0+.
 *
 * Dependencies:
 *   Node.js built-in APIs only. No additional npm packages required.
 *
 * PURPOSE
 * ----------------------------------------------------------------------------
 * Verify:
 *   - HTTP connectivity.
 *   - Application liveness.
 *   - Canonical application readiness.
 *   - MongoDB and Redis readiness.
 *   - Authentication and invalid JWT rejection.
 *   - Explicitly configured application API routes.
 *   - Read-only email and payment-provider health contracts.
 *   - Security response headers.
 *   - Credentialed CORS configuration.
 *   - Rate-limit response-header visibility.
 *   - Response time and sequential HTTP throughput.
 *   - Prometheus/OpenMetrics exposition.
 *   - Explicit financial data-consistency diagnostics.
 *   - Explicit MongoDB replication diagnostics.
 *
 * IMPORTANT LIMITATIONS
 * ----------------------------------------------------------------------------
 * This script does NOT:
 *   - Approve a production deployment.
 *   - Certify regulatory compliance.
 *   - Initiate real payment transactions.
 *   - Send real emails.
 *   - Mutate financial records.
 *   - Claim financial correctness without diagnostic evidence.
 *   - Claim replication health without topology diagnostics.
 *   - Claim WebSocket functionality without a dedicated integration test.
 *   - Claim file-upload functionality without a dedicated integration test.
 *   - Replace TITech's canonical application readiness implementation.
 *
 * CANONICAL ENDPOINTS
 * ----------------------------------------------------------------------------
 *   GET /api/v1/live
 *   GET /api/v1/health
 *   GET /api/v1/ready
 *
 * DEFAULT TARGET
 * ----------------------------------------------------------------------------
 *   http://localhost:5000
 *
 * USAGE
 * ----------------------------------------------------------------------------
 * Operational smoke test:
 *
 *   node backend/scripts/verify-deployment.js --profile=smoke
 *
 * Deployment verification:
 *
 *   node backend/scripts/verify-deployment.js --profile=deployment
 *
 * Specific local target:
 *
 *   node backend/scripts/verify-deployment.js http://localhost:5000
 *
 * Production-assurance evidence collection:
 *
 *   node backend/scripts/verify-deployment.js \
 *     https://your-backend.example.com \
 *     --profile=production-assurance
 *
 * JSON output:
 *
 *   node backend/scripts/verify-deployment.js --profile=smoke --json
 *
 * HELP:
 *
 *   node backend/scripts/verify-deployment.js --help
 *
 * PROFILES
 * ----------------------------------------------------------------------------
 *
 * smoke:
 *   Mandatory:
 *     Basic Connectivity
 *     Application Liveness
 *     Application Readiness
 *     MongoDB
 *
 *   Optional checks are not used to certify a complete deployment.
 *
 * deployment:
 *   Mandatory:
 *     Basic Connectivity
 *     Application Liveness
 *     Application Readiness
 *     MongoDB
 *     Authentication System
 *     JWT Token Validation
 *     Security Headers
 *     CORS Configuration
 *
 *   Explicitly configured API and integration checks are also executed.
 *
 * production-assurance:
 *   Requires deployment checks plus independently verifiable evidence for:
 *     Groups API
 *     Contributions API
 *     Loans API
 *     Payments API
 *     Chat API
 *     Data Consistency
 *     Database Replication
 *     WebSocket Support
 *     File Uploads
 *
 *   Missing or unimplemented evidence causes BLOCKED.
 *
 *   Even a successful evidence run does not grant production approval.
 *
 * ENVIRONMENT CONFIGURATION
 * ----------------------------------------------------------------------------
 *
 * Profile:
 *   TITECH_VERIFY_PROFILE
 *   TITECH_VERIFY_REQUIRED_CHECKS
 *
 * API:
 *   TITECH_API_BASE_URL
 *   TITECH_VERIFY_LIVENESS_PATH
 *   TITECH_VERIFY_READINESS_PATH
 *   TITECH_VERIFY_TIMEOUT_MS
 *
 * Authentication and APIs:
 *   TITECH_VERIFY_AUTH_PATH
 *   TITECH_VERIFY_GROUPS_PATH
 *   TITECH_VERIFY_CONTRIBUTIONS_PATH
 *   TITECH_VERIFY_LOANS_PATH
 *   TITECH_VERIFY_PAYMENTS_PATH
 *   TITECH_VERIFY_CHAT_PATH
 *
 * Integrations:
 *   TITECH_VERIFY_EMAIL_HEALTH_PATH
 *   TITECH_VERIFY_PAYMENT_PROVIDERS_PATH
 *   TITECH_VERIFY_DATA_CONSISTENCY_PATH
 *   TITECH_VERIFY_DB_REPLICATION_PATH
 *   TITECH_VERIFY_DIAGNOSTIC_TOKEN
 *
 * Security:
 *   TITECH_VERIFY_CORS_ORIGIN
 *
 * Performance:
 *   TITECH_VERIFY_RESPONSE_WARNING_MS
 *   TITECH_VERIFY_MIN_RPS
 *   TITECH_VERIFY_THROUGHPUT_SAMPLES
 *
 * Metrics:
 *   TITECH_METRICS_URL
 *   TITECH_METRICS_ENABLED
 *   TITECH_METRICS_HOST
 *   METRICS_PORT
 *
 * Replication:
 *   TITECH_VERIFY_MAX_REPLICATION_LAG_MS
 *
 * Feature switches:
 *   TITECH_EMAIL_ENABLED
 *   EMAIL_ENABLED
 *   TITECH_PAYMENT_PROVIDERS_ENABLED
 *
 * REQUIRED CHECKS
 * ----------------------------------------------------------------------------
 *
 * Use semicolon-separated check names.
 *
 * Example:
 *
 *   TITECH_VERIFY_REQUIRED_CHECKS="Groups API;Contributions API;Payments API"
 *
 * Only explicitly configured endpoint paths are probed.
 *
 * ============================================================================
 */

import path from 'node:path';
import { pathToFileURL } from 'node:url';

/* ============================================================================
 * CONSTANTS
 * ============================================================================
 */

const DEFAULT_BASE_URL = 'http://localhost:5000';

const DEFAULT_LIVENESS_PATH = '/api/v1/live';

const DEFAULT_READINESS_PATH = '/api/v1/ready';

const DEFAULT_TIMEOUT_MS = 5000;

const DEFAULT_RESPONSE_WARNING_MS = 500;

const DEFAULT_THROUGHPUT_SAMPLES = 5;

const MAX_THROUGHPUT_SAMPLES = 20;

const DEFAULT_METRICS_PORT = 9090;

const DEFAULT_CORS_ORIGIN = 'http://localhost:3000';

const DEFAULT_MAX_REPLICATION_LAG_MS = 5000;

const MAX_METRICS_RESPONSE_BYTES = 2 * 1024 * 1024;

const STATUS = Object.freeze({
  PASSED: 'passed',
  WARNING: 'warning',
  FAILED: 'failed',
  SKIPPED: 'skipped',
  BLOCKED: 'blocked',
});

const VALID_STATUSES = new Set(
  Object.values(STATUS)
);

const PROFILE = Object.freeze({
  SMOKE: 'smoke',
  DEPLOYMENT: 'deployment',
  PRODUCTION_ASSURANCE: 'production-assurance',
});

const VALID_PROFILES = new Set(
  Object.values(PROFILE)
);

const HEALTHY_STATES = new Set([
  'UP',
  'HEALTHY',
  'READY',
  'OK',
  'ALIVE',
  'PASSED',
  'CONSISTENT',
]);

const UNHEALTHY_STATES = new Set([
  'DOWN',
  'UNHEALTHY',
  'FAILED',
  'ERROR',
  'UNAVAILABLE',
  'NOT_READY',
]);

const DEGRADED_STATES = new Set([
  'DEGRADED',
  'PARTIALLY_HEALTHY',
  'PARTIAL',
]);

const API_CHECK_NAMES = Object.freeze([
  'Groups API',
  'Contributions API',
  'Loans API',
  'Payments API',
  'Chat API',
]);

const DEPLOYMENT_REQUIRED_CHECKS = Object.freeze([
  'Basic Connectivity',
  'Application Liveness',
  'Application Readiness',
  'MongoDB',
  'Authentication System',
  'JWT Token Validation',
  'Security Headers',
  'CORS Configuration',
]);

const PRODUCTION_REQUIRED_CHECKS = Object.freeze([
  ...DEPLOYMENT_REQUIRED_CHECKS,
  'Groups API',
  'Contributions API',
  'Loans API',
  'Payments API',
  'Chat API',
  'Data Consistency',
  'Database Replication',
  'WebSocket Support',
  'File Uploads',
]);

/* ============================================================================
 * GENERAL UTILITIES
 * ============================================================================
 */

function responseObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value)
  )
    ? value
    : {};
}

function normalizeBaseUrl(value) {
  if (
    typeof value !== 'string' ||
    !value.trim()
  ) {
    throw new TypeError(
      'A valid TITech API base URL is required.'
    );
  }

  const url = new URL(value.trim());

  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new TypeError(
      'TITech API base URL must use HTTP or HTTPS.'
    );
  }

  if (url.username || url.password) {
    throw new TypeError(
      'Credentials must not be embedded in the API base URL.'
    );
  }

  if (url.search || url.hash) {
    throw new TypeError(
      'API base URL must not contain a query string or fragment.'
    );
  }

  if (url.pathname !== '/') {
    throw new TypeError(
      'API base URL must be an origin without an additional path prefix.'
    );
  }

  return url.origin;
}

function normalizePath(value) {
  if (
    typeof value !== 'string' ||
    !value.trim()
  ) {
    return null;
  }

  const pathValue = value.trim();

  if (
    pathValue.startsWith('//') ||
    /^[a-z][a-z\d+.-]*:\/\//i.test(pathValue)
  ) {
    throw new TypeError(
      'Verification endpoint must be a local API path, not an external URL.'
    );
  }

  return pathValue.startsWith('/')
    ? pathValue
    : `/${pathValue}`;
}

function positiveNumber(value, fallback) {
  const parsed = Number(value);

  return Number.isFinite(parsed) && parsed > 0
    ? parsed
    : fallback;
}

function boundedInteger(value, fallback, minimum, maximum) {
  const parsed = Number(value);

  if (
    !Number.isFinite(parsed) ||
    !Number.isInteger(parsed)
  ) {
    return fallback;
  }

  return Math.min(
    maximum,
    Math.max(minimum, parsed)
  );
}

function environmentFlag(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase() === 'true';
}

function explicitlyDisabled(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase() === 'false';
}

function parseList(value) {
  if (!value) {
    return [];
  }

  return String(value)
    .split(';')
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeState(value) {
  return String(value ?? '')
    .trim()
    .toUpperCase();
}

function includesToken(headerValue, expected) {
  return String(headerValue ?? '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .includes(expected.toLowerCase());
}

function sanitizeError(error) {
  return String(
    error?.message || error || 'Unknown error'
  ).slice(0, 500);
}

function isLocalHostname(hostname) {
  return [
    'localhost',
    '127.0.0.1',
    '::1',
    '[::1]',
  ].includes(String(hostname).toLowerCase());
}

/* ============================================================================
 * RESULT FACTORIES
 * ============================================================================
 */

function passed(message, details = {}) {
  return {
    status: STATUS.PASSED,
    message,
    details,
  };
}

function warning(message, details = {}) {
  return {
    status: STATUS.WARNING,
    message,
    details,
  };
}

function failed(message, details = {}) {
  return {
    status: STATUS.FAILED,
    message,
    details,
  };
}

function skipped(message, details = {}) {
  return {
    status: STATUS.SKIPPED,
    message,
    details,
  };
}

function blocked(message, details = {}) {
  return {
    status: STATUS.BLOCKED,
    message,
    details,
  };
}

/* ============================================================================
 * CANONICAL READINESS VALIDATION
 * ============================================================================
 */

/**
 * Strict readiness contract.
 *
 * Requirements:
 *
 *   1. HTTP 200.
 *   2. success === true.
 *   3. status === "ready".
 *   4. Explicit application readiness.
 *   5. Explicit database readiness.
 *   6. MongoDB must be declared critical.
 *   7. At least one critical dependency must be declared.
 *   8. Every critical dependency must be ready.
 *   9. An explicit blockers array must exist.
 *  10. The blockers array must be empty.
 *
 * This verifier must not create or replace TITech's readiness authority.
 */

function validateReadinessContract(httpStatus, payloadValue) {
  const payload = responseObject(payloadValue);

  const checks = responseObject(payload.checks);

  const application = responseObject(
    checks.application
  );

  const database = responseObject(
    checks.database
  );

  const applicationReady =
    application.ready === true;

  const databaseReady =
    database.ready === true;

  const databaseCritical =
    database.critical === true;

  const blockersProvided =
    Array.isArray(payload.blockers);

  const blockers = blockersProvided
    ? payload.blockers
    : [
        'Readiness response omitted the blockers array.',
      ];

  const criticalDependencies = Object.entries(
    checks
  ).filter(
    ([, dependency]) =>
      dependency !== null &&
      typeof dependency === 'object' &&
      dependency.critical === true
  );

  const criticalDependenciesReady =
    criticalDependencies.length > 0 &&
    criticalDependencies.every(
      ([, dependency]) =>
        dependency.ready === true
    );

  const valid =
    httpStatus === 200 &&
    payload.success === true &&
    normalizeState(payload.status) === 'READY' &&
    applicationReady &&
    databaseReady &&
    databaseCritical &&
    blockersProvided &&
    blockers.length === 0 &&
    criticalDependenciesReady;

  return {
    valid,
    httpStatus,
    applicationReady,
    databaseReady,
    databaseCritical,
    criticalDependenciesReady,
    criticalDependencies: criticalDependencies.map(
      ([name, dependency]) => ({
        name,
        ready: dependency.ready === true,
      })
    ),
    blockers,
    redisReady:
      typeof checks.redis?.ready === 'boolean'
        ? checks.redis.ready
        : undefined,
    redisCritical:
      typeof checks.redis?.critical === 'boolean'
        ? checks.redis.critical
        : undefined,
    version: payload.version,
    requestId: payload.requestId,
    correlationId: payload.correlationId,
  };
}

/* ============================================================================
 * PROMETHEUS / OPENMETRICS VALIDATION
 * ============================================================================
 */

function validateMetricsExposition(body) {
  if (
    typeof body !== 'string' ||
    !body.trim()
  ) {
    return false;
  }

  const lines = body.split(/\r?\n/);

  const samplePattern =
    /^[a-zA-Z_:][a-zA-Z0-9_:]*(?:\{[^{}\n]*\})?\s+(?:[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[-+]?(?:Inf|Infinity)|NaN)(?:\s+\d+)?\s*$/;

  return lines.some((line) => {
    const trimmed = line.trim();

    if (
      !trimmed ||
      trimmed.startsWith('#')
    ) {
      return false;
    }

    return samplePattern.test(trimmed);
  });
}

/* ============================================================================
 * DEPLOYMENT VERIFIER
 * ============================================================================
 */

class DeploymentVerifier {
  constructor(config = {}) {
    const cliBaseUrl =
      config.baseUrl ||
      process.env.TITECH_API_BASE_URL ||
      DEFAULT_BASE_URL;

    this.baseUrl = normalizeBaseUrl(cliBaseUrl);

    this.baseHostname = new URL(
      this.baseUrl
    ).hostname;

    this.timeout = Math.max(
      250,
      positiveNumber(
        config.timeout ||
        process.env.TITECH_VERIFY_TIMEOUT_MS,
        DEFAULT_TIMEOUT_MS
      )
    );

    this.profile =
      config.profile ||
      process.env.TITECH_VERIFY_PROFILE ||
      PROFILE.DEPLOYMENT;

    if (!VALID_PROFILES.has(this.profile)) {
      throw new TypeError(
        `Invalid verification profile "${this.profile}". Valid profiles: ${[
          ...VALID_PROFILES,
        ].join(', ')}.`
      );
    }

    this.livenessPath =
      normalizePath(
        config.livenessPath ||
        process.env.TITECH_VERIFY_LIVENESS_PATH ||
        DEFAULT_LIVENESS_PATH
      ) || DEFAULT_LIVENESS_PATH;

    this.readinessPath =
      normalizePath(
        config.readinessPath ||
        process.env.TITECH_VERIFY_READINESS_PATH ||
        DEFAULT_READINESS_PATH
      ) || DEFAULT_READINESS_PATH;

    this.results = [];

    const configuredPaths = config.paths || {};

    this.paths = {
      authentication: normalizePath(
        configuredPaths.authentication ||
        process.env.TITECH_VERIFY_AUTH_PATH
      ),

      groups: normalizePath(
        configuredPaths.groups ||
        process.env.TITECH_VERIFY_GROUPS_PATH
      ),

      contributions: normalizePath(
        configuredPaths.contributions ||
        process.env.TITECH_VERIFY_CONTRIBUTIONS_PATH
      ),

      loans: normalizePath(
        configuredPaths.loans ||
        process.env.TITECH_VERIFY_LOANS_PATH
      ),

      payments: normalizePath(
        configuredPaths.payments ||
        process.env.TITECH_VERIFY_PAYMENTS_PATH
      ),

      chat: normalizePath(
        configuredPaths.chat ||
        process.env.TITECH_VERIFY_CHAT_PATH
      ),

      email: normalizePath(
        configuredPaths.email ||
        process.env.TITECH_VERIFY_EMAIL_HEALTH_PATH
      ),

      paymentProviders: normalizePath(
        configuredPaths.paymentProviders ||
        process.env.TITECH_VERIFY_PAYMENT_PROVIDERS_PATH
      ),

      dataConsistency: normalizePath(
        configuredPaths.dataConsistency ||
        process.env.TITECH_VERIFY_DATA_CONSISTENCY_PATH
      ),

      databaseReplication: normalizePath(
        configuredPaths.databaseReplication ||
        process.env.TITECH_VERIFY_DB_REPLICATION_PATH
      ),
    };

    this.corsOrigin =
      config.corsOrigin ||
      process.env.TITECH_VERIFY_CORS_ORIGIN ||
      DEFAULT_CORS_ORIGIN;

    this.corsOriginExplicitlyConfigured =
      Boolean(
        config.corsOrigin ||
        process.env.TITECH_VERIFY_CORS_ORIGIN
      );

    const corsUrl = new URL(this.corsOrigin);

    if (
      !['http:', 'https:'].includes(corsUrl.protocol) ||
      corsUrl.username ||
      corsUrl.password ||
      corsUrl.pathname !== '/' ||
      corsUrl.search ||
      corsUrl.hash
    ) {
      throw new TypeError(
        'TITECH_VERIFY_CORS_ORIGIN must be a valid frontend origin without a path, query or credentials.'
      );
    }

    this.diagnosticToken =
      config.diagnosticToken ||
      process.env.TITECH_VERIFY_DIAGNOSTIC_TOKEN ||
      null;

    this.maxReplicationLagMs = positiveNumber(
      process.env.TITECH_VERIFY_MAX_REPLICATION_LAG_MS,
      DEFAULT_MAX_REPLICATION_LAG_MS
    );

    const metricsDisabled =
      explicitlyDisabled(
        process.env.TITECH_METRICS_ENABLED
      ) ||
      config.metricsUrl === false;

    const metricsHost =
      process.env.TITECH_METRICS_HOST ||
      'localhost';

    const metricsPort = positiveNumber(
      process.env.METRICS_PORT,
      DEFAULT_METRICS_PORT
    );

    this.metricsUrl = metricsDisabled
      ? null
      : (
          typeof config.metricsUrl === 'string'
            ? config.metricsUrl
            : (
                process.env.TITECH_METRICS_URL ||
                `http://${metricsHost}:${metricsPort}/metrics`
              )
        );

    if (this.metricsUrl) {
      const metricsUrl = new URL(this.metricsUrl);

      if (!['http:', 'https:'].includes(metricsUrl.protocol)) {
        throw new TypeError(
          'Metrics URL must use HTTP or HTTPS.'
        );
      }

      if (metricsUrl.username || metricsUrl.password) {
        throw new TypeError(
          'Metrics credentials must not be embedded in the metrics URL.'
        );
      }

      this.metricsUrl = metricsUrl.toString();
    }

    this.requiredChecks = [
      ...(config.requiredChecks || []),
      ...parseList(
        process.env.TITECH_VERIFY_REQUIRED_CHECKS
      ),
    ];

    this.jsonOutput = config.jsonOutput === true;

    this.checkTimeouts = {
      responseWarningMs: positiveNumber(
        process.env.TITECH_VERIFY_RESPONSE_WARNING_MS,
        DEFAULT_RESPONSE_WARNING_MS
      ),

      throughputSamples: boundedInteger(
        process.env.TITECH_VERIFY_THROUGHPUT_SAMPLES,
        DEFAULT_THROUGHPUT_SAMPLES,
        1,
        MAX_THROUGHPUT_SAMPLES
      ),

      minimumRps: positiveNumber(
        process.env.TITECH_VERIFY_MIN_RPS,
        0
      ),
    };

    this.requiredProfiles = {
      [PROFILE.SMOKE]: [
        'Basic Connectivity',
        'Application Liveness',
        'Application Readiness',
        'MongoDB',
      ],

      [PROFILE.DEPLOYMENT]: [
        ...DEPLOYMENT_REQUIRED_CHECKS,
      ],

      [PROFILE.PRODUCTION_ASSURANCE]: [
        ...PRODUCTION_REQUIRED_CHECKS,
      ],
    };

    /**
     * All HTTP requests are made with:
     *
     *   - Built-in fetch.
     *   - A bounded timeout.
     *   - Manual redirect handling.
     *   - No automatic state-changing retries.
     */

  }

  /* ==========================================================================
   * HTTP CLIENT
   * ==========================================================================
   */

  buildUrl(pathOrUrl) {
    if (
      typeof pathOrUrl === 'string' &&
      /^https?:\/\//i.test(pathOrUrl)
    ) {
      return new URL(pathOrUrl);
    }

    return new URL(
      pathOrUrl,
      `${this.baseUrl}/`
    );
  }

  async request(pathOrUrl, options = {}) {
    const url = this.buildUrl(pathOrUrl);

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      this.timeout
    );

    const startedAt = Date.now();

    try {
      const response = await fetch(
        url,
        {
          method: options.method || 'GET',
          headers: {
            Accept: 'application/json',
            ...(options.headers || {}),
          },
          redirect: 'manual',
          signal: controller.signal,
        }
      );

      const elapsedMs = Date.now() - startedAt;

      const contentLength = Number(
        response.headers.get('content-length') || 0
      );

      if (
        contentLength > MAX_METRICS_RESPONSE_BYTES &&
        options.maxResponseBytes
      ) {
        throw new Error(
          'Response exceeded the configured maximum response size.'
        );
      }

      const text = await response.text();

      if (
        options.maxResponseBytes &&
        Buffer.byteLength(text, 'utf8') >
          options.maxResponseBytes
      ) {
        throw new Error(
          'Response exceeded the configured maximum response size.'
        );
      }

      const contentType =
        response.headers.get('content-type') || '';

      let data = null;

      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          data = text;
        }
      }

      return {
        status: response.status,
        ok: response.ok,
        headers: response.headers,
        contentType,
        text,
        data,
        elapsedMs,
        url: url.toString(),
      };
    } catch (error) {
      if (controller.signal.aborted) {
        throw new Error(
          `Request timed out after ${this.timeout}ms.`
        );
      }

      throw new Error(
        sanitizeError(error)
      );
    } finally {
      clearTimeout(timeout);
    }
  }

  getReadinessPayload() {
    return this.request(
      this.readinessPath
    );
  }

  getDiagnosticHeaders() {
    return this.diagnosticToken
      ? {
          Authorization: `Bearer ${this.diagnosticToken}`,
        }
      : {};
  }

  /* ==========================================================================
   * PROFILE CHECK SELECTION
   * ==========================================================================
   */

  getCheckDefinitions() {
    const allChecks = [
      {
        name: 'Basic Connectivity',
        fn: () => this.checkConnectivity(),
      },
      {
        name: 'Application Liveness',
        fn: () => this.checkLiveness(),
      },
      {
        name: 'Application Readiness',
        fn: () => this.checkReadiness(),
      },
      {
        name: 'Authentication System',
        fn: () => this.checkAuthentication(),
      },
      {
        name: 'JWT Token Validation',
        fn: () => this.checkJWT(),
      },
      {
        name: 'Groups API',
        fn: () => this.checkGroupsAPI(),
      },
      {
        name: 'Contributions API',
        fn: () => this.checkContributionsAPI(),
      },
      {
        name: 'Loans API',
        fn: () => this.checkLoansAPI(),
      },
      {
        name: 'Payments API',
        fn: () => this.checkPaymentsAPI(),
      },
      {
        name: 'Chat API',
        fn: () => this.checkChatAPI(),
      },
      {
        name: 'MongoDB',
        fn: () => this.checkDatabase(),
      },
      {
        name: 'Redis',
        fn: () => this.checkCache(),
      },
      {
        name: 'Email Service',
        fn: () => this.checkEmailService(),
      },
      {
        name: 'Payment Providers',
        fn: () => this.checkPaymentProviders(),
      },
      {
        name: 'Security Headers',
        fn: () => this.checkSecurityHeaders(),
      },
      {
        name: 'CORS Configuration',
        fn: () => this.checkCORS(),
      },
      {
        name: 'Rate Limiting',
        fn: () => this.checkRateLimiting(),
      },
      {
        name: 'Response Time',
        fn: () => this.checkResponseTime(),
      },
      {
        name: 'HTTP Throughput',
        fn: () => this.checkThroughput(),
      },
      {
        name: 'Metrics Endpoint',
        fn: () => this.checkMetrics(),
      },
      {
        name: 'Data Consistency',
        fn: () => this.checkDataConsistency(),
      },
      {
        name: 'Database Replication',
        fn: () => this.checkDatabaseReplication(),
      },
      {
        name: 'WebSocket Support',
        fn: () => this.checkWebSocket(),
      },
      {
        name: 'File Uploads',
        fn: () => this.checkFileUploads(),
      },
    ];

    if (this.profile === PROFILE.SMOKE) {
      const smokeNames = new Set([
        'Basic Connectivity',
        'Application Liveness',
        'Application Readiness',
        'MongoDB',
        'Redis',
      ]);

      return allChecks.filter(
        (check) => smokeNames.has(check.name)
      );
    }

    /**
     * Deployment and production-assurance profiles run the full suite.
     */

    return allChecks;
  }

  /* ==========================================================================
   * MAIN VERIFICATION
   * ==========================================================================
   */

  async verifyAll() {
    this.results = [];

    if (!this.jsonOutput) {
      console.log();
      console.log(
        'TITech Community Capital — Deployment Verification'
      );
      console.log(
        '=================================================='
      );
      console.log(`Target:    ${this.baseUrl}`);
      console.log(`Profile:   ${this.profile}`);
      console.log(`Liveness:  ${this.livenessPath}`);
      console.log(`Readiness: ${this.readinessPath}`);
      console.log();
    }

    const checks = this.getCheckDefinitions();

    for (const check of checks) {
      try {
        const result = await check.fn();

        this.addResult(
          check.name,
          result
        );
      } catch (error) {
        this.addResult(
          check.name,
          failed(
            sanitizeError(error)
          )
        );
      }
    }

    this.applyRequiredCheckGates();

    const summary = this.getSummary();

    if (this.jsonOutput) {
      console.log(
        JSON.stringify(
          {
            summary,
            results: this.results,
          },
          null,
          2
        )
      );
    } else {
      this.displayResults();
      this.displaySummary(summary);
    }

    return summary;
  }

  /* ==========================================================================
   * CONNECTIVITY
   * ==========================================================================
   */

  /**
   * Connectivity means an HTTP server responded.
   *
   * A 404 or 503 still demonstrates network-level reachability.
   * Application health is evaluated independently.
   */

  async checkConnectivity() {
    try {
      const response = await this.request(
        this.readinessPath
      );

      return passed(
        `HTTP server responded with status ${response.status}.`,
        {
          endpoint: this.readinessPath,
          httpStatus: response.status,
          reachable: true,
          elapsedMs: response.elapsedMs,
        }
      );
    } catch (error) {
      return failed(
        `HTTP connectivity failed: ${sanitizeError(error)}.`,
        {
          baseUrl: this.baseUrl,
          endpoint: this.readinessPath,
        }
      );
    }
  }

  /* ==========================================================================
   * APPLICATION LIVENESS
   * ==========================================================================
   */

  /**
   * Expected endpoint contract:
   *
   * GET /api/v1/live
   *
   * {
   *   "success": true,
   *   "status": "alive"
   * }
   *
   * This verifies process liveness only.
   */

  async checkLiveness() {
    try {
      const response = await this.request(
        this.livenessPath
      );

      const payload = responseObject(
        response.data
      );

      const alive =
        response.status === 200 &&
        payload.success === true &&
        normalizeState(payload.status) === 'ALIVE';

      if (!alive) {
        return failed(
          `Application liveness contract failed. HTTP ${response.status}.`,
          {
            endpoint: this.livenessPath,
            httpStatus: response.status,
            reportedStatus: payload.status,
          }
        );
      }

      return passed(
        'Application process is alive.',
        {
          endpoint: this.livenessPath,
          httpStatus: response.status,
          elapsedMs: response.elapsedMs,
        }
      );
    } catch (error) {
      return failed(
        `Liveness verification failed: ${sanitizeError(error)}.`,
        {
          endpoint: this.livenessPath,
        }
      );
    }
  }

  /* ==========================================================================
   * APPLICATION READINESS
   * ==========================================================================
   */

  async checkReadiness() {
    try {
      const response = await this.getReadinessPayload();

      const contract = validateReadinessContract(
        response.status,
        response.data
      );

      if (!contract.valid) {
        return failed(
          `Canonical application readiness contract failed. HTTP ${response.status}.`,
          {
            endpoint: this.readinessPath,
            ...contract,
          }
        );
      }

      return passed(
        'Canonical application readiness contract verified.',
        {
          endpoint: this.readinessPath,
          applicationReady: contract.applicationReady,
          databaseReady: contract.databaseReady,
          databaseCritical: contract.databaseCritical,
          criticalDependenciesReady:
            contract.criticalDependenciesReady,
          criticalDependencies:
            contract.criticalDependencies,
          redisReady: contract.redisReady,
          redisCritical: contract.redisCritical,
          blockers: contract.blockers,
          version: contract.version,
          requestId: contract.requestId,
          correlationId: contract.correlationId,
        }
      );
    } catch (error) {
      return failed(
        `Readiness verification failed: ${sanitizeError(error)}.`,
        {
          endpoint: this.readinessPath,
        }
      );
    }
  }

  /**
   * Compatibility alias.
   *
   * This remains a readiness check and does not claim to implement liveness.
   */

  async checkHealth() {
    return this.checkReadiness();
  }

  /* ==========================================================================
   * AUTHENTICATION
   * ==========================================================================
   */

  /**
   * A configured, read-only protected endpoint is required.
   *
   * HTTP 401 establishes unauthenticated rejection.
   * HTTP 403 alone does not conclusively establish authentication.
   */

  async checkAuthentication() {
    const endpoint = this.paths.authentication;

    if (!endpoint) {
      return skipped(
        'Authentication probe path is not configured.',
        {
          configuration: 'TITECH_VERIFY_AUTH_PATH',
        }
      );
    }

    try {
      const response = await this.request(
        endpoint
      );

      if (response.status === 401) {
        return passed(
          'Protected endpoint rejected an unauthenticated request.',
          {
            endpoint,
            httpStatus: response.status,
            authenticationRejectionConfirmed: true,
          }
        );
      }

      if (response.status === 403) {
        return warning(
          'Endpoint returned forbidden; authentication rejection is not conclusively established.',
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (response.status === 404) {
        return failed(
          'Configured authentication endpoint was not found.',
          {
            endpoint,
          }
        );
      }

      if (
        response.status >= 200 &&
        response.status < 300
      ) {
        return failed(
          'Configured protected endpoint accepted an unauthenticated request.',
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (response.status >= 500) {
        return failed(
          `Authentication endpoint returned HTTP ${response.status}.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      return warning(
        `Authentication probe returned HTTP ${response.status}.`,
        {
          endpoint,
          httpStatus: response.status,
        }
      );
    } catch (error) {
      return failed(
        `Authentication verification failed: ${sanitizeError(error)}.`,
        { endpoint }
      );
    }
  }

  /**
   * Invalid tokens must be rejected with HTTP 401.
   *
   * HTTP 403 is inconclusive because it may represent authorization policy.
   */

  async checkJWT() {
    const endpoint = this.paths.authentication;

    if (!endpoint) {
      return skipped(
        'JWT verification requires a configured protected endpoint.',
        {
          configuration: 'TITECH_VERIFY_AUTH_PATH',
        }
      );
    }

    try {
      const response = await this.request(
        endpoint,
        {
          headers: {
            Authorization: 'Bearer invalid-token',
          },
        }
      );

      if (response.status === 401) {
        return passed(
          'Invalid JWT was rejected with HTTP 401.',
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (response.status === 403) {
        return warning(
          'Invalid-token probe returned HTTP 403; JWT rejection is not conclusively established.',
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (response.status === 404) {
        return failed(
          'Configured JWT verification endpoint was not found.',
          { endpoint }
        );
      }

      if (
        response.status >= 200 &&
        response.status < 300
      ) {
        return failed(
          'Protected endpoint accepted an invalid JWT.',
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (response.status >= 500) {
        return failed(
          `JWT verification endpoint returned HTTP ${response.status}.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      return warning(
        `JWT verification returned HTTP ${response.status}.`,
        {
          endpoint,
          httpStatus: response.status,
        }
      );
    } catch (error) {
      return failed(
        `JWT verification failed: ${sanitizeError(error)}.`,
        { endpoint }
      );
    }
  }

  /* ==========================================================================
   * REGISTERED API RESPONSIVENESS
   * ==========================================================================
   */

  /**
   * Only explicitly configured routes are probed.
   *
   * A successful response proves route responsiveness, not complete business
   * functionality.
   *
   * HTTP 401/403 is reported as WARNING because an authentication middleware
   * may reject unknown routes before route registration can be established.
   *
   * A dedicated valid-token route-contract test is still needed to establish
   * actual route registration and authorization behaviour.
   */

  async checkConfiguredApi(name, endpoint) {
    if (!endpoint) {
      return skipped(
        `${name} probe path is not configured.`
      );
    }

    try {
      const response = await this.request(
        endpoint,
        {
          headers: {
            Authorization: 'Bearer invalid-token',
          },
        }
      );

      if (
        response.status >= 200 &&
        response.status < 300
      ) {
        return passed(
          `${name} endpoint responded with HTTP ${response.status}.`,
          {
            endpoint,
            httpStatus: response.status,
            routeResponding: true,
            businessOperationTested: false,
            authorizationCorrectnessTested: false,
          }
        );
      }

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        return warning(
          `${name} returned HTTP ${response.status}; route registration is not independently established.`,
          {
            endpoint,
            httpStatus: response.status,
            authenticationOrAuthorizationResponse: true,
          }
        );
      }

      if (response.status === 404) {
        return failed(
          `${name} endpoint was not found.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (response.status === 405) {
        return warning(
          `${name} endpoint does not support this GET probe.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (response.status >= 500) {
        return failed(
          `${name} returned HTTP ${response.status}.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      return warning(
        `${name} returned HTTP ${response.status}.`,
        {
          endpoint,
          httpStatus: response.status,
        }
      );
    } catch (error) {
      return failed(
        `${name} probe failed: ${sanitizeError(error)}.`,
        { endpoint }
      );
    }
  }

  async checkGroupsAPI() {
    return this.checkConfiguredApi(
      'Groups API',
      this.paths.groups
    );
  }

  async checkContributionsAPI() {
    return this.checkConfiguredApi(
      'Contributions API',
      this.paths.contributions
    );
  }

  async checkLoansAPI() {
    return this.checkConfiguredApi(
      'Loans API',
      this.paths.loans
    );
  }

  async checkPaymentsAPI() {
    return this.checkConfiguredApi(
      'Payments API',
      this.paths.payments
    );
  }

  async checkChatAPI() {
    return this.checkConfiguredApi(
      'Chat API',
      this.paths.chat
    );
  }

  /* ==========================================================================
   * MONGODB
   * ==========================================================================
   */

  /**
   * MongoDB must explicitly appear as a critical readiness dependency.
   *
   * Its status is checked independently even if another dependency causes
   * the overall readiness endpoint to return HTTP 503.
   */

  async checkDatabase() {
    try {
      const response = await this.getReadinessPayload();

      const payload = responseObject(
        response.data
      );

      const database = responseObject(
        payload.checks?.database
      );

      if (typeof database.ready !== 'boolean') {
        return failed(
          'Readiness response does not expose a valid MongoDB readiness result.',
          {
            httpStatus: response.status,
          }
        );
      }

      if (database.critical !== true) {
        return failed(
          'MongoDB is not declared as a critical readiness dependency.',
          {
            ready: database.ready,
            critical: database.critical,
          }
        );
      }

      if (!database.ready) {
        return failed(
          'MongoDB is not ready.',
          {
            ready: false,
            critical: true,
            httpStatus: response.status,
          }
        );
      }

      return passed(
        'MongoDB readiness is explicitly confirmed.',
        {
          ready: true,
          critical: true,
          httpStatus: response.status,
        }
      );
    } catch (error) {
      return failed(
        `MongoDB verification failed: ${sanitizeError(error)}.`
      );
    }
  }

  /* ==========================================================================
   * REDIS
   * ==========================================================================
   */

  /**
   * Redis is evaluated independently.
   *
   * A non-critical unavailable Redis dependency is a WARNING.
   * A critical unavailable Redis dependency is a FAILURE.
   * Unknown criticality is not silently treated as non-critical.
   */

  async checkCache() {
    try {
      const response = await this.getReadinessPayload();

      const payload = responseObject(
        response.data
      );

      const redis = responseObject(
        payload.checks?.redis
      );

      if (typeof redis.ready !== 'boolean') {
        return warning(
          'Readiness response does not expose a Redis readiness result.',
          {
            httpStatus: response.status,
          }
        );
      }

      if (redis.ready) {
        return passed(
          'Redis readiness is explicitly confirmed.',
          {
            ready: true,
            critical: redis.critical,
          }
        );
      }

      if (redis.critical === false) {
        return warning(
          'Redis is unavailable, but the readiness contract explicitly identifies it as non-critical.',
          {
            ready: false,
            critical: false,
            httpStatus: response.status,
          }
        );
      }

      return failed(
        'Redis is unavailable and its non-critical status has not been established.',
        {
          ready: false,
          critical: redis.critical,
          httpStatus: response.status,
        }
      );
    } catch (error) {
      return failed(
        `Redis verification failed: ${sanitizeError(error)}.`
      );
    }
  }

  /* ==========================================================================
   * STRICT READ-ONLY INTEGRATION HEALTH
   * ==========================================================================
   */

  /**
   * A successful provider health response must expose an explicit positive
   * operational signal.
   *
   * HTTP 200 alone is insufficient.
   *
   * Negative signals take precedence over positive signals.
   * Contradictory health signals therefore cannot produce PASS.
   */

  async checkConfiguredHealthEndpoint(name, endpoint) {
    if (!endpoint) {
      return skipped(
        `${name} health endpoint is not configured.`
      );
    }

    try {
      const response = await this.request(
        endpoint,
        {
          headers: this.getDiagnosticHeaders(),
        }
      );

      const payload = responseObject(
        response.data
      );

      if (response.status === 404) {
        return failed(
          `${name} health endpoint was not found.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        return warning(
          `${name} health endpoint requires authentication; provider health is not established.`,
          {
            endpoint,
            httpStatus: response.status,
            note: 'Configure a read-only diagnostic token where appropriate.',
          }
        );
      }

      if (response.status !== 200) {
        if (response.status >= 500) {
          return failed(
            `${name} health endpoint returned HTTP ${response.status}.`,
            {
              endpoint,
              httpStatus: response.status,
            }
          );
        }

        return warning(
          `${name} health endpoint returned HTTP ${response.status}.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (payload.success === false) {
        return failed(
          `${name} explicitly reported failure.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      const healthStatus = normalizeState(
        payload.status
      );

      const explicitNegative =
        payload.healthy === false ||
        payload.ready === false ||
        UNHEALTHY_STATES.has(healthStatus);

      const explicitPositive =
        payload.healthy === true ||
        payload.ready === true ||
        HEALTHY_STATES.has(healthStatus);

      if (explicitNegative) {
        return failed(
          `${name} explicitly reports an unhealthy state.`,
          {
            endpoint,
            status: healthStatus,
            healthy: payload.healthy,
            ready: payload.ready,
          }
        );
      }

      if (DEGRADED_STATES.has(healthStatus)) {
        return warning(
          `${name} reports a degraded state.`,
          {
            endpoint,
            status: healthStatus,
          }
        );
      }

      if (explicitPositive) {
        return passed(
          `${name} explicitly reports a healthy state.`,
          {
            endpoint,
            status: healthStatus || undefined,
            healthy: payload.healthy,
            ready: payload.ready,
          }
        );
      }

      return warning(
        `${name} returned HTTP 200 without a recognized health signal.`,
        {
          endpoint,
          note: 'A successful HTTP response is not sufficient proof of provider health.',
        }
      );
    } catch (error) {
      return failed(
        `${name} health verification failed: ${sanitizeError(error)}.`,
        { endpoint }
      );
    }
  }

  async checkEmailService() {
    if (
      explicitlyDisabled(
        process.env.TITECH_EMAIL_ENABLED
      ) ||
      explicitlyDisabled(
        process.env.EMAIL_ENABLED
      )
    ) {
      return skipped(
        'Email integration is explicitly disabled in this environment.',
        {
          note: 'No email was sent.',
        }
      );
    }

    if (!this.paths.email) {
      return skipped(
        'No read-only email health endpoint is configured.',
        {
          configuration: 'TITECH_VERIFY_EMAIL_HEALTH_PATH',
          note: 'No email will be sent during verification.',
        }
      );
    }

    return this.checkConfiguredHealthEndpoint(
      'Email service',
      this.paths.email
    );
  }

  async checkPaymentProviders() {
    if (
      explicitlyDisabled(
        process.env.TITECH_PAYMENT_PROVIDERS_ENABLED
      )
    ) {
      return skipped(
        'Payment-provider integration is explicitly disabled.',
        {
          note: 'No payment transaction was initiated.',
        }
      );
    }

    if (!this.paths.paymentProviders) {
      return skipped(
        'No read-only payment-provider health endpoint is configured.',
        {
          configuration: 'TITECH_VERIFY_PAYMENT_PROVIDERS_PATH',
          note: 'No real payment transaction will be initiated.',
        }
      );
    }

    return this.checkConfiguredHealthEndpoint(
      'Payment providers',
      this.paths.paymentProviders
    );
  }

  /* ==========================================================================
   * SECURITY HEADERS
   * ==========================================================================
   */

  async checkSecurityHeaders() {
    try {
      const response = await this.request(
        this.readinessPath
      );

      const headers = response.headers;

      const contentTypeOptions =
        String(
          headers.get('x-content-type-options') || ''
        ).trim().toLowerCase();

      const frameOptions =
        String(
          headers.get('x-frame-options') || ''
        ).trim().toUpperCase();

      const contentSecurityPolicy =
        String(
          headers.get('content-security-policy') || ''
        );

      const referrerPolicy =
        String(
          headers.get('referrer-policy') || ''
        );

      const permissionsPolicy =
        String(
          headers.get('permissions-policy') || ''
        );

      const strictTransportSecurity =
        String(
          headers.get('strict-transport-security') || ''
        );

      const hasFrameAncestors =
        /(?:^|;)\s*frame-ancestors\s+/i.test(
          contentSecurityPolicy
        );

      const frameProtectionPresent =
        hasFrameAncestors ||
        ['DENY', 'SAMEORIGIN'].includes(frameOptions);

      const criticalProblems = [];

      if (contentTypeOptions !== 'nosniff') {
        criticalProblems.push(
          'X-Content-Type-Options must be nosniff.'
        );
      }

      if (!frameProtectionPresent) {
        criticalProblems.push(
          'CSP frame-ancestors or a restrictive X-Frame-Options header is required.'
        );
      }

      if (criticalProblems.length > 0) {
        return failed(
          'Required HTTP security headers are missing or invalid.',
          {
            problems: criticalProblems,
            contentTypeOptions,
            frameOptions,
            contentSecurityPolicyPresent:
              Boolean(contentSecurityPolicy),
          }
        );
      }

      const additionalProblems = [];

      if (!referrerPolicy) {
        additionalProblems.push(
          'Referrer-Policy is missing.'
        );
      }

      if (!permissionsPolicy) {
        additionalProblems.push(
          'Permissions-Policy is missing.'
        );
      }

      if (
        this.baseUrl.startsWith('https://')
      ) {
        const hstsMatch =
          strictTransportSecurity.match(
            /max-age=(\d+)/i
          );

        if (
          !hstsMatch ||
          Number(hstsMatch[1]) <= 0
        ) {
          additionalProblems.push(
            'HTTPS deployment must return a valid Strict-Transport-Security max-age.'
          );
        }
      }

      if (additionalProblems.length > 0) {
        return warning(
          'Core security headers are present, but additional security controls require review.',
          {
            problems: additionalProblems,
            contentTypeOptions,
            frameOptions,
            contentSecurityPolicyPresent:
              Boolean(contentSecurityPolicy),
            referrerPolicyPresent:
              Boolean(referrerPolicy),
            permissionsPolicyPresent:
              Boolean(permissionsPolicy),
            hstsPresent:
              Boolean(strictTransportSecurity),
          }
        );
      }

      return passed(
        'Required security response headers were verified.',
        {
          contentTypeOptions,
          frameProtection:
            hasFrameAncestors
              ? 'CSP frame-ancestors'
              : frameOptions,
          contentSecurityPolicyPresent:
            Boolean(contentSecurityPolicy),
          referrerPolicyPresent: true,
          permissionsPolicyPresent: true,
          hstsPresent:
            Boolean(strictTransportSecurity),
        }
      );
    } catch (error) {
      return failed(
        `Security-header verification failed: ${sanitizeError(error)}.`
      );
    }
  }

  /* ==========================================================================
   * CORS
   * ==========================================================================
   */

  /**
   * Validate credentialed CORS.
   *
   * Requirements:
   *
   *   - HTTP 2xx preflight response.
   *   - Exact configured origin.
   *   - No wildcard origin.
   *   - Access-Control-Allow-Credentials: true.
   *   - GET in permitted methods.
   *   - Authorization and Content-Type in permitted headers.
   *
   * The test issues OPTIONS only. It does not mutate application data.
   */

  async checkCORS() {
    try {
      if (
        !this.corsOriginExplicitlyConfigured &&
        !isLocalHostname(this.baseHostname)
      ) {
        return warning(
          'A remote deployment was tested without an explicitly configured frontend CORS origin.',
          {
            defaultOrigin: this.corsOrigin,
            configuration: 'TITECH_VERIFY_CORS_ORIGIN',
          }
        );
      }

      const response = await this.request(
        this.readinessPath,
        {
          method: 'OPTIONS',
          headers: {
            Origin: this.corsOrigin,
            'Access-Control-Request-Method': 'GET',
            'Access-Control-Request-Headers':
              'authorization,content-type',
          },
        }
      );

      const headers = response.headers;

      const allowOrigin =
        headers.get('access-control-allow-origin');

      const allowCredentials =
        String(
          headers.get('access-control-allow-credentials') || ''
        ).trim().toLowerCase();

      const allowMethods =
        headers.get('access-control-allow-methods');

      const allowHeaders =
        headers.get('access-control-allow-headers');

      if (
        response.status < 200 ||
        response.status >= 300
      ) {
        return failed(
          `CORS preflight returned HTTP ${response.status}.`,
          {
            endpoint: this.readinessPath,
            httpStatus: response.status,
          }
        );
      }

      if (!allowOrigin) {
        return failed(
          'CORS preflight did not return Access-Control-Allow-Origin.'
        );
      }

      if (allowOrigin === '*') {
        return failed(
          'Wildcard origins are not accepted for TITech credentialed access.',
          { allowOrigin }
        );
      }

      if (allowOrigin !== this.corsOrigin) {
        return failed(
          'CORS returned an origin different from the configured frontend origin.',
          {
            expectedOrigin: this.corsOrigin,
            actualOrigin: allowOrigin,
          }
        );
      }

      if (allowCredentials !== 'true') {
        return failed(
          'CORS does not permit credentialed requests.',
          {
            allowOrigin,
            allowCredentials,
          }
        );
      }

      if (!includesToken(allowMethods, 'GET')) {
        return failed(
          'CORS does not explicitly permit GET.',
          {
            allowMethods,
          }
        );
      }

      if (
        !includesToken(allowHeaders, 'authorization') ||
        !includesToken(allowHeaders, 'content-type')
      ) {
        return failed(
          'CORS does not explicitly permit Authorization and Content-Type headers.',
          {
            allowHeaders,
          }
        );
      }

      return passed(
        'Credentialed CORS preflight matches the configured frontend origin and required request contract.',
        {
          allowOrigin,
          allowCredentials,
          allowMethods,
          allowHeaders,
          httpStatus: response.status,
        }
      );
    } catch (error) {
      return failed(
        `CORS verification failed: ${sanitizeError(error)}.`
      );
    }
  }

  /* ==========================================================================
   * RATE LIMITING
   * ==========================================================================
   */

  /**
   * This is a passive header inspection.
   *
   * It deliberately does not generate request bursts or exhaust limits.
   *
   * Header visibility is NOT proof of enforcement.
   */

  async checkRateLimiting() {
    try {
      const response = await this.request(
        this.readinessPath
      );

      const headers = response.headers;

      const candidates = [
        'ratelimit-limit',
        'ratelimit-policy',
        'ratelimit-remaining',
        'x-ratelimit-limit',
        'x-ratelimit-remaining',
        'x-rate-limit-limit',
        'retry-after',
      ];

      const detectedHeaders = candidates.filter(
        (header) => headers.has(header)
      );

      if (detectedHeaders.length > 0) {
        return warning(
          'Rate-limit headers were observed; actual enforcement remains unverified.',
          {
            detectedHeaders,
            enforcementVerified: false,
            note: 'A controlled rate-limit integration test is required.',
          }
        );
      }

      return warning(
        'Rate limiting could not be confirmed from response headers.',
        {
          endpoint: this.readinessPath,
          note: 'No rate-limit exhaustion test was attempted.',
        }
      );
    } catch (error) {
      return failed(
        `Rate-limit header inspection failed: ${sanitizeError(error)}.`
      );
    }
  }

  /* ==========================================================================
   * RESPONSE TIME
   * ==========================================================================
   */

  async checkResponseTime() {
    try {
      const response = await this.getReadinessPayload();

      const contract = validateReadinessContract(
        response.status,
        response.data
      );

      if (!contract.valid) {
        return failed(
          'Response-time measurement did not receive a valid canonical readiness response.',
          {
            httpStatus: response.status,
            elapsedMs: response.elapsedMs,
          }
        );
      }

      const elapsed = response.elapsedMs;

      if (
        elapsed >
        this.checkTimeouts.responseWarningMs
      ) {
        return warning(
          `Readiness response took ${elapsed}ms, exceeding the configured warning threshold.`,
          {
            elapsedMs: elapsed,
            warningThresholdMs:
              this.checkTimeouts.responseWarningMs,
          }
        );
      }

      return passed(
        `Canonical readiness response completed in ${elapsed}ms.`,
        {
          elapsedMs: elapsed,
          warningThresholdMs:
            this.checkTimeouts.responseWarningMs,
        }
      );
    } catch (error) {
      return failed(
        `Response-time verification failed: ${sanitizeError(error)}.`
      );
    }
  }

  /* ==========================================================================
   * SEQUENTIAL HTTP THROUGHPUT SMOKE TEST
   * ==========================================================================
   */

  /**
   * Sequential readiness requests only.
   *
   * This is not a concurrent benchmark, stress test, or production capacity
   * certification.
   */

  async checkThroughput() {
    try {
      const iterations =
        this.checkTimeouts.throughputSamples;

      const startedAt = Date.now();

      for (
        let index = 0;
        index < iterations;
        index += 1
      ) {
        const response = await this.getReadinessPayload();

        const contract = validateReadinessContract(
          response.status,
          response.data
        );

        if (!contract.valid) {
          return failed(
            `Throughput sample ${index + 1} did not satisfy canonical readiness.`,
            {
              sample: index + 1,
              httpStatus: response.status,
            }
          );
        }
      }

      const elapsedMs = Math.max(
        1,
        Date.now() - startedAt
      );

      const requestsPerSecond =
        (iterations * 1000) / elapsedMs;

      const details = {
        requests: iterations,
        elapsedMs,
        requestsPerSecond: Number(
          requestsPerSecond.toFixed(2)
        ),
        benchmark:
          'Sequential readiness smoke test; not a load test.',
      };

      if (
        this.checkTimeouts.minimumRps > 0 &&
        requestsPerSecond <
          this.checkTimeouts.minimumRps
      ) {
        return warning(
          `Measured throughput ${requestsPerSecond.toFixed(2)} requests/sec is below the configured threshold.`,
          {
            ...details,
            configuredMinimumRps:
              this.checkTimeouts.minimumRps,
          }
        );
      }

      return passed(
        `Completed ${iterations} sequential readiness requests at ${requestsPerSecond.toFixed(2)} requests/sec.`,
        details
      );
    } catch (error) {
      return failed(
        `Throughput verification failed: ${sanitizeError(error)}.`
      );
    }
  }

  /* ==========================================================================
   * PROMETHEUS / OPENMETRICS
   * ==========================================================================
   */

  async checkMetrics() {
    if (!this.metricsUrl) {
      return skipped(
        'Metrics endpoint is explicitly disabled or not configured.'
      );
    }

    try {
      const response = await this.request(
        this.metricsUrl,
        {
          maxResponseBytes: MAX_METRICS_RESPONSE_BYTES,
          headers: {
            Accept:
              'text/plain, application/openmetrics-text',
          },
        }
      );

      if (response.status !== 200) {
        return warning(
          `Metrics endpoint returned HTTP ${response.status}.`,
          {
            metricsUrl: this.metricsUrl,
          }
        );
      }

      const body = response.text || '';

      if (!body.trim()) {
        return warning(
          'Metrics endpoint returned an empty payload.',
          {
            metricsUrl: this.metricsUrl,
          }
        );
      }

      if (
        response.contentType.toLowerCase()
          .includes('text/html')
      ) {
        return warning(
          'Metrics endpoint returned HTML instead of a metrics exposition.',
          {
            metricsUrl: this.metricsUrl,
            contentType: response.contentType,
          }
        );
      }

      const validMetrics =
        validateMetricsExposition(body);

      if (!validMetrics) {
        return warning(
          'Metrics endpoint returned content without a recognizable Prometheus/OpenMetrics sample.',
          {
            metricsUrl: this.metricsUrl,
            contentType: response.contentType,
            responseSize: Buffer.byteLength(
              body,
              'utf8'
            ),
          }
        );
      }

      return passed(
        'Prometheus/OpenMetrics exposition contains at least one valid metric sample.',
        {
          metricsUrl: this.metricsUrl,
          contentType: response.contentType,
          responseSize: Buffer.byteLength(
            body,
            'utf8'
          ),
          expositionValidated: true,
        }
      );
    } catch (error) {
      return warning(
        `Metrics verification could not be completed: ${sanitizeError(error)}.`,
        {
          metricsUrl: this.metricsUrl,
        }
      );
    }
  }

  /* ==========================================================================
   * FINANCIAL AND DATA CONSISTENCY
   * ==========================================================================
   */

  /**
   * Dedicated read-only diagnostic contract.
   *
   * Expected response:
   *
   * {
   *   "success": true,
   *   "status": "consistent",
   *   "checks": {
   *     "ledgerBalanced": true,
   *     "financialTransactionIntegrity": true,
   *     "settlementReconciliation": true,
   *     "tenantIsolation": true,
   *     "periodCloseIntegrity": true
   *   }
   * }
   *
   * The endpoint must perform actual diagnostics.
   *
   * A generic HTTP 200 or endpoint existence is not sufficient.
   *
   * The endpoint must be read-only.
   */

  async checkDataConsistency() {
    const endpoint = this.paths.dataConsistency;

    if (!endpoint) {
      return skipped(
        'No dedicated financial/data-consistency diagnostic endpoint is configured.',
        {
          configuration:
            'TITECH_VERIFY_DATA_CONSISTENCY_PATH',
          requiredEvidence: [
            'Double-entry ledger balance',
            'Financial transaction integrity',
            'Settlement reconciliation',
            'Tenant isolation',
            'Period-close integrity',
          ],
        }
      );
    }

    try {
      const response = await this.request(
        endpoint,
        {
          headers: this.getDiagnosticHeaders(),
        }
      );

      const payload = responseObject(
        response.data
      );

      if (response.status === 401 || response.status === 403) {
        return warning(
          'Data-consistency diagnostic requires authorization; evidence has not been verified.',
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (
        response.status !== 200 ||
        payload.success !== true
      ) {
        return failed(
          `Data-consistency diagnostic did not return a successful contract. HTTP ${response.status}.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      const checks = responseObject(
        payload.checks
      );

      const requiredEvidence = [
        'ledgerBalanced',
        'financialTransactionIntegrity',
        'settlementReconciliation',
        'tenantIsolation',
        'periodCloseIntegrity',
      ];

      const missing = requiredEvidence.filter(
        (name) =>
          typeof checks[name] !== 'boolean'
      );

      const failedChecks = requiredEvidence.filter(
        (name) =>
          checks[name] === false
      );

      if (missing.length > 0) {
        return blocked(
          'Data-consistency diagnostic omitted required evidence.',
          {
            endpoint,
            missingEvidence: missing,
            requiredEvidence,
          }
        );
      }

      if (failedChecks.length > 0) {
        return failed(
          'Financial/data consistency diagnostics detected failed controls.',
          {
            endpoint,
            failedChecks,
          }
        );
      }

      const validState = [
        'CONSISTENT',
        'HEALTHY',
        'PASSED',
        'READY',
      ].includes(
        normalizeState(payload.status)
      );

      if (!validState) {
        return warning(
          'All required diagnostic fields are true, but the diagnostic status is not recognized.',
          {
            endpoint,
            status: payload.status,
          }
        );
      }

      return passed(
        'All required financial/data consistency diagnostic fields explicitly passed.',
        {
          endpoint,
          verifiedEvidence: requiredEvidence,
          diagnosticStatus: payload.status,
          diagnosticId:
            payload.diagnosticId,
        }
      );
    } catch (error) {
      return failed(
        `Data-consistency diagnostic failed: ${sanitizeError(error)}.`,
        { endpoint }
      );
    }
  }

  /* ==========================================================================
   * DATABASE REPLICATION
   * ==========================================================================
   */

  /**
   * Dedicated read-only MongoDB topology diagnostic contract.
   *
   * Expected response:
   *
   * {
   *   "success": true,
   *   "status": "healthy",
   *   "topology": {
   *     "replicaSet": true,
   *     "members": 3
   *   },
   *   "replication": {
   *     "healthy": true,
   *     "lagMs": 20,
   *     "failoverReady": true
   *   }
   * }
   *
   * These fields must reflect actual MongoDB topology diagnostics.
   *
   * A successful database connection alone is insufficient.
   */

  async checkDatabaseReplication() {
    const endpoint = this.paths.databaseReplication;

    if (!endpoint) {
      return skipped(
        'No MongoDB replication diagnostic endpoint is configured.',
        {
          configuration:
            'TITECH_VERIFY_DB_REPLICATION_PATH',
          requiredEvidence: [
            'Replica-set topology',
            'Replica-set member count',
            'Replication health',
            'Replication lag',
            'Failover readiness',
          ],
        }
      );
    }

    try {
      const response = await this.request(
        endpoint,
        {
          headers: this.getDiagnosticHeaders(),
        }
      );

      const payload = responseObject(
        response.data
      );

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        return warning(
          'Database replication diagnostic requires authorization.',
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      if (
        response.status !== 200 ||
        payload.success !== true
      ) {
        return failed(
          `Database replication diagnostic returned HTTP ${response.status}.`,
          {
            endpoint,
            httpStatus: response.status,
          }
        );
      }

      const topology = responseObject(
        payload.topology
      );

      const replication = responseObject(
        payload.replication
      );

      const topologyValid =
        topology.replicaSet === true &&
        Number.isInteger(topology.members) &&
        topology.members > 0;

      const replicationFieldsValid =
        replication.healthy === true &&
        Number.isFinite(replication.lagMs) &&
        replication.lagMs >= 0 &&
        replication.failoverReady === true;

      if (!topologyValid) {
        return blocked(
          'MongoDB replica-set topology evidence is incomplete or invalid.',
          {
            endpoint,
            topology,
          }
        );
      }

      if (!replicationFieldsValid) {
        return failed(
          'MongoDB replication health, lag or failover readiness failed verification.',
          {
            endpoint,
            replication,
          }
        );
      }

      if (
        replication.lagMs >
        this.maxReplicationLagMs
      ) {
        return failed(
          'MongoDB replication lag exceeds the configured maximum.',
          {
            endpoint,
            lagMs: replication.lagMs,
            maximumAllowedLagMs:
              this.maxReplicationLagMs,
          }
        );
      }

      if (
        !['HEALTHY', 'READY'].includes(
          normalizeState(payload.status)
        )
      ) {
        return warning(
          'MongoDB topology evidence is present, but its overall status is not recognized.',
          {
            endpoint,
            status: payload.status,
          }
        );
      }

      return passed(
        'MongoDB replica-set topology, replication health and failover evidence were verified.',
        {
          endpoint,
          replicaSet: topology.replicaSet,
          members: topology.members,
          replicationHealthy: replication.healthy,
          replicationLagMs: replication.lagMs,
          failoverReady: replication.failoverReady,
          maximumAllowedLagMs:
            this.maxReplicationLagMs,
        }
      );
    } catch (error) {
      return failed(
        `Database replication verification failed: ${sanitizeError(error)}.`,
        { endpoint }
      );
    }
  }

  /* ==========================================================================
   * WEBSOCKET AND FILE-UPLOAD EVIDENCE
   * ==========================================================================
   */

  /**
   * HTTP readiness does not prove:
   *
   *   - WebSocket handshake.
   *   - Socket authentication.
   *   - Refresh-token rotation behaviour.
   *   - Socket.IO room and tenant isolation.
   *   - Redis adapter behaviour.
   *   - Multi-instance delivery.
   *
   * A dedicated authenticated WebSocket/Socket.IO integration suite is
   * required. This verifier deliberately does not claim success.
   */

  async checkWebSocket() {
    return skipped(
      'WebSocket and Socket.IO functionality requires a dedicated authenticated integration test.',
      {
        requiredEvidence: [
          'Actual WebSocket handshake',
          'Authenticated socket connection',
          'Tenant-isolated room behaviour',
          'Refresh-token rotation behaviour',
          'Redis-backed multi-instance delivery',
          'Reconnect and disconnect handling',
        ],
        note: 'No WebSocket connection was initiated by this HTTP verifier.',
      }
    );
  }

  /**
   * File upload readiness requires a controlled fixture, multipart request,
   * storage verification and cleanup.
   *
   * This script deliberately avoids mutations and does not upload files.
   */

  async checkFileUploads() {
    return skipped(
      'File-upload functionality requires a dedicated multipart integration test with an approved fixture and cleanup.',
      {
        requiredEvidence: [
          'Multipart endpoint registration',
          'File type and size validation',
          'Storage write verification',
          'Access-control verification',
          'Malware/security scanning where applicable',
          'Test fixture cleanup',
        ],
        note: 'No upload or storage mutation was initiated.',
      }
    );
  }

  /* ==========================================================================
   * REQUIRED CHECK GATES
   * ==========================================================================
   */

  getRequiredCheckNames() {
    const configured = [
      ...this.requiredProfiles[this.profile],
      ...this.requiredChecks,
    ];

    return [
      ...new Set(configured),
    ];
  }

  applyRequiredCheckGates() {
    const requiredNames =
      this.getRequiredCheckNames();

    const knownNames = new Set(
      this.getCheckDefinitions().map(
        (check) => check.name
      )
    );

    for (const name of requiredNames) {
      if (!knownNames.has(name)) {
        this.addResult(
          `Unknown required check: ${name}`,
          blocked(
            'Required check name is not recognized by this verifier.',
            {
              requiredCheck: name,
            }
          )
        );

        continue;
      }

      const result = this.results.find(
        (item) => item.name === name
      );

      if (!result) {
        this.addResult(
          `${name} — required evidence`,
          blocked(
            'Mandatory verification was not executed.',
            {
              requiredCheck: name,
            }
          )
        );

        continue;
      }

      if (result.status === STATUS.SKIPPED) {
        this.addResult(
          `${name} — required evidence`,
          blocked(
            'Mandatory verification was skipped. Configure the required endpoint or provide a dedicated integration test.',
            {
              requiredCheck: name,
              originalStatus: result.status,
              originalMessage: result.message,
            }
          )
        );

        continue;
      }

      if (result.status === STATUS.WARNING) {
        this.addResult(
          `${name} — required evidence`,
          blocked(
            'Mandatory verification produced only a warning, not sufficient evidence.',
            {
              requiredCheck: name,
              originalStatus: result.status,
              originalMessage: result.message,
            }
          )
        );
      }
    }
  }

  /* ==========================================================================
   * RESULT MANAGEMENT
   * ==========================================================================
   */

  addResult(name, result) {
    const normalized =
      result &&
      VALID_STATUSES.has(result.status)
        ? result
        : failed(
            'Verification returned an invalid result.'
          );

    this.results.push({
      ...normalized,
      name,
      timestamp: new Date().toISOString(),
    });
  }

  /* ==========================================================================
   * SUMMARY CALCULATION
   * ==========================================================================
   */

  getSummary() {
    const total = this.results.length;

    const countStatus = (status) =>
      this.results.filter(
        (result) => result.status === status
      ).length;

    const passedCount = countStatus(
      STATUS.PASSED
    );

    const warningCount = countStatus(
      STATUS.WARNING
    );

    const failedCount = countStatus(
      STATUS.FAILED
    );

    const skippedCount = countStatus(
      STATUS.SKIPPED
    );

    const blockedCount = countStatus(
      STATUS.BLOCKED
    );

    const requiredNames =
      this.getRequiredCheckNames();

    const requiredChecksPassed =
      requiredNames.every(
        (name) =>
          this.results.some(
            (result) =>
              result.name === name &&
              result.status === STATUS.PASSED
          )
      );

    const success =
      failedCount === 0 &&
      blockedCount === 0 &&
      requiredChecksPassed;

    let outcome = 'FAILED';

    if (success) {
      outcome =
        warningCount > 0 || skippedCount > 0
          ? 'PASSED_WITH_WARNINGS'
          : 'PASSED';
    } else if (
      failedCount === 0 &&
      blockedCount > 0
    ) {
      outcome = 'BLOCKED';
    }

    const productionApprovalGranted = false;

    return {
      profile: this.profile,
      target: this.baseUrl,
      total,
      passed: passedCount,
      warning: warningCount,
      failed: failedCount,
      skipped: skippedCount,
      blocked: blockedCount,
      requiredChecks: requiredNames,
      requiredChecksPassed,
      outcome,
      success,
      productionApprovalGranted,
      productionApprovalStatus:
        'NOT_GRANTED_BY_DEPLOYMENT_VERIFIER',
      note:
        'A successful verification result does not grant production, financial, regulatory or security approval.',
    };
  }

  /* ==========================================================================
   * CONSOLE PRESENTATION
   * ==========================================================================
   */

  color(code, value) {
    if (!process.stdout.isTTY) {
      return String(value);
    }

    return `\u001b[${code}m${value}\u001b[0m`;
  }

  statusColor(status, value) {
    const colors = {
      [STATUS.PASSED]: '32',
      [STATUS.WARNING]: '33',
      [STATUS.FAILED]: '31',
      [STATUS.SKIPPED]: '90',
      [STATUS.BLOCKED]: '35',
    };

    return this.color(
      colors[status] || '37',
      value
    );
  }

  displayResults() {
    const nameWidth = 32;
    const statusWidth = 12;

    const separator =
      `${'-'.repeat(nameWidth)}+` +
      `${'-'.repeat(statusWidth)}+` +
      `${'-'.repeat(68)}`;

    console.log(
      this.color(
        '36',
        'VERIFICATION RESULTS'
      )
    );

    console.log(separator);

    console.log(
      `${'Verification'.padEnd(nameWidth)}|` +
      `${'Status'.padEnd(statusWidth)}|` +
      'Result'
    );

    console.log(separator);

    for (const result of this.results) {
      const name = String(result.name)
        .replace(/\s+/g, ' ')
        .slice(0, nameWidth - 1);

      const status = result.status
        .toUpperCase();

      const message = String(result.message)
        .replace(/\s+/g, ' ')
        .slice(0, 110);

      console.log(
        `${name.padEnd(nameWidth)}|` +
        `${this.statusColor(
          result.status,
          status.padEnd(statusWidth)
        )}|` +
        message
      );
    }

    console.log(separator);
    console.log();
  }

  displaySummary(summary) {
    console.log(
      this.color(
        '1',
        'DEPLOYMENT VERIFICATION SUMMARY'
      )
    );

    console.log(
      `  Profile:  ${summary.profile}`
    );

    console.log(
      `  Passed:   ${this.statusColor(STATUS.PASSED, summary.passed)}`
    );

    console.log(
      `  Warning:  ${this.statusColor(STATUS.WARNING, summary.warning)}`
    );

    console.log(
      `  Failed:   ${this.statusColor(STATUS.FAILED, summary.failed)}`
    );

    console.log(
      `  Skipped:  ${this.statusColor(STATUS.SKIPPED, summary.skipped)}`
    );

    console.log(
      `  Blocked:  ${this.statusColor(STATUS.BLOCKED, summary.blocked)}`
    );

    console.log(
      `  Total:    ${summary.total}`
    );

    console.log();

    if (summary.outcome === 'PASSED') {
      console.log(
        this.color(
          '32;1',
          'VERIFICATION PASSED'
        )
      );
    } else if (
      summary.outcome === 'PASSED_WITH_WARNINGS'
    ) {
      console.log(
        this.color(
          '33;1',
          'VERIFICATION PASSED WITH WARNINGS'
        )
      );
    } else if (summary.outcome === 'BLOCKED') {
      console.log(
        this.color(
          '35;1',
          'VERIFICATION BLOCKED: Mandatory evidence is missing or incomplete.'
        )
      );
    } else {
      console.log(
        this.color(
          '31;1',
          'VERIFICATION FAILED: Review failed checks before proceeding.'
        )
      );
    }

    console.log();

    console.log(
      'Production approval: NOT GRANTED.'
    );

    console.log(
      'Financial correctness certification: NOT GRANTED.'
    );

    console.log(
      'Regulatory approval: NOT GRANTED.'
    );

    console.log();
  }
}

/* ============================================================================
 * COMMAND-LINE ARGUMENTS
 * ============================================================================
 */

function printHelp() {
  console.log(`
TITech Community Capital — Deployment Verification

Usage:
  node backend/scripts/verify-deployment.js [baseURL] [options]

Options:
  --profile=smoke
  --profile=deployment
  --profile=production-assurance
  --json
  --help

Profiles:
  smoke
    Connectivity, liveness, readiness and MongoDB verification.

  deployment
    Full operational verification with mandatory authentication,
    security-header and CORS evidence.

  production-assurance
    Strict evidence collection requiring business API, financial
    diagnostics, replication, WebSocket and file-upload evidence.

Environment:
  TITECH_API_BASE_URL
  TITECH_VERIFY_PROFILE
  TITECH_VERIFY_REQUIRED_CHECKS
  TITECH_VERIFY_AUTH_PATH
  TITECH_VERIFY_CORS_ORIGIN
  TITECH_VERIFY_DATA_CONSISTENCY_PATH
  TITECH_VERIFY_DB_REPLICATION_PATH
  TITECH_VERIFY_TIMEOUT_MS

Examples:
  node backend/scripts/verify-deployment.js --profile=smoke

  node backend/scripts/verify-deployment.js http://localhost:5000

  node backend/scripts/verify-deployment.js \\
    https://your-backend.example.com \\
    --profile=deployment

  node backend/scripts/verify-deployment.js \\
    --profile=production-assurance \\
    --json
`);
}

function parseArguments(args) {
  const result = {
    baseUrl: null,
    profile: null,
    jsonOutput: false,
    help: false,
  };

  for (const argument of args) {
    if (argument === '--help' || argument === '-h') {
      result.help = true;
      continue;
    }

    if (argument === '--json') {
      result.jsonOutput = true;
      continue;
    }

    if (argument.startsWith('--profile=')) {
      result.profile = argument
        .slice('--profile='.length)
        .trim();

      continue;
    }

    if (argument.startsWith('--')) {
      throw new Error(
        `Unknown command-line option: ${argument}`
      );
    }

    if (result.baseUrl) {
      throw new Error(
        `Unexpected additional argument: ${argument}`
      );
    }

    result.baseUrl = argument;
  }

  return result;
}

/* ============================================================================
 * ESM COMMAND-LINE EXECUTION
 * ============================================================================
 */

const isMain =
  Boolean(process.argv[1]) &&
  import.meta.url ===
    pathToFileURL(
      path.resolve(process.argv[1])
    ).href;

if (isMain) {
  try {
    const args = parseArguments(
      process.argv.slice(2)
    );

    if (args.help) {
      printHelp();
    } else {
      const verifier = new DeploymentVerifier({
        baseUrl: args.baseUrl,
        profile: args.profile,
        jsonOutput: args.jsonOutput,
      });

      const summary = await verifier.verifyAll();

      process.exitCode = summary.success
        ? 0
        : 1;
    }
  } catch (error) {
    console.error(
      `TITech deployment verification configuration error: ${sanitizeError(error)}`
    );

    process.exitCode = 1;
  }
}

/* ============================================================================
 * PUBLIC API
 * ============================================================================
 */

export {
  DeploymentVerifier,
  STATUS,
  PROFILE,
  validateReadinessContract,
  validateMetricsExposition,
};

export default DeploymentVerifier;