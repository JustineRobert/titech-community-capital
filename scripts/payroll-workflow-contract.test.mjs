import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  PAYROLL_WORKFLOW_PROVIDERS,
  PAYROLL_WORKFLOW_STAGES,
} from '../frontend/src/features/payroll/payrollWorkflow.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOCALES = ['en', 'sw', 'fr', 'ar'];
const read = (relative) => fs.readFileSync(path.join(ROOT, relative), 'utf8');
const readJson = (relative) => JSON.parse(read(relative));

const expectedStageIds = [
  'employer-onboarding',
  'employee-onboarding',
  'payroll-and-fees',
  'payment-orchestration',
  'payment-channels',
  'settlement-reconciliation',
  'paid-and-reconciled',
];

test('payroll workflow preserves the complete employer-to-employee sequence', () => {
  assert.deepEqual(PAYROLL_WORKFLOW_STAGES.map((stage) => stage.id), expectedStageIds);
  assert.equal(PAYROLL_WORKFLOW_STAGES.at(-1).terminal, true);
});

test('provider channel choices remain separated by rail type', () => {
  assert.deepEqual(PAYROLL_WORKFLOW_PROVIDERS.map((provider) => provider.id), [
    'mobile-money',
    'banks',
    'aggregators',
  ]);
});

test('every workflow label is present in all four locale resource files', () => {
  const requiredKeys = [
    'workflow.eyebrow',
    'workflow.title',
    'workflow.description',
    'workflow.providersLabel',
    'workflow.note',
    ...PAYROLL_WORKFLOW_STAGES.flatMap((stage) => [stage.titleKey, stage.detailKey]),
    ...PAYROLL_WORKFLOW_PROVIDERS.flatMap((provider) => [provider.titleKey, provider.detailKey]),
  ];

  for (const locale of LOCALES) {
    const payroll = readJson(`frontend/src/i18n/locales/${locale}/payroll.json`);
    for (const key of requiredKeys) {
      assert.equal(typeof payroll[key], 'string', `${locale} missing ${key}`);
      assert.ok(payroll[key].trim(), `${locale} has empty ${key}`);
    }
  }
});

test('Payroll page renders the workflow as explanatory content, not a live provider status', () => {
  const page = read('frontend/src/pages/Payroll.jsx');
  assert.match(page, /PAYROLL_WORKFLOW_STAGES\.map/);
  assert.match(page, /PAYROLL_WORKFLOW_PROVIDERS\.map/);
  assert.match(page, /data-display-only="true"/);
  assert.match(page, /workflow\.note/);
  const pageTest = read('frontend/src/__tests__/payroll/payrollPage.contract.test.jsx');
  assert.match(pageTest, /Illustrative target workflow only/i);
});

test('Payroll workflow styling uses official theme tokens and responsive provider cards', () => {
  const css = read('frontend/src/pages/Payroll.css');
  assert.match(css, /var\(--titech-color-surface\)/);
  assert.match(css, /var\(--titech-color-border\)/);
  assert.match(css, /var\(--titech-official-deep-blue\)/);
  assert.match(css, /var\(--titech-state-success\)/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /prefers-reduced-motion/);
});
