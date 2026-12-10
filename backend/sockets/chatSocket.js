/**
 * TITechChat handlers attached to the one canonical Socket.IO server.
 * No socket event creates a message; REST and Socket.IO share one persistence
 * authority and message writes always pass through the canonical service.
 */
import { authorizeConversation } from '../modules/chat/chat.service.js';

const attachedServers = new WeakSet();
const TYPING_EVENT_MIN_INTERVAL_MS = 400;

export function chatConversationRoom(tenantId, conversationId) {
  const tenant = String(tenantId || '').trim();
  const conversation = String(conversationId || '').trim();
  if (!tenant || !conversation) throw new TypeError('Tenant and conversation are required for a Chat room.');
  return `titech:chat:${tenant}:${conversation}`;
}

export async function authorizeConversationRoom(socket, conversationId) {
  if (!socket?.userId || !socket?.tenantId) {
    const error = new Error('Authenticated tenant membership is required.');
    error.code = 'CHAT_SOCKET_CONTEXT_REQUIRED';
    throw error;
  }
  return authorizeConversation({
    tenantObjectId: socket.tenantId,
    userId: socket.userId,
    conversationId,
  });
}

function safeAck(ack, result) {
  if (typeof ack === 'function') ack(result);
}

export function initChatSocket(io) {
  if (!io || typeof io.on !== 'function') {
    throw new TypeError('The canonical Socket.IO server is required.');
  }
  if (attachedServers.has(io)) return io;
  attachedServers.add(io);

  io.on('connection', (socket) => {
    socket.on('room:join', async (payload, ack) => {
      try {
        const conversationId = payload?.conversationId;
        await authorizeConversationRoom(socket, conversationId);
        const room = chatConversationRoom(socket.tenantId, conversationId);
        await socket.join(room);
        safeAck(ack, { success: true, conversationId: String(conversationId) });
        socket.emit('conversation:joined', { conversationId: String(conversationId) });
      } catch (error) {
        safeAck(ack, { success: false, code: error?.code || 'CHAT_ROOM_ACCESS_DENIED' });
        socket.emit('chat:error', { code: error?.code || 'CHAT_ROOM_ACCESS_DENIED', message: 'This conversation is not available to this account.' });
      }
    });

    socket.on('room:leave', async (payload, ack) => {
      try {
        const room = chatConversationRoom(socket.tenantId, payload?.conversationId);
        await socket.leave(room);
        safeAck(ack, { success: true });
      } catch {
        safeAck(ack, { success: false, code: 'CHAT_ROOM_LEAVE_FAILED' });
      }
    });

    const typing = async (payload, isTyping) => {
      const now = Date.now();
      const last = Number(socket.data?.lastChatTypingEventAt || 0);
      if (now - last < TYPING_EVENT_MIN_INTERVAL_MS) return;
      try {
        await authorizeConversationRoom(socket, payload?.conversationId);
        if (!socket.data) socket.data = {};
        socket.data.lastChatTypingEventAt = now;
        const room = chatConversationRoom(socket.tenantId, payload.conversationId);
        socket.to(room).emit(isTyping ? 'typing:start' : 'typing:stop', {
          conversationId: String(payload.conversationId),
          userId: String(socket.userId),
        });
      } catch {
        // Typing is ephemeral; rejected events are intentionally not broadcast.
      }
    };

    socket.on('typing:start', (payload) => typing(payload, true));
    socket.on('typing:stop', (payload) => typing(payload, false));
  });

  return io;
}

export default initChatSocket;
