import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../../frontend/src/pages/bankconnect/BankConnectPage.jsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../../frontend/src/pages/bankconnect/BankConnectPage.css', import.meta.url), 'utf8');
const routes = await readFile(new URL('../../backend/modules/bankconnect/bankConnect.routes.js', import.meta.url), 'utf8');

test('BankConnect exception queue exposes evidence search, state, account and date filters', () => {
  for (const phrase of ['Search evidence', 'Potential duplicate', 'Bank account', 'type="date"', 'Apply filters', 'Clear']) {
    assert.ok(page.includes(phrase), `missing queue control: ${phrase}`);
  }
  assert.match(routes, /buildReconciliationQueueFilter/);
});

test('exception queue shows backend-derived summaries and paginates server results', () => {
  assert.match(page, /exceptionSummary\.statusCounts/);
  assert.match(page, /exceptionMeta\.pages/);
  assert.match(routes, /BankTransaction\.aggregate/);
  assert.match(routes, /amountsByCurrency/);
});

test('review is read-only and clearly discloses disabled matching and posting', () => {
  assert.match(page, /Read-only review/);
  assert.match(page, /does not approve a match, post a ledger entry or confirm settlement/);
  assert.match(page, /No ledger match is available/);
  assert.match(routes, /matchingEnabled: false/);
  assert.match(routes, /postingEnabled: false/);
  assert.doesNotMatch(page, /api\.(post|patch|put|delete)\([^\n]*reconciliation/i);
});

test('exception queue styling uses the shared TITech theme and responsive breakpoints', () => {
  assert.match(styles, /var\(--titech-color-surface/);
  assert.match(styles, /var\(--titech-warning-surface/);
  assert.match(styles, /@media\(max-width:520px\)/);
});
