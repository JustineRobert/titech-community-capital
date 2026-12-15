/**
 * Canonical tenant-scoped Reports dashboard API.
 *
 * The prior platformDashboard router applied a platform-admin-only guard to
 * every route and its /dashboard handler returned global User/Group counts
 * with transactions and savings set to null. This route is mounted first on
 * /api/reports and delegates to the canonical read-only reporting service.
 */
import express from 'express';
import authModule from '../middleware/auth.js';
import adminReportsService from '../services/admin/adminReports.service.js';
import {
  REPORT_REQUESTS,
  createReportTenantScope,
  resolveReportRequest,
  validateReportDateRange,
} from '../security/reportPolicy.js';

const router = express.Router();
const requirePermission = authModule.requirePermission;

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function authorizeReportRequest(req, res, next) {
  const requested = resolveReportRequest(req.query.reportType);
  if (!requested) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'REPORT_TYPE_UNSUPPORTED',
        message: 'The requested report type is not supported.',
        supported: Object.keys(REPORT_REQUESTS),
      },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }

  req.reportRequest = requested;
  return requirePermission('REPORT_VIEW', requested.permission)(req, res, next);
}


function safeErrorStatus(error) {
  const requested = Number(error?.statusCode);
  if ([400, 401, 403, 404, 409, 422, 429].includes(requested)) return requested;
  if (error?.name === 'MongoServerSelectionError' || error?.name === 'MongoNetworkError') return 503;
  return 500;
}

router.get('/dashboard', authorizeReportRequest, asyncHandler(async (req, res) => {
  const tenantScope = createReportTenantScope(req.tenant);
  if (!tenantScope) {
    return res.status(403).json({
      success: false,
      error: {
        code: 'REPORT_TENANT_CONTEXT_INVALID',
        message: 'A verified tenant context is required to generate this report.',
      },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }

  const dateRange = validateReportDateRange(req.query.from, req.query.to);
  if (!dateRange.valid) {
    return res.status(400).json({
      success: false,
      error: { code: 'REPORT_DATE_RANGE_INVALID', message: dateRange.reason },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }

  const limitRaw = req.query.limit;
  const limit = limitRaw === undefined ? 1000 : Number(limitRaw);
  if (!Number.isInteger(limit) || limit < 1 || limit > 5000) {
    return res.status(400).json({
      success: false,
      error: { code: 'REPORT_LIMIT_INVALID', message: 'Report limit must be an integer between 1 and 5000.' },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }

  try {
    const report = await adminReportsService.generate(
      req.reportRequest.serviceType,
      tenantScope,
      {
        from: dateRange.from,
        to: dateRange.to,
        limit,
        currency: req.tenant.defaultCurrency || 'UGX',
      },
    );

    return res.status(200).json({
      success: true,
      data: {
        ...report,
        requestedReportType: req.reportRequest.requestedType,
        resolvedReportType: req.reportRequest.serviceType,
      },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  } catch (error) {
    const status = safeErrorStatus(error);
    req.log?.error?.('Tenant report generation failed.', {
      code: error?.code || 'REPORT_GENERATION_FAILED',
      status,
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? null,
      reportType: req.reportRequest.serviceType,
      // Tenant identifiers and report contents are intentionally omitted.
    });

    return res.status(status).json({
      success: false,
      error: {
        code: error?.code || (status === 503 ? 'REPORT_DATA_UNAVAILABLE' : 'REPORT_GENERATION_FAILED'),
        message: status < 500
          ? error.message
          : status === 503
            ? 'Report data is temporarily unavailable. Retry after the reporting database recovers.'
            : 'The requested report could not be generated.',
      },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }
}));

export default router;

// Tenant-scoped export uses the same approved report definition, permission,
// trusted tenant context and date validation as the dashboard API. The
// canonical service currently supports JSON and CSV; unsupported legacy
// PDF/XLSX exports are rejected rather than returning global user/group counts.
router.get('/export/:format', authorizeReportRequest, asyncHandler(async (req, res) => {
  const format = String(req.params.format || '').trim().toLowerCase();
  if (!['csv', 'json'].includes(format)) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'REPORT_EXPORT_FORMAT_UNSUPPORTED',
        message: 'Supported report export formats are CSV and JSON.',
        supported: ['csv', 'json'],
      },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }

  const tenantScope = createReportTenantScope(req.tenant);
  if (!tenantScope) {
    return res.status(403).json({
      success: false,
      error: {
        code: 'REPORT_TENANT_CONTEXT_INVALID',
        message: 'A verified tenant context is required to export this report.',
      },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }

  const dateRange = validateReportDateRange(req.query.from, req.query.to);
  if (!dateRange.valid) {
    return res.status(400).json({
      success: false,
      error: { code: 'REPORT_DATE_RANGE_INVALID', message: dateRange.reason },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }

  const limit = req.query.limit === undefined ? 1000 : Number(req.query.limit);
  if (!Number.isInteger(limit) || limit < 1 || limit > 5000) {
    return res.status(400).json({
      success: false,
      error: { code: 'REPORT_LIMIT_INVALID', message: 'Report export limit must be an integer between 1 and 5000.' },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }

  try {
    const exported = await adminReportsService.export(
      req.reportRequest.serviceType,
      tenantScope,
      {
        format,
        from: dateRange.from,
        to: dateRange.to,
        limit,
        currency: req.tenant.defaultCurrency || 'UGX',
      },
    );

    res.setHeader('Content-Type', exported.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${exported.filename}"`);
    res.setHeader('X-Report-Row-Count', String(exported.rowCount));
    return res.status(200).send(exported.content);
  } catch (error) {
    const status = safeErrorStatus(error);
    req.log?.error?.('Tenant report export failed.', {
      code: error?.code || 'REPORT_EXPORT_FAILED',
      status,
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? null,
      reportType: req.reportRequest.serviceType,
      format,
    });
    return res.status(status).json({
      success: false,
      error: {
        code: error?.code || (status === 503 ? 'REPORT_DATA_UNAVAILABLE' : 'REPORT_EXPORT_FAILED'),
        message: status < 500
          ? error.message
          : status === 503
            ? 'Report data is temporarily unavailable. Retry after the reporting database recovers.'
            : 'The requested report export could not be generated.',
      },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }
}));

