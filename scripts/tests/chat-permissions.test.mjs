import test from 'node:test';
import assert from 'node:assert/strict';
import { hasPermission, requirePermission } from '../../backend/middleware/platformPermissions.js';

const chatPermissions = ['chat:discover', 'chat:read', 'chat:send'];
const permittedRoles = [
  'PLATFORM_ADMIN',
  'TENANT_ADMIN',
  'GROUP_ADMIN',
  'GROUP_LEADER',
  'GROUP_MEMBER',
  'MEMBER',
  'PARTICIPANT',
];

test('authorized institution and community roles receive only the defined Chat action capability', () => {
  for (const role of permittedRoles) {
    for (const permission of chatPermissions) {
      assert.equal(hasPermission({ role }, permission), true, `${role} should have ${permission}`);
    }
  }
});

test('unrelated roles and unauthenticated users do not receive Chat capabilities by default', () => {
  for (const role of ['GUEST', 'FIELD_AGENT', 'AUDITOR', 'FINANCE_OFFICER', 'COMPLIANCE_OFFICER']) {
    for (const permission of chatPermissions) {
      assert.equal(hasPermission({ role }, permission), false, `${role} must not have ${permission}`);
    }
  }
  for (const permission of chatPermissions) assert.equal(hasPermission(null, permission), false);
});

test('explicit canonical permission assignment is honored without role escalation', () => {
  assert.equal(hasPermission({ role: 'FIELD_AGENT', permissions: ['chat:read'] }, 'chat:read'), true);
  assert.equal(hasPermission({ role: 'FIELD_AGENT', permissions: ['chat:read'] }, 'chat:send'), false);
});

test('requirePermission denies missing identity and missing action permission, and calls next only when authorized', () => {
  const invoke = (middleware, user) => {
    const response = {
      statusCode: null,
      body: null,
      status(code) { this.statusCode = code; return this; },
      json(body) { this.body = body; return this; },
    };
    let nextCalls = 0;
    middleware({ user }, response, () => { nextCalls += 1; });
    return { response, nextCalls };
  };

  const missingIdentity = invoke(requirePermission('chat:read'), null);
  assert.equal(missingIdentity.response.statusCode, 401);
  assert.equal(missingIdentity.response.body.error.code, 'AUTH_REQUIRED');
  assert.equal(missingIdentity.nextCalls, 0);

  const denied = invoke(requirePermission('chat:send'), { role: 'FIELD_AGENT' });
  assert.equal(denied.response.statusCode, 403);
  assert.equal(denied.response.body.error.code, 'PERMISSION_DENIED');
  assert.equal(denied.nextCalls, 0);

  const allowed = invoke(requirePermission('chat:read'), { role: 'GROUP_MEMBER' });
  assert.equal(allowed.response.statusCode, null);
  assert.equal(allowed.nextCalls, 1);
});
