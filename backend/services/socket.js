// Canonical Socket.IO initialization for TITech Community Capital.
import { Server as SocketIOServer } from 'socket.io';
import config from '../config/index.js';
import authModule from '../middleware/auth.js';
import logger from '../utils/logger.js';
import initChatSocket from '../sockets/chatSocket.js';

function userPresenceRoom(tenantId, userId) {
  return `titech:presence:${String(tenantId)}:${String(userId)}`;
}

function createSocketServer(httpServer, options = {}) {
  const allowedOrigins = (config.corsOrigins || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: allowedOrigins,
      methods: ['GET', 'POST'],
      credentials: true,
    },
    transports: ['websocket', 'polling'],
    pingInterval: options.pingInterval || 25000,
    pingTimeout: options.pingTimeout || 20000,
    maxHttpBufferSize: options.maxHttpBufferSize || 1e6,
  });

  // HTTP and WebSocket connections resolve the same persisted identity and
  // session-version policy; claims supplied by the browser are not authority.
  io.use(async (socket, next) => {
    try {
      const authorization = socket.handshake.headers?.authorization || '';
      const headerToken = /^Bearer\s+(.+)$/i.exec(authorization)?.[1] || null;
      const token = socket.handshake.auth?.token || headerToken;
      if (!token) {
        const error = new Error('Authentication required.');
        error.code = 'AUTH_REQUIRED';
        throw error;
      }
      const authenticated = await authModule.authenticateSocketToken(token);
      const user = authenticated.user;
      if (!user?.tenantId) {
        const error = new Error('Tenant-scoped socket access is required.');
        error.code = 'TENANT_REQUIRED';
        throw error;
      }
      socket.user = user;
      socket.userId = String(user.id);
      socket.tenantId = String(user.tenantId);
      socket.userRole = String(user.role);
      socket.authenticatedAt = new Date();
      return next();
    } catch (error) {
      logger.warn?.('Socket authentication rejected.', {
        code: error?.code || 'SOCKET_AUTH_FAILED',
      });
      return next(new Error('Authentication error'));
    }
  });

  // Chat real-time handlers remain fail-closed until the release gates pass.
  // When enabled, they attach to this existing Socket.IO instance only.
  if (process.env.TITECH_CHAT_ENABLED === 'true') {
    initChatSocket(io);
  }

  io.on('connection', (socket) => {
    const room = userPresenceRoom(socket.tenantId, socket.userId);
    logger.info('WebSocket connected', { socketId: socket.id, userId: socket.userId });
    socket.join(room);

    socket.on('presence:status', (status) => {
      const validStatuses = ['online', 'away', 'offline', 'busy'];
      if (!validStatuses.includes(status)) return;
      socket.to(room).emit('presence:updated', {
        userId: socket.userId,
        status,
        timestamp: new Date(),
      });
    });

    socket.on('disconnect', () => {
      logger.info('WebSocket disconnected', { socketId: socket.id, userId: socket.userId });
      socket.to(room).emit('presence:updated', {
        userId: socket.userId,
        status: 'offline',
        timestamp: new Date(),
      });
    });

    socket.on('error', (error) => {
      logger.error('Socket error', { socketId: socket.id, error: error?.message || 'SOCKET_ERROR' });
    });
  });

  return io;
}

export { createSocketServer };
export default { createSocketServer };
