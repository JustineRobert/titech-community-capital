/**
 * Shared offline-payload privacy guard.
 *
 * Offline browser storage in TITech is not encrypted at rest. This policy
 * rejects known high-risk field names before an event is persisted locally
 * and again before the server accepts it. It is a defense-in-depth schema
 * guard only: it does not inspect free text, prove a device is trusted, or
 * replace encryption, consent, authorization, retention controls or a threat
 * model. Callers must continue to minimize payloads and use opaque references.
 */

const PROHIBITED_SINGLE_TOKENS = new Set([
  'password',
  'passwd',
  'passcode',
  'pin',
  'otp',
  'totp',
  'token',
  'secret',
  'authorization',
  'jwt',
  'nin',
  'biometric',
  'fingerprint',
  'diagnosis',
  'prescription',
  'medical',
  'clinical',
  'refugee',
  'asylum',
  'msisdn',
  'cvv',
  'cvc',
  'base64',
  'dataurl',
  'binary',
  'email',
  'phone',
  'mobile',
  'address',
  'passport',
  'identity',
  'document',
  'attachment',
  'health',
  'insurance',
  'card',
  'bank',
  'signature',
  'face',
  'voice',
  'retina',
  'iris',
]);

const PROHIBITED_COMBINATIONS = Object.freeze([
  ['access', 'token'],
  ['refresh', 'token'],
  ['api', 'key'],
  ['client', 'secret'],
  ['private', 'key'],
  ['device', 'secret'],
  ['provider', 'credential'],
  ['national', 'id'],
  ['national', 'identity'],
  ['passport', 'number'],
  ['passport', 'scan'],
  ['passport', 'image'],
  ['identity', 'document'],
  ['identity', 'scan'],
  ['identity', 'number'],
  ['refugee', 'id'],
  ['refugee', 'number'],
  ['refugee', 'document'],
  ['refugee', 'scan'],
  ['asylum', 'id'],
  ['asylum', 'number'],
  ['asylum', 'document'],
  ['asylum', 'scan'],
  ['face', 'template'],
  ['facial', 'template'],
  ['fingerprint', 'template'],
  ['medical', 'record'],
  ['clinical', 'record'],
  ['health', 'record'],
  ['insurance', 'claim'],
  ['card', 'number'],
  ['bank', 'credential'],
  ['bank', 'password'],
  ['document', 'content'],
  ['document', 'data'],
  ['document', 'bytes'],
  ['file', 'content'],
  ['attachment', 'content'],
  ['phone', 'number'],
  ['mobile', 'number'],
  ['email', 'address'],
  ['date', 'of', 'birth'],
  ['birth', 'date'],
  ['residential', 'address'],
  ['home', 'address'],
  ['member', 'name'],
  ['full', 'name'],
  ['account', 'number'],
]);

function tokenizeFieldName(value) {
  return String(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function findSensitiveField(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { allowed: false, code: 'OFFLINE_EVENT_PAYLOAD_INVALID', fieldPath: 'payload' };
  }

  const stack = [{ value: payload, path: 'payload', depth: 0 }];
  while (stack.length) {
    const current = stack.pop();
    if (current.depth > 64) {
      return { allowed: false, code: 'OFFLINE_EVENT_PAYLOAD_INVALID', fieldPath: current.path };
    }

    for (const [key, value] of Object.entries(current.value)) {
      const path = `${current.path}.${key}`.slice(0, 512);
      const tokens = tokenizeFieldName(key);
      const blocked = tokens.some((token) => PROHIBITED_SINGLE_TOKENS.has(token))
        || PROHIBITED_COMBINATIONS.some((combination) =>
          combination.every((token, index) => tokens[index] === token)
          || combination.every((token) => tokens.includes(token)),
        );

      if (blocked) {
        return {
          allowed: false,
          code: 'OFFLINE_SENSITIVE_FIELD_NOT_ALLOWED',
          fieldPath: path,
        };
      }

      if (value && typeof value === 'object') {
        if (Array.isArray(value)) {
          for (let index = value.length - 1; index >= 0; index -= 1) {
            const item = value[index];
            if (item && typeof item === 'object') {
              stack.push({ value: item, path: `${path}[${index}]`.slice(0, 512), depth: current.depth + 1 });
            }
          }
        } else {
          stack.push({ value, path, depth: current.depth + 1 });
        }
      }
    }
  }

  return { allowed: true, code: null, fieldPath: null };
}

export function inspectOfflinePayloadPrivacy(payload) {
  return Object.freeze(findSensitiveField(payload));
}

export function assertOfflinePayloadPrivacy(payload) {
  const result = inspectOfflinePayloadPrivacy(payload);
  if (!result.allowed) {
    const error = new Error(
      result.code === 'OFFLINE_SENSITIVE_FIELD_NOT_ALLOWED'
        ? 'Offline payload contains a field that is not permitted in unencrypted browser storage.'
        : 'Offline payload must be a bounded JSON object.',
    );
    error.code = result.code;
    error.fieldPath = result.fieldPath;
    throw error;
  }
  return true;
}
