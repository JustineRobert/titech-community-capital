import assert from 'node:assert/strict';
import test from 'node:test';
import mongoose from 'mongoose';
import Member from '../../models/Member.js';
import { buildPendingMemberProfile } from '../../services/memberRegistryProvisioning.js';

const tenantId = new mongoose.Types.ObjectId();
const userId = new mongoose.Types.ObjectId();

test('builds a linked pending member profile without granting membership or KYC approval', async () => {
  const { profile, skipReason } = buildPendingMemberProfile({
    _id: userId,
    tenantId,
    role: 'member',
    name: '  Amina   N.   Kato ',
    email: 'amina@example.test',
    phone: '+256782397907',
  });

  assert.equal(skipReason, null);
  assert.equal(String(profile.tenantId), String(tenantId));
  assert.equal(String(profile.userId), String(userId));
  assert.match(profile.memberNumber, /^MBR-[A-F0-9]{32}$/);
  assert.equal(profile.firstName, 'Amina');
  assert.equal(profile.otherNames, 'N.');
  assert.equal(profile.lastName, 'Kato');
  assert.equal(profile.memberStatus, 'PENDING');
  assert.equal(profile.kycStatus, 'PENDING');
  assert.equal(profile.kycVerified, false);
  await new Member(profile).validate();
});

test('skips accounts that cannot produce a complete canonical member profile', () => {
  const withoutPhone = buildPendingMemberProfile({
    _id: userId,
    tenantId,
    role: 'member',
    name: 'Amina Kato',
  });
  const withoutSurname = buildPendingMemberProfile({
    _id: userId,
    tenantId,
    role: 'member',
    name: 'Amina',
    phone: '+256782397907',
  });
  const nonMember = buildPendingMemberProfile({
    _id: userId,
    tenantId,
    role: 'tenant_admin',
    name: 'Amina Kato',
    phone: '+256782397907',
  });

  assert.equal(withoutPhone.skipReason, 'phone_number_incomplete');
  assert.equal(withoutSurname.skipReason, 'full_name_incomplete');
  assert.equal(nonMember.skipReason, 'account_role_not_member');
});
