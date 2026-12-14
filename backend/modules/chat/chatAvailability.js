/**
 * Pure server-side TITechChat availability policy.
 * This is an operational signal only; authentication, tenant authorization
 * and conversation membership remain separate mandatory controls.
 */
const MESSAGES = Object.freeze({
  DISABLED: 'TITechChat is disabled by the server release controls.',
  DEPENDENCY_UNAVAILABLE: 'TITechChat cannot start because a required application dependency is unavailable.',
  DEGRADED: 'TITechChat is available in a limited mode; distributed message delivery has not been verified.',
  AVAILABLE: 'TITechChat dependencies and distributed delivery are reporting ready.',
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

  return Object.freeze({
    status,
    operational: status === 'AVAILABLE',
    canUse: status === 'AVAILABLE' || status === 'DEGRADED',
    capabilities: Object.freeze({
      persistence: Boolean(persistenceReady),
      socket: Boolean(socketReady),
      redis: Boolean(redisReady),
      distributedDelivery: Boolean(redisReady && distributedDeliveryReady),
    }),
    message: MESSAGES[status],
  });
}

export default resolveChatAvailability;
