'use strict';

import authModule from '../middleware/auth.js';
import authRoutes from './auth.js';
import groupRoutes from './groups.js';
import rbacRoutes from './rbac.js';
import emailRoutes from './email.js';
import idempotencyModule from '../middleware/idempotency.js';
import contributionsControllerModule from '../controllers/contributionsController.js';
import repaymentsControllerModule from '../controllers/repaymentsController.js';
import consentRoutes from '../modules/consent/consent.routes.js';
import refugeePartnerRoutes from '../modules/refugee-partners/refugeePartner.routes.js';
import insuranceRoutes from '../modules/insurance/insurance.routes.js';
import retirementRoutes from '../modules/retirement/retirement.routes.js';
import secureDocumentRoutes from '../modules/secure-documents/secureDocument.routes.js';
import identityOnboardingRoutes from '../modules/identity-onboarding/identityOnboarding.routes.js';
import capitalRoutes from '../modules/capital/capital.routes.js';
import operationsRoutes from '../modules/operations/operations.routes.js';
import ubuntuFloatRoutes from '../modules/ubuntu-float/ubuntuFloat.routes.js';
import educationCampaignRoutes from '../modules/education/educationCampaign.routes.js';
import educationCampaignPublicRoutes from '../modules/education/educationCampaign.public.routes.js';
import faithGivingRoutes from '../modules/faith-community-giving/faithGiving.routes.js';
import faithGivingPublicRoutes from '../modules/faith-community-giving/faithGiving.public.routes.js';
import eduFinanceRoutes from '../modules/edufinance/eduFinance.routes.js';
import institutionalLeadRoutes from './institutionalLead.routes.js';
import tenantMiddlewareModule from '../middleware/tenantMiddleware.js';
import { payrollApiRouter, payrollWebhookRouter } from '../modules/payroll/payroll.routes.js';
import LoansController from '../controllers/loansController.js';
import groupWalletControllerModule from '../controllers/groupWalletController.js';
import offlineSyncRoutes from '../modules/offline/routes/offline-sync.routes.js';
import chatRoutes from '../modules/chat/chat.routes.js';
import meetingsRoutes from '../modules/meetings/meetings.routes.js';
import agricultureRoutes from '../modules/agriculture/routes/agriculture.routes.js';
import governmentProgrammeRoutes from '../modules/government-programmes/governmentProgramme.routes.js';
import notificationsRoutes from './notifications.js';
import platformDashboardRoutes from './platformDashboard.js';
import reportsDashboardRoutes from './reportsDashboard.routes.js';
import express from 'express';
import crypto from 'node:crypto';
import { param, validationResult } from 'express-validator';
import systemSettingRoutesModule from './systemSettingRoutes.js';
import ussdGatewayRoutes from '../modules/ussd/ussd.routes.js';
import memberReadRoutes from './member-read.routes.js';
import loanReadRoutes from './loan-read.routes.js';
import savingsReadRoutes from './savings-read.routes.js';
import bankConnectRoutes from '../modules/bankconnect/bankConnect.routes.js';
import billingReadRoutes from '../commercial/api/billingRead.routes.js';
import requestLocaleMiddleware from '../middleware/requestLocale.js';

/**
 * =============================================================================
 * TITECH CAPITAL - SMC LTD
 * Enterprise API Route Registry
 * =============================================================================
 *
 * File:
 *   backend/routes/index.js
 *
 * Purpose:
 *   Canonical application route registry for the TITech Community Capital
 *   backend.
 *
 * Bootstrap contract:
 *
 *   import { registerRoutes } from '../routes/index.js';
 *
 *   registerRoutes(app);
 *
 * Responsibilities:
 *   - Register the canonical TITech API route registry.
 *   - Preserve the canonical ESM router contract.
 *   - Validate middleware/controller contracts during startup.
 *   - Enforce authentication on protected financial boundaries.
 *   - Enforce trusted tenant context for financial operations.
 *   - Require idempotency for financial mutations.
 *   - Establish request/correlation tracing metadata.
 *   - Validate financial route parameters.
 *   - Register liveness, health, readiness and metadata endpoints.
 *   - Prevent duplicate registration against the same Express application.
 *   - Register a final route-level 404 handler.
 *
 * Non-responsibilities:
 *   - Database initialization.
 *   - Redis initialization.
 *   - Business logic.
 *   - Financial transaction orchestration.
 *   - Ledger posting.
 *   - Global Express error-handler ownership.
 *
 * Important:
 *   The final application error handler belongs to the application bootstrap
 *   layer and must be registered after this route registry.
 *
 * =============================================================================
 */


/**
 * =============================================================================
 * Application Identity
 * =============================================================================
 */

const SERVICE_NAME =
    normalizeEnvironmentValue(
        process.env.SERVICE_NAME,
        'titech-community-capital-backend',
    );

const APPLICATION_NAME =
    normalizeEnvironmentValue(
        process.env.APP_NAME,
        'TITech Community Capital',
    );

const APPLICATION_LEGAL_NAME =
    'TITECH CAPITAL - SMC LTD';

const API_PREFIX =
    '/api/v1';

const ROUTER_MOUNT_PATH =
    '/';

const ROUTE_REGISTRY_NAME =
    'titech-api-v1';

const ROUTE_REGISTRY_VERSION =
    '1.3.0';

const API_VERSION =
    'v1';

const NODE_ENV =
    normalizeEnvironmentValue(
        process.env.NODE_ENV,
        'development',
    );

const IS_PRODUCTION =
    NODE_ENV ===
    'production';

/**
 * =============================================================================
 * Router
 * =============================================================================
 */

const router =
    express.Router({
        caseSensitive:
            false,

        strict:
            false,

        mergeParams:
            false,
    });


const systemSettingRoutes =
    systemSettingRoutesModule?.default ??
    systemSettingRoutesModule?.router ??
    systemSettingRoutesModule;

if (
    typeof systemSettingRoutes !== 'function' ||
    typeof systemSettingRoutes.use !== 'function'
) {
    const error = new TypeError(
        'TITech System Setting routes must export a valid Express router.'
    );

    error.code = 'TITECH_SYSTEM_SETTING_ROUTER_INVALID';

    throw error;
}

/**
 * =============================================================================
 * Router Metadata
 * =============================================================================
 */

const ROUTE_METADATA =
    Object.freeze({
        service:
            SERVICE_NAME,

        application:
            APPLICATION_NAME,

        applicationLegalName:
            APPLICATION_LEGAL_NAME,

        registry:
            ROUTE_REGISTRY_NAME,

        version:
            ROUTE_REGISTRY_VERSION,

        apiVersion:
            API_VERSION,

        environment:
            NODE_ENV,
    });

/**
 * =============================================================================
 * Utility Functions
 * =============================================================================
 */

function normalizeEnvironmentValue(
    value,
    fallback,
) {
    if (
        value ===
        undefined ||
        value ===
        null
    ) {
        return fallback;
    }

    const normalized =
        String(
            value,
        ).trim();

    return (
        normalized ||
        fallback
    );
}

function normalizeString(
    value,
    fallback = null,
) {
    if (
        value ===
        undefined ||
        value ===
        null
    ) {
        return fallback;
    }

    const normalized =
        String(
            value,
        ).trim();

    return (
        normalized ||
        fallback
    );
}

/**
 * =============================================================================
 * Standard API Error Response
 * =============================================================================
 *
 * The route registry deliberately owns only route-level errors.
 *
 * Business/application exceptions continue to flow to the global application
 * error handler via next(error).
 * =============================================================================
 */

function sendRouteError(
    res,
    req,
    {
        statusCode = 400,
        code,
        message,
        details,
    },
) {
    const response =
    {
        success:
            false,

        error: {
            code,
            message,
        },

        requestId:
            req.requestId,

        correlationId:
            req.correlationId,

        timestamp:
            new Date().toISOString(),
    };

    if (
        details !==
        undefined &&
        details !==
        null
    ) {
        response.error.details =
            details;
    }

    return res
        .status(
            statusCode,
        )
        .json(
            response,
        );
}

/**
 * =============================================================================
 * Module Resolution
 * =============================================================================
 */

function resolveMiddlewareExport(
    moduleValue,
    exportNames,
) {
    if (!moduleValue) return null;
    if (typeof moduleValue === 'function') return moduleValue;
    for (const exportName of exportNames) {
        if (typeof moduleValue[exportName] === 'function') return moduleValue[exportName];
    }
    return null;
}


/**
 * =============================================================================
 * Request / Correlation Metadata
 * =============================================================================
 */

const REQUEST_ID_MAX_LENGTH =
    128;

function sanitizeTraceId(
    value,
) {
    const normalized =
        normalizeString(
            value,
        );

    if (
        !normalized
    ) {
        return null;
    }

    if (
        normalized.length >
        REQUEST_ID_MAX_LENGTH
    ) {
        return null;
    }

    /**
     * Request IDs are opaque identifiers, but rejecting control characters
     * prevents malformed values from reaching response headers/log pipelines.
     */
    if (
        new RegExp("[\\u0000-\\u001F\\u007F]").test( // eslint-disable-line no-control-regex -- Control characters are intentionally rejected.
            normalized,
        )
    ) {
        return null;
    }

    return normalized;
}

function requestMetadata(
    req,
    res,
    next,
) {
    const requestId =
        sanitizeTraceId(
            req.requestId,
        ) ||
        sanitizeTraceId(
            req.id,
        ) ||
        sanitizeTraceId(
            req.headers?.[
            'x-request-id'
            ],
        ) ||
        crypto.randomUUID();

    const correlationId =
        sanitizeTraceId(
            req.correlationId,
        ) ||
        sanitizeTraceId(
            req.headers?.[
            'x-correlation-id'
            ],
        ) ||
        requestId;

    req.requestId =
        requestId;

    req.correlationId =
        correlationId;

    res.setHeader(
        'X-Request-Id',
        requestId,
    );

    res.setHeader(
        'X-Correlation-Id',
        correlationId,
    );

    next();
}

router.use(
    requestMetadata,
);

// Read-only SaaS billing dashboards; write and money-moving capabilities remain disabled.
router.use(`${API_PREFIX}/billing`, billingReadRoutes);

/**
 * =============================================================================
 * Route-Level Security Headers
 * ============================================================================= *
 *
 * These are intentionally conservative and do not attempt to replace a
 * dedicated application-wide security middleware such as Helmet.
 * =============================================================================
 */

router.use(
    (
        req,
        res,
        next,
    ) => {
        res.setHeader(
            'X-Content-Type-Options',
            'nosniff',
        );

        res.setHeader(
            'Referrer-Policy',
            'strict-origin-when-cross-origin',
        );

        res.setHeader(
            'X-Frame-Options',
            'DENY',
        );

        res.setHeader(
            'Permissions-Policy',
            'camera=(), microphone=(), geolocation=()',
        );

        next();
    },
);

/**
 * =============================================================================
 * Authentication Middleware
 * =============================================================================
 */

const authenticationModule =
    authModule;

const authenticate =
    resolveMiddlewareExport(
        authenticationModule,
        [
            'authenticate',
            'verifyToken',
        ],
    );

if (
    typeof authenticate !==
    'function'
) {
    const error =
        new TypeError(
            'TITech authentication middleware must export authenticate() or verifyToken(), or itself be callable.',
        );

    error.code =
        'TITECH_AUTHENTICATE_EXPORT_INVALID';

    throw error;
}

/**
 * =============================================================================
 * Tenant Authorization Middleware
 * =============================================================================
 *
 * Tenant authorization is mandatory for financial boundaries.
 *
 * The registry deliberately supports the project's possible existing naming
 * conventions without weakening the requirement.
 * =============================================================================
 */

const tenantAuthorizationModule = resolveMiddlewareExport(
    tenantMiddlewareModule,
    ['tenantAuthorization', 'requireTenant', 'tenantMiddleware'],
);

const tenantAuthorization =
    resolveMiddlewareExport(
        tenantAuthorizationModule,
        [
            'tenantAuthorization',
            'requireTenant',
            'tenantMiddleware',
        ],
    );

if (
    typeof tenantAuthorization !==
    'function'
) {
    const error =
        new TypeError(
            'TITech financial routes require trusted tenant authorization middleware.',
        );

    error.code =
        'TITECH_TENANT_AUTHORIZATION_EXPORT_INVALID';

    throw error;
}

/**
 * =============================================================================
 * Idempotency Middleware
 * =============================================================================
 */

const idempotencyFactory =
    resolveMiddlewareExport(
        idempotencyModule,
        [
            'idempotency',
        ],
    );

if (
    typeof idempotencyFactory !==
    'function'
) {
    const error =
        new TypeError(
            'TITech financial routes require a callable idempotency middleware factory.',
        );

    error.code =
        'TITECH_IDEMPOTENCY_EXPORT_INVALID';

    throw error;
}

/**
 * =============================================================================
 * Controllers
 * =============================================================================
 */

const contributionsController =
    contributionsControllerModule;

const loansController = LoansController;

const repaymentsController = repaymentsControllerModule;

const walletsController = groupWalletControllerModule;

/**
 * =============================================================================
 * Controller Contract Validation
 * =============================================================================
 */

function requireControllerMethod(
    controller,
    controllerName,
    methodName,
) {
    if (
        !controller ||
        typeof controller[
        methodName
        ] !==
        'function'
    ) {
        const error =
            new TypeError(
                `TITech ${controllerName} must export "${methodName}()".`,
            );

        error.code =
            'TITECH_ROUTE_CONTROLLER_CONTRACT_INVALID';

        error.controller =
            controllerName;

        error.method =
            methodName;

        throw error;
    }

    return controller[
        methodName
    ];
}

const createContribution =
    requireControllerMethod(
        contributionsController,
        'contributions controller',
        'createContribution',
    );

const createLoan =
    requireControllerMethod(
        loansController,
        'loans controller',
        'createLoan',
    );

const applyForLoan =
    requireControllerMethod(
        loansController,
        'loans controller',
        'applyForLoan',
    );

const createRepayment =
    requireControllerMethod(
        repaymentsController,
        'repayments controller',
        'createRepayment',
    );

const getBalance =
    requireControllerMethod(
        walletsController,
        'group wallet controller',
        'getBalance',
    );

const getLedger =
    requireControllerMethod(
        walletsController,
        'group wallet controller',
        'getLedger',
    );

/**
 * =============================================================================
 * Async Handler
 * =============================================================================
 */

function asyncHandler(
    handler,
) {
    if (
        typeof handler !==
        'function'
    ) {
        const error =
            new TypeError(
                'TITech asyncHandler requires a function.',
            );

        error.code =
            'TITECH_ROUTE_HANDLER_INVALID';

        throw error;
    }

    return function asyncRouteHandler(
        req,
        res,
        next,
    ) {
        Promise.resolve(
            handler(
                req,
                res,
                next,
            ),
        ).catch(
            next,
        );
    };
}

/**
 * =============================================================================
 * Financial Idempotency Adapter
 * =============================================================================
 */

function createFinancialIdempotency(
    operation,
    resource,
) {
    let middleware;

    try {
        middleware =
            idempotencyFactory({
                operation,

                resource,

                required:
                    true,
            });
    } catch (
    error
    ) {
        const startupError =
            new Error(
                `Failed to create TITech idempotency middleware for "${operation}".`,
            );

        startupError.code =
            'TITECH_IDEMPOTENCY_MIDDLEWARE_FACTORY_FAILED';

        startupError.operation =
            operation;

        startupError.resource =
            resource;

        startupError.cause =
            error;

        throw startupError;
    }

    if (
        typeof middleware !==
        'function'
    ) {
        const error =
            new TypeError(
                `Invalid TITech idempotency middleware for operation "${operation}".`,
            );

        error.code =
            'TITECH_IDEMPOTENCY_MIDDLEWARE_INVALID';

        error.operation =
            operation;

        error.resource =
            resource;

        throw error;
    }

    return middleware;
}

/**
 * =============================================================================
 * Request Body Validation
 * =============================================================================
 */

function requireObjectBody(
    req,
    res,
    next,
) {
    if (
        !req.body ||
        typeof req.body !==
        'object' ||
        Array.isArray(
            req.body,
        )
    ) {
        return sendRouteError(
            res,
            req,
            {
                statusCode:
                    400,

                code:
                    'TITECH_INVALID_REQUEST_BODY',

                message:
                    'A JSON object request body is required.',
            },
        );
    }

    next();
}

/**
 * =============================================================================
 * Idempotency-Key Validation
 * =============================================================================
 */

const IDEMPOTENCY_KEY_MIN_LENGTH =
    16;

const IDEMPOTENCY_KEY_MAX_LENGTH =
    255;

function requireIdempotencyKey(
    req,
    res,
    next,
) {
    const key =
        normalizeString(
            req.headers?.[
            'idempotency-key'
            ],
        );

    if (
        !key
    ) {
        return sendRouteError(
            res,
            req,
            {
                statusCode:
                    400,

                code:
                    'IDEMPOTENCY_KEY_REQUIRED',

                message:
                    'Idempotency-Key is required for financial mutations.',
            },
        );
    }

    if (
        key.length <
        IDEMPOTENCY_KEY_MIN_LENGTH ||
        key.length >
        IDEMPOTENCY_KEY_MAX_LENGTH
    ) {
        return sendRouteError(
            res,
            req,
            {
                statusCode:
                    400,

                code:
                    'INVALID_IDEMPOTENCY_KEY',

                message:
                    `Idempotency-Key must contain between ${IDEMPOTENCY_KEY_MIN_LENGTH} and ${IDEMPOTENCY_KEY_MAX_LENGTH} characters.`,
            },
        );
    }

    if (
        new RegExp("[\\u0000-\\u001F\\u007F]").test( // eslint-disable-line no-control-regex -- Control characters are intentionally rejected.
            key,
        )
    ) {
        return sendRouteError(
            res,
            req,
            {
                statusCode:
                    400,

                code:
                    'INVALID_IDEMPOTENCY_KEY',

                message:
                    'Idempotency-Key contains unsupported characters.',
            },
        );
    }

    req.idempotencyKey =
        key;

    next();
}

/**
 * =============================================================================
 * Validation Result Middleware
 * =============================================================================
 */

function handleValidationResult(
    req,
    res,
    next,
) {
    const errors =
        validationResult(
            req,
        );

    if (
        errors.isEmpty()
    ) {
        return next();
    }

    return sendRouteError(
        res,
        req,
        {
            statusCode:
                400,

            code:
                'TITECH_VALIDATION_FAILED',

            message:
                'One or more request parameters are invalid.',

            details:
                errors.array({
                    onlyFirstError:
                        true,
                }),
        },
    );
}

/**
 * =============================================================================
 * Group Wallet Parameter Validation
 * =============================================================================
 */

function validateWalletId(
    req,
    res,
    next,
) {
    const id =
        normalizeString(
            req.params?.id,
        );

    if (
        !id
    ) {
        return sendRouteError(
            res,
            req,
            {
                statusCode:
                    400,

                code:
                    'GROUP_WALLET_ID_REQUIRED',

                message:
                    'Group wallet ID is required.',
            },
        );
    }

    if (
        !/^[a-f\d]{24}$/i.test(
            id,
        )
    ) {
        return sendRouteError(
            res,
            req,
            {
                statusCode:
                    400,

                code:
                    'INVALID_GROUP_WALLET_ID',

                message:
                    'Group wallet ID must be a valid identifier.',
            },
        );
    }

    next();
}

/**
 * =============================================================================
 * MongoDB Parameter Validation
 * =============================================================================
 */

function validateObjectIdParameter(
    parameterName,
) {
    return [
        param(
            parameterName,
        )
            .exists()
            .withMessage(
                `${parameterName} is required.`,
            )
            .bail()
            .isMongoId()
            .withMessage(
                `${parameterName} must be a valid identifier.`,
            ),

        handleValidationResult,
    ];
}

/**
 * =============================================================================
 * Financial Route Middleware
 * =============================================================================
 *
 * Security ordering:
 *
 *   1. Authenticate principal
 *   2. Resolve/verify trusted tenant context
 *   3. Validate request body
 *   4. Validate idempotency key
 *   5. Resolve idempotency state
 *   6. Execute financial controller
 *
 * This prevents an unauthenticated or untrusted caller from establishing an
 * idempotency namespace.
 * =============================================================================
 */

const financialWriteChain = [
    authenticate,

    tenantAuthorization,

    requireObjectBody,

    requireIdempotencyKey,
];

/**
 * =============================================================================
 * CONTRIBUTIONS
 * =============================================================================
 */

router.post(
    `${API_PREFIX}/contributions`,

    ...financialWriteChain,

    createFinancialIdempotency(
        'CONTRIBUTION_CREATE',
        'contributions',
    ),

    asyncHandler(
        (
            req,
            res,
            next,
        ) =>
            createContribution(
                req,
                res,
                next,
            ),
    ),
);

/**
 * =============================================================================
 * LOANS
 * =============================================================================
 */

router.post(
    `${API_PREFIX}/loans/apply`,

    ...financialWriteChain,

    createFinancialIdempotency(
        'LOAN_APPLICATION_CREATE',
        'loans',
    ),

    asyncHandler(
        (
            req,
            res,
            next,
        ) =>
            applyForLoan(
                req,
                res,
                next,
            ),
    ),
);

router.post(
    `${API_PREFIX}/loans`,

    ...financialWriteChain,

    createFinancialIdempotency(
        'LOAN_CREATE',
        'loans',
    ),

    asyncHandler(
        (
            req,
            res,
            next,
        ) =>
            createLoan(
                req,
                res,
                next,
            ),
    ),
);

/**
 * =============================================================================
 * LOAN REPAYMENTS
 * =============================================================================
 */

router.post(
    `${API_PREFIX}/repayments`,

    ...financialWriteChain,

    createFinancialIdempotency(
        'LOAN_REPAYMENT_CREATE',
        'repayments',
    ),

    asyncHandler(
        (
            req,
            res,
            next,
        ) =>
            createRepayment(
                req,
                res,
                next,
            ),
    ),
);

router.use(
    `${API_PREFIX}/chat`,
    authenticate,
    tenantAuthorization,
    chatRoutes,
);

router.use(
    `${API_PREFIX}/offline`,
    authenticate,
    tenantAuthorization,
    offlineSyncRoutes,
);

router.use(
    `${API_PREFIX}/meetings`,
    authenticate,
    tenantAuthorization,
    meetingsRoutes,
);

/**
 * =============================================================================
 * CONTROL-PLANE DOMAINS
 * =============================================================================
 *
 * These routes are deliberately mounted only after authentication and trusted
 * tenant authorization. Domain services remain responsible for their own
 * invariants; this boundary adds action-based RBAC at the HTTP edge.
 * =============================================================================
 */

router.use(
    `${API_PREFIX}/documents`,
    authenticate,
    tenantAuthorization,
    secureDocumentRoutes,
);

router.use(
    `${API_PREFIX}/participant-onboarding`,
    authenticate,
    tenantAuthorization,
    identityOnboardingRoutes,
);

// Published campaign reading is a narrow allowlisted public DTO; the same
// capability flag remains fail-closed and no donation/payment actions exist.
router.use(
    `${API_PREFIX}/education/campaigns/public`,
    educationCampaignPublicRoutes,
);

// Faith & Community Giving public pages expose only published, allow-listed
// campaign information. Public reads are separate from the capability-gated
// tenant administration and pledge/write routes.
router.use(
    `${API_PREFIX}/faith-giving/public`,
    faithGivingPublicRoutes,
);

// Public conversion intake is separated from authenticated tenant/financial APIs.
// Administrative listing and transitions enforce super-admin authorization inside the router.
router.use(
    `${API_PREFIX}/public/institutional-leads`,
    institutionalLeadRoutes,
);

router.use(
    `${API_PREFIX}/education/campaigns`,
    authenticate,
    tenantAuthorization,
    educationCampaignRoutes,
);

router.use(
    `${API_PREFIX}/faith-giving`,
    authenticate,
    tenantAuthorization,
    faithGivingRoutes,
);

// EduFinance accepts only guarded parent/guardian application intake.
// Credit approval, loan booking and real-money operations remain partner-gated.
router.use(
    `${API_PREFIX}/edufinance`,
    authenticate,
    tenantAuthorization,
    eduFinanceRoutes,
);

router.use(
    `${API_PREFIX}/refugee-partners`,
    authenticate,
    tenantAuthorization,
    refugeePartnerRoutes,
);

router.use(
    `${API_PREFIX}/insurance`,
    authenticate,
    tenantAuthorization,
    insuranceRoutes,
);

router.use(
    `${API_PREFIX}/retirement-support`,
    authenticate,
    tenantAuthorization,
    retirementRoutes,
);

router.use(
    `${API_PREFIX}/consents`,
    authenticate,
    tenantAuthorization,
    consentRoutes,
);

router.use(
    `${API_PREFIX}/capital`,
    authenticate,
    tenantAuthorization,
    capitalRoutes,
);

router.use(
    `${API_PREFIX}/operations`,
    authenticate,
    tenantAuthorization,
    operationsRoutes,
);

// UbuntuFloat is a gated capability inside the canonical TITech application.
// It uses existing authentication, tenant isolation, audit and RBAC boundaries.
router.use(
    `${API_PREFIX}/ubuntu-float`,
    authenticate,
    tenantAuthorization,
    ubuntuFloatRoutes,
);

/**
 * =============================================================================
 * AGRICULTURE / PRODUCER ECONOMY
 * =============================================================================
 * Agriculture is an extension of the existing community-finance core. It does
 * not own a second ledger, wallet, payment rail, or identity system.
 * =============================================================================
 */

router.use(
    `${API_PREFIX}/agriculture`,
    authenticate,
    tenantAuthorization,
    agricultureRoutes,
);

/**
 * Government/community development programme orchestration. PDM and Emyooga
 * reuse the canonical tenant, action-RBAC, audit and financial authorities.
 * Programme approval/funding records never post money from this module.
 */
router.use(
    `${API_PREFIX}/government-programmes`,
    authenticate,
    tenantAuthorization,
    governmentProgrammeRoutes,
);


/**
 * =============================================================================
 * GROUP WALLET READ ROUTES
 * =============================================================================
 */

router.get(
    `${API_PREFIX}/group-wallets/:id/balance`,

    authenticate,

    tenantAuthorization,

    validateWalletId,

    asyncHandler(
        (
            req,
            res,
            next,
        ) =>
            getBalance(
                req,
                res,
                next,
            ),
    ),
);

router.get(
    `${API_PREFIX}/group-wallets/:id/ledger`,

    authenticate,

    tenantAuthorization,

    validateWalletId,

    asyncHandler(
        (
            req,
            res,
            next,
        ) =>
            getLedger(
                req,
                res,
                next,
            ),
    ),
);

/**
 * =============================================================================
 * LIVENESS
 * =============================================================================
 *
 * Liveness intentionally:
 *   - requires no authentication;
 *   - performs no database checks;
 *   - performs no Redis checks;
 *   - performs no external dependency checks.
 *
 * It answers one question:
 *
 *   "Is the HTTP process alive?"
 * =============================================================================
 */

router.get(
    `${API_PREFIX}/live`,
    (
        req,
        res,
    ) => {
        return res
            .status(200)
            .json({
                success:
                    true,

                status:
                    'alive',

                service:
                    ROUTE_METADATA.service,

                application:
                    ROUTE_METADATA.application,

                version:
                    ROUTE_METADATA.version,

                requestId:
                    req.requestId,

                correlationId:
                    req.correlationId,

                timestamp:
                    new Date().toISOString(),
            });
    },
);

/**
 * =============================================================================
 * HEALTH
 * =============================================================================
 *
 * Health is intentionally lightweight.
 *
 * Dependency-specific health checks belong to the application's health
 * subsystem rather than being duplicated inside this route registry.
 * =============================================================================
 */

router.get(
    `${API_PREFIX}/health`,
    (
        req,
        res,
    ) => {
        return res
            .status(200)
            .json({
                success:
                    true,

                status:
                    'healthy',

                service:
                    ROUTE_METADATA.service,

                application:
                    ROUTE_METADATA.application,

                version:
                    ROUTE_METADATA.version,

                requestId:
                    req.requestId,

                correlationId:
                    req.correlationId,

                timestamp:
                    new Date().toISOString(),
            });
    },
);

/**
 * =============================================================================
 * READINESS
 * =============================================================================
 *
 * Bootstrap may expose:
 *
 *   app.locals.titechReadiness
 *
 * Supported forms:
 *
 *   () => boolean
 *
 * or:
 *
 *   async () => boolean
 *
 * Async readiness functions are intentionally supported because database,
 * Redis, queue and other infrastructure readiness may be asynchronous.
 * =============================================================================
 */

router.get(
    `${API_PREFIX}/ready`,
    asyncHandler(
        async (
            req,
            res,
        ) => {
            const readiness =
                req.app?.locals?.titechReadiness;

            let isReady = false;
            let readinessSnapshot = null;

            if (typeof readiness === 'function') {
                try {
                    const result = await readiness();
                    isReady =
                        typeof result === 'object' && result !== null
                            ? result.ready === true
                            : Boolean(result);
                    readinessSnapshot =
                        typeof result === 'object' && result !== null
                            ? result
                            : null;
                } catch {
                    isReady = false;
                    readinessSnapshot = {
                        code: 'READINESS_EVALUATION_FAILED',
                        status: 'not_ready',
                    };
                }
            } else {
                try {
                    const { default: readinessState } =
                        await import('../bootstrap/readinessState.js');
                    readinessSnapshot = readinessState?.getReadinessState?.() || null;
                    isReady =
                        readinessSnapshot?.initialized === true &&
                        readinessSnapshot?.ready === true;
                } catch {
                    isReady = false;
                }
            }

            const safeChecks =
                readinessSnapshot?.checks &&
                    typeof readinessSnapshot.checks === 'object'
                    ? Object.fromEntries(
                        Object.entries(readinessSnapshot.checks).map(([name, check]) => [
                            name,
                            {
                                ready: check?.ready === true,
                                critical: check?.critical === true,
                            },
                        ]),
                    )
                    : undefined;

            return res
                .status(isReady ? 200 : 503)
                .json({
                    success: isReady,
                    status: isReady ? 'ready' : 'not_ready',
                    service: ROUTE_METADATA.service,
                    application: ROUTE_METADATA.application,
                    version: ROUTE_METADATA.version,
                    requestId: req.requestId,
                    correlationId: req.correlationId,
                    ...(Array.isArray(readinessSnapshot?.blockers)
                        ? { blockers: readinessSnapshot.blockers.slice(0, 25) }
                        : {}),
                    ...(safeChecks ? { checks: safeChecks } : {}),
                    timestamp: new Date().toISOString(),
                });
        },
    ),
);

/**
 * =============================================================================
 * Route Registry Metadata
 * =============================================================================
 *
 * Metadata is intentionally restricted to non-sensitive operational
 * information. No credentials, secrets, connection strings, internal host
 * information or controller details are exposed.
 *
 * In production, callers can optionally disable this endpoint with:
 *
 *   TITECH_EXPOSE_ROUTE_META=false
 * =============================================================================
 */

const EXPOSE_ROUTE_META =
    normalizeEnvironmentValue(
        process.env.TITECH_EXPOSE_ROUTE_META,
        IS_PRODUCTION
            ? 'false'
            : 'true',
    ).toLowerCase() ===
    'true';

if (
    EXPOSE_ROUTE_META
) {
    router.get(
        `${API_PREFIX}/meta`,
        (
            req,
            res,
        ) => {
            return res
                .status(200)
                .json({
                    success:
                        true,

                    service:
                        ROUTE_METADATA.service,

                    application:
                        ROUTE_METADATA.application,

                    applicationLegalName:
                        ROUTE_METADATA
                            .applicationLegalName,

                    registry:
                        ROUTE_METADATA.registry,

                    version:
                        ROUTE_METADATA.version,

                    apiVersion:
                        ROUTE_METADATA.apiVersion,

                    financialMutations:
                        'tenant-scoped-and-idempotent',

                    requestId:
                        req.requestId,

                    correlationId:
                        req.correlationId,

                    timestamp:
                        new Date().toISOString(),
                });
        },
    );
}

/**
 * =============================================================================
 * Route Registry 404
 * =============================================================================
 *
 * This must remain the final middleware in this router.
 *
 * It handles only requests that reach the route registry without matching a
 * registered route.
 *
 * Unexpected application/business exceptions continue to the global Express
 * error handler.
 * =============================================================================
 */

function registerNotFoundHandler(
    targetRouter,
) {
    if (
        !targetRouter ||
        typeof targetRouter.use !==
        'function'
    ) {
        const error =
            new TypeError(
                'TITech route registry requires a valid Express router.',
            );

        error.code =
            'TITECH_ROUTE_REGISTRY_INVALID';

        throw error;
    }

    targetRouter.use(
        (
            req,
            res,
        ) => {
            return res
                .status(404)
                .json({
                    success:
                        false,

                    error: {
                        code:
                            'ROUTE_NOT_FOUND',

                        message:
                            'The requested TITech API route was not found.',
                    },

                    path:
                        req.originalUrl ||
                        req.url,

                    method:
                        req.method,

                    requestId:
                        req.requestId,

                    correlationId:
                        req.correlationId,

                    timestamp:
                        new Date().toISOString(),
                });
        },
    );

    return targetRouter;
}

registerNotFoundHandler(
    router,
);

/**
 * =============================================================================
 * Registration State
 * =============================================================================
 *
 * WeakSet ensures:
 *
 *   registerRoutes(app);
 *   registerRoutes(app);
 *
 * does not mount the same registry twice.
 *
 * WeakSet also allows the Express application to be garbage collected.
 * =============================================================================
 */

const registeredApplications =
    new WeakSet();

/**
 * =============================================================================
 * Route Registration
 * =============================================================================
 *
 * Canonical:
 *
 *   import { registerRoutes } from '../routes/index.js';
 *
 *   registerRoutes(app);
 *
 * Optional:
 *
 *   registerRoutes(app, {
 *       mountPath: '/',
 *   });
 * =============================================================================
 */

function registerRoutes(
    app,
    options = {},
) {
    if (
        !app ||
        typeof app.use !== 'function'
    ) {
        const error = new TypeError(
            'TITech registerRoutes(app) requires a valid Express application.',
        );

        error.code = 'TITECH_ROUTE_APPLICATION_INVALID';

        throw error;
    }

    if (registeredApplications.has(app)) {
        return app;
    }

    const normalizedMountPath = normalizeString(
        options?.mountPath,
        ROUTER_MOUNT_PATH,
    );

    if (!normalizedMountPath.startsWith('/')) {
        const error = new TypeError(
            'TITech route mountPath must start with "/".',
        );

        error.code = 'TITECH_ROUTE_MOUNT_PATH_INVALID';

        throw error;
    }

    if (
        typeof systemSettingRoutes !== 'function' ||
        typeof systemSettingRoutes.use !== 'function'
    ) {
        const error = new TypeError(
            'TITech System Setting routes are not a valid Express router.',
        );

        error.code = 'TITECH_SYSTEM_SETTING_ROUTER_INVALID';

        throw error;
    }

    // Presentation-only locale negotiation is mounted once for the canonical
    // API tree. Authentication, tenant resolution and RBAC remain route-owned.
    app.use('/api', requestLocaleMiddleware);

    /*
     * Authentication routes remain on their existing public API paths.
     */
    app.use(
        '/api/auth',
        authRoutes,
    );

    app.use('/api/rbac', rbacRoutes);
    app.use('/api/v1/rbac', rbacRoutes);

    const platformNotificationContext = (req, res, next) => {
        const role = req.user?.role || req.auth?.role || req.jwt?.role || req.jwt?.user?.role;
        if (role === 'platform_admin' || role === 'super_admin' || role === 'admin') {
            req.tenantId = req.tenantId || 'SYSTEM';
            return next();
        }
        return tenantAuthorization(req, res, next);
    };

    app.use(
        '/api/notifications',
        authenticate,
        platformNotificationContext,
        notificationsRoutes,
    );

    app.use('/api/admin', platformDashboardRoutes);
    // Legacy /api/members remains for backward compatibility. The current
    // product directory/profile use the tenant-scoped Member domain routes.
    app.use('/api/members', platformDashboardRoutes);
    // The tenant-scoped reporting API must precede the legacy platform
    // dashboard router, whose global middleware is platform-admin-only.
    app.use('/api/reports', authenticate, tenantAuthorization, reportsDashboardRoutes);
    // Legacy export and administrative reporting routes remain available
    // behind the existing platform-admin guard until their own scoped APIs are
    // migrated deliberately.
    app.use('/api/reports', platformDashboardRoutes);

    // Canonical read-only member, loan and savings boundaries. Authentication
    // and trusted tenant resolution are enforced before resource RBAC and
    // tenant-scoped model queries inside each router.
    app.use('/api/v1/members', authenticate, tenantAuthorization, memberReadRoutes);
    app.use('/api/v1/loans', authenticate, tenantAuthorization, loanReadRoutes);
    app.use('/api/v1/savings', authenticate, tenantAuthorization, savingsReadRoutes);
    app.use('/api/transactions', authenticate, tenantAuthorization, savingsReadRoutes);

    // BankConnect is an evidence and reconciliation boundary inside the existing
    // application. Its routes inherit canonical authentication and tenant scope.
    app.use(`${API_PREFIX}/bankconnect`, authenticate, tenantAuthorization, bankConnectRoutes);

    app.use(
        '/api/email',
        emailRoutes,
    );

    app.use('/api/groups', groupRoutes);
    app.use('/api/v1/groups', groupRoutes);
    app.use('/groups', groupRoutes);

    /*
     * Provider-neutral USSD callback boundary. The router is deliberately
     * fail-closed: it will not process callbacks until TITECH_USSD_ENABLED,
     * the explicit provider allowlist, a verified provider adapter and the
     * existing-domain ussdChannelService are all configured.
     */
    app.use('/api/v1/channels/ussd', ussdGatewayRoutes);

    /*
     * Payroll API and signed provider callback boundaries.
     */
    app.use('/api/v1/payroll', payrollApiRouter);
    app.use('/api/v1', payrollApiRouter);
    app.use('/webhooks', payrollWebhookRouter);

    /*
     * System Setting API.
     *
     * These route registrations must precede the main route registry's
     * terminal 404 handler.
     *
     * The System Setting router owns authentication and configuration-level
     * authorization for its individual endpoints.
     */
    const systemSettingIndexHandler = (
        req,
        res,
    ) => {
        return res.status(200).json({
            success: true,

            resource: 'system-settings',

            service: ROUTE_METADATA.service,

            application: ROUTE_METADATA.application,

            version: ROUTE_METADATA.version,

            endpoints: [
                '/health',
                '/category/:category',
                '/effective/:key',
                '/system',
                '/tenant/:tenantId',
                '/:key',
            ],

            requestId: req.requestId,

            correlationId: req.correlationId,

            timestamp: new Date().toISOString(),
        });
    };

    /*
     * The root endpoint is protected. An unauthenticated request should
     * receive an authentication response, not a misleading 404.
     */
    app.get(
        '/api/system-settings',
        authenticate,
        tenantAuthorization,
        systemSettingIndexHandler,
    );

    app.get(
        '/api/v1/system-settings',
        authenticate,
        tenantAuthorization,
        systemSettingIndexHandler,
    );

    /*
     * Mount both supported API prefixes. The route module's internal guards
     * continue to enforce configuration-specific authorization.
     */
    app.use(
        '/api/system-settings',
        systemSettingRoutes,
    );

    app.use(
        '/api/v1/system-settings',
        systemSettingRoutes,
    );

    /*
     * The remaining application domains.
     */
    app.use(
        normalizedMountPath,
        router,
    );

    if (!app.locals) {
        app.locals = {};
    }

    app.locals.titechRouteRegistry = Object.freeze({
        name: ROUTE_METADATA.registry,

        version: ROUTE_METADATA.version,

        apiVersion: ROUTE_METADATA.apiVersion,

        mountPath: normalizedMountPath,

        registered: true,
    });

    app.locals.titechSystemSettingRoutes = Object.freeze({
        resource: 'system-settings',

        mounts: Object.freeze([
            '/api/system-settings',
            '/api/v1/system-settings',
        ]),

        registered: true,
    });

    app.locals.titechTenantReadRoutes = Object.freeze({
        members: '/api/v1/members',
        loans: '/api/v1/loans',
        savings: '/api/v1/savings',
        mutations: 'delegated-to-existing-domain-workflows',
        registered: true,
    });

    registeredApplications.add(app);

    return app;
}

/**
 * =============================================================================
 * Registry Diagnostics
 * =============================================================================
 */

function getRouteRegistryDiagnostics() {
    return Object.freeze({
        service:
            ROUTE_METADATA.service,

        application:
            ROUTE_METADATA.application,

        applicationLegalName:
            ROUTE_METADATA.applicationLegalName,

        registry:
            ROUTE_METADATA.registry,

        version:
            ROUTE_METADATA.version,

        apiVersion:
            ROUTE_METADATA.apiVersion,

        environment:
            ROUTE_METADATA.environment,

        exposeRouteMeta:
            EXPOSE_ROUTE_META,

        authenticationMiddleware:
            typeof authenticate ===
            'function',

        tenantAuthorization:
            typeof tenantAuthorization ===
            'function',

        idempotencyFactory:
            typeof idempotencyFactory ===
            'function',

        controllerContracts:
            Object.freeze({
                contributions:
                    typeof createContribution ===
                    'function',

                loans:
                    typeof createLoan ===
                    'function',

                repayments:
                    typeof createRepayment ===
                    'function',

                groupWalletBalance:
                    typeof getBalance ===
                    'function',

                groupWalletLedger:
                    typeof getLedger ===
                    'function',
            }),

        financialRoutePolicy:
            Object.freeze({
                authentication:
                    'required',

                tenantContext:
                    'required',

                idempotency:
                    'required',

                requestBody:
                    'object',
            }),
    });
}

/**
 * =============================================================================
 * CommonJS Compatibility
 * =============================================================================
 *
 * Existing consumers may continue to use:
 *
 *   const routes = require('./routes');
 *   app.use(routes);
 *
 * while canonical bootstrap code can use:
 *
 *   const {
 *       registerRoutes,
 *   } = require('./routes');
 *
 *   registerRoutes(app);
 * =============================================================================
 */

router.registerRoutes =
    registerRoutes;

router.registerNotFoundHandler =
    registerNotFoundHandler;

router.getRouteRegistryDiagnostics =
    getRouteRegistryDiagnostics;

router.router =
    router;

router.asyncHandler =
    asyncHandler;

router.API_PREFIX =
    API_PREFIX;

router.API_VERSION =
    API_VERSION;

router.ROUTE_METADATA =
    ROUTE_METADATA;

/**
 * =============================================================================
 * Export
 * =============================================================================
 */

/*
 * Preserve compatibility with existing default-router consumers.
 */
router.registerRoutes = registerRoutes;

router.registerNotFoundHandler =
    registerNotFoundHandler;

router.getRouteRegistryDiagnostics =
    getRouteRegistryDiagnostics;

router.router = router;

router.asyncHandler = asyncHandler;

router.API_PREFIX = API_PREFIX;

router.API_VERSION = API_VERSION;

router.ROUTE_METADATA = ROUTE_METADATA;

/*
 * Canonical ESM exports.
 *
 * ApplicationBootstrap and other ESM modules may now use:
 *
 * import {
 *   registerRoutes,
 *   getRouteRegistryDiagnostics,
 * } from '../routes/index.js';
 */
export {
    registerRoutes,

    registerNotFoundHandler,

    getRouteRegistryDiagnostics,

    asyncHandler,

    API_PREFIX,

    API_VERSION,

    ROUTE_METADATA,
};

export default router;