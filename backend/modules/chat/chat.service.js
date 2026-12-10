/**
 * TITech Community Capital — canonical tenant-scoped Chat service.
 *
 * This service deliberately reuses the existing User, Conversation, Message
 * and MessageAudit models. It is not a second identity, tenant, notification,
 * or financial authority. Chat writes are isolated from all money services.
 */
import mongoose from 'mongoose';
import User from '../../models/User.js';
import Conversation from '../../models/Conversation.js';
import Message from '../../models/Message.js';
import MessageAudit from '../../models/MessageAudit.js';

const MAX_PAGE_SIZE = 100;
const MAX_CONVERSATION_PAGE = 100;

function chatError(statusCode, code, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.code = code;
  return error;
}

function objectId(value, field) {
  if (!mongoose.isValidObjectId(value)) {
    throw chatError(400, 'CHAT_INVALID_IDENTIFIER', `${field} is invalid.`);
  }
  return new mongoose.Types.ObjectId(value);
}

function normalizeIdentity({ user, tenantId, tenantObjectId }) {
  const actorId = user?.id ?? user?._id ?? user?.userId;
  // TITech intentionally has two tenant identifiers: Tenant._id (ObjectId)
  // for User/Conversation references, and Tenant.tenantId (string key) for
  // Message/MessageAudit partitioning. Both values must come from the
  // authenticated server-side tenant context, never request-body fields.
  const tenantKey = String(tenantId ?? '').trim();
  const canonicalTenantObjectId = tenantObjectId ?? user?.tenantId;
  if (!tenantKey) {
    throw chatError(403, 'CHAT_TENANT_CONTEXT_REQUIRED', 'An authenticated tenant context is required.');
  }
  return {
    actorId: objectId(actorId, 'Authenticated user'),
    tenantObjectId: objectId(canonicalTenantObjectId, 'Tenant'),
    tenantId: tenantKey,
    user,
  };
}

function auditActor(role) {
  const normalized = String(role || 'member').trim().toLowerCase();
  if (['platform_admin', 'super_admin', 'tenant_admin', 'institution_admin', 'group_admin', 'admin'].includes(normalized)) return 'ADMIN';
  if (normalized.includes('support')) return 'SUPPORT';
  if (normalized.includes('auditor') || normalized.includes('compliance')) return 'AUDITOR';
  return 'MEMBER';
}

function messageSenderRole(role) {
  return auditActor(role);
}

function displayName(user) {
  const candidate = user?.name || [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  return String(candidate || 'TITech Member').trim();
}

function publicUser(user) {
  if (!user) return null;
  return {
    id: String(user._id ?? user.id),
    name: displayName(user),
    role: user.role ?? null,
    avatar: user.avatar ?? user.profile?.avatar ?? null,
  };
}

function publicMessage(message, usersById = new Map()) {
  const value = typeof message?.toPublicJSON === 'function'
    ? message.toPublicJSON()
    : message?.toObject?.() ?? message;
  const sender = usersById.get(String(value.senderId)) ?? null;
  return {
    ...value,
    id: String(value.id ?? value._id),
    conversationId: String(value.conversationId),
    senderId: String(value.senderId),
    sender: publicUser(sender),
  };
}

async function loadTenantUsers(tenantObjectId, ids) {
  const uniqueIds = [...new Set(ids.filter(Boolean).map(String))];
  if (!uniqueIds.length) return new Map();
  const users = await User.find({
    _id: { $in: uniqueIds.map((id) => objectId(id, 'Participant')) },
    tenantId: tenantObjectId,
    status: 'active',
    isActive: true,
  })
    .select('_id name firstName lastName role avatar profile.avatar')
    .lean()
    .exec();
  return new Map(users.map((user) => [String(user._id), user]));
}

export async function authorizeConversation({ tenantId, tenantObjectId: canonicalTenantObjectId, userId, conversationId, session = null }) {
  const tenantObjectId = objectId(canonicalTenantObjectId ?? tenantId, 'Tenant');
  const actorObjectId = objectId(userId, 'Authenticated user');
  const conversationObjectId = objectId(conversationId, 'Conversation');
  let query = Conversation.findOne({
    _id: conversationObjectId,
    tenantId: tenantObjectId,
    participants: actorObjectId,
    status: 'ACTIVE',
    isDeleted: false,
  });
  if (session) query = query.session(session);
  const conversation = await query.exec();
  if (!conversation) {
    // Deliberately do not disclose whether the identifier exists in another tenant.
    throw chatError(404, 'CHAT_CONVERSATION_NOT_FOUND', 'Conversation was not found or is not available to this account.');
  }
  return conversation;
}

async function presentConversations(conversations, tenantObjectId, tenantId, actorId) {
  if (!conversations.length) return [];
  const participantIds = conversations.flatMap((conversation) => (conversation.participants || []).map(String));
  const messageIds = conversations.map((conversation) => conversation.lastMessage).filter(Boolean).map(String);
  const [usersById, lastMessages] = await Promise.all([
    loadTenantUsers(tenantObjectId, participantIds),
    messageIds.length
      ? Message.find({
          _id: { $in: messageIds.map((id) => objectId(id, 'Message')) },
          tenantId,
          isDeleted: false,
        }).sort({ createdAt: -1, _id: -1 }).exec()
      : Promise.resolve([]),
  ]);
  const messagesById = new Map(lastMessages.map((message) => [String(message._id), message]));
  return conversations.map((conversation) => {
    const participantProfiles = (conversation.participants || [])
      .map((id) => usersById.get(String(id)))
      .filter(Boolean)
      .map(publicUser);
    const lastMessage = conversation.lastMessage
      ? messagesById.get(String(conversation.lastMessage))
      : null;
    return {
      id: String(conversation._id),
      _id: String(conversation._id),
      type: conversation.type,
      title: conversation.title ?? null,
      description: conversation.description ?? null,
      participants: participantProfiles,
      admins: (conversation.admins || []).map(String),
      createdBy: conversation.createdBy ? String(conversation.createdBy) : null,
      status: conversation.status,
      unreadCount: Number(conversation.unreadCounts?.get?.(String(actorId)) || 0),
      lastMessage: lastMessage ? publicMessage(lastMessage, usersById) : null,
      lastMessageAt: conversation.lastMessageAt ?? null,
      lastActivityAt: conversation.lastActivityAt ?? conversation.updatedAt ?? conversation.createdAt,
      createdAt: conversation.createdAt,
      updatedAt: conversation.updatedAt,
    };
  });
}

export async function listConversations({ user, tenantId, tenantObjectId, limit = 50 }) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const boundedLimit = Math.min(MAX_CONVERSATION_PAGE, Math.max(1, Number(limit) || 50));
  const conversations = await Conversation.find({
    tenantId: identity.tenantObjectId,
    participants: identity.actorId,
    status: 'ACTIVE',
    isDeleted: false,
  })
    .sort({ lastActivityAt: -1, _id: -1 })
    .limit(boundedLimit)
    .exec();
  const rows = await presentConversations(conversations, identity.tenantObjectId, identity.tenantId, identity.actorId);
  return rows;
}

export async function getConversation({ user, tenantId, tenantObjectId, conversationId }) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const conversation = await authorizeConversation({
    tenantObjectId: identity.tenantObjectId,
    userId: identity.actorId,
    conversationId,
  });
  const [row] = await presentConversations([conversation], identity.tenantObjectId, identity.tenantId, identity.actorId);
  return row;
}

export async function createDirectConversation({ user, tenantId, tenantObjectId, participantId }) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const peerId = objectId(participantId, 'Conversation participant');
  if (peerId.equals(identity.actorId)) {
    throw chatError(400, 'CHAT_SELF_CONVERSATION_NOT_ALLOWED', 'A direct conversation requires another member.');
  }
  const peer = await User.findOne({
    _id: peerId,
    tenantId: identity.tenantObjectId,
    status: 'active',
    isActive: true,
  }).select('_id').lean().exec();
  if (!peer) {
    throw chatError(404, 'CHAT_PARTICIPANT_NOT_FOUND', 'The selected participant is not available in this institution.');
  }
  const conversation = await Conversation.findOrCreateDM(
    identity.tenantObjectId,
    identity.actorId,
    peerId,
  );
  if (!conversation || conversation.status !== 'ACTIVE' || conversation.isDeleted) {
    throw chatError(409, 'CHAT_CONVERSATION_NOT_ACTIVE', 'This direct conversation is not currently available.');
  }
  return getConversation({ user, tenantId: identity.tenantId, tenantObjectId: identity.tenantObjectId, conversationId: conversation._id });
}

export async function getConversationMessages({ user, tenantId, tenantObjectId, conversationId, page = 1, limit = 50 }) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const conversation = await authorizeConversation({
    tenantObjectId: identity.tenantObjectId,
    userId: identity.actorId,
    conversationId,
  });
  const pageNumber = Math.max(1, Number.parseInt(page, 10) || 1);
  const pageSize = Math.min(MAX_PAGE_SIZE, Math.max(1, Number.parseInt(limit, 10) || 50));
  const filter = {
    tenantId: identity.tenantId,
    conversationId: conversation._id,
    isDeleted: false,
  };
  const [documents, total] = await Promise.all([
    Message.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize)
      .exec(),
    Message.countDocuments(filter),
  ]);
  const usersById = await loadTenantUsers(
    identity.tenantObjectId,
    documents.map((message) => message.senderId),
  );
  return {
    data: documents.reverse().map((message) => publicMessage(message, usersById)),
    pagination: {
      page: pageNumber,
      limit: pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
      hasNextPage: pageNumber * pageSize < total,
      hasPreviousPage: pageNumber > 1,
    },
  };
}

function normalizeMessageBody(value) {
  if (typeof value !== 'string') {
    throw chatError(400, 'CHAT_MESSAGE_BODY_REQUIRED', 'A text message is required.');
  }
  const body = value.trim();
  if (!body) throw chatError(400, 'CHAT_MESSAGE_BODY_REQUIRED', 'A text message is required.');
  if (body.length > 5000) throw chatError(413, 'CHAT_MESSAGE_TOO_LARGE', 'Messages cannot exceed 5,000 characters.');
  return body;
}

function normalizeIdempotencyKey(value) {
  const key = String(value || '').trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/.test(key)) {
    throw chatError(400, 'CHAT_IDEMPOTENCY_KEY_REQUIRED', 'A valid Idempotency-Key is required for message submission.');
  }
  return key;
}

export async function createMessage({
  user,
  tenantId,
  tenantObjectId,
  conversationId,
  body,
  idempotencyKey,
  requestId = null,
  correlationId = null,
}) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const conversationObjectId = objectId(conversationId, 'Conversation');
  const normalizedBody = normalizeMessageBody(body);
  const normalizedKey = normalizeIdempotencyKey(idempotencyKey);
  const session = await mongoose.startSession();
  let result = null;

  try {
    await session.withTransaction(async () => {
      const conversation = await authorizeConversation({
        tenantObjectId: identity.tenantObjectId,
        userId: identity.actorId,
        conversationId: conversationObjectId,
        session,
      });

      const prior = await Message.findOne({
        tenantId: identity.tenantId,
        senderId: identity.actorId,
        idempotencyKey: normalizedKey,
      }).session(session).exec();
      if (prior) {
        if (!prior.conversationId.equals(conversationObjectId)) {
          throw chatError(409, 'CHAT_IDEMPOTENCY_KEY_REUSED', 'This message request identifier has already been used for another conversation.');
        }
        result = { message: prior.toPublicJSON(), created: false };
        return;
      }

      const [message] = await Message.create([{
        tenantId: identity.tenantId,
        conversationId: conversationObjectId,
        senderId: identity.actorId,
        senderRole: messageSenderRole(identity.user?.role),
        body: normalizedBody,
        messageType: 'TEXT',
        attachments: [],
        idempotencyKey: normalizedKey,
      }], { session });

      const unreadIncrements = Object.fromEntries(
        (conversation.participants || [])
          .filter((participantId) => !participantId.equals(identity.actorId))
          .map((participantId) => [`unreadCounts.${participantId.toString()}`, 1]),
      );
      const activityUpdate = await Conversation.updateOne({
        _id: conversation._id,
        tenantId: identity.tenantObjectId,
        participants: identity.actorId,
        status: 'ACTIVE',
        isDeleted: false,
      }, {
        $set: {
          lastMessage: message._id,
          lastMessageAt: message.createdAt,
          lastActivityAt: message.createdAt,
        },
        ...(Object.keys(unreadIncrements).length ? { $inc: unreadIncrements } : {}),
      }, { session });
      if ((activityUpdate.matchedCount ?? activityUpdate.n ?? 0) !== 1) {
        throw chatError(409, 'CHAT_CONVERSATION_CHANGED', 'Conversation access changed while sending the message.');
      }

      await MessageAudit.log({
        action: 'MESSAGE_CREATED',
        tenantId: identity.tenantId,
        conversationId: conversation._id,
        messageId: message._id,
        userId: identity.actorId,
        actingAs: auditActor(identity.user?.role),
        requestId,
        correlationId,
        metadata: {
          messageType: 'TEXT',
          bodyLength: normalizedBody.length,
        },
        session,
      });
      result = { message: message.toPublicJSON(), created: true };
    }, {
      readConcern: { level: 'snapshot' },
      writeConcern: { w: 'majority' },
      readPreference: 'primary',
    });

    const senderProfiles = await loadTenantUsers(identity.tenantObjectId, [identity.actorId]);
    return {
      ...result,
      message: publicMessage(result.message, senderProfiles),
    };
  } catch (error) {
    if (error?.code === 11000) {
      const prior = await Message.findOne({
        tenantId: identity.tenantId,
        senderId: identity.actorId,
        idempotencyKey: normalizedKey,
      }).exec();
      if (prior?.conversationId?.equals(conversationObjectId)) {
        const senderProfiles = await loadTenantUsers(identity.tenantObjectId, [identity.actorId]);
        return { message: publicMessage(prior.toPublicJSON(), senderProfiles), created: false };
      }
      if (prior) throw chatError(409, 'CHAT_IDEMPOTENCY_KEY_REUSED', 'This message request identifier has already been used.');
    }
    if ([20, 251, 303].includes(Number(error?.code)) || /Transaction numbers are only allowed|replica set|transaction support/i.test(String(error?.message || ''))) {
      throw chatError(503, 'CHAT_TRANSACTION_SUPPORT_REQUIRED', 'Chat message persistence requires a transaction-capable MongoDB deployment.');
    }
    throw error;
  } finally {
    await session.endSession();
  }
}

export async function markConversationRead({ user, tenantId, tenantObjectId, conversationId, requestId = null, correlationId = null }) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const session = await mongoose.startSession();
  let messagesMarked = 0;
  try {
    await session.withTransaction(async () => {
      const conversation = await authorizeConversation({
        tenantObjectId: identity.tenantObjectId,
        userId: identity.actorId,
        conversationId,
        session,
      });
      const unreadFilter = {
        tenantId: identity.tenantId,
        conversationId: conversation._id,
        senderId: { $ne: identity.actorId },
        isDeleted: false,
        'readBy.user': { $ne: identity.actorId },
      };
      const update = await Message.updateMany(unreadFilter, {
        $push: { readBy: { user: identity.actorId, readAt: new Date() } },
        $inc: { readCount: 1 },
      }, { session, runValidators: true });
      messagesMarked = update.modifiedCount ?? update.nModified ?? 0;
      await Conversation.updateOne({
        _id: conversation._id,
        tenantId: identity.tenantObjectId,
        participants: identity.actorId,
        isDeleted: false,
      }, {
        $set: { [`unreadCounts.${identity.actorId.toString()}`]: 0 },
      }, { session });
      await MessageAudit.log({
        action: 'MESSAGE_READ',
        tenantId: identity.tenantId,
        conversationId: conversation._id,
        userId: identity.actorId,
        actingAs: auditActor(identity.user?.role),
        requestId,
        correlationId,
        metadata: { messagesMarked },
        session,
      });
    }, {
      readConcern: { level: 'snapshot' },
      writeConcern: { w: 'majority' },
      readPreference: 'primary',
    });
    return { conversationId: String(conversationId), messagesMarked };
  } catch (error) {
    if ([20, 251, 303].includes(Number(error?.code)) || /Transaction numbers are only allowed|replica set|transaction support/i.test(String(error?.message || ''))) {
      throw chatError(503, 'CHAT_TRANSACTION_SUPPORT_REQUIRED', 'Chat read-state updates require a transaction-capable MongoDB deployment.');
    }
    throw error;
  } finally {
    await session.endSession();
  }
}

export async function editMessage({ user, tenantId, tenantObjectId, messageId, body, requestId = null, correlationId = null }) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const normalizedBody = normalizeMessageBody(body);
  const messageObjectId = objectId(messageId, 'Message');
  const session = await mongoose.startSession();
  let output;
  try {
    await session.withTransaction(async () => {
      const message = await Message.findOne({
        _id: messageObjectId,
        tenantId: identity.tenantId,
        senderId: identity.actorId,
        isDeleted: false,
      }).session(session).exec();
      if (!message) throw chatError(404, 'CHAT_MESSAGE_NOT_FOUND', 'Message was not found or cannot be edited by this account.');
      await authorizeConversation({ tenantObjectId: identity.tenantObjectId, userId: identity.actorId, conversationId: message.conversationId, session });
      message.$session(session);
      await message.editMessage(normalizedBody, identity.actorId);
      await MessageAudit.log({
        action: 'MESSAGE_EDITED', tenantId: identity.tenantId,
        conversationId: message.conversationId, messageId: message._id,
        userId: identity.actorId, actingAs: auditActor(identity.user?.role),
        requestId, correlationId,
        metadata: { bodyLength: normalizedBody.length }, session,
      });
      output = message.toPublicJSON();
    }, { readConcern: { level: 'snapshot' }, writeConcern: { w: 'majority' }, readPreference: 'primary' });
    return output;
  } finally {
    await session.endSession();
  }
}

export async function deleteMessage({ user, tenantId, tenantObjectId, messageId, requestId = null, correlationId = null }) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const messageObjectId = objectId(messageId, 'Message');
  const session = await mongoose.startSession();
  let output;
  try {
    await session.withTransaction(async () => {
      const message = await Message.findOne({
        _id: messageObjectId, tenantId: identity.tenantId,
        senderId: identity.actorId, isDeleted: false,
      }).session(session).exec();
      if (!message) throw chatError(404, 'CHAT_MESSAGE_NOT_FOUND', 'Message was not found or cannot be deleted by this account.');
      await authorizeConversation({ tenantObjectId: identity.tenantObjectId, userId: identity.actorId, conversationId: message.conversationId, session });
      message.$session(session);
      await message.softDelete(identity.actorId);
      await MessageAudit.log({
        action: 'MESSAGE_DELETED', tenantId: identity.tenantId,
        conversationId: message.conversationId, messageId: message._id,
        userId: identity.actorId, actingAs: auditActor(identity.user?.role),
        requestId, correlationId, metadata: { softDeleted: true }, session,
      });
      output = message.toPublicJSON();
    }, { readConcern: { level: 'snapshot' }, writeConcern: { w: 'majority' }, readPreference: 'primary' });
    return output;
  } finally {
    await session.endSession();
  }
}

export async function searchConversationMessages({ user, tenantId, tenantObjectId, conversationId, query, limit = 50 }) {
  const identity = normalizeIdentity({ user, tenantId, tenantObjectId });
  const conversation = await authorizeConversation({ tenantObjectId: identity.tenantObjectId, userId: identity.actorId, conversationId });
  const term = String(query || '').trim();
  if (term.length < 2 || term.length > 120) {
    throw chatError(400, 'CHAT_SEARCH_QUERY_INVALID', 'Search text must contain between 2 and 120 characters.');
  }
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const documents = await Message.find({
    tenantId: identity.tenantId,
    conversationId: conversation._id,
    isDeleted: false,
    body: { $regex: escaped, $options: 'i' },
  }).sort({ createdAt: -1, _id: -1 }).limit(Math.min(MAX_PAGE_SIZE, Math.max(1, Number(limit) || 50))).exec();
  const usersById = await loadTenantUsers(identity.tenantObjectId, documents.map((message) => message.senderId));
  return documents.map((message) => publicMessage(message, usersById));
}

export default Object.freeze({
  authorizeConversation,
  listConversations,
  getConversation,
  createDirectConversation,
  getConversationMessages,
  createMessage,
  markConversationRead,
  editMessage,
  deleteMessage,
  searchConversationMessages,
});
