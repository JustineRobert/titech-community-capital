import crypto from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';
const ENVELOPE_FORMAT = 'TITECH_FRAUD_LOG_ENCRYPTED';
const ENVELOPE_VERSION = 'v1';
const AAD = Buffer.from(
  'TITech Community Capital: FraudLog transaction snapshot: v1',
  'utf8',
);
const HKDF_SALT = Buffer.from(
  'titech-community-capital/fraud-log/v1',
  'utf8',
);
const HKDF_INFO = Buffer.from(
  'transaction-snapshot/aes-256-gcm',
  'utf8',
);

function encryptionError(message, code) {
  return Object.assign(new Error(message), {
    code,
    statusCode: 503,
  });
}

/**
 * Derive a purpose-specific AES key from the canonical application security
 * secret. HKDF prevents this purpose from reusing the root key directly.
 * There is deliberately no development fallback and no plaintext fallback.
 */
function resolveFraudLogKey(environment = process.env) {
  const rootSecret = String(
    environment.SECURITY_ENCRYPTION_KEY || environment.ENCRYPTION_KEY || '',
  ).trim();

  if (!rootSecret) {
    throw encryptionError(
      'FraudLog encryption is unavailable because SECURITY_ENCRYPTION_KEY is not configured.',
      'FRAUD_LOG_ENCRYPTION_KEY_MISSING',
    );
  }

  if (Buffer.byteLength(rootSecret, 'utf8') < 32) {
    throw encryptionError(
      'FraudLog encryption requires a security secret of at least 32 UTF-8 bytes.',
      'FRAUD_LOG_ENCRYPTION_KEY_INVALID',
    );
  }

  return Buffer.from(
    crypto.hkdfSync(
      'sha256',
      Buffer.from(rootSecret, 'utf8'),
      HKDF_SALT,
      HKDF_INFO,
      32,
    ),
  );
}

function serializeSensitiveValue(value) {
  let serialized;
  try {
    serialized = JSON.stringify(value);
  } catch {
    throw encryptionError(
      'FraudLog snapshot could not be serialized for encryption.',
      'FRAUD_LOG_SNAPSHOT_SERIALIZATION_FAILED',
    );
  }

  if (typeof serialized !== 'string') {
    throw encryptionError(
      'FraudLog snapshot must be a JSON-serializable value.',
      'FRAUD_LOG_SNAPSHOT_SERIALIZATION_FAILED',
    );
  }

  return Buffer.from(serialized, 'utf8');
}

/**
 * Encrypt a JSON-compatible FraudLog snapshot using AES-256-GCM.
 * The returned envelope contains ciphertext only; callers must never persist
 * the input value after an encryption error.
 */
export function encryptSensitive(value, environment = process.env) {
  const key = resolveFraudLogKey(environment);
  const plaintext = serializeSensitiveValue(value);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  cipher.setAAD(AAD);

  const ciphertext = Buffer.concat([
    cipher.update(plaintext),
    cipher.final(),
  ]);

  return Object.freeze({
    format: ENVELOPE_FORMAT,
    version: ENVELOPE_VERSION,
    algorithm: 'AES-256-GCM',
    iv: iv.toString('base64url'),
    authTag: cipher.getAuthTag().toString('base64url'),
    ciphertext: ciphertext.toString('base64url'),
  });
}

/**
 * Decrypt an internal FraudLog envelope for an explicitly authorized service.
 * Generic FraudLog JSON serialization continues to omit the snapshot field.
 */
export function decryptSensitive(envelope, environment = process.env) {
  if (
    !envelope ||
    envelope.format !== ENVELOPE_FORMAT ||
    envelope.version !== ENVELOPE_VERSION ||
    envelope.algorithm !== 'AES-256-GCM' ||
    typeof envelope.iv !== 'string' ||
    typeof envelope.authTag !== 'string' ||
    typeof envelope.ciphertext !== 'string'
  ) {
    throw encryptionError(
      'FraudLog encrypted snapshot envelope is invalid.',
      'FRAUD_LOG_ENVELOPE_INVALID',
    );
  }

  const key = resolveFraudLogKey(environment);
  const iv = Buffer.from(envelope.iv, 'base64url');
  const authTag = Buffer.from(envelope.authTag, 'base64url');
  const ciphertext = Buffer.from(envelope.ciphertext, 'base64url');

  if (iv.length !== 12 || authTag.length !== 16 || ciphertext.length === 0) {
    throw encryptionError(
      'FraudLog encrypted snapshot envelope is invalid.',
      'FRAUD_LOG_ENVELOPE_INVALID',
    );
  }

  try {
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    decipher.setAAD(AAD);
    decipher.setAuthTag(authTag);
    const plaintext = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final(),
    ]);
    return JSON.parse(plaintext.toString('utf8'));
  } catch {
    throw encryptionError(
      'FraudLog snapshot authentication or decryption failed.',
      'FRAUD_LOG_DECRYPTION_FAILED',
    );
  }
}

export function isFraudLogEncryptionConfigured(environment = process.env) {
  try {
    resolveFraudLogKey(environment);
    return true;
  } catch {
    return false;
  }
}

export const FRAUD_LOG_ENCRYPTION_VERSION = ENVELOPE_VERSION;
