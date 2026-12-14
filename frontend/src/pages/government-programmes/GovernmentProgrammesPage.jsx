import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { get, post } from '../../services/api.js';
import './GovernmentProgrammesPage.css';

const API = '/api/v1/government-programmes';
const EMPTY_OPTIONS = Object.freeze([]);
const PROGRAMME_OPTIONS = Object.freeze([
  {
    code: 'PDM',
    label: 'Parish Development Model',
    description: 'Parish-based community development, household economic transformation and Parish Revolving Fund monitoring.',
  },
  {
    code: 'EMYOOGA',
    label: 'Emyooga — Occupational Groups and SACCO Development',
    description: 'Occupational group development, association and SACCO governance, and seed-capital request monitoring.',
  },
]);

function normalizeProgrammeSelection(value) {
  const code = String(value || '').trim().toUpperCase();
  return PROGRAMME_OPTIONS.some((programme) => programme.code === code) ? code : null;
}
const EMPTY_PROGRAMME = {
  programmeCode: 'PDM', name: '', sponsoringInstitution: '', responsibleImplementingAgency: '', objectives: '',
  geographicalCoverage: '', policyReference: '', policyVersion: '', policyEffectiveAt: '', policyDocumentReference: '',
};
const EMPTY_ORGANISATION = { organisationType: 'PDM_SACCO', legalName: '', registrationReference: '', districtCode: '', parishCode: '', membershipCount: '', evidenceReferences: '' };
const EMPTY_BENEFICIARY = { subjectReference: '', beneficiaryType: 'INDIVIDUAL', occupationalCategory: '', districtCode: '', parishCode: '', consentReference: '', identityEvidenceReference: '' };
const EMPTY_APPLICATION = { applicantType: 'HOUSEHOLD', applicantReference: '', organisationId: '', requestedAmountMinor: '', purpose: '', businessPlanReference: '', evidenceReferences: '' };

function dataOf(response) { return response?.data?.data ?? null; }
function listOf(response) { const value = dataOf(response); return Array.isArray(value) ? value : []; }
function errorText(error) {
  return error?.response?.data?.error?.message
    || error?.message
    || 'The request could not be completed. No unconfirmed programme or financial result is shown as successful.';
}
function errorCode(error) { return error?.response?.data?.error?.code || ''; }
function splitReferences(value) { return String(value || '').split(/[\n,]/).map((item) => item.trim()).filter(Boolean); }
function formatInteger(value) { return Number.isSafeInteger(value) ? new Intl.NumberFormat('en-UG').format(value) : '—'; }
function statusClass(value) { return `titech-programme-status titech-programme-status--${String(value || 'unknown').toLowerCase().replaceAll('_', '-')}`; }

function Status({ value }) { return <span className={statusClass(value)}>{String(value || 'UNKNOWN').replaceAll('_', ' ')}</span>; }

function Metric({ label, value, detail }) {
  return (
    <article className="titech-programme-metric">
      <span>{label}</span>
      <strong>{value === null || value === undefined ? '—' : formatInteger(value)}</strong>
      <small>{detail}</small>
    </article>
  );
}

function Field({ label, children, wide = false, hint }) {
  return <label className={`titech-programme-field${wide ? ' titech-programme-field--wide' : ''}`}><span>{label}</span>{children}{hint ? <small>{hint}</small> : null}</label>;
}

export default function GovernmentProgrammesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedProgrammeCode = normalizeProgrammeSelection(searchParams.get('programme')) || 'PDM';
  const [catalogue, setCatalogue] = useState(null);
  const [summary, setSummary] = useState(null);
  const [programmes, setProgrammes] = useState([]);
  const [selectedCode, setSelectedCode] = useState(() => requestedProgrammeCode);
  const [organisations, setOrganisations] = useState([]);
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [applications, setApplications] = useState([]);
  const [programmeForm, setProgrammeForm] = useState(EMPTY_PROGRAMME);
  const [organisationForm, setOrganisationForm] = useState(EMPTY_ORGANISATION);
  const [beneficiaryForm, setBeneficiaryForm] = useState(EMPTY_BENEFICIARY);
  const [applicationForm, setApplicationForm] = useState(EMPTY_APPLICATION);
  const [reviewingApplicationId, setReviewingApplicationId] = useState(null);
  const [applicationReview, setApplicationReview] = useState({ approvedAmountMinor: '', reason: '', eligibilityEvidenceVerified: false, governanceEvidenceVerified: false, financialAssessmentCompleted: false });
  const [policyReviewingCode, setPolicyReviewingCode] = useState(null);
  const [policyAttestations, setPolicyAttestations] = useState({ officialSourceReviewed: false, issuerConfirmed: false, effectiveDateConfirmed: false });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [capabilityDisabled, setCapabilityDisabled] = useState(false);

  const selectedProgramme = useMemo(() => programmes.find((item) => item.programmeCode === selectedCode) || null, [programmes, selectedCode]);
  const activeProgramme = selectedProgramme?.status === 'ACTIVE';
  const organisationTypes = catalogue?.programmeOrganisationTypes?.[selectedCode] || EMPTY_OPTIONS;
  const applicantTypes = selectedCode === 'PDM' ? ['HOUSEHOLD', 'ENTERPRISE_GROUP'] : ['EMYOOGA_ASSOCIATION', 'EMYOOGA_SACCO'];
  const occupationalCategories = catalogue?.emyoogaOccupationalCategories || [];

  const loadOverview = useCallback(async () => {
    // Keep the immutable/reference catalogue usable even when tenant data
    // services are temporarily unavailable. Database failures must not turn
    // read-only programme discovery into a capability-disabled screen.
    const [catalogueResponse, capabilityResponse] = await Promise.all([
      get(`${API}/catalogue`), get(`${API}/capabilities`),
    ]);
    const capabilities = dataOf(capabilityResponse);
    setCatalogue(dataOf(catalogueResponse));
    setCapabilityDisabled(capabilities?.operationsEnabled !== true);

    const [summaryResult, programmesResult] = await Promise.allSettled([
      get(`${API}/summary`), get(API),
    ]);
    if (summaryResult.status === 'fulfilled') {
      setSummary(dataOf(summaryResult.value));
    } else {
      setSummary(null);
    }
    if (programmesResult.status === 'fulfilled') {
      setProgrammes(listOf(programmesResult.value));
    } else {
      setProgrammes([]);
    }
    const failedRead = [summaryResult, programmesResult].find((result) => result.status === 'rejected');
    if (failedRead) setError(errorText(failedRead.reason));
  }, []);

  const loadDetail = useCallback(async (programmeCode) => {
    if (!programmeCode) return;
    const [organisationResponse, beneficiaryResponse, applicationResponse] = await Promise.all([
      get(`${API}/${programmeCode}/organisations`),
      get(`${API}/${programmeCode}/beneficiaries`),
      get(`${API}/${programmeCode}/applications`),
    ]);
    setOrganisations(listOf(organisationResponse));
    setBeneficiaries(listOf(beneficiaryResponse));
    setApplications(listOf(applicationResponse));
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      await loadOverview();
    } catch (caught) {
      setCapabilityDisabled(errorCode(caught) === 'CAPABILITY_DISABLED');
      setError(errorText(caught));
      setSummary(null);
      setProgrammes([]);
    } finally {
      setLoading(false);
    }
  }, [loadOverview]);

  useEffect(() => { void refresh(); }, [refresh]);
  useEffect(() => {
    if (requestedProgrammeCode !== selectedCode) setSelectedCode(requestedProgrammeCode);
  }, [requestedProgrammeCode, selectedCode]);

  const selectProgramme = useCallback((programmeCode) => {
    const nextCode = normalizeProgrammeSelection(programmeCode);
    if (!nextCode) return;
    setSelectedCode(nextCode);
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set('programme', nextCode);
      return next;
    });
  }, [setSearchParams]);
  useEffect(() => {
    if (capabilityDisabled || !selectedCode || !programmes.some((item) => item.programmeCode === selectedCode)) {
      setOrganisations([]); setBeneficiaries([]); setApplications([]); return;
    }
    loadDetail(selectedCode).catch((caught) => setError(errorText(caught)));
  }, [capabilityDisabled, loadDetail, programmes, selectedCode]);
  useEffect(() => {
    setProgrammeForm((current) => ({ ...current, programmeCode: selectedCode }));
    setOrganisationForm((current) => ({ ...current, organisationType: organisationTypes[0] || '' }));
    setApplicationForm((current) => ({
      ...current,
      applicantType: selectedCode === 'PDM' ? 'HOUSEHOLD' : 'EMYOOGA_ASSOCIATION',
    }));
  }, [organisationTypes, selectedCode]);

  const run = async (operation, successMessage) => {
    setBusy(true); setError(''); setNotice('');
    try {
      await operation();
      setNotice(successMessage);
      await loadOverview();
      if (selectedCode) await loadDetail(selectedCode);
    } catch (caught) {
      setError(errorText(caught));
      if (errorCode(caught) === 'CAPABILITY_DISABLED') setCapabilityDisabled(true);
    } finally {
      setBusy(false);
    }
  };

  const update = (setter, field, value) => setter((current) => ({ ...current, [field]: value }));

  const saveProgramme = (event) => {
    event.preventDefault();
    const payload = {
      ...programmeForm,
      policyEffectiveAt: new Date(`${programmeForm.policyEffectiveAt}T00:00:00.000Z`).toISOString(),
      geographicalCoverage: splitReferences(programmeForm.geographicalCoverage),
    };
    void run(async () => {
      await post(API, payload);
      setProgrammeForm(EMPTY_PROGRAMME);
    }, 'Programme draft saved. It is not active and no funding has been allocated.');
  };

  const reviewPolicy = (event, programme) => {
    event.preventDefault();
    void run(async () => {
      await post(`${API}/${programme.programmeCode}/policy-review`, {
        decision: 'VERIFIED',
        ...policyAttestations,
      });
      setPolicyReviewingCode(null);
      setPolicyAttestations({ officialSourceReviewed: false, issuerConfirmed: false, effectiveDateConfirmed: false });
    }, 'Policy reference review recorded. This is an internal documentary review, not government approval.');
  };

  const saveOrganisation = (event) => {
    event.preventDefault();
    void run(async () => {
      await post(`${API}/${selectedCode}/organisations`, {
        ...organisationForm,
        membershipCount: organisationForm.membershipCount === '' ? undefined : Number(organisationForm.membershipCount),
        evidenceReferences: splitReferences(organisationForm.evidenceReferences),
      });
      setOrganisationForm({ ...EMPTY_ORGANISATION, organisationType: organisationTypes[0] || '' });
    }, 'Organisation draft registered. Verification is still required.');
  };

  const saveBeneficiary = (event) => {
    event.preventDefault();
    void run(async () => {
      await post(`${API}/${selectedCode}/beneficiaries`, beneficiaryForm);
      setBeneficiaryForm(EMPTY_BENEFICIARY);
    }, 'Beneficiary captured as pending verification.');
  };

  const saveApplication = (event) => {
    event.preventDefault();
    void run(async () => {
      await post(`${API}/${selectedCode}/applications`, {
        ...applicationForm,
        applicationType: selectedCode === 'PDM' ? 'PRF_FINANCING_REQUEST' : 'SEED_CAPITAL_REQUEST',
        requestedAmountMinor: Number(applicationForm.requestedAmountMinor),
        organisationId: applicationForm.organisationId || undefined,
        evidenceReferences: splitReferences(applicationForm.evidenceReferences),
        currency: 'UGX',
      });
      setApplicationForm({ ...EMPTY_APPLICATION, applicantType: applicantTypes[0] || 'HOUSEHOLD' });
    }, 'Application draft saved. Submission and independent review are separate steps.');
  };

  const submitApplication = (application) => run(
    () => post(`${API}/applications/${encodeURIComponent(application.id)}/submit`, {}),
    'Application submitted for independent review.',
  );

  const reviewApplication = (event, application, decision) => {
    event.preventDefault();
    void run(async () => {
      const payload = decision === 'APPROVED'
        ? { decision, ...applicationReview, approvedAmountMinor: Number(applicationReview.approvedAmountMinor) }
        : { decision, reason: applicationReview.reason };
      await post(`${API}/applications/${encodeURIComponent(application.id)}/review`, payload);
      setReviewingApplicationId(null);
      setApplicationReview({ approvedAmountMinor: '', reason: '', eligibilityEvidenceVerified: false, governanceEvidenceVerified: false, financialAssessmentCompleted: false });
    }, decision === 'APPROVED'
      ? 'Application decision recorded as approved-awaiting-funding. No money has been disbursed or posted.'
      : 'Application rejection recorded with a reason. No financial posting occurred.');
  };

  const reviewOrganisation = (organisation, decision) => run(
    () => post(`${API}/organisations/${encodeURIComponent(organisation.id)}/review`, { decision, ...(decision === 'REJECTED' ? { reason: 'Rejected during institution-level documentary review.' } : {}) }),
    decision === 'VERIFIED' ? 'Organisation verification recorded.' : 'Organisation rejection recorded.',
  );

  const reviewBeneficiary = (beneficiary, decision) => run(
    () => post(`${API}/beneficiaries/${encodeURIComponent(beneficiary.id)}/review`, { decision, ...(decision === 'REJECTED' ? { reason: 'Rejected during participant verification.' } : {}) }),
    decision === 'VERIFIED' ? 'Beneficiary verification recorded.' : 'Beneficiary rejection recorded.',
  );

  const pageTitle = 'Government & Community Development Programmes';

  return (
    <main className="titech-programme-page">
      <header className="titech-programme-hero">
        <div>
          <p className="titech-programme-eyebrow">TITECH CAPITAL - SMC LTD · TITech Community Capital</p>
          <h1>{pageTitle}</h1>
          <p>Programme administration for Parish Development Model (PDM), Parish Revolving Fund (PRF) and Emyooga — with tenant-scoped records, policy provenance and independent review controls.</p>
          <p className="titech-programme-tagline">Community Finance. Stronger Together.</p>
        </div>
        <div className="titech-programme-hero-mark" aria-hidden="true">PDM<span>+</span>E</div>
      </header>

      <section className="titech-programme-selector" aria-labelledby="titech-programme-selector-title">
        <div className="titech-programme-selector__heading">
          <span className="titech-programme-kicker">Programme workspaces</span>
          <h2 id="titech-programme-selector-title">Choose a programme</h2>
          <p>Open PDM or Emyooga directly. Your selection is retained in the page URL for refresh, sharing within an authorized tenant, and browser back/forward navigation.</p>
        </div>
        <div className="titech-programme-selector__options" role="group" aria-label="Select government development programme">
          {PROGRAMME_OPTIONS.map((programme) => {
            const configured = programmes.some((row) => row.programmeCode === programme.code);
            const selected = selectedCode === programme.code;
            return (
              <button
                key={programme.code}
                type="button"
                className={`titech-programme-choice${selected ? ' is-selected' : ''}`}
                aria-pressed={selected}
                onClick={() => selectProgramme(programme.code)}
              >
                <span className="titech-programme-choice__code">{programme.code}</span>
                <span className="titech-programme-choice__content">
                  <strong>{programme.label}</strong>
                  <small>{programme.description}</small>
                  <em>{loading ? 'Checking configuration…' : (configured ? 'Programme record configured' : 'Not configured — create a draft to begin')}</em>
                </span>
                <span className="titech-programme-choice__indicator" aria-hidden="true">{selected ? 'Selected' : 'Open'}</span>
              </button>
            );
          })}
        </div>
      </section>

      {error ? <div className="titech-programme-alert titech-programme-alert--error" role="alert">{error}</div> : null}
      {notice ? <div className="titech-programme-alert titech-programme-alert--success" role="status" aria-live="polite">{notice}</div> : null}

      {capabilityDisabled ? (
        <>
          <section className="titech-programme-panel titech-programme-disabled">
            <span className="titech-programme-kicker">Read-only discovery</span>
            <h2>Programme discovery is available; programme operations are disabled</h2>
            <p>The backend feature flag <code>TITECH_GOVERNMENT_PROGRAMMES_ENABLED</code> is not enabled. Authorized users can inspect the programme reference catalogue and tenant-scoped records, but cannot create, submit, review or activate programme operations.</p>
            <p>Activation also requires current official programme policy review and separately recorded external authority evidence. This workspace does not impersonate PDMIS/PBMIS, government authorities or the Microfinance Support Centre, and it does not initiate funding or post to a ledger.</p>
            <button type="button" className="titech-programme-button titech-programme-button--secondary" onClick={() => void refresh()} disabled={loading}>Check capability again</button>
          </section>
          {summary ? (
            <section className="titech-programme-metrics" aria-label="Read-only tenant programme summary">
              <Metric label="Configured programmes" value={summary.programmeCount} detail="Persisted in this institution" />
              <Metric label="Active programmes" value={summary.activeProgrammes} detail="Only after policy and authority gates" />
              <Metric label="Institutions & groups" value={summary.organisationCount} detail="Tenant-scoped records" />
              <Metric label="Beneficiary records" value={summary.beneficiaryCount} detail="Consent-linked records" />
            </section>
          ) : null}
          <section className="titech-programme-panel">
            <div className="titech-programme-section-heading"><div><span className="titech-programme-kicker">Persisted tenant records</span><h2>Configured programme workspaces</h2></div></div>
            {programmes.length ? (
              <div className="titech-programme-list">
                {programmes.map((programme) => (
                  <article key={programme.id} className={`titech-programme-card${selectedCode === programme.programmeCode ? ' is-selected' : ''}`}>
                    <div className="titech-programme-card__select">
                      <span className="titech-programme-card__code">{programme.programmeCode}</span>
                      <span className="titech-programme-card__body"><strong>{programme.name}</strong><small>{programme.sponsoringInstitution} · Policy {programme.policy?.version || 'not recorded'}</small></span>
                      <Status value={programme.status} />
                    </div>
                    <div className="titech-programme-card__meta"><span>Policy review: <Status value={programme.policy?.reviewStatus} /></span><span>Version {programme.version}</span></div>
                  </article>
                ))}
              </div>
            ) : <p className="titech-programme-muted">No programme records have been configured for this tenant. The reference catalogue below remains available for discovery.</p>}
          </section>
          <section className="titech-programme-panel">
            <span className="titech-programme-kicker">Reference catalogue</span>
            <h2>PDM and Emyooga reference areas</h2>
            <p className="titech-programme-muted">These are configurable discovery references, not a current statement of official eligibility, funding amounts, application windows or government approval. Verify applicable policy with the responsible authority before any operational use.</p>
            <div className="titech-programme-data-grid">
              <article className="titech-programme-data-card">
                <h3>Parish Development Model pillars</h3>
                {catalogue?.pdmPillars?.length ? <ul>{catalogue.pdmPillars.map((item) => <li key={item.code}>{item.label}</li>)}</ul> : <p className="titech-programme-muted">Reference list unavailable.</p>}
              </article>
              <article className="titech-programme-data-card">
                <h3>Emyooga occupational categories</h3>
                {catalogue?.emyoogaOccupationalCategories?.length ? <ul>{catalogue.emyoogaOccupationalCategories.map((item) => <li key={item}>{String(item).replaceAll('_', ' ')}</li>)}</ul> : <p className="titech-programme-muted">Reference list unavailable.</p>}
              </article>
            </div>
            <p className="titech-programme-note">{catalogue?.policyNotice || 'Current official programme policy must be reviewed and recorded before activation.'}</p>
          </section>
        </>
      ) : (
        <>
          <section className="titech-programme-metrics" aria-label="Programme portfolio summary">
            <Metric label="Configured programmes" value={summary?.programmeCount} detail="Persisted in this institution" />
            <Metric label="Active programmes" value={summary?.activeProgrammes} detail="Only after policy and authority gates" />
            <Metric label="Institutions & groups" value={summary?.organisationCount} detail="Tenant-scoped organisation records" />
            <Metric label="Beneficiary records" value={summary?.beneficiaryCount} detail="Consent-linked, verification controlled" />
            <Metric label="Applications" value={summary?.applicationCount} detail="PRF and seed-capital requests" />
            <Metric label="Pending decisions" value={summary?.pendingApplications} detail="Submitted or awaiting funding" />
          </section>

          <section className="titech-programme-layout">
            <div className="titech-programme-main-column">
              <section className="titech-programme-panel">
                <div className="titech-programme-section-heading">
                  <div><span className="titech-programme-kicker">Programme registry</span><h2>Configured programme workspaces</h2></div>
                  <button type="button" className="titech-programme-button titech-programme-button--secondary" onClick={() => void refresh()} disabled={loading || busy}>Refresh</button>
                </div>
                {loading ? <p className="titech-programme-muted" role="status">Loading programme records…</p> : programmes.length ? (
                  <div className="titech-programme-list">
                    {programmes.map((programme) => (
                      <article key={programme.id} className={`titech-programme-card${selectedCode === programme.programmeCode ? ' is-selected' : ''}`}>
                        <button type="button" className="titech-programme-card__select" onClick={() => selectProgramme(programme.programmeCode)} aria-pressed={selectedCode === programme.programmeCode}>
                          <span className="titech-programme-card__code">{programme.programmeCode}</span>
                          <span className="titech-programme-card__body"><strong>{programme.name}</strong><small>{programme.sponsoringInstitution} · Policy {programme.policy?.version || 'not recorded'}</small></span>
                          <Status value={programme.status} />
                        </button>
                        <div className="titech-programme-card__meta"><span>Policy review: <Status value={programme.policy?.reviewStatus} /></span><span>Version {programme.version}</span></div>
                        {programme.policy?.reviewStatus === 'PENDING' ? (
                          <details className="titech-programme-inline-details">
                            <summary>Record independent policy-source review</summary>
                            <form className="titech-programme-checklist" onSubmit={(event) => reviewPolicy(event, programme)}>
                              {[
                                ['officialSourceReviewed', 'Official source document reviewed'],
                                ['issuerConfirmed', 'Issuing authority confirmed'],
                                ['effectiveDateConfirmed', 'Policy effective date confirmed'],
                              ].map(([key, label]) => <label key={key}><input type="checkbox" required checked={policyAttestations[key]} onChange={(event) => update(setPolicyAttestations, key, event.target.checked)} /><span>{label}</span></label>)}
                              <p className="titech-programme-note">The reviewer must be a different actor from the programme creator. This attestation records internal document review only.</p>
                              <button type="submit" className="titech-programme-button titech-programme-button--primary" disabled={busy || !Object.values(policyAttestations).every(Boolean)}>Record review</button>
                            </form>
                          </details>
                        ) : null}
                        {programme.status !== 'ACTIVE' ? <p className="titech-programme-note">Not active. External-authority approval evidence and the separately controlled activation gate remain required.</p> : null}
                      </article>
                    ))}
                  </div>
                ) : <div className="titech-programme-empty"><strong>No programme records yet</strong><span>Create a controlled draft below. Creating a draft does not activate the programme or establish funding.</span></div>}
              </section>

              <section className="titech-programme-panel">
                <span className="titech-programme-kicker">PDM & Emyooga setup</span>
                <h2>Create a programme draft</h2>
                <p className="titech-programme-muted">A programme must have a versioned official policy reference. Eligibility thresholds, financial ceilings and rates are not hard-coded by this workspace.</p>
                <form className="titech-programme-form" onSubmit={saveProgramme}>
                  <Field label="Programme"><select value={programmeForm.programmeCode} onChange={(event) => selectProgramme(event.target.value)}><option value="PDM">Parish Development Model (PDM)</option><option value="EMYOOGA">Emyooga</option></select></Field>
                  <Field label="Programme display name"><input required minLength={3} maxLength={160} value={programmeForm.name} onChange={(event) => update(setProgrammeForm, 'name', event.target.value)} placeholder="Official programme name" /></Field>
                  <Field label="Sponsoring institution"><input required minLength={2} maxLength={180} value={programmeForm.sponsoringInstitution} onChange={(event) => update(setProgrammeForm, 'sponsoringInstitution', event.target.value)} /></Field>
                  <Field label="Responsible implementing agency"><input required minLength={2} maxLength={180} value={programmeForm.responsibleImplementingAgency} onChange={(event) => update(setProgrammeForm, 'responsibleImplementingAgency', event.target.value)} /></Field>
                  <Field label="Objectives" wide><textarea required minLength={10} maxLength={1800} rows={3} value={programmeForm.objectives} onChange={(event) => update(setProgrammeForm, 'objectives', event.target.value)} /></Field>
                  <Field label="Geographic reference codes" wide hint="Comma-separated official codes. Do not enter unverified boundary names as authoritative codes."><input value={programmeForm.geographicalCoverage} onChange={(event) => update(setProgrammeForm, 'geographicalCoverage', event.target.value)} placeholder="District / subcounty / parish codes" /></Field>
                  <Field label="Policy reference"><input required value={programmeForm.policyReference} onChange={(event) => update(setProgrammeForm, 'policyReference', event.target.value)} /></Field>
                  <Field label="Policy version"><input required value={programmeForm.policyVersion} onChange={(event) => update(setProgrammeForm, 'policyVersion', event.target.value)} /></Field>
                  <Field label="Policy effective date"><input type="date" required value={programmeForm.policyEffectiveAt} onChange={(event) => update(setProgrammeForm, 'policyEffectiveAt', event.target.value)} /></Field>
                  <Field label="Policy document reference"><input required value={programmeForm.policyDocumentReference} onChange={(event) => update(setProgrammeForm, 'policyDocumentReference', event.target.value)} /></Field>
                  <div className="titech-programme-form__actions"><button type="submit" className="titech-programme-button titech-programme-button--primary" disabled={busy}>{busy ? 'Saving…' : 'Save programme draft'}</button></div>
                </form>
              </section>

              <section className="titech-programme-panel">
                <div className="titech-programme-section-heading"><div><span className="titech-programme-kicker">Selected programme</span><h2>{selectedProgramme?.name || selectedCode}</h2></div>{selectedProgramme ? <Status value={selectedProgramme.status} /> : null}</div>
                {!selectedProgramme ? <p className="titech-programme-muted">Select or create a programme to view its tenant-scoped workspace.</p> : (
                  <>
                    <ul className="titech-programme-subnav" aria-label="Selected programme record counts">
                      <li>Organisations ({organisations.length})</li><li>Beneficiaries ({beneficiaries.length})</li><li>Applications ({applications.length})</li>
                    </ul>
                    <div className="titech-programme-data-grid">
                      <div className="titech-programme-data-card"><h3>Organisations & groups</h3><p>Register PDM SACCOs, enterprise groups, Emyooga associations and SACCOs. Every record requires independent documentary verification.</p><strong>{formatInteger(organisations.length)} records</strong></div>
                      <div className="titech-programme-data-card"><h3>Beneficiary records</h3><p>Use TITech member references and a purpose-bound consent reference. Avoid duplicating sensitive identity data in this programme module.</p><strong>{formatInteger(beneficiaries.length)} records</strong></div>
                      <div className="titech-programme-data-card"><h3>Financing applications</h3><p>PRF and seed-capital applications retain the policy version, evidence references and separate reviewer history.</p><strong>{formatInteger(applications.length)} records</strong></div>
                    </div>
                    <div className="titech-programme-records">
                      <h3>Organisations and associations</h3>
                      {organisations.length ? organisations.slice(0, 8).map((organisation) => (
                        <article className="titech-programme-record" key={organisation.id}>
                          <div><strong>{organisation.legalName}</strong><small>{organisation.organisationType.replaceAll('_', ' ')} · {organisation.organisationReference}</small></div>
                          <Status value={organisation.status} />
                          {organisation.status === 'DRAFT' ? <button type="button" className="titech-programme-button titech-programme-button--secondary" disabled={busy} onClick={() => void run(() => post(`${API}/organisations/${encodeURIComponent(organisation.id)}/submit`, {}), 'Organisation submitted for independent verification.')}>Submit</button> : null}
                          {organisation.status === 'SUBMITTED' ? <button type="button" className="titech-programme-button titech-programme-button--secondary" disabled={busy} onClick={() => void reviewOrganisation(organisation, 'VERIFIED')}>Verify</button> : null}
                        </article>
                      )) : <p className="titech-programme-muted">No organisation records for this programme.</p>}
                    </div>
                    <div className="titech-programme-records">
                      <h3>Beneficiaries</h3>
                      {beneficiaries.length ? beneficiaries.slice(0, 8).map((beneficiary) => (
                        <article className="titech-programme-record" key={beneficiary.id}>
                          <div><strong>{beneficiary.beneficiaryReference}</strong><small>{beneficiary.beneficiaryType.replaceAll('_', ' ')} · {beneficiary.subjectReference}</small></div>
                          <Status value={beneficiary.status} />
                          {beneficiary.status === 'PENDING_VERIFICATION' ? <button type="button" className="titech-programme-button titech-programme-button--secondary" disabled={busy} onClick={() => void reviewBeneficiary(beneficiary, 'VERIFIED')}>Verify</button> : null}
                        </article>
                      )) : <p className="titech-programme-muted">No beneficiary records for this programme.</p>}
                    </div>
                    <div className="titech-programme-records">
                      <h3>Recent applications</h3>
                      {applications.length ? applications.slice(0, 8).map((application) => (
                        <article className="titech-programme-record titech-programme-record--stacked" key={application.id}>
                          <div><strong>{application.applicationReference}</strong><small>{application.applicationType.replaceAll('_', ' ')} · {application.applicantType.replaceAll('_', ' ')} · UGX {formatInteger(application.requestedAmountMinor)}</small></div>
                          <Status value={application.status} />
                          {application.status === 'DRAFT' ? <button type="button" className="titech-programme-button titech-programme-button--secondary" disabled={busy} onClick={() => void submitApplication(application)}>Submit</button> : null}
                          {application.status === 'SUBMITTED' ? (
                            <details className="titech-programme-inline-details">
                              <summary>Review application</summary>
                              <form className="titech-programme-checklist" onSubmit={(event) => reviewApplication(event, application, 'APPROVED')}>
                                <Field label="Approved amount (UGX minor units)"><input type="number" min="1" max={application.requestedAmountMinor} step="1" required value={applicationReview.approvedAmountMinor} onChange={(event) => update(setApplicationReview, 'approvedAmountMinor', event.target.value)} /></Field>
                                {[
                                  ['eligibilityEvidenceVerified', 'Eligibility evidence verified'],
                                  ['governanceEvidenceVerified', 'Governance evidence verified'],
                                  ['financialAssessmentCompleted', 'Financial assessment completed'],
                                ].map(([key, label]) => <label key={key}><input type="checkbox" required checked={applicationReview[key]} onChange={(event) => update(setApplicationReview, key, event.target.checked)} /><span>{label}</span></label>)}
                                <button type="submit" className="titech-programme-button titech-programme-button--primary" disabled={busy || !Object.values(applicationReview).filter((value) => typeof value === 'boolean').every(Boolean)}>Approve awaiting funding</button>
                              </form>
                              <form className="titech-programme-form titech-programme-form--single" onSubmit={(event) => reviewApplication(event, application, 'REJECTED')}>
                                <Field label="Rejection reason"><textarea required minLength={3} maxLength={1000} rows={2} value={applicationReview.reason} onChange={(event) => update(setApplicationReview, 'reason', event.target.value)} /></Field>
                                <button type="submit" className="titech-programme-button titech-programme-button--secondary" disabled={busy}>Reject with reason</button>
                              </form>
                            </details>
                          ) : null}
                        </article>
                      )) : <p className="titech-programme-muted">No application records for this programme.</p>}
                    </div>
                  </>
                )}
              </section>
            </div>

            <aside className="titech-programme-side-column">
              <section className="titech-programme-panel">
                <span className="titech-programme-kicker">Institution onboarding</span>
                <h2>Register an organisation</h2>
                <p className="titech-programme-muted">Available after the programme is activated by the authorised process.</p>
                <form className="titech-programme-form titech-programme-form--single" onSubmit={saveOrganisation}>
                  <Field label="Organisation type"><select disabled={!activeProgramme} value={organisationForm.organisationType} onChange={(event) => update(setOrganisationForm, 'organisationType', event.target.value)}>{organisationTypes.map((type) => <option key={type} value={type}>{type.replaceAll('_', ' ')}</option>)}</select></Field>
                  <Field label="Legal / registered name"><input required minLength={2} disabled={!activeProgramme} value={organisationForm.legalName} onChange={(event) => update(setOrganisationForm, 'legalName', event.target.value)} /></Field>
                  <Field label="Registration reference"><input disabled={!activeProgramme} value={organisationForm.registrationReference} onChange={(event) => update(setOrganisationForm, 'registrationReference', event.target.value)} /></Field>
                  <Field label="District code"><input disabled={!activeProgramme} value={organisationForm.districtCode} onChange={(event) => update(setOrganisationForm, 'districtCode', event.target.value)} /></Field>
                  <Field label="Parish code"><input disabled={!activeProgramme} value={organisationForm.parishCode} onChange={(event) => update(setOrganisationForm, 'parishCode', event.target.value)} /></Field>
                  <Field label="Member count"><input type="number" min="0" step="1" disabled={!activeProgramme} value={organisationForm.membershipCount} onChange={(event) => update(setOrganisationForm, 'membershipCount', event.target.value)} /></Field>
                  <Field label="Evidence references" hint="Use secure document references, not public file URLs."><textarea rows={2} disabled={!activeProgramme} value={organisationForm.evidenceReferences} onChange={(event) => update(setOrganisationForm, 'evidenceReferences', event.target.value)} /></Field>
                  <button type="submit" className="titech-programme-button titech-programme-button--primary" disabled={busy || !activeProgramme}>Save organisation draft</button>
                </form>
              </section>

              <section className="titech-programme-panel">
                <span className="titech-programme-kicker">Participant onboarding</span>
                <h2>Register beneficiary reference</h2>
                <form className="titech-programme-form titech-programme-form--single" onSubmit={saveBeneficiary}>
                  <Field label="Existing TITech subject reference"><input required minLength={3} disabled={!activeProgramme} value={beneficiaryForm.subjectReference} onChange={(event) => update(setBeneficiaryForm, 'subjectReference', event.target.value)} /></Field>
                  <Field label="Beneficiary type"><select disabled={!activeProgramme} value={beneficiaryForm.beneficiaryType} onChange={(event) => update(setBeneficiaryForm, 'beneficiaryType', event.target.value)}><option value="INDIVIDUAL">Individual</option><option value="HOUSEHOLD_MEMBER">Household member</option><option value="ENTERPRISE_MEMBER">Enterprise member</option></select></Field>
                  {selectedCode === 'EMYOOGA' ? <Field label="Occupational category"><select disabled={!activeProgramme} value={beneficiaryForm.occupationalCategory} onChange={(event) => update(setBeneficiaryForm, 'occupationalCategory', event.target.value)}><option value="">Select category</option>{occupationalCategories.map((category) => <option key={category} value={category}>{category.replaceAll('_', ' ')}</option>)}</select></Field> : null}
                  <Field label="District code"><input disabled={!activeProgramme} value={beneficiaryForm.districtCode} onChange={(event) => update(setBeneficiaryForm, 'districtCode', event.target.value)} /></Field>
                  <Field label="Parish code"><input disabled={!activeProgramme} value={beneficiaryForm.parishCode} onChange={(event) => update(setBeneficiaryForm, 'parishCode', event.target.value)} /></Field>
                  <Field label="Programme-participation consent reference"><input required minLength={3} disabled={!activeProgramme} value={beneficiaryForm.consentReference} onChange={(event) => update(setBeneficiaryForm, 'consentReference', event.target.value)} /></Field>
                  <Field label="Identity evidence reference"><input disabled={!activeProgramme} value={beneficiaryForm.identityEvidenceReference} onChange={(event) => update(setBeneficiaryForm, 'identityEvidenceReference', event.target.value)} /></Field>
                  <button type="submit" className="titech-programme-button titech-programme-button--primary" disabled={busy || !activeProgramme}>Save pending beneficiary</button>
                </form>
              </section>

              <section className="titech-programme-panel">
                <span className="titech-programme-kicker">Financing pipeline</span>
                <h2>{selectedCode === 'PDM' ? 'PRF application draft' : 'Emyooga seed-capital draft'}</h2>
                <form className="titech-programme-form titech-programme-form--single" onSubmit={saveApplication}>
                  <Field label="Applicant type"><select disabled={!activeProgramme} value={applicationForm.applicantType} onChange={(event) => update(setApplicationForm, 'applicantType', event.target.value)}>{applicantTypes.map((type) => <option key={type} value={type}>{type.replaceAll('_', ' ')}</option>)}</select></Field>
                  <Field label="Applicant / beneficiary reference"><input required minLength={3} disabled={!activeProgramme} value={applicationForm.applicantReference} onChange={(event) => update(setApplicationForm, 'applicantReference', event.target.value)} /></Field>
                  <Field label="Verified organisation"><select disabled={!activeProgramme} value={applicationForm.organisationId} onChange={(event) => update(setApplicationForm, 'organisationId', event.target.value)}><option value="">Select if applicable</option>{organisations.filter((item) => item.status === 'VERIFIED').map((item) => <option key={item.id} value={item.id}>{item.legalName}</option>)}</select></Field>
                  <Field label="Requested amount (UGX minor units)"><input type="number" min="1" step="1" required disabled={!activeProgramme} value={applicationForm.requestedAmountMinor} onChange={(event) => update(setApplicationForm, 'requestedAmountMinor', event.target.value)} /></Field>
                  <Field label="Purpose"><textarea required minLength={10} maxLength={1200} rows={3} disabled={!activeProgramme} value={applicationForm.purpose} onChange={(event) => update(setApplicationForm, 'purpose', event.target.value)} /></Field>
                  <Field label="Business plan reference"><input required disabled={!activeProgramme} value={applicationForm.businessPlanReference} onChange={(event) => update(setApplicationForm, 'businessPlanReference', event.target.value)} /></Field>
                  <Field label="Supporting evidence references"><textarea rows={2} disabled={!activeProgramme} value={applicationForm.evidenceReferences} onChange={(event) => update(setApplicationForm, 'evidenceReferences', event.target.value)} /></Field>
                  <button type="submit" className="titech-programme-button titech-programme-button--primary" disabled={busy || !activeProgramme}>Save financing draft</button>
                </form>
                <p className="titech-programme-note">A saved request is not eligibility approval, a funding allocation, a payment instruction or a disbursement.</p>
              </section>
            </aside>
          </section>

          <section className="titech-programme-financial-boundary">
            <strong>Financial execution boundary</strong>
            <span>Programme records and approval workflow only. This module does not create government funds, mutate member balances, originate ledger entries, initiate provider payments or confirm settlement. Live funding remains subject to approved institutional arrangements and the canonical TITech finance/payment/reconciliation controls.</span>
          </section>
        </>
      )}
    </main>
  );
}
