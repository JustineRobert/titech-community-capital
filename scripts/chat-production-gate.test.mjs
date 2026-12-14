import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateChatReadiness } from './chat-production-gate.mjs';

const source = {
  routeRegistry: "router.use('/api/v1/groups', groupRoutes);",
  frontendRoutes: "const TITechChatPage = lazyWithRecovery(() => import('../pages/TITechChat.jsx'), 'TITechChatPage'); const ROUTES = { CHAT: '/chat' }; <Route path={ROUTES.CHAT} element={<TITechChatPage />} />",
  frontendPagePath: 'frontend/src/pages/TITechChat.jsx',
  frontendPage: 'function TITechChat() { return <main><h1>TITechChat</h1></main>; }',
  socketService: 'const io = new SocketIOServer(httpServer);',
  bootstrap: 'createSocketServer(server)',
  chatSocket: "socket.on('room:join', (id) => joinRoom(socket, id));",
  socketConfig: 'createAdapter(redisPubClient, redisSubClient)',
  messageService: "const identity = { tenantObjectId }; Message.create({ tenantId: identity.tenantId }); Conversation.find({ tenantId: identity.tenantObjectId });",
  messageQueries: 'Message.find({ conversationId })',
  backendPackage: '{"type":"module","dependencies":{"@socket.io/redis-adapter":"^8.3.0"}}',
  e2eEvidence: { status: 'NOT_RUN', testIds: [] },
  navigationRegistry: "{ id: 'chat', featureFlag: 'VITE_TITECH_CHAT_ENABLED', platformDiscovery: { category: 'Communication and collaboration' } }",
  dashboard: "const chatItem = dashboardNavigation.find((item) => item.id === 'chat'); <article data-testid=\"dashboard-chat-card\"/> api.get('/api/v1/chat/status'); disabled={!chatAvailability.canUse}",
  platformHome: 'MessageCircle; item.platformDiscovery',
  chatRoutes: "router.get('/status', handler); import { resolveChatAvailability } from './chatAvailability.js';",
  chatAvailability: 'distributedDeliveryReady',
  chatPage: 'fetchChatAvailability; chatAvailability.canUse; TITechChat is not available',
};

test('current source profile remains blocked until API, protected workspace and socket integration are proven', () => {
  const result = evaluateChatReadiness(source);
  assert.equal(result.status, 'BLOCKED');
  assert.equal(result.productionApproved, false);
  assert.ok(result.blockers.some((item) => item.id === 'backend-api-mounted'));
  assert.ok(result.blockers.some((item) => item.id === 'socket-room-authorization'));
  assert.ok(result.blockers.some((item) => item.id === 'multi-user-browser-e2e'));
});

test('a complete evidence profile may advance only to independent E2E review, never production approval', () => {
  const ready = evaluateChatReadiness({
    ...source,
    routeRegistry: "router.use('/api/v1/chat', authenticate, tenantAuthorization, chatRoutes);",
    frontendRoutes: "const TITechChatPage = lazyWithRecovery(() => import('../pages/TITechChat.jsx'), 'TITechChatPage'); const ROUTES = { CHAT: '/chat' }; <Route element={<ProtectedRoute />}><Route element={<ProtectedLayout />}><Route path={ROUTES.CHAT} element={import.meta.env.VITE_TITECH_CHAT_ENABLED ? <TITechChatPage /> : <Navigate />} /></Route></Route>;",
    socketService: "initChatSocket(io);",
    chatSocket: 'authorizeConversation(socket.userId, socket.tenantId, conversationId); socket.join(room);',
    messageService: 'const identity = { tenantObjectId }; Message.create({ tenantId: identity.tenantId }); Conversation.find({ tenantId: identity.tenantObjectId });',
    messageQueries: 'Message.find({ tenantId: tenantId, conversationId: conversationId });',
    e2eEvidence: { status: 'PASS', testIds: ['chat-multi-user-1'] },
  });
  assert.equal(ready.status, 'READY_FOR_INDEPENDENT_E2E_REVIEW');
  assert.equal(ready.productionApproved, false);
});


test('TITechChat JSX transform contract rejects a .js page/import for JSX source', () => {
  const result = evaluateChatReadiness({
    ...source,
    frontendPagePath: 'frontend/src/pages/TITechChat.js',
    frontendRoutes: source.frontendRoutes.replace('TITechChat.jsx', 'TITechChat'),
  });
  const check = result.checks.find((item) => item.id === 'vite-jsx-page-extension');
  assert.equal(check?.status, 'BLOCKED');
});
