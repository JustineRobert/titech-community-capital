/**
 * Pure server-side TITechChat availability policy.
 * This is an operational signal only; authentication, tenant authorization
 * and conversation membership remain separate mandatory controls.
 */
const MESSAGES = Object.freeze({
  DISABLED: 'TITechChat is disabled by the server release controls. Contact your institution administrator; retrying cannot enable this service.',
  DEPENDENCY_UNAVAILABLE: 'TITechChat cannot start because a required application dependency is unavailable.',
  DEGRADED: 'TITechChat is available in a limited mode; distributed message delivery has not been verified.',
  AVAILABLE: 'TITechChat dependencies and distributed delivery are reporting ready.',
});

const REASON_CODES = Object.freeze({
  DISABLED: 'CHAT_RELEASE_GATE_CLOSED',
  DEPENDENCY_UNAVAILABLE: 'CHAT_REQUIRED_DEPENDENCY_UNAVAILABLE',
  DEGRADED: 'CHAT_DISTRIBUTED_DELIVERY_UNVERIFIED',
  AVAILABLE: 'CHAT_READY',
});

export function resolveChatAvailability({
  enabled = false,
  persistenceReady = false,
  socketReady = false,
  redisReady = false,
  distributedDeliveryReady = false,
} = {}) {
  let status;
  if (!enabled) status = 'DISABLED';
  else if (!persistenceReady || !socketReady) status = 'DEPENDENCY_UNAVAILABLE';
  else if (!redisReady || !distributedDeliveryReady) status = 'DEGRADED';
  else status = 'AVAILABLE';

  const canUse = status === 'AVAILABLE' || status === 'DEGRADED';
  const retryable = status === 'DEPENDENCY_UNAVAILABLE' || status === 'DEGRADED';

  return Object.freeze({
    status,
    reasonCode: REASON_CODES[status],
    operational: status === 'AVAILABLE',
    canUse,
    retryable,
    retryAfterMs: retryable ? 10_000 : null,
    capabilities: Object.freeze({
      directMessages: canUse && Boolean(persistenceReady && socketReady),
      groupMessages: false,
      attachments: false,
      realTimeDelivery: canUse && Boolean(socketReady),
      persistence: Boolean(persistenceReady),
      socket: Boolean(socketReady),
      redis: Boolean(redisReady),
      distributedDelivery: Boolean(redisReady && distributedDeliveryReady),
    }),
    message: MESSAGES[status],
  });
}

export default resolveChatAvailability;
