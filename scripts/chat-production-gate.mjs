#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RUN_ID = process.env.TITECH_I18N_RUN_ID || '2026-11-21-1146Z';
if (!/^[A-Za-z0-9][A-Za-z0-9_-]{2,63}$/.test(RUN_ID)) throw new Error('TITECH_I18N_RUN_ID must be 3-64 letters, digits, hyphens or underscores.');
const REPORT_PATH = path.join(ROOT, 'reports/i18n-human-review', RUN_ID, 'chat-production-gate.json');

function read(relativePath) {
  const file = path.join(ROOT, relativePath);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

export function evaluateChatReadiness(sources) {
  const failures = [];
  const checks = [];
  const add = (id, pass, evidence, blocker) => {
    checks.push({ id, status: pass ? 'PASS' : 'BLOCKED', evidence });
    if (!pass) failures.push({ id, reason: blocker });
  };
  const backendRoutesMounted = /(?:router|app)\.use\s*\(\s*['"`][^'"`]*chat/i.test(sources.routeRegistry)
    || /chatRoutes|chatRouter|communicationRoutes/.test(sources.routeRegistry);
  add('backend-api-mounted', backendRoutesMounted, 'Canonical backend route registry scan.', 'The chat API is not mounted in backend/routes/index.js. The existing legacy route modules are not composed into the canonical API registry.');

  // Support route constants and feature-flagged JSX elements. The real
  // AppRoutes implementation intentionally uses a conditional element, so a
  // tag-immediately-after-element regex would incorrectly mark it missing.
  const protectedWrapper = /<Route\s+element=\{\s*<ProtectedRoute\s*\/>\s*\}\s*>[\s\S]*?<Route\s+element=\{\s*<ProtectedLayout\s*\/>\s*\}\s*>/s.exec(sources.frontendRoutes);
  const chatRouteIndex = sources.frontendRoutes.indexOf('path={ROUTES.CHAT}');
  const protectedWorkspaceRegistered = /CHAT\s*:\s*['"]\/chat['"]/.test(sources.frontendRoutes)
    && /TITechChatPage/.test(sources.frontendRoutes)
    && /VITE_TITECH_CHAT_ENABLED/.test(sources.frontendRoutes)
    && Boolean(protectedWrapper && chatRouteIndex > protectedWrapper.index);
  add('protected-workspace-route', protectedWorkspaceRegistered, 'Protected React Router registration scan.', 'No authenticated member-to-member Chat workspace route is registered; /chat-with-titech resolves to the public guided-chat page.');

  const chatPageUsesJsxExtension = sources.frontendPagePath === 'frontend/src/pages/TITechChat.jsx'
    && /import\s*\(\s*['"]\.\.\/pages\/TITechChat\.jsx['"]\s*\)/.test(sources.frontendRoutes)
    && typeof sources.frontendPage === 'string'
    && /<\/?[A-Za-z][^>]*>/.test(sources.frontendPage);
  add('vite-jsx-page-extension', chatPageUsesJsxExtension, 'The canonical lazy route imports the JSX page through an explicit .jsx extension.', 'The TITechChat page contains JSX and must use the .jsx extension consistently with the Vite/OXC parser configuration.');

  const chatHandlerAttached = /initChatSocket|registerChatSocket|attachChatHandlers|chat:message/.test(sources.socketService)
    || /initChatSocket|registerChatSocket|attachChatHandlers|chat:message/.test(sources.bootstrap);
  add('canonical-socket-integration', chatHandlerAttached, 'Canonical Socket.IO service and bootstrap scan.', 'The existing canonical Socket.IO server does not attach the Chat event handlers. An additional independent Socket.IO server must not be introduced.');

  const roomAuthorization = /authorizeConversation|assertConversationAccess|conversationAccess|canJoinConversation/.test(sources.chatSocket)
    && /tenantId/.test(sources.chatSocket);
  add('socket-room-authorization', roomAuthorization, 'Chat socket room-join implementation scan.', 'The legacy room manager joins arbitrary conversation rooms without tenant-scoped membership verification.');

  let backendPackage = {};
  try { backendPackage = JSON.parse(sources.backendPackage || '{}'); } catch { backendPackage = {}; }
  const hasRedisAdapterDependency = Boolean(
    backendPackage.dependencies?.['@socket.io/redis-adapter'] ||
    backendPackage.optionalDependencies?.['@socket.io/redis-adapter']
  );
  const durableRedisAdapter = hasRedisAdapterDependency && /createAdapter\s*\(/.test(sources.socketService + sources.socketConfig);
  add('redis-socket-adapter', durableRedisAdapter, 'Socket.IO Redis adapter configuration scan.', 'No Redis Socket.IO adapter configuration was found in the canonical Socket.IO service/configuration.');

  const tenantScopedMessagePersistence = /tenantObjectId/.test(sources.messageService)
    && /tenantId\s*:\s*identity\.tenantId/.test(sources.messageService)
    && /tenantId\s*:\s*identity\.tenantObjectId/.test(sources.messageService)
    && /tenantId\s*:\s*[^,\n]+/.test(sources.messageQueries);
  add('tenant-scoped-message-persistence', tenantScopedMessagePersistence, 'Canonical dual tenant-identifier and message-query source scan.', 'Chat must preserve TITech tenant identity types: Tenant._id ObjectId for User/Conversation ownership and the server-resolved tenant key string for Message/MessageAudit partitioning.');

  const supportedMessageModule = !/require\s*\(/.test(sources.messageService) && /"type"\s*:\s*"module"/.test(sources.backendPackage);
  add('module-format-compatibility', supportedMessageModule, 'Backend package module type and canonical message service scan.', 'The legacy chat services use CommonJS require() inside the backend ESM package scope, so the legacy service cannot be treated as an operational ESM integration.');

  const browserEvidence = sources.e2eEvidence && sources.e2eEvidence.status === 'PASS' && Array.isArray(sources.e2eEvidence.testIds) && sources.e2eEvidence.testIds.length > 0;
  add('multi-user-browser-e2e', Boolean(browserEvidence), 'Committed Chat browser evidence record.', 'No executed multi-user Playwright evidence is present for persistence, real-time delivery, receipts, reload/recovery and tenant-isolation scenarios.');

  const navigationDiscovery = /id:\s*['"]chat['"][^}]*platformDiscovery:\s*\{/.test(sources.navigationRegistry)
    && /Communication and collaboration/.test(sources.navigationRegistry)
    && /VITE_TITECH_CHAT_ENABLED/.test(sources.navigationRegistry);
  add('canonical-navigation-discovery', navigationDiscovery, 'Canonical navigation registry metadata and frontend discovery flag scan.', 'TITechChat must be discoverable from the existing authenticated navigation registry with accurate communication metadata.');

  const dashboardShortcut = /item\.id\s*===\s*['"]chat['"]/.test(sources.dashboard)
    && /dashboard-chat-card/.test(sources.dashboard)
    && /api\.get\(["']\/api\/v1\/chat\/status/.test(sources.dashboard)
    && /disabled=\{!chatAvailability\.canUse\}/.test(sources.dashboard);
  add('dashboard-chat-shortcut', dashboardShortcut, 'Dashboard shortcut, server availability lookup and disabled-state source scan.', 'The Dashboard must expose a role/feature-filtered TITechChat shortcut and must not present an unverified backend as operational.');

  const platformDirectory = /MessageCircle/.test(sources.platformHome)
    && /item\.platformDiscovery/.test(sources.platformHome)
    && navigationDiscovery;
  add('platform-home-discovery', platformDirectory, 'Platform Home canonical registry-derived service directory and icon scan.', 'TITechChat must be listed in the existing Platform Home directory without creating a second catalogue.');

  const backendAvailability = /router\.get\(['"]\/status['"]/.test(sources.chatRoutes)
    && /resolveChatAvailability/.test(sources.chatRoutes)
    && /distributedDeliveryReady/.test(sources.chatAvailability);
  add('server-authoritative-availability', backendAvailability, 'Authenticated Chat status endpoint and pure fail-closed availability policy scan.', 'Chat availability must come from a server-owned endpoint and distinguish disabled, dependency-unavailable, degraded and available states.');

  const frontendAvailability = /fetchChatAvailability/.test(sources.chatPage)
    && /chatAvailability\.canUse/.test(sources.chatPage)
    && /TITechChat is not available/.test(sources.chatPage);
  add('frontend-availability-enforcement', frontendAvailability, 'Protected workspace server-status check and unavailable-state rendering scan.', 'The protected Chat workspace must check server availability before loading messages and must not simulate an operational state.');

  return {
    generatedAt: new Date().toISOString(),
    status: failures.length ? 'BLOCKED' : 'READY_FOR_INDEPENDENT_E2E_REVIEW',
    module: 'TITech Chat',
    productionApproval: 'NO',
    productionApproved: false,
    checks,
    blockers: failures,
    architectureDecision: 'The active Chat path reuses canonical ESM routes, authenticated tenant context, existing Conversation/Message/MessageAudit models and the single bootstrap-created Socket.IO server. Legacy CommonJS routes/handlers remain unmounted. Redis multi-instance delivery and authenticated multi-user browser proof remain mandatory release blockers.',
    note: 'Static source checks are discovery evidence only. This gate does not substitute for running MongoDB, Redis, authenticated API tests or multi-browser Playwright tests.',
  };
}

export function runChatGate() {
  const e2ePath = path.join(ROOT, 'reports/titech-chat-e2e-results.json');
  const e2eEvidence = fs.existsSync(e2ePath) ? JSON.parse(fs.readFileSync(e2ePath, 'utf8')) : null;
  const result = evaluateChatReadiness({
    routeRegistry: read('backend/routes/index.js'),
    frontendRoutes: read('frontend/src/routes/AppRoutes.jsx'),
    frontendPagePath: fs.existsSync(path.join(ROOT, 'frontend/src/pages/TITechChat.jsx'))
      ? 'frontend/src/pages/TITechChat.jsx'
      : fs.existsSync(path.join(ROOT, 'frontend/src/pages/TITechChat.js'))
        ? 'frontend/src/pages/TITechChat.js'
        : null,
    frontendPage: read('frontend/src/pages/TITechChat.jsx'),
    socketService: read('backend/services/socket.js'),
    bootstrap: read('backend/bootstrap/ApplicationBootstrap.js'),
    chatSocket: read('backend/sockets/chatSocket.js'),
    socketConfig: read('backend/config/index.js'),
    messageService: read('backend/modules/chat/chat.service.js'),
    messageQueries: read('backend/modules/chat/chat.service.js'),
    backendPackage: read('backend/package.json'),
    e2eEvidence,
    navigationRegistry: read('frontend/src/navigation/navigationRegistry.js'),
    dashboard: read('frontend/src/pages/Dashboard.jsx'),
    platformHome: read('frontend/src/pages/platform/PlatformHomePage.jsx'),
    chatRoutes: read('backend/modules/chat/chat.routes.js'),
    chatAvailability: read('backend/modules/chat/chatAvailability.js'),
    chatPage: read('frontend/src/pages/TITechChat.jsx'),
  });
  fs.mkdirSync(path.dirname(REPORT_PATH), { recursive: true });
  fs.writeFileSync(REPORT_PATH, `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify(result, null, 2));
  if (result.status === 'BLOCKED') process.exitCode = 1;
  return result;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) runChatGate();
