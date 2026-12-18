import assert from 'node:assert/strict';
import test from 'node:test';
import { hasPermission } from '../../../middleware/platformPermissions.js';

test('general participant roles are not implicitly authorized for UbuntuFloat network administration', () => {
  for (const role of ['MEMBER', 'PARTICIPANT', 'GROUP_MEMBER', 'FIELD_AGENT', 'AGENT', 'SUB_AGENT', 'OUTLET_OPERATOR']) {
    assert.equal(hasPermission({ role }, 'ubuntu-float:agent:read'), false, `${role} must not inherit agent-network administration`);
    assert.equal(hasPermission({ role }, 'ubuntu-float:agent:create'), false, `${role} must not create agent profiles`);
    assert.equal(hasPermission({ role }, 'ubuntu-float:position:attest'), false, `${role} must not attest outlet positions`);
    assert.equal(hasPermission({ role }, 'ubuntu-float:advance:application:create'), false, `${role} has no active advance-application route`);
  }
});

test('UbuntuFloat administrative roles receive only their explicitly assigned agent and observation actions', () => {
  assert.equal(hasPermission({ role: 'AGENT_NETWORK_ADMIN' }, 'ubuntu-float:agent:read'), true);
  assert.equal(hasPermission({ role: 'AGENT_NETWORK_ADMIN' }, 'ubuntu-float:agent:create'), true);
  assert.equal(hasPermission({ role: 'AGENT_NETWORK_ADMIN' }, 'ubuntu-float:position:attest'), true);
  assert.equal(hasPermission({ role: 'AGENT_NETWORK_REVIEWER' }, 'ubuntu-float:agent:review'), true);
  assert.equal(hasPermission({ role: 'AGENT_NETWORK_REVIEWER' }, 'ubuntu-float:agent:create'), false);
  assert.equal(hasPermission({ role: 'FLOAT_OPERATIONS_OFFICER' }, 'ubuntu-float:position:attest'), true);
  assert.equal(hasPermission({ role: 'FLOAT_AUDITOR' }, 'ubuntu-float:position:read'), true);
  assert.equal(hasPermission({ role: 'FLOAT_AUDITOR' }, 'ubuntu-float:position:attest'), false);
});

test('no role receives unimplemented approval, disbursement or repayment permissions', () => {
  for (const role of ['TENANT_ADMIN', 'HEAD_OFFICE', 'SUPER_AGENT', 'COMPLIANCE_OFFICER', 'APPROVER', 'AGENT_NETWORK_ADMIN']) {
    assert.equal(hasPermission({ role }, 'ubuntu-float:advance:approve'), false);
    assert.equal(hasPermission({ role }, 'ubuntu-float:disburse'), false);
    assert.equal(hasPermission({ role }, 'ubuntu-float:repayment:collect'), false);
    assert.equal(hasPermission({ role }, 'ubuntu-float:savings:recover'), false);
  }
});
