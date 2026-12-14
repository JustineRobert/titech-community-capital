/** Canonical authenticated TITechChat HTTP routes. */
import express from 'express';
import mongoose from 'mongoose';
import redis from '../../services/redis.js';
import { resolveChatAvailability } from './chatAvailability.js';
import {
  listConversations,
  getConversation,
  createDirectConversation,
  getConversationMessages,
  createMessage,
  markConversationRead,
  editMessage,
  deleteMessage,
  searchConversationMessages,
} from './chat.service.js';
import { chatConversationRoom } from '../../sockets/chatSocket.js';

const router = express.Router();

// Safe, authenticated capability discovery. The parent API registry applies
// canonical authentication and tenant authorization before this router.
// Availability is not authorization, and no infrastructure details are exposed.
router.get('/status', (req, res) => {
  const io = req.app?.locals?.io ?? req.app?.locals?.socketServer;
  const availability = resolveChatAvailability({
    enabled: process.env.TITECH_CHAT_ENABLED === 'true',
    persistenceReady: mongoose.connection.readyState === 1,
    socketReady: Boolean(io),
    redisReady: typeof redis.isReady === 'function' && redis.isReady(),
    distributedDeliveryReady: io?.titechChatRedisAdapterReady === true,
  });

  return res.json({
    success: true,
    data: {
      ...availability,
      checkedAt: new Date().toISOString(),
    },
    requestId: req.requestId ?? null,
    correlationId: req.correlationId ?? req.requestId ?? null,
  });
});

// Fail-closed release flag. Chat is unavailable until the complete Chat
// security, Redis and multi-user E2E release gates are independently verified.
router.use((req, res, next) => {
  if (process.env.TITECH_CHAT_ENABLED !== 'true') {
    return res.status(503).json({
      success: false,
      error: {
        code: 'CHAT_DISABLED',
        message: 'TITechChat is not enabled in this environment.',
      },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }
  return next();
});

function identity(req) {
  return {
    user: req.user,
    // tenantMiddleware resolves this object from the authenticated tenant key.
    // Keep both canonical Mongo ownership and the stable string partition key.
    tenantObjectId: req.tenant?._id ?? req.user?.tenantId,
    tenantId: req.tenant?.tenantId ?? req.tenantId,
  };
}

function fail(res, req, error) {
  const status = Number(error?.statusCode) || 500;
  const code = error?.code || 'CHAT_REQUEST_FAILED';
  const message = status < 500
    ? error.message
    : 'The Chat request could not be completed.';
  return res.status(status).json({
    success: false,
    error: { code, message },
    requestId: req.requestId ?? null,
    correlationId: req.correlationId ?? req.requestId ?? null,
  });
}

function handle(handler) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (error) {
      fail(res, req, error);
    }
  };
}

router.get('/conversations', handle(async (req, res) => {
  const data = await listConversations({ ...identity(req), limit: req.query.limit });
  res.json({ success: true, data });
}));

// New direct conversations are limited to active users in the caller's tenant.
// Group conversation creation remains unavailable until the existing group
// membership and moderator policy is connected to this domain service.
router.post('/conversations', handle(async (req, res) => {
  if (String(req.body?.type || 'DM').toUpperCase() !== 'DM') {
    return res.status(409).json({
      success: false,
      error: { code: 'CHAT_GROUP_CREATION_NOT_ENABLED', message: 'Group conversations are not enabled in this release.' },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }
  const participants = Array.isArray(req.body?.participants) ? req.body.participants : [];
  const actorId = String(req.user?.id ?? req.user?._id ?? req.user?.userId ?? '');
  const peers = [...new Set(participants.map(String).filter((id) => id && id !== actorId))];
  if (peers.length > 1) {
    return res.status(409).json({
      success: false,
      error: { code: 'CHAT_DIRECT_CONVERSATION_REQUIRES_ONE_PEER', message: 'A direct conversation can contain exactly one other participant.' },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }
  const participantId = req.body?.participantId ?? req.body?.userId ?? peers[0];
  const data = await createDirectConversation({ ...identity(req), participantId });
  res.status(200).json({ success: true, data });
}));

router.get('/conversations/:conversationId', handle(async (req, res) => {
  const data = await getConversation({ ...identity(req), conversationId: req.params.conversationId });
  res.json({ success: true, data });
}));

router.get('/conversations/:conversationId/messages', handle(async (req, res) => {
  const result = await getConversationMessages({
    ...identity(req),
    conversationId: req.params.conversationId,
    page: req.query.page,
    limit: req.query.limit,
  });
  res.json({ success: true, data: result.data, pagination: result.pagination });
}));

router.post('/conversations/:conversationId/messages', handle(async (req, res) => {
  if (Array.isArray(req.body?.attachments) && req.body.attachments.length > 0) {
    return res.status(409).json({
      success: false,
      error: { code: 'CHAT_ATTACHMENTS_NOT_ENABLED', message: 'Private attachments are not enabled until the approved storage and malware-scanning controls are available.' },
      requestId: req.requestId ?? null,
      correlationId: req.correlationId ?? req.requestId ?? null,
    });
  }
  const idempotencyKey = req.get('Idempotency-Key') || req.body?.clientMessageId;
  const result = await createMessage({
    ...identity(req),
    conversationId: req.params.conversationId,
    body: req.body?.content ?? req.body?.body,
    idempotencyKey,
    requestId: req.requestId,
    correlationId: req.correlationId,
  });
  const room = chatConversationRoom(identity(req).tenantObjectId, req.params.conversationId);
  const io = req.app?.locals?.io ?? req.app?.locals?.socketServer;
  if (result.created && io) {
    io.to(room).emit('message:new', result.message);
    io.to(room).emit('conversation:update', {
      conversationId: req.params.conversationId,
      lastMessage: result.message,
      lastActivityAt: result.message.createdAt,
    });
  }
  res.status(result.created ? 201 : 200).json({ success: true, data: result.message, idempotentReplay: !result.created });
}));

router.post('/conversations/:conversationId/read', handle(async (req, res) => {
  const data = await markConversationRead({
    ...identity(req),
    conversationId: req.params.conversationId,
    requestId: req.requestId,
    correlationId: req.correlationId,
  });
  const io = req.app?.locals?.io ?? req.app?.locals?.socketServer;
  if (io) io.to(chatConversationRoom(identity(req).tenantObjectId, req.params.conversationId)).emit('conversation:read', {
    conversationId: req.params.conversationId,
    userId: String(req.user?.id ?? req.user?._id ?? req.user?.userId),
  });
  res.json({ success: true, data });
}));

router.get('/conversations/:conversationId/search', handle(async (req, res) => {
  const data = await searchConversationMessages({
    ...identity(req),
    conversationId: req.params.conversationId,
    query: req.query.q,
    limit: req.query.limit,
  });
  res.json({ success: true, data });
}));

router.patch('/messages/:messageId', handle(async (req, res) => {
  const data = await editMessage({
    ...identity(req),
    messageId: req.params.messageId,
    body: req.body?.body ?? req.body?.content,
    requestId: req.requestId,
    correlationId: req.correlationId,
  });
  const io = req.app?.locals?.io ?? req.app?.locals?.socketServer;
  if (io && data?.conversationId) {
    io.to(chatConversationRoom(identity(req).tenantObjectId, data.conversationId)).emit('message:update', data);
  }
  res.json({ success: true, data });
}));

router.delete('/messages/:messageId', handle(async (req, res) => {
  const data = await deleteMessage({
    ...identity(req),
    messageId: req.params.messageId,
    requestId: req.requestId,
    correlationId: req.correlationId,
  });
  const io = req.app?.locals?.io ?? req.app?.locals?.socketServer;
  if (io && data?.conversationId) {
    io.to(chatConversationRoom(identity(req).tenantObjectId, data.conversationId)).emit('message:delete', data);
  }
  res.json({ success: true, data });
}));

export default router;
