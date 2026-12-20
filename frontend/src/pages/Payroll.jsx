'use strict';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, FileUp, RefreshCw, Send, ShieldCheck, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nProvider.jsx';
import { PAYROLL_WORKFLOW_PROVIDERS, PAYROLL_WORKFLOW_STAGES } from '../features/payroll/payrollWorkflow';
import {
  createWebhookSubscription,
  deleteWebhookSubscription,
  getPayrollReport,
  getWebhookAuditLogs,
  listWebhookSubscriptions,
  processPayrollBatch,
  reconcilePayrollBatch,
  submitPayrollForApproval,
  approvePayrollBatch,
  testWebhook,
  uploadPayroll,
} from '../features/payroll/payrollApi';
import './Payroll.css';

const EVENT_OPTIONS = ['BATCH_PROCESSED', 'RECONCILED', 'RETRY_ATTEMPTED'];

function normalizeRole(value) {
  return String(value || '').trim().toLowerCase();
}

function getErrorMessage(error, fallback = 'Payroll request failed.') {
  return error?.response?.data?.error?.message || error?.response?.data?.message || error?.message || fallback;
}

export default function Payroll() {
  const { user } = useAuth();
  const { t, formatNumber } = useI18n();
  const p = useCallback((key, values) => t(`payroll.${key}`, values), [t]);
  const statusLabel = useCallback((status) => {
    const key = `payroll.status.${String(status || '').toLowerCase()}`;
    const translated = t(key);
    return translated || String(status || '—');
  }, [t]);
  const role = normalizeRole(user?.role);
  const roleSet = [role, ...(Array.isArray(user?.roles) ? user.roles.map(normalizeRole) : [])];
  const isAdmin = roleSet.some((item) => ['admin', 'super_admin', 'platform_admin'].includes(item));
  const canApprove = isAdmin || roleSet.includes('payroll_officer') || (Array.isArray(user?.permissions) && user.permissions.includes('payroll:batch:approve'));
  const isTenantAdmin = role === 'tenant_admin';
  const isAuditor = role === 'auditor' || role === 'payroll_auditor';
  const canManage = isAdmin || role === 'employer_user' || role === 'employer' || role === 'payroll_officer';
  const canViewReport = isAdmin || isTenantAdmin || isAuditor || canManage;
  const canViewAudit = isAuditor || isTenantAdmin || canManage || isAdmin;

  const [report, setReport] = useState({ batches: [], transactions: [] });
  const [subscriptions, setSubscriptions] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [reportStatus, setReportStatus] = useState('loading');
  const [reportError, setReportError] = useState('');
  const [subscriptionStatus, setSubscriptionStatus] = useState('idle');
  const [auditStatus, setAuditStatus] = useState('loading');
  const [file, setFile] = useState(null);
  const [callbackUrl, setCallbackUrl] = useState('');
  const [events, setEvents] = useState(EVENT_OPTIONS.slice(0, 2));
  const [busy, setBusy] = useState(false);
  const [oneTimeSecret, setOneTimeSecret] = useState('');

  const load = useCallback(async () => {
    setReportStatus('loading');
    setReportError('');
    setAuditStatus('loading');
    const requests = [
      canViewReport ? getPayrollReport({ page: 1, pageSize: 20 }) : Promise.resolve(null),
      canManage ? listWebhookSubscriptions() : Promise.resolve({ data: { subscriptions: [] } }),
      canViewAudit ? getWebhookAuditLogs({ page: 1, pageSize: 10 }) : Promise.resolve(null),
    ];
    const [reportResult, subscriptionResult, auditResult] = await Promise.allSettled(requests);

    if (!canViewReport) {
      setReportStatus('forbidden');
      setReportError('Your account does not have permission to view payroll reports.');
    } else if (reportResult.status === 'fulfilled') {
      const payload = reportResult.value?.data;
      if (payload && Array.isArray(payload.batches) && Array.isArray(payload.transactions)) {
        setReport(payload);
        setReportStatus('loaded');
      } else {
        setReportStatus('error');
        setReportError('The payroll report response is incomplete or invalid.');
      }
    } else {
      setReportStatus('error');
      setReportError(getErrorMessage(reportResult.reason, p('requestFailed')));
      toast.error(getErrorMessage(reportResult.reason, p('requestFailed')));
    }

    if (subscriptionResult.status === 'fulfilled') {
      setSubscriptions(subscriptionResult.value?.data?.subscriptions || []);
      setSubscriptionStatus(canManage ? 'loaded' : 'not-applicable');
    } else {
      setSubscriptionStatus('error');
      toast.error(getErrorMessage(subscriptionResult.reason, p('requestFailed')));
    }

    if (!canViewAudit) {
      setAuditStatus('forbidden');
    } else if (auditResult.status === 'fulfilled') {
      setAuditLogs(auditResult.value?.data?.items || []);
      setAuditStatus('loaded');
    } else {
      setAuditStatus('error');
      toast.error(getErrorMessage(auditResult.reason, p('requestFailed')));
    }
  }, [canManage, canViewAudit, canViewReport, p]);

  useEffect(() => {
    load();
  }, [load]);

  const selectedBatch = report.batches?.[0] || null;
  const summary = useMemo(() => {
    const transactions = report.transactions || [];
    return {
      rows: transactions.length,
      success: transactions.filter((item) => item.status === 'SUCCESS').length,
      failed: transactions.filter((item) => item.status === 'FAILED').length,
      unknown: transactions.filter((item) => ['UNKNOWN', 'PROCESSING', 'PENDING', 'RETRYING'].includes(item.status)).length,
    };
  }, [report.transactions]);

  async function handleUpload(event) {
    event.preventDefault();
    if (!file) return toast.error(p('selectFile'));
    setBusy(true);
    try {
      const text = await file.text();
      await uploadPayroll(text, file.name);
      toast.success(p('uploadSuccess'));
      setFile(null);
      await load();
    } catch (error) {
      toast.error(getErrorMessage(error, p('requestFailed')));
    } finally {
      setBusy(false);
    }
  }

  async function runAction(action, message) {
    if (!selectedBatch?.batchId) return toast.error(p('noBatch'));
    setBusy(true);
    try {
      await action(selectedBatch.batchId);
      toast.success(message);
      await load();
    } catch (error) {
      toast.error(getErrorMessage(error, p('requestFailed')));
    } finally {
      setBusy(false);
    }
  }

  async function createSubscription(event) {
    event.preventDefault();
    if (!callbackUrl.trim()) return toast.error(p('callbackUrlRequired'));
    setBusy(true);
    try {
      const response = await createWebhookSubscription(callbackUrl.trim(), events);
      setOneTimeSecret(response.data?.secret || '');
      toast.success(p('subscriptionCreated'));
      setCallbackUrl('');
      await load();
    } catch (error) {
      toast.error(getErrorMessage(error, p('requestFailed')));
    } finally {
      setBusy(false);
    }
  }

  async function removeSubscription(subscriptionId) {
    setBusy(true);
    try {
      await deleteWebhookSubscription(subscriptionId);
      toast.success(p('subscriptionDeleted'));
      await load();
    } catch (error) {
      toast.error(getErrorMessage(error, p('requestFailed')));
    } finally {
      setBusy(false);
    }
  }

  async function simulate(subscriptionId, eventType) {
    setBusy(true);
    try {
      await testWebhook(subscriptionId, eventType);
      toast.success(p('simulationDispatched'));
      await load();
    } catch (error) {
      toast.error(getErrorMessage(error, p('requestFailed')));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="titech-payroll" aria-labelledby="payroll-title">
      <header className="titech-payroll__hero titech-brand-card">
        <div>
          <p className="titech-payroll__eyebrow">{p('eyebrow')}</p>
          <h1 id="payroll-title">{p('title')}</h1>
          <p>{p('description')}</p>
        </div>
        <ShieldCheck aria-hidden="true" size={34} />
      </header>

      <section
        className="titech-payroll__workflow titech-brand-card"
        aria-labelledby="payroll-workflow-title"
        data-display-only="true"
      >
        <div className="titech-payroll__workflow-heading">
          <div>
            <p className="titech-payroll__eyebrow">{p('workflow.eyebrow')}</p>
            <h2 id="payroll-workflow-title">{p('workflow.title')}</h2>
            <p>{p('workflow.description')}</p>
          </div>
          <ShieldCheck aria-hidden="true" size={28} />
        </div>
        <ol className="titech-payroll__workflow-list" aria-label={p('workflow.title')}>
          {PAYROLL_WORKFLOW_STAGES.map((stage, index) => (
            <li
              className={`titech-payroll__workflow-step${stage.terminal ? ' titech-payroll__workflow-step--terminal' : ''}`}
              data-workflow-stage={stage.id}
              key={stage.id}
            >
              <span className="titech-payroll__workflow-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="titech-payroll__workflow-content">
                <h3>{p(stage.titleKey)}</h3>
                <p>{p(stage.detailKey)}</p>
                {stage.id === 'payment-channels' && (
                  <div className="titech-payroll__provider-grid" aria-label={p('workflow.providersLabel')}>
                    {PAYROLL_WORKFLOW_PROVIDERS.map((provider) => (
                      <article className="titech-payroll__provider" key={provider.id}>
                        <h4>{p(provider.titleKey)}</h4>
                        <p>{p(provider.detailKey)}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
              {index < PAYROLL_WORKFLOW_STAGES.length - 1 && (
                <span className="titech-payroll__workflow-connector" aria-hidden="true">↓</span>
              )}
            </li>
          ))}
        </ol>
        <p className="titech-payroll__workflow-note" role="note">{p('workflow.note')}</p>
      </section>

      <section className="titech-payroll__metrics" aria-label={p('summaryLabel')}>
        <div className="titech-payroll__metric"><span>{p('rows')}</span><strong>{reportStatus === 'loaded' ? formatNumber(summary.rows) : reportStatus === 'loading' ? '—' : p('unavailable')}</strong></div>
        <div className="titech-payroll__metric"><span>{p('successful')}</span><strong>{reportStatus === 'loaded' ? formatNumber(summary.success) : reportStatus === 'loading' ? '—' : p('unavailable')}</strong></div>
        <div className="titech-payroll__metric"><span>{p('failed')}</span><strong>{reportStatus === 'loaded' ? formatNumber(summary.failed) : reportStatus === 'loading' ? '—' : p('unavailable')}</strong></div>
        <div className="titech-payroll__metric"><span>{p('unconfirmed')}</span><strong>{reportStatus === 'loaded' ? formatNumber(summary.unknown) : reportStatus === 'loading' ? '—' : p('unavailable')}</strong></div>
      </section>

      {canManage && (
        <section className="titech-payroll__grid">
          <form className="titech-payroll__card titech-brand-card" onSubmit={handleUpload}>
            <div className="titech-payroll__card-heading"><FileUp size={22} /><h2>{p('uploadTitle')}</h2></div>
            <p>{p('csvHelp')}</p>
            <label className="titech-payroll__file-label" htmlFor="payroll-csv-file">{p('chooseCsv')}</label>
            <input id="payroll-csv-file" type="file" accept=".csv,text/csv" aria-label={p('chooseCsv')} onChange={(event) => setFile(event.target.files?.[0] || null)} />
            <button className="titech-official-primary" type="submit" disabled={busy || !file}>{busy ? p('working') : p('upload')}</button>
          </form>

          <section className="titech-payroll__card titech-brand-card">
            <div className="titech-payroll__card-heading"><CheckCircle2 size={22} /><h2>{p('batchControls')}</h2></div>
            <p>{selectedBatch ? `${selectedBatch.batchId} · ${statusLabel(selectedBatch.status)}` : p('uploadToEnable')}</p>
            {selectedBatch && (
              <div className="titech-payroll__actions">
                {selectedBatch.status === 'UPLOADED' && canManage && <button onClick={() => runAction(submitPayrollForApproval, p('submitSuccess'))} disabled={busy}>{p('submitForApproval')}</button>}
                {selectedBatch.status === 'PENDING_APPROVAL' && canApprove && <button onClick={() => runAction(approvePayrollBatch, p('approveSuccess'))} disabled={busy}>{p('approveBatch')}</button>}
                {selectedBatch.status === 'APPROVED' && isAdmin && <button onClick={() => runAction(processPayrollBatch, p('processSuccess'))} disabled={busy}>{p('processBatch')}</button>}
                {['PROCESSED', 'PARTIALLY_PROCESSED', 'FAILED', 'PROCESSING'].includes(selectedBatch.status) && isAdmin && <button onClick={() => runAction(reconcilePayrollBatch, p('reconcileSuccess'))} disabled={busy}>{p('reconcile')}</button>}
              </div>
            )}
            {!canApprove && selectedBatch?.status === 'PENDING_APPROVAL' && <span className="titech-payroll__readonly">{p('approvalRestricted')}</span>}
            {selectedBatch && ['UNKNOWN', 'FAILED'].includes(selectedBatch.status) && <p className="titech-payroll__empty" role="status">{p('uncertainWarning')}</p>}
          </section>
        </section>
      )}

      {oneTimeSecret && (
        <section className="titech-payroll__card titech-payroll__secret titech-brand-card" aria-live="polite">
          <div className="titech-payroll__card-heading"><ShieldCheck size={22} /><h2>{p('secretTitle')}</h2></div>
          <p>{p('secretHelp')}</p>
          <code>{oneTimeSecret}</code>
          <button type="button" onClick={() => setOneTimeSecret('')}>{p('dismiss')}</button>
        </section>
      )}

      <section className="titech-payroll__card titech-brand-card">
        <div className="titech-payroll__card-heading"><RefreshCw size={22} /><h2>{p('recentBatches')}</h2></div>
        {reportStatus === 'loading' ? (
          <p className="titech-payroll__empty">{p('loadingReport')}</p>
        ) : reportStatus === 'forbidden' ? (
          <p className="titech-payroll__empty" role="status">{p('reportAccessDenied')}</p>
        ) : reportStatus === 'error' ? (
          <p className="titech-payroll__empty" role="alert">{p('reportUnavailable')} {reportError}</p>
        ) : report.batches?.length ? (
          <div className="titech-payroll__table-wrap">
            <table><thead><tr><th>{p('table.batch')}</th><th>{p('table.status')}</th><th>{p('table.rows')}</th><th>{p('table.successful')}</th><th>{p('table.failed')}</th><th>{p('table.total')}</th><th>{p('table.currency')}</th></tr></thead>
              <tbody>{report.batches.map((batch) => <tr key={batch.batchId}><td>{batch.batchId}</td><td><span data-financial-state={batch.status === 'RECONCILED' || batch.status === 'PROCESSED' ? 'positive' : batch.status === 'FAILED' ? 'negative' : 'pending'}>{statusLabel(batch.status)}</span></td><td>{formatNumber(batch.rowCount)}</td><td>{formatNumber(batch.successCount)}</td><td>{formatNumber(batch.failedCount)}</td><td>{batch.totalAmount}</td><td>{batch.currency || p('unavailable')}</td></tr>)}</tbody>
            </table>
          </div>
        ) : <p className="titech-payroll__empty">{p('noBatches')}</p>}
      </section>

      {canManage && (
        <section className="titech-payroll__grid">
          <form className="titech-payroll__card titech-brand-card" onSubmit={createSubscription}>
            <div className="titech-payroll__card-heading"><Send size={22} /><h2>{p('employerWebhook')}</h2></div>
            <label>{p('callbackUrl')}<input value={callbackUrl} onChange={(event) => setCallbackUrl(event.target.value)} placeholder={p('callbackPlaceholder')} /></label>
            <fieldset><legend>{p('events')}</legend>{EVENT_OPTIONS.map((event) => <label key={event} className="titech-payroll__check"><input type="checkbox" checked={events.includes(event)} onChange={(change) => setEvents((current) => change.target.checked ? [...current, event] : current.filter((item) => item !== event))} />{event}</label>)}</fieldset>
            <button className="titech-official-interactive" type="submit" disabled={busy}>{p('registerCallback')}</button>
          </form>

          <section className="titech-payroll__card titech-brand-card">
            <div className="titech-payroll__card-heading"><ShieldCheck size={22} /><h2>{p('callbackSubscriptions')}</h2></div>
            {subscriptionStatus === 'error' ? <p role="alert">{p('subscriptionUnavailable')}</p> : subscriptions.length ? subscriptions.map((subscription) => (
              <div className="titech-payroll__subscription" key={subscription.subscriptionId}>
                <div><strong>{subscription.callbackUrl}</strong><span>{subscription.events.join(' · ')}</span></div>
                <div className="titech-payroll__actions">
                  <button onClick={() => simulate(subscription.subscriptionId, subscription.events[0] || 'BATCH_PROCESSED')} disabled={busy}>{p('test')}</button>
                  <button onClick={() => removeSubscription(subscription.subscriptionId)} disabled={busy} aria-label={p('deleteSubscription', { url: subscription.callbackUrl })}><Trash2 size={16} /></button>
                </div>
              </div>
            )) : <p className="titech-payroll__empty">{p('noSubscriptions')}</p>}
          </section>
        </section>
      )}

      {canViewAudit && (
        <section className="titech-payroll__card titech-brand-card">
          <div className="titech-payroll__card-heading"><AlertCircle size={22} /><h2>{p('auditTitle')}</h2></div>
          {auditStatus === 'loading' ? <p className="titech-payroll__empty">{p('loadingAudit')}</p> : auditStatus === 'forbidden' ? <p className="titech-payroll__empty" role="status">{p('auditAccessDenied')}</p> : auditStatus === 'error' ? <p className="titech-payroll__empty" role="alert">{p('auditUnavailable')}</p> : auditLogs.length ? <div className="titech-payroll__audit">{auditLogs.map((entry) => <div key={entry.auditLogId}><strong>{entry.eventType}</strong><span>{entry.callbackUrl || '—'} · {entry.timestamp}</span></div>)}</div> : <p className="titech-payroll__empty">{p('noAudit')}</p>}
        </section>
      )}
    </main>
  );
}
