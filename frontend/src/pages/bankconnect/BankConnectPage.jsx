import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Activity, AlertCircle, ArrowDownToLine, CheckCircle2, ChevronLeft, ChevronRight, FileSpreadsheet, Landmark, RefreshCw, ShieldCheck, UploadCloud, WalletCards, X } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './BankConnectPage.css';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'institutions', label: 'Banking institutions', icon: Landmark },
  { id: 'accounts', label: 'Bank accounts', icon: WalletCards },
  { id: 'statements', label: 'Statement imports', icon: FileSpreadsheet },
  { id: 'transactions', label: 'Bank transactions', icon: ArrowDownToLine },
  { id: 'reconciliation', label: 'Reconciliation', icon: CheckCircle2 },
  { id: 'health', label: 'Integration health', icon: ShieldCheck },
];

function payload(response) {
  return response?.data?.data ?? response?.data ?? {};
}

function messageFrom(error) {
  return error?.response?.data?.error?.message || error?.message || 'BankConnect data could not be loaded.';
}

function formatNumber(value) {
  return value === null || value === undefined || value === '' ? '—' : (Number.isFinite(Number(value)) ? new Intl.NumberFormat('en-UG').format(Number(value)) : '—');
}

function dateLabel(value) {
  if (!value) return 'Not recorded';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Not recorded' : new Intl.DateTimeFormat('en-UG', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

function moneyLabel(minor, currency) {
  if (minor === null || minor === undefined || !currency) return 'Not available';
  try {
    const digits = new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits;
    const raw = String(minor);
    if (!/^-?\d+$/.test(raw)) return 'Not available';
    const minorUnits = BigInt(raw);
    const negative = minorUnits < 0n;
    const absolute = negative ? -minorUnits : minorUnits;
    const factor = 10n ** BigInt(digits);
    const major = absolute / factor;
    const fraction = digits ? `.${String(absolute % factor).padStart(digits, '0')}` : '';
    const formattedMajor = new Intl.NumberFormat('en-UG', { maximumFractionDigits: 0 }).format(major);
    return `${negative ? '-' : ''}${currency.toUpperCase()} ${formattedMajor}${fraction}`;
  } catch {
    return 'Not available';
  }
}

function StatusPill({ children, tone = 'neutral' }) {
  return <span className={`bankconnect-status bankconnect-status--${tone}`}>{children}</span>;
}

function Metric({ label, value, description }) {
  return <article className="bankconnect-metric"><span className="bankconnect-metric__label">{label}</span><strong>{value}</strong>{description ? <small>{description}</small> : null}</article>;
}

function exceptionTone(status) {
  if (status === 'EXCEPTION') return 'danger';
  if (status === 'POTENTIAL_DUPLICATE') return 'warning';
  return 'neutral';
}

function exceptionPriority(status) {
  if (status === 'EXCEPTION') return 'Investigate';
  if (status === 'POTENTIAL_DUPLICATE') return 'Duplicate review';
  return 'Unmatched';
}

function exceptionAmount(item) {
  if (Number(item?.debitMinor) > 0) return { minor: item.debitMinor, direction: 'Debit' };
  if (Number(item?.creditMinor) > 0) return { minor: item.creditMinor, direction: 'Credit' };
  return { minor: null, direction: 'Not recorded' };
}

function summaryAmountLabel(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return 'No amount data';
  return rows.map((row) => {
    const debit = row.debitMinor ?? '0';
    const credit = row.creditMinor ?? '0';
    return `${row.currency}: ${formatNumber(row.count)} records · debit ${moneyLabel(debit, row.currency)} · credit ${moneyLabel(credit, row.currency)}`;
  }).join(' | ');
}

export default function BankConnectPage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [institutions, setInstitutions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [statements, setStatements] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [exceptions, setExceptions] = useState([]);
  const [exceptionSummary, setExceptionSummary] = useState({ total: 0, statusCounts: {}, amountsByCurrency: [] });
  const [exceptionMeta, setExceptionMeta] = useState({ page: 1, limit: 25, pages: 0, total: 0 });
  const [exceptionPage, setExceptionPage] = useState(1);
  const [loadingExceptions, setLoadingExceptions] = useState(false);
  const [exceptionLoadError, setExceptionLoadError] = useState('');
  const [selectedException, setSelectedException] = useState(null);
  const [exceptionFilters, setExceptionFilters] = useState({ search: '', status: '', accountId: '', from: '', to: '' });
  const [appliedExceptionFilters, setAppliedExceptionFilters] = useState({ search: '', status: '', accountId: '', from: '', to: '' });
  const [integrationHealth, setIntegrationHealth] = useState(null);
  const [consents, setConsents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [forbidden, setForbidden] = useState(false);
  const [savingAccount, setSavingAccount] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [form, setForm] = useState({ institutionId: 'CENTENARY_UG', accountReference: '', accountName: '', maskedAccountNumber: '', accountType: 'SAVINGS', currency: 'UGX', ownershipEvidenceReference: '' });
  const [uploadAccountId, setUploadAccountId] = useState('');
  const [statementFile, setStatementFile] = useState(null);

  const canReview = useMemo(() => {
    const role = String(user?.role || '').toLowerCase();
    return role === 'platform_admin' || role === 'super_admin' || role === 'tenant_admin' || (Array.isArray(user?.permissions) && user.permissions.includes('BANKCONNECT_AUTHORIZATION_REVIEW'));
  }, [user]);

  const reload = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    setForbidden(false);
    const requests = await Promise.allSettled([
      api.get('/api/v1/bankconnect/overview'),
      api.get('/api/v1/bankconnect/institutions'),
      api.get('/api/v1/bankconnect/accounts'),
      api.get('/api/v1/bankconnect/statements'),
      api.get('/api/v1/bankconnect/transactions'),
      api.get('/api/v1/bankconnect/integration-health'),
      api.get('/api/v1/bankconnect/consents'),
    ]);
    const firstFailure = requests.find((result) => result.status === 'rejected');
    if (firstFailure?.reason?.response?.status === 403) {
      setForbidden(true);
      setLoadError('Your institution role does not include BankConnect access. Ask an authorised institution administrator to grant the required permission.');
      setLoading(false);
      return;
    }
    const [overviewResult, institutionsResult, accountsResult, statementsResult, transactionsResult, healthResult, consentsResult] = requests;
    const apply = (result, setter, key = 'items') => {
      if (result.status === 'fulfilled') {
        const data = payload(result.value);
        setter(key === 'root' ? data : (Array.isArray(data) ? data : data[key] || []));
      }
    };
    apply(overviewResult, setOverview, 'root');
    apply(institutionsResult, setInstitutions, 'root');
    apply(accountsResult, setAccounts);
    apply(statementsResult, setStatements);
    apply(transactionsResult, setTransactions);
    apply(healthResult, setIntegrationHealth, 'root');
    apply(consentsResult, setConsents);
    if (firstFailure) setLoadError(messageFrom(firstFailure.reason));
    setLoading(false);
  }, []);

  const loadExceptions = useCallback(async () => {
    setLoadingExceptions(true);
    setExceptionLoadError('');
    const params = { page: exceptionPage, limit: 25 };
    Object.entries(appliedExceptionFilters).forEach(([key, value]) => {
      if (String(value || '').trim()) params[key] = value;
    });
    try {
      const data = payload(await api.get('/api/v1/bankconnect/reconciliation', { params }));
      setExceptions(Array.isArray(data.items) ? data.items : []);
      setExceptionMeta({
        page: Number(data.page) || exceptionPage,
        limit: Number(data.limit) || 25,
        pages: Number(data.pages) || 0,
        total: Number(data.total) || 0,
      });
      setExceptionSummary(data.summary || { total: Number(data.total) || 0, statusCounts: {}, amountsByCurrency: [] });
    } catch (error) {
      setExceptionLoadError(messageFrom(error));
      setExceptions([]);
      setExceptionSummary({ total: 0, statusCounts: {}, amountsByCurrency: [] });
    } finally {
      setLoadingExceptions(false);
    }
  }, [appliedExceptionFilters, exceptionPage]);

  useEffect(() => { reload(); }, [reload]);
  useEffect(() => { loadExceptions(); }, [loadExceptions]);

  const submitAccount = async (event) => {
    event.preventDefault();
    setSavingAccount(true);
    setFeedback('');
    try {
      const created = payload(await api.post('/api/v1/bankconnect/accounts', form));
      const accountId = created.id || created._id;
      await api.post(`/api/v1/bankconnect/accounts/${accountId}/consents`, {
        scopes: ['STATEMENTS', 'TRANSACTIONS'],
        validFrom: new Date().toISOString(),
        validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        authorizationEvidenceReference: form.ownershipEvidenceReference,
      });
      setFeedback('Bank account registered and statement-data consent submitted for independent review. Statement imports stay blocked until consent is approved.');
      setForm({ institutionId: 'CENTENARY_UG', accountReference: '', accountName: '', maskedAccountNumber: '', accountType: 'SAVINGS', currency: 'UGX', ownershipEvidenceReference: '' });
      await reload();
    } catch (error) { setFeedback(messageFrom(error)); }
    finally { setSavingAccount(false); }
  };

  const approveConsent = async (consentId) => {
    setFeedback('');
    try {
      await api.patch(`/api/v1/bankconnect/consents/${consentId}/approve`);
      setFeedback('Consent approval recorded. Account statement import is now available within the approved scope.');
      await reload();
    } catch (error) { setFeedback(messageFrom(error)); }
  };

  const revokeConsent = async (consentId) => {
    setFeedback('');
    try {
      await api.patch(`/api/v1/bankconnect/consents/${consentId}/revoke`, { reason: 'Revoked by authorised institution representative' });
      setFeedback('Consent revoked. Further statement imports are blocked; historical evidence is retained.');
      await reload();
    } catch (error) { setFeedback(messageFrom(error)); }
  };

  const uploadStatement = async (event) => {
    event.preventDefault();
    if (!statementFile || !uploadAccountId) return;
    setUploading(true);
    setFeedback('');
    try {
      await api.post(`/api/v1/bankconnect/statements/import/${uploadAccountId}`, statementFile, {
        headers: {
          'Content-Type': statementFile.name.toLowerCase().endsWith('.csv') ? 'text/csv' : statementFile.name.toLowerCase().endsWith('.xlsx') ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' : statementFile.name.toLowerCase().endsWith('.xml') ? 'application/xml' : 'text/plain',
          'X-Statement-Filename': statementFile.name,
        },
        timeout: 60000,
      });
      setFeedback('Statement evidence imported. Imported rows remain unmatched until investigated and approved through the governed reconciliation workflow.');
      setStatementFile(null);
      await reload();
    } catch (error) { setFeedback(messageFrom(error)); }
    finally { setUploading(false); }
  };

  const applyExceptionFilters = (event) => {
    event.preventDefault();
    setExceptionPage(1);
    setAppliedExceptionFilters({
      search: exceptionFilters.search.trim(),
      status: exceptionFilters.status,
      accountId: exceptionFilters.accountId,
      from: exceptionFilters.from,
      to: exceptionFilters.to,
    });
  };

  const clearExceptionFilters = () => {
    const cleared = { search: '', status: '', accountId: '', from: '', to: '' };
    setExceptionFilters(cleared);
    setAppliedExceptionFilters(cleared);
    setExceptionPage(1);
  };

  const selectedSection = NAV_ITEMS.find((item) => item.id === activeSection)?.label || 'Overview';
  const authorizedAccounts = accounts.filter((item) => item.status === 'ACTIVE' && item.authorizationStatus === 'EVIDENCE_REVIEWED' && item.consentStatus === 'APPROVED');

  if (forbidden) return <main className="bankconnect-page"><section className="bankconnect-alert bankconnect-alert--warning"><AlertCircle size={22} /><div><strong>BankConnect access restricted</strong><p>{loadError}</p></div></section></main>;

  return (
    <main className="bankconnect-page" data-testid="bankconnect-page">
      <header className="bankconnect-header">
        <div className="bankconnect-header__brand"><span className="bankconnect-header__icon"><Landmark size={23} /></span><div><p className="bankconnect-eyebrow">TITech Community Capital · BankConnect</p><h1>Bank connectivity & reconciliation</h1><p>Institution-owned bank evidence, secure statement imports and governed reconciliation.</p></div></div>
        <button type="button" className="bankconnect-refresh" onClick={() => { reload(); loadExceptions(); }} disabled={loading || loadingExceptions}><RefreshCw size={16} className={loading ? 'is-spinning' : ''} /> Refresh</button>
      </header>

      <div className="bankconnect-assurance"><ShieldCheck size={18} /><span><strong>FINANCIAL CORRECTNESS BEFORE CONVENIENCE.</strong> TITech is financial information and reconciliation infrastructure, not a bank. Bank API access and payment execution are not approved or enabled.</span></div>
      {feedback ? <div className="bankconnect-feedback" role="status">{feedback}</div> : null}
      {loadError && !forbidden ? <div className="bankconnect-alert bankconnect-alert--warning" role="alert"><AlertCircle size={18} /><span>{loadError}</span></div> : null}

      <div className="bankconnect-layout">
        <nav className="bankconnect-nav" aria-label="BankConnect sections">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={activeSection === id ? 'is-active' : ''} onClick={() => setActiveSection(id)}><Icon size={17} />{label}</button>)}
        </nav>

        <section className="bankconnect-content" aria-label={selectedSection}>
          {loading ? <div className="bankconnect-loading" role="status">Loading authorised BankConnect records…</div> : null}

          {activeSection === 'overview' && !loading ? <>
            <div className="bankconnect-section-heading"><div><h2>Institution overview</h2><p>Live figures are derived from records inside your authorised institution scope.</p></div><StatusPill tone="warning">API connectors not connected</StatusPill></div>
            <div className="bankconnect-metrics">
              <Metric label="Registered banks" value={formatNumber(overview?.registeredInstitutions)} description="Institution directory" />
              <Metric label="Bank accounts" value={formatNumber(overview?.registeredAccounts)} description="Institution-scoped records" />
              <Metric label="Authorised accounts" value={formatNumber(overview?.authorizedAccounts)} description="Evidence reviewed + active consent" />
              <Metric label="Pending authorisations" value={formatNumber(overview?.pendingAuthorizations)} description="Awaiting independent review" />
              <Metric label="Statements imported" value={formatNumber(overview?.statementsImported)} description="Encrypted source evidence" />
              <Metric label="Transactions imported" value={formatNumber(overview?.transactionsImported)} description="Bank evidence records" />
              <Metric label="Unmatched transactions" value={formatNumber(overview?.unmatchedTransactions)} description="Awaiting reconciliation review" />
              <Metric label="Potential duplicates" value={formatNumber(overview?.duplicateTransactions)} description="Flagged for investigation, not discarded" />
            </div>
            <div className="bankconnect-note-grid"><article><h3>Bank-reported balances</h3><strong>Not available</strong><p>Balance extraction is not yet implemented for imported statement formats, and no authorised bank balance feed is configured.</p></article><article><h3>Ledger comparison</h3><strong>Not connected</strong><p>Imported statement evidence does not post to member balances or the canonical ledger.</p></article><article><h3>Last statement import</h3><strong>{dateLabel(overview?.lastSynchronizationAt)}</strong><p>Manual statement ingestion time; not a bank synchronisation timestamp.</p></article></div>
          </> : null}

          {activeSection === 'institutions' ? <><div className="bankconnect-section-heading"><div><h2>Banking institutions</h2><p>Provider-neutral registry. Registration is not a bank relationship or API connection.</p></div></div><div className="bankconnect-table-wrap"><table><thead><tr><th>Institution</th><th>Country</th><th>Local parser formats</th><th>Bank-confirmed formats</th><th>Connector</th><th>External approval</th></tr></thead><tbody>{institutions.map((bank) => <tr key={bank.id}><td><strong>{bank.name}</strong>{bank.integrationPriority === 1 ? <small className="bankconnect-priority">Initial integration pathway</small> : null}</td><td>{bank.country}</td><td>{bank.statementFormats?.join(', ')}</td><td>{bank.bankPublishedStatementFormats?.length ? bank.bankPublishedStatementFormats.join(', ') : 'Not independently confirmed'}</td><td><StatusPill tone="warning">{bank.connectorStatus}</StatusPill></td><td><StatusPill>Not approved</StatusPill></td></tr>)}</tbody></table></div></> : null}

          {activeSection === 'accounts' ? <>
            <div className="bankconnect-section-heading"><div><h2>Bank accounts</h2><p>Only masked account identifiers are collected. Never enter passwords, PINs or OTPs.</p></div></div>
            <form className="bankconnect-form" onSubmit={submitAccount}>
              <label>Bank<select value={form.institutionId} onChange={(event) => setForm((old) => ({ ...old, institutionId: event.target.value }))}>{institutions.map((bank) => <option key={bank.id} value={bank.id}>{bank.name}</option>)}</select></label>
              <label>Institution reference<input required maxLength="80" value={form.accountReference} onChange={(event) => setForm((old) => ({ ...old, accountReference: event.target.value }))} placeholder="Institution's internal account reference" /></label>
              <label>Account name<input required maxLength="160" value={form.accountName} onChange={(event) => setForm((old) => ({ ...old, accountName: event.target.value }))} /></label>
              <label>Masked account number<input required maxLength="32" value={form.maskedAccountNumber} onChange={(event) => setForm((old) => ({ ...old, maskedAccountNumber: event.target.value }))} placeholder="••••1234" /></label>
              <label>Account type<select value={form.accountType} onChange={(event) => setForm((old) => ({ ...old, accountType: event.target.value }))}><option value="SAVINGS">Savings</option><option value="CURRENT">Current</option><option value="BUSINESS">Business</option><option value="OTHER">Other</option></select></label>
              <label>Currency<select value={form.currency} onChange={(event) => setForm((old) => ({ ...old, currency: event.target.value }))}><option value="UGX">UGX</option><option value="USD">USD</option></select></label>
              <label className="bankconnect-form__wide">Ownership / signatory evidence reference<input required minLength="4" maxLength="256" value={form.ownershipEvidenceReference} onChange={(event) => setForm((old) => ({ ...old, ownershipEvidenceReference: event.target.value }))} placeholder="Reference to institution authorisation evidence" /></label>
              <button type="submit" disabled={savingAccount}>{savingAccount ? 'Submitting…' : 'Register account & request consent'}</button>
            </form>
            <div className="bankconnect-table-wrap"><table><thead><tr><th>Bank account</th><th>Authorisation</th><th>Consent</th><th>Connection</th></tr></thead><tbody>{accounts.map((account) => <tr key={account.id}><td><strong>{account.accountName}</strong><small>{account.institutionName} · {account.maskedAccountNumber} · {account.currency}</small></td><td>{account.authorizationStatus}</td><td>{account.consentStatus}</td><td><StatusPill tone="warning">{account.connectionStatus}</StatusPill></td></tr>)}</tbody></table></div>
            <div className="bankconnect-consents"><h3>Authorization & consent review</h3>{consents.length ? consents.map((consent) => <article key={consent.id}><div><strong>{consent.scopes.join(', ')}</strong><small>{consent.status} · valid until {dateLabel(consent.validUntil)}</small></div><div className="bankconnect-inline-actions">{consent.status === 'REQUESTED' && canReview ? <button type="button" onClick={() => approveConsent(consent.id)}>Approve</button> : null}{consent.status === 'APPROVED' ? <button type="button" className="bankconnect-button--danger" onClick={() => revokeConsent(consent.id)}>Revoke</button> : null}</div></article>) : <p>No consent records have been submitted.</p>}</div>
          </> : null}

          {activeSection === 'statements' ? <>
            <div className="bankconnect-section-heading"><div><h2>Statement imports</h2><p>Supported local parsers: CSV, XLSX, MT940 and ISO 20022 CAMT.052/.053/.054. Legacy XLS is rejected.</p></div></div>
            <form className="bankconnect-upload" onSubmit={uploadStatement}><label>Authorised bank account<select required value={uploadAccountId} onChange={(event) => setUploadAccountId(event.target.value)}><option value="">Select an approved account</option>{authorizedAccounts.map((account) => <option key={account.id} value={account.id}>{account.institutionName} · {account.accountName} · {account.maskedAccountNumber}</option>)}</select></label><label>Statement file<input type="file" required accept=".csv,.xlsx,.mt940,.sta,.xml" onChange={(event) => setStatementFile(event.target.files?.[0] || null)} /></label><p>Maximum size 5 MiB. Uploads require an available ClamAV scanner and server-side AES-256-GCM evidence key. Imports do not create ledger postings.</p><button type="submit" disabled={uploading || !statementFile || !uploadAccountId}><UploadCloud size={16} />{uploading ? 'Importing…' : 'Import statement'}</button></form>
            <div className="bankconnect-table-wrap"><table><thead><tr><th>File</th><th>Format</th><th>Transactions</th><th>Duplicates</th><th>Imported</th><th>Status</th></tr></thead><tbody>{statements.map((item) => <tr key={item.id}><td><strong>{item.filename}</strong><small>{item.sourceHash?.slice(0, 12)}…</small></td><td>{item.format}</td><td>{formatNumber(item.transactionCount)}</td><td>{formatNumber(item.duplicateCount)} / {formatNumber(item.potentialDuplicateCount)} potential</td><td>{dateLabel(item.importedAt)}</td><td><StatusPill tone="success">{item.status}</StatusPill></td></tr>)}</tbody></table>{!statements.length ? <p className="bankconnect-empty">No statements imported for this institution.</p> : null}</div>
          </> : null}

          {activeSection === 'transactions' ? <><div className="bankconnect-section-heading"><div><h2>Bank transactions</h2><p>Source evidence is not the same as a posted TITech financial transaction.</p></div></div><div className="bankconnect-table-wrap"><table><thead><tr><th>Booking date</th><th>Bank narrative</th><th>Reference</th><th>Debit</th><th>Credit</th><th>Reconciliation</th></tr></thead><tbody>{transactions.map((item) => <tr key={item.id}><td>{dateLabel(item.bookingDate)}</td><td>{item.description}</td><td>{item.transactionReference || item.externalTransactionId || '—'}</td><td>{item.debitMinor ? moneyLabel(item.debitMinor, item.currency) : '—'}</td><td>{item.creditMinor ? moneyLabel(item.creditMinor, item.currency) : '—'}</td><td><StatusPill tone={item.potentialDuplicate ? 'warning' : 'neutral'}>{item.reconciliationStatus}</StatusPill></td></tr>)}</tbody></table>{!transactions.length ? <p className="bankconnect-empty">No bank transactions imported.</p> : null}</div></> : null}

          {activeSection === 'reconciliation' ? <>
            <div className="bankconnect-section-heading">
              <div><h2>Reconciliation exception queue</h2><p>Investigate imported bank evidence within this institution. Queue totals reflect the current filters and authorised tenant scope.</p></div>
              <StatusPill tone="warning">Evidence review only</StatusPill>
            </div>
            <div className="bankconnect-callout">
              <AlertCircle size={19} />
              <div><strong>Matching and ledger posting remain disabled</strong><p>BankConnect currently identifies unresolved evidence states only. It does not generate confidence scores or ledger suggestions, approve matches, confirm settlement or change member balances. Review opens the source record details without mutating financial data.</p></div>
            </div>
            <div className="bankconnect-exception-metrics">
              <Metric label="Open exceptions" value={formatNumber(exceptionSummary.total)} description="Records matching the current filters" />
              <Metric label="Unmatched" value={formatNumber(exceptionSummary.statusCounts?.UNMATCHED)} description="No confirmed reconciliation" />
              <Metric label="Potential duplicates" value={formatNumber(exceptionSummary.statusCounts?.POTENTIAL_DUPLICATE)} description="Requires duplicate investigation" />
              <Metric label="Explicit exceptions" value={formatNumber(exceptionSummary.statusCounts?.EXCEPTION)} description="Marked for exception handling" />
              <Metric label="Automatic matches" value="Not enabled" description="No automated match is claimed" />
            </div>
            <div className="bankconnect-exception-amounts"><strong>Imported amount under review by currency</strong><span>{summaryAmountLabel(exceptionSummary.amountsByCurrency)}</span><small>Debit and credit totals remain separate. Different currencies are never added into one headline amount.</small></div>
            <form className="bankconnect-exception-filters" onSubmit={applyExceptionFilters}>
              <label className="bankconnect-exception-search">Search evidence<input type="search" maxLength="120" value={exceptionFilters.search} onChange={(event) => setExceptionFilters((current) => ({ ...current, search: event.target.value }))} placeholder="Description, bank reference or end-to-end reference" /></label>
              <label>Status<select value={exceptionFilters.status} onChange={(event) => setExceptionFilters((current) => ({ ...current, status: event.target.value }))}><option value="">All open states</option><option value="UNMATCHED">Unmatched</option><option value="POTENTIAL_DUPLICATE">Potential duplicate</option><option value="EXCEPTION">Exception</option></select></label>
              <label>Bank account<select value={exceptionFilters.accountId} onChange={(event) => setExceptionFilters((current) => ({ ...current, accountId: event.target.value }))}><option value="">All accounts</option>{accounts.map((account) => <option key={account.id} value={account.id}>{account.institutionName} · {account.maskedAccountNumber}</option>)}</select></label>
              <label>From<input type="date" value={exceptionFilters.from} onChange={(event) => setExceptionFilters((current) => ({ ...current, from: event.target.value }))} /></label>
              <label>To<input type="date" min={exceptionFilters.from || undefined} value={exceptionFilters.to} onChange={(event) => setExceptionFilters((current) => ({ ...current, to: event.target.value }))} /></label>
              <div className="bankconnect-exception-filter-actions"><button type="submit">Apply filters</button><button type="button" className="bankconnect-button--subtle" onClick={clearExceptionFilters}>Clear</button></div>
            </form>
            {exceptionLoadError ? <div className="bankconnect-alert bankconnect-alert--warning" role="alert"><AlertCircle size={18} /><span>{exceptionLoadError}</span></div> : null}
            <div className="bankconnect-table-wrap bankconnect-exception-table-wrap">
              <table>
                <thead><tr><th>Priority</th><th>Booking date</th><th>Bank description</th><th>Amount</th><th>Account</th><th>Reference</th><th>Exception state</th><th>Action</th></tr></thead>
                <tbody>
                  {exceptions.map((item) => {
                    const amount = exceptionAmount(item);
                    const account = accounts.find((candidate) => candidate.id === item.accountId);
                    return <tr key={item.id}>
                      <td><StatusPill tone={exceptionTone(item.reconciliationStatus)}>{exceptionPriority(item.reconciliationStatus)}</StatusPill></td>
                      <td>{dateLabel(item.bookingDate)}</td>
                      <td className="bankconnect-exception-description">{item.description || 'Description not supplied'}</td>
                      <td><strong>{amount.minor === null ? 'Not recorded' : moneyLabel(amount.minor, item.currency)}</strong><small>{amount.direction}</small></td>
                      <td>{account ? <>{account.accountName}<small>{account.institutionName} · {account.maskedAccountNumber}</small></> : <span>Account reference unavailable</span>}</td>
                      <td>{item.transactionReference || item.externalTransactionId || item.endToEndReference || 'Not supplied'}</td>
                      <td><StatusPill tone={exceptionTone(item.reconciliationStatus)}>{item.reconciliationStatus}</StatusPill></td>
                      <td><button type="button" className="bankconnect-review-button" onClick={() => setSelectedException(item)}>Review details</button></td>
                    </tr>;
                  })}
                </tbody>
              </table>
              {loadingExceptions ? <p className="bankconnect-empty" role="status">Loading reconciliation evidence…</p> : null}
              {!loadingExceptions && !exceptions.length ? <p className="bankconnect-empty">No unresolved bank evidence matches the current filters.</p> : null}
            </div>
            <div className="bankconnect-exception-pagination"><span>Showing {exceptions.length ? ((exceptionMeta.page - 1) * exceptionMeta.limit) + 1 : 0}–{Math.min(exceptionMeta.page * exceptionMeta.limit, exceptionMeta.total)} of {formatNumber(exceptionMeta.total)} exceptions</span><div><button type="button" aria-label="Previous exception page" disabled={exceptionPage <= 1 || loadingExceptions} onClick={() => setExceptionPage((page) => Math.max(1, page - 1))}><ChevronLeft size={17} /></button><span>Page {exceptionMeta.pages ? exceptionMeta.page : 0} of {formatNumber(exceptionMeta.pages)}</span><button type="button" aria-label="Next exception page" disabled={!exceptionMeta.pages || exceptionPage >= exceptionMeta.pages || loadingExceptions} onClick={() => setExceptionPage((page) => page + 1)}><ChevronRight size={17} /></button></div></div>
            {selectedException ? <div className="bankconnect-review-overlay"><section className="bankconnect-review-dialog" role="dialog" aria-modal="true" aria-labelledby="bankconnect-review-title">
              <header><div><p className="bankconnect-eyebrow">BankConnect · Evidence record</p><h3 id="bankconnect-review-title">Review bank transaction</h3></div><button type="button" aria-label="Close review details" onClick={() => setSelectedException(null)}><X size={19} /></button></header>
              <p className="bankconnect-review-boundary">Read-only review. This action does not approve a match, post a ledger entry or confirm settlement.</p>
              <dl>
                <div><dt>Bank description</dt><dd>{selectedException.description || 'Not supplied'}</dd></div>
                <div><dt>Booking date</dt><dd>{dateLabel(selectedException.bookingDate)}</dd></div>
                <div><dt>Value date</dt><dd>{dateLabel(selectedException.valueDate)}</dd></div>
                <div><dt>Bank reference</dt><dd>{selectedException.transactionReference || 'Not supplied'}</dd></div>
                <div><dt>External transaction ID</dt><dd>{selectedException.externalTransactionId || 'Not supplied'}</dd></div>
                <div><dt>End-to-end reference</dt><dd>{selectedException.endToEndReference || 'Not supplied'}</dd></div>
                <div><dt>Debit</dt><dd>{Number(selectedException.debitMinor) > 0 ? moneyLabel(selectedException.debitMinor, selectedException.currency) : '—'}</dd></div>
                <div><dt>Credit</dt><dd>{Number(selectedException.creditMinor) > 0 ? moneyLabel(selectedException.creditMinor, selectedException.currency) : '—'}</dd></div>
                <div><dt>Reconciliation state</dt><dd><StatusPill tone={exceptionTone(selectedException.reconciliationStatus)}>{selectedException.reconciliationStatus}</StatusPill></dd></div>
                <div><dt>Statement import reference</dt><dd>{selectedException.statementImportId || 'Not supplied'}</dd></div>
                <div><dt>Ledger reference</dt><dd>{selectedException.ledgerReference || 'Not linked'}</dd></div>
                <div><dt>Potential duplicate flag</dt><dd>{selectedException.potentialDuplicate ? 'Flagged for investigation' : 'Not flagged'}</dd></div>
              </dl>
              <div className="bankconnect-review-callout"><strong>Next control boundary</strong><p>No ledger match is available from this BankConnect queue. Any future match approval must use the canonical reconciliation engine, maker-checker controls and an auditable ledger-posting workflow.</p></div>
              <button type="button" className="bankconnect-review-close" onClick={() => setSelectedException(null)}>Close review</button>
            </section></div> : null}
          </> : null}

          {activeSection === 'health' ? <><div className="bankconnect-section-heading"><div><h2>Integration health</h2><p>Provider capability and approval state are explicit and evidence-based.</p></div><StatusPill tone="warning">Not production connected</StatusPill></div><div className="bankconnect-health-cards"><article><strong>Manual statement import</strong><StatusPill tone={integrationHealth?.evidenceEncryptionConfigured ? 'success' : 'warning'}>{integrationHealth?.evidenceEncryptionConfigured ? 'Encryption key configured' : 'Evidence encryption not configured'}</StatusPill><p>Local CSV/XLSX/MT940/CAMT import requires an encryption key, a configured malware scanner and an approved account consent.</p><small>Malware scanner: {integrationHealth?.malwareScannerConfigured ? 'configured' : 'not configured'}</small></article><article><strong>Bank API connectivity</strong><StatusPill>Not connected</StatusPill><p>No API endpoint, bank credential, sandbox or live connection has been represented as available.</p></article><article><strong>Payment execution</strong><StatusPill tone="danger">Disabled</StatusPill><p>Payment submission and transfer execution remain blocked pending bank authorisation, legal/regulatory assessment and formal approval.</p></article><article><strong>Canonical ledger posting</strong><StatusPill>Not integrated</StatusPill><p>Bank transaction evidence remains separate from ledger events until a verified reconciliation workflow is approved and integrated.</p></article></div><p className="bankconnect-health-summary">{integrationHealth?.status || 'Checking status…'} · Production approved: {String(Boolean(integrationHealth?.productionApproved))}</p></> : null}
        </section>
      </div>
      <footer className="bankconnect-footer"><span>TITECH CAPITAL - SMC LTD.</span><span>Community Finance. Stronger Together.</span><span>FINANCIAL CORRECTNESS BEFORE CONVENIENCE.</span></footer>
    </main>
  );
}
