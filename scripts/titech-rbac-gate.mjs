#!/usr/bin/env node
/**
 * Dependency-free RBAC gate aligned to TITech's canonical policy/service
 * architecture. It checks implementation contracts, not runtime integration.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const checks = [];
const add = (id, name, predicate, evidence) => checks.push({ id, name, passed: Boolean(predicate), evidence });

const auth = read('backend/middleware/auth.js');
const policy = read('backend/security/rbacPolicy.js');
const versions = read('backend/security/tokenVersionPolicy.js');
const userModel = read('backend/models/User.js');
const authController = read('backend/controllers/authController.js');
const groupModel = read('backend/models/Group.js');
const groupController = read('backend/controllers/groupController.js');
const groupRoute = read('backend/routes/groups.js');
const capability = read('backend/services/groupContributionCapability.js');
const rbacService = read('backend/services/rbacService.js');
const rbacRoute = read('backend/routes/rbac.js');
const audit = read('backend/models/AuditLog.js');
const frontendPolicy = read('frontend/src/security/rbacPolicy.js');
const routeIndex = read('backend/routes/index.js');

add('RBAC-01', 'Protected requests re-resolve persisted live user state',
  auth.includes('User.findById(decodedUser.id)') && auth.includes('resolveAuthoritativeIdentity(decodedUser)'),
  'backend/middleware/auth.js: resolveAuthoritativeIdentity + authenticate');
add('RBAC-02', 'Permissions derive from the canonical backend policy',
  auth.includes("getPermissionsForRoles([canonicalRole])") && policy.includes('export function getPermissionsForRoles'),
  'backend/middleware/auth.js + backend/security/rbacPolicy.js');
add('RBAC-03', 'Legacy roles normalize through a fail-closed canonical map',
  policy.includes('export const ROLE_ALIASES') && policy.includes('export function normalizeRole') && policy.includes('return ROLE_ALIASES[key] || null'),
  'backend/security/rbacPolicy.js: ROLE_ALIASES + normalizeRole');
add('RBAC-04', 'Session/security-version revocation applies to required and optional auth',
  auth.includes('evaluateTokenVersions(') && auth.includes('const tokenVersionState = evaluateTokenVersions(decoded, user)') &&
  versions.includes('VERSION_REVOKED') && userModel.includes("sessionMetrics.sessionVersion"),
  'backend/middleware/auth.js + backend/security/tokenVersionPolicy.js + backend/models/User.js');
add('RBAC-05', 'Membership request lifecycle records pending state',
  groupController.includes('membershipStatus === "pending"') && groupModel.includes('membershipStatus = "pending"'),
  'backend/controllers/groupController.js + backend/models/Group.js');
add('RBAC-06', 'Membership approval/rejection enforce valid state transitions',
  groupModel.includes('approveMembership') && groupModel.includes('rejectInvitation') &&
  rbacService.includes("case 'approve':") && rbacService.includes("case 'reject':"),
  'backend/models/Group.js + backend/services/rbacService.js');
add('RBAC-07', 'Group financial instructions fail closed without verified account/provider configuration',
  capability.includes('GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED') && capability.includes('const productionInitiationEnabled = false') &&
  groupController.includes('!capability.available || !capability.productionInitiationEnabled'),
  'backend/services/groupContributionCapability.js + backend/controllers/groupController.js');
add('RBAC-08', 'Privileged role mutation requires backend permission and policy authorization',
  rbacRoute.includes("requirePermission('ROLE_ASSIGN')") && rbacService.includes('canAssignUserRole(actor, target, normalizedRole, { group })'),
  'backend/routes/rbac.js + backend/services/rbacService.js');
add('RBAC-09', 'Cross-tenant role mutation is rejected by the canonical policy',
  policy.includes('actorRole !== \'tenant_admin\' || !tenantMatches(actor, target.tenantId)') &&
  policy.includes('!group || !tenantMatches(actor, group.tenantId) || !tenantMatches(target, group.tenantId)'),
  'backend/security/rbacPolicy.js: canAssignUserRole');
add('RBAC-10', 'Role changes, session revocation and central audit commit atomically',
  rbacService.includes('async function withRbacTransaction') && rbacService.includes('target.save({ session, validateBeforeSave: false })') &&
  rbacService.includes("{ session },") && rbacService.includes("action: 'ROLE_CHANGED'") &&
  rbacService.includes('req,\n        session,') && audit.includes('session:\n        options.session'),
  'backend/services/rbacService.js + backend/models/AuditLog.js');
add('RBAC-11', 'Membership changes, dependent role demotion/session revocation and central audit commit atomically',
  rbacService.includes('await group.save({ session })') && rbacService.includes('MEMBERSHIP_${action.toUpperCase()}') &&
  rbacService.includes("{ session },") && rbacService.includes('await RefreshToken.updateMany(') &&
  rbacService.includes('session,\n    });'),
  'backend/services/rbacService.js + backend/models/AuditLog.js');

// Additional guardrails: browser role vocabulary mirrors (but never replaces)
// backend authority, route registration is real, and signup carries the
// verification contract.
const guardrails = [
  { id: 'RBAC-G01', name: 'Frontend mirrors legacy admin alias without backend authority', passed: frontendPolicy.includes('admin: TITECH_ROLES.PLATFORM_ADMIN') && frontendPolicy.includes('user: TITECH_ROLES.MEMBER'), evidence: 'frontend/src/security/rbacPolicy.js' },
  { id: 'RBAC-G02', name: 'Canonical RBAC router is mounted', passed: routeIndex.includes("import rbacRoutes from './rbac.js';") && routeIndex.includes("app.use('/api/rbac', rbacRoutes);"), evidence: 'backend/routes/index.js' },
  { id: 'RBAC-G03', name: 'Registration advertises verification requirement', passed: authController.includes('verificationRequired: true'), evidence: 'backend/controllers/authController.js' },
];

const findings = checks.map((check) => ({ ...check, status: check.passed ? 'PASS' : 'FAIL' }));
const result = {
  generatedAt: new Date().toISOString(),
  status: findings.every((item) => item.passed) && guardrails.every((item) => item.passed) ? 'PASS' : 'FAIL',
  originalReportedGapCount: 11,
  accountedFor: findings.length,
  checks: findings,
  guardrails,
  scope: 'dependency-free-source-contract-only; not a MongoDB transaction or HTTP/browser E2E proof',
};
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports/titech-rbac-gate.json'), `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result, null, 2));
if (result.status !== 'PASS') process.exitCode = 1;
