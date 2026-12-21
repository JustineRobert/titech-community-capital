import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  decryptSensitive,
  encryptSensitive,
  isFraudLogEncryptionConfigured,
} from '../../../utils/encryption.js';

const TEST_ENV = Object.freeze({
  SECURITY_ENCRYPTION_KEY: 'test-only-security-root-key-32-bytes-minimum-0001',
});

const SNAPSHOT = Object.freeze({
  transaction: {
    reference: 'TX-TEST-001',
    amountMinor: 125000,
    currency: 'UGX',
  },
  assessment: {
    rule: 'velocity-check',
    outcome: 'STEP_UP',
  },
});

test('FraudLog snapshot encryption round-trips JSON data without exposing plaintext', () => {
  const envelope = encryptSensitive(SNAPSHOT, TEST_ENV);
  assert.equal(envelope.format, 'TITECH_FRAUD_LOG_ENCRYPTED');
  assert.equal(envelope.algorithm, 'AES-256-GCM');
  assert.equal(envelope.version, 'v1');
  assert.deepEqual(decryptSensitive(envelope, TEST_ENV), SNAPSHOT);
  assert.doesNotMatch(JSON.stringify(envelope), /TX-TEST-001|125000|velocity-check/);
});

test('FraudLog snapshots use a fresh nonce for every encryption', () => {
  const first = encryptSensitive(SNAPSHOT, TEST_ENV);
  const second = encryptSensitive(SNAPSHOT, TEST_ENV);
  assert.notEqual(first.iv, second.iv);
  assert.notEqual(first.ciphertext, second.ciphertext);
});

test('FraudLog encryption fails closed when the canonical security key is missing', () => {
  const missing = {};
  assert.equal(isFraudLogEncryptionConfigured(missing), false);
  assert.throws(
    () => encryptSensitive(SNAPSHOT, missing),
    (error) => error.code === 'FRAUD_LOG_ENCRYPTION_KEY_MISSING',
  );
});

test('FraudLog encryption rejects a short or invalid key rather than falling back', () => {
  assert.throws(
    () => encryptSensitive(SNAPSHOT, { SECURITY_ENCRYPTION_KEY: 'too-short' }),
    (error) => error.code === 'FRAUD_LOG_ENCRYPTION_KEY_INVALID',
  );
});

test('FraudLog authentication rejects modified ciphertext', () => {
  const envelope = encryptSensitive(SNAPSHOT, TEST_ENV);
  const tampered = {
    ...envelope,
    ciphertext: `${envelope.ciphertext.slice(0, -1)}${envelope.ciphertext.endsWith('A') ? 'B' : 'A'}`,
  };
  assert.throws(
    () => decryptSensitive(tampered, TEST_ENV),
    (error) => error.code === 'FRAUD_LOG_DECRYPTION_FAILED',
  );
});

test('FraudLog model is wired to the utility and keeps the plaintext refusal guard', async () => {
  const source = await readFile(
    new URL('../../../models/FraudLog.js', import.meta.url),
    'utf8',
  );
  assert.match(source, /import\(['"]\.\.\/utils\/encryption\.js['"]\)/);
  assert.match(source, /encryptUtil\.encryptSensitive/);
  assert.match(source, /refusing to persist sensitive data/);
  assert.match(source, /this\.transactionSnapshot\.encrypted\s*=\s*true/);
});


test('production environment template documents the required canonical encryption secret', async () => {
  const source = await readFile(
    new URL('../../../.env.production.example', import.meta.url),
    'utf8',
  );
  assert.match(source, /^SECURITY_ENCRYPTION_KEY=__SET_UNIQUE_ROOT_ENCRYPTION_SECRET_IN_SECRET_MANAGER__$/m);
});
