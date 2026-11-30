import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import api from '../../services/api';
import TITECH_BRAND from '../../branding/brand';
import './AgricultureDashboard.css';

const RESOURCES = Object.freeze([
  ['producers', 'Producers', 'primary'],
  ['productionCycles', 'Production cycles', 'interactive'],
  ['buyers', 'Buyers', 'bright'],
  ['deliveries', 'Deliveries', 'information'],
  ['settlements', 'Settlements', 'community'],
]);

const RESOURCE_LIMIT = 50;

function Metric({ count, label, tone }) {
  return (
    <article className={`agri-metric agri-metric--${tone}`} data-brand-surface="card">
      <div className="agri-metric__accent" aria-hidden="true" />
      <strong>{count}</strong>
      <span>{label}</span>
    </article>
  );
}

function formatSyncTime(value) {
  if (!value) return 'No successful data refresh yet';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Last refresh time unavailable';
  return `Last successful refresh: ${new Intl.DateTimeFormat('en-UG', { dateStyle: 'medium', timeStyle: 'short' }).format(date)}`;
}

export default function AgricultureDashboard() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [requestState, setRequestState] = useState('loading');
  const [error, setError] = useState(null);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const requestControllerRef = useRef(null);

  const load = useCallback(async () => {
    requestControllerRef.current?.abort();
    const controller = new AbortController();
    requestControllerRef.current = controller;

    setLoading(true);
    setRequestState('loading');
    setError(null);

    const responses = await Promise.allSettled(
      RESOURCES.map(([resource]) => api.get(
        `/api/v1/agriculture/${resource}`,
        { params: { limit: RESOURCE_LIMIT }, signal: controller.signal },
      )),
    );

    if (controller.signal.aborted) return;

    const next = {};
    let successfulResources = 0;
    responses.forEach((result, index) => {
      const resource = RESOURCES[index][0];
      const total = result.status === 'fulfilled' ? result.value?.data?.total : null;
      if (result.status === 'fulfilled' && Number.isSafeInteger(total) && total >= 0) {
        next[resource] = total;
        successfulResources += 1;
      } else {
        // Missing totals are unavailable, not zero. The list payload is capped.
        next[resource] = null;
      }
    });

    setData(next);
    setRequestState(
      successfulResources === RESOURCES.length
        ? 'available'
        : successfulResources > 0
          ? 'partial'
          : 'unavailable',
    );

    if (successfulResources > 0) setLastSyncedAt(new Date().toISOString());
    if (successfulResources !== RESOURCES.length) {
      const firstError = responses.find((result) => result.status === 'rejected');
      const message = firstError?.reason?.response?.data?.error?.message
        || firstError?.reason?.message
        || 'One or more resource totals were unavailable. A missing or failed total is not reported as zero.';
      setError(message);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
    return () => requestControllerRef.current?.abort();
  }, [load]);

  const metrics = useMemo(() => RESOURCES.map(([resource, label, tone]) => ({
    count: data[resource] === null || data[resource] === undefined
      ? (loading ? '—' : 'Unavailable')
      : new Intl.NumberFormat('en-UG', { maximumFractionDigits: 0 }).format(data[resource]),
    label,
    tone,
  })), [data, loading]);

  const serviceStatus = {
    loading: { label: 'Checking agriculture API', className: 'checking' },
    available: { label: 'Agriculture API responding', className: 'available' },
    partial: { label: 'Partial data availability', className: 'partial' },
    unavailable: { label: 'Agriculture data unavailable', className: 'unavailable' },
  }[requestState];

  return (
    <main className="agriculture-page" data-brand-surface="surface">
      <header className="agriculture-hero" data-brand-gradient="primary">
        <div>
          <span className="agriculture-eyebrow">{TITECH_BRAND.organizationName} · {TITECH_BRAND.fullName} · {TITECH_BRAND.tagline}</span>
          <h1>Agricultural economic infrastructure</h1>
          <p>Connect producers, groups, production, buyers, delivery and settlement history through the same tenant-aware financial core.</p>
        </div>
        <div className={`agriculture-status agriculture-status--${serviceStatus.className}`} role="status" aria-live="polite">
          <span className="agri-dot" aria-hidden="true" />
          {serviceStatus.label}
        </div>
      </header>

      {error && <div className="agriculture-alert" role="alert">{error}</div>}

      <section className="agriculture-metrics" aria-label="Agriculture overview">
        {metrics.map((item) => <Metric key={item.label} {...item} />)}
      </section>

      <div className="agriculture-refresh-row">
        <span>{formatSyncTime(lastSyncedAt)} · Totals are tenant-scoped; list responses remain bounded.</span>
        <button type="button" className="agri-refresh" onClick={() => void load()} disabled={loading}>
          {loading ? 'Refreshing…' : 'Refresh data'}
        </button>
      </div>

      <section className="agriculture-grid">
        <article className="agriculture-card" data-brand-surface="card">
          <div className="agriculture-card__heading">
            <div><span className="agri-kicker">Operational workflow map</span><h2>End-to-end economic chain</h2></div>
          </div>
          <div className="agri-flow">
            {['Producer', 'Group', 'Production', 'Buyer', 'Delivery', 'Payment', 'Ledger', 'Allocation', 'Cash-flow'].map((step, index) => (
              <React.Fragment key={step}>
                <div className={`agri-flow__step agri-flow__step--${index % 4}`}><span>{index + 1}</span>{step}</div>
                {index < 8 && <span className="agri-flow__arrow" aria-hidden="true">→</span>}
              </React.Fragment>
            ))}
          </div>
          <p className="agriculture-workflow-note">This is a workflow map, not a certification of end-to-end readiness. Each step depends on its own API, permission, partner configuration and financial verification gates.</p>
        </article>

        <article className="agriculture-card agriculture-card--accent" data-brand-surface="card">
          <span className="agri-kicker agri-kicker--growth">Financial safety boundary</span>
          <h2>Settlement is never implied</h2>
          <p>Reported production and deliveries remain operational evidence until verification and an explicitly confirmed settlement enter the canonical financial transaction boundary.</p>
          <div className="agri-legend">
            <span><i className="legend-swatch legend-swatch--cyan" />reported</span>
            <span><i className="legend-swatch legend-swatch--lime" />verified</span>
            <span><i className="legend-swatch legend-swatch--gold" />settlement</span>
            <span><i className="legend-swatch legend-swatch--green" />reconciled</span>
          </div>
        </article>
      </section>
    </main>
  );
}
