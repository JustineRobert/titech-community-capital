import 'dotenv/config';
import mongoose from 'mongoose';
import { User } from '../models/User.js';
import Member from '../models/Member.js';
import { buildPendingMemberProfile } from '../services/memberRegistryProvisioning.js';

const APPLY_CHANGES = process.argv.includes('--apply');
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

async function backfillMemberRegistry() {
  if (!mongoUri) {
    throw new Error('MONGODB_URI or MONGO_URI is required.');
  }

  await mongoose.connect(mongoUri);

  const summary = {
    mode: APPLY_CHANGES ? 'apply' : 'dry-run',
    scanned: 0,
    created: 0,
    alreadyLinked: 0,
    eligible: 0,
    skipped: 0,
    skippedByReason: {},
  };

  const users = User.find({
    role: 'member',
    status: 'active',
    isActive: { $ne: false },
    deletedAt: null,
    tenantId: { $exists: true, $ne: null },
  })
    .select('_id tenantId name email phone role')
    .lean()
    .cursor();

  for await (const user of users) {
    summary.scanned += 1;
    const { profile, skipReason } = buildPendingMemberProfile(user);

    if (!profile) {
      summary.skipped += 1;
      summary.skippedByReason[skipReason] =
        (summary.skippedByReason[skipReason] || 0) + 1;
      continue;
    }

    const identity = {
      tenantId: profile.tenantId,
      userId: profile.userId,
    };
    const existing = await Member.exists(identity);
    if (existing) {
      summary.alreadyLinked += 1;
      continue;
    }

    summary.eligible += 1;
    if (!APPLY_CHANGES) continue;

    try {
      await Member.create(profile);
      summary.created += 1;
    } catch (error) {
      if (error?.code !== 11000) throw error;

      const concurrentlyLinked = await Member.exists(identity);
      if (!concurrentlyLinked) throw error;
      summary.alreadyLinked += 1;
    }
  }

  console.log(JSON.stringify(summary, null, 2));
}

try {
  await backfillMemberRegistry();
} catch (error) {
  console.error('Tenant member registry backfill failed:', error.message);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
