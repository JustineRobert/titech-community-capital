'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  createGoldenMoneyPathService,
  GOLDEN_MONEY_PATH_STAGES,
  GOLDEN_MONEY_PATH_OUTCOMES,
} = require('../../backend/modules/payment/goldenMoneyPathService.cjs');

test('Golden Money Path CommonJS service loads under the ESM backend package', () => {
  const service = createGoldenMoneyPathService({ options: { strictMode: false } });
  assert.equal(typeof service.execute, 'function');
  assert.equal(typeof service.validateConfiguration, 'function');
  assert.equal(service.validateConfiguration().valid, true);
  assert.ok(GOLDEN_MONEY_PATH_STAGES);
  assert.ok(GOLDEN_MONEY_PATH_OUTCOMES);
});

test('Golden Money Path strict mode fails closed without canonical persistence and financial adapters', () => {
  const service = createGoldenMoneyPathService();
  const result = service.validateConfiguration();
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((item) => item.includes('Payment repository is required')));
  assert.ok(result.errors.some((item) => item.includes('Financial service is required')));
});

test('Golden Money Path ESM facade exposes the same factory', async () => {
  const facade = await import('../../backend/modules/payment/goldenMoneyPathService.js');
  assert.equal(typeof facade.createGoldenMoneyPathService, 'function');
  assert.equal(facade.createGoldenMoneyPathService, createGoldenMoneyPathService);
});


test('canonical payment-domain ESM entrypoint exposes the dependency-injected module and validated service constructors', async () => {
  const payment = await import('../../backend/modules/payment/index.js');
  assert.equal(typeof payment.createPaymentModule, 'function');
  assert.equal(typeof payment.PaymentStateMachine, 'function');
  assert.equal(typeof payment.PaymentProcessingService, 'function');
  assert.equal(payment.validatePaymentModule().valid, true);
});

test('provider interface facade resolves the CommonJS implementation without require-in-ESM failure', async () => {
  const provider = await import('../../backend/modules/payment/providerInterface.js');
  assert.equal(typeof provider.PaymentProviderInterface, 'function');
  assert.equal(typeof provider.createPaymentProviderInterface, 'function');
});

test('payment event publisher facade resolves the CommonJS implementation', async () => {
  const publisher = await import('../../backend/modules/payment/workflows/paymentEventPublisher.js');
  assert.equal(typeof publisher.PaymentEventPublisher, 'function');
  assert.equal(typeof publisher.createPaymentEventPublisher, 'function');
});

test('payment settlement workflow facade resolves the CommonJS implementation', async () => {
  const settlement = await import('../../backend/modules/payment/workflows/paymentSettlementWorkflow.js');
  assert.equal(typeof settlement.PaymentSettlementWorkflow, 'function');
  assert.equal(typeof settlement.createPaymentSettlementWorkflow, 'function');
});
