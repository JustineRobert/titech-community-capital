/**
 * TITechChat: add a concurrency-safe tenant/sender idempotency index.
 * Additive-only. Existing messages are never edited or deleted.
 * Duplicate historical keys stop the migration for an owner-reviewed cleanup.
 */
export async function up({ mongoose }) {
  if (!mongoose?.connection?.db) {
    throw new Error('An active MongoDB connection is required.');
  }

  const messages = mongoose.connection.db.collection('messages');
  const duplicateKeys = await messages.aggregate([
    {
      $match: {
        idempotencyKey: { $type: 'string' },
        tenantId: { $type: 'string' },
        senderId: { $exists: true },
      },
    },
    {
      $group: {
        _id: {
          tenantId: '$tenantId',
          senderId: '$senderId',
          idempotencyKey: '$idempotencyKey',
        },
        count: { $sum: 1 },
      },
    },
    { $match: { count: { $gt: 1 } } },
    { $limit: 1 },
  ]).toArray();

  if (duplicateKeys.length > 0) {
    throw new Error(
      'Cannot create the Chat idempotency index: duplicate historical keys exist. ' +
      'Review the affected messages through an approved data-governance process; ' +
      'this migration will not change or delete message records.',
    );
  }

  await messages.createIndex(
    { tenantId: 1, senderId: 1, idempotencyKey: 1 },
    {
      unique: true,
      partialFilterExpression: { idempotencyKey: { $type: 'string' } },
      name: 'message_tenant_sender_idempotency_unique',
    },
  );
}

export async function down() {
  throw new Error(
    'Automatic rollback is intentionally blocked: removing the Chat idempotency index ' +
    'would remove duplicate-message protection. Use a separately approved forward migration.',
  );
}
