import crypto from 'node:crypto';
import mongoose from 'mongoose';
import Member from '../models/Member.js';

const E164_PHONE_PATTERN = /^\+[1-9]\d{7,14}$/;

export function buildPendingMemberProfile(user) {
  const userId = user?._id ?? user?.id;
  const tenantId = user?.tenantId;

  if (String(user?.role ?? '').trim().toLowerCase() !== 'member') {
    return { profile: null, skipReason: 'account_role_not_member' };
  }

  if (
    !mongoose.Types.ObjectId.isValid(userId) ||
    !mongoose.Types.ObjectId.isValid(tenantId)
  ) {
    return { profile: null, skipReason: 'account_tenant_or_id_invalid' };
  }

  const nameParts = String(user?.name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const phoneNumber = String(user?.phone ?? user?.phoneNumber ?? '').trim();

  if (nameParts.length < 2) {
    return { profile: null, skipReason: 'full_name_incomplete' };
  }

  if (!E164_PHONE_PATTERN.test(phoneNumber)) {
    return { profile: null, skipReason: 'phone_number_incomplete' };
  }

  const [firstName, ...remainingNameParts] = nameParts;
  const lastName = remainingNameParts.pop();

  return {
    profile: {
      tenantId: new mongoose.Types.ObjectId(String(tenantId)),
      userId: new mongoose.Types.ObjectId(String(userId)),
      memberNumber: `MBR-${crypto.randomUUID().replaceAll('-', '').toUpperCase()}`,
      firstName,
      otherNames: remainingNameParts.join(' ') || undefined,
      lastName,
      email: user.email,
      phoneNumber,
      memberStatus: 'PENDING',
      kycStatus: 'PENDING',
      kycVerified: false,
    },
    skipReason: null,
  };
}

export async function provisionPendingMemberForUser(user, { session } = {}) {
  const { profile, skipReason } = buildPendingMemberProfile(user);
  if (!profile) {
    return { member: null, created: false, skipReason };
  }

  const query = Member.findOne({
    tenantId: profile.tenantId,
    userId: profile.userId,
  });
  if (session) query.session(session);

  const existing = await query.lean().exec();
  if (existing) {
    return { member: existing, created: false, skipReason: null };
  }

  const [member] = await Member.create([profile], session ? { session } : {});
  return { member, created: true, skipReason: null };
}
