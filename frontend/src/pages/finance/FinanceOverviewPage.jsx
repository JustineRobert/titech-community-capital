import React from 'react';
import { ArrowUpRight, ClipboardList, FileCheck2, Landmark, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import TITECH_BRAND from '../../branding/brand';
import './FinanceOverviewPage.css';

/**
 * Finance landing workspace.
 *
 * This page deliberately presents only capabilities backed by existing
 * application routes. Financial totals are not fabricated here: the current
 * repository exposes Billing Operations as a read-only billing projection,
 * while posting, settlement and ledger authority remain in their canonical
 * services.
 */
export default function FinanceOverviewPage() {
  return (
    <section className="titech-finance-overview" aria-labelledby="finance-overview-title">
      <header className="finance-overview-hero">
        <div className="finance-overview-hero__identity">
          <span className="finance-overview-hero__icon" aria-hidden="true">
            <Landmark size={25} />
          </span>
          <div>
            <p className="finance-overview-eyebrow">{TITECH_BRAND.fullName}</p>
            <h1 id="finance-overview-title">Finance</h1>
            <p className="finance-overview-subtitle">Finance operations, collections visibility and financial control workspaces.</p>
          </div>
        </div>
        <div className="finance-overview-hero__tagline">
          <span>{TITECH_BRAND.tagline}</span>
          <strong>FINANCIAL CORRECTNESS BEFORE CONVENIENCE.</strong>
        </div>
      </header>

      <section className="finance-overview-section" aria-labelledby="finance-workspaces-title">
        <div className="finance-overview-section__heading">
          <div>
            <h2 id="finance-workspaces-title">Finance workspaces</h2>
            <p>Open an available operational workspace. Financial actions remain subject to server permissions and canonical financial services.</p>
          </div>
          <span className="finance-overview-count">1 available workspace</span>
        </div>

        <Link className="finance-workspace-card" to="/finance/billing-operations">
          <span className="finance-workspace-card__icon" aria-hidden="true">
            <ClipboardList size={23} />
          </span>
          <span className="finance-workspace-card__content">
            <span className="finance-workspace-card__eyebrow">Available workspace · read-only</span>
            <strong>Billing Operations &amp; Collections</strong>
            <span>Review billing source records, subscriptions, receivables ageing and payment exceptions where authoritative data is available.</span>
          </span>
          <span className="finance-workspace-card__action" aria-hidden="true">
            <ArrowUpRight size={21} />
          </span>
        </Link>
      </section>

      <section className="finance-control-grid" aria-label="Finance control boundaries">
        <article className="finance-control-card">
          <span className="finance-control-card__icon finance-control-card__icon--blue" aria-hidden="true"><ShieldCheck size={20} /></span>
          <div>
            <h3>Controlled financial authority</h3>
            <p>This overview does not issue invoices, initiate payments, approve settlements or write directly to financial balances.</p>
          </div>
        </article>
        <article className="finance-control-card">
          <span className="finance-control-card__icon finance-control-card__icon--green" aria-hidden="true"><FileCheck2 size={20} /></span>
          <div>
            <h3>Evidence before finality</h3>
            <p>Provider responses are not settlement proof. Financial outcomes must follow the established verification, ledger and reconciliation controls.</p>
          </div>
        </article>
      </section>

      <footer className="finance-overview-footer">
        <span>{TITECH_BRAND.organizationName}</span>
        <span>Module availability reflects implemented application routes, not regulatory or production approval.</span>
      </footer>
    </section>
  );
}
