import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import {
  createEduFinanceApplicationConsent,
  listMyEduFinanceApplications,
  submitEduFinanceApplication,
} from '../../services/eduFinanceApi.js';
import { generateIdempotencyKey } from '../../services/api.js';
import { buildEduFinanceApplicationPayload } from './eduFinanceFormPolicy.mjs';
import './edufinance.css';

const APPLICATIONS_ENABLED = import.meta.env.VITE_TITECH_EDUFINANCE_APPLICATIONS_ENABLED === 'true';
const CONSENT_NOTICE_VERSION = 'EDUFINANCE_GUARDIAN_NOTICE_2026_12_18_V1';

const INITIAL_FORM = Object.freeze({
  applicationType: 'TUITION_FEES',
  guardianRelationship: 'PARENT',
  schoolTenantId: '',
  schoolReference: '',
  studentBeneficiaryReference: '',
  academicYearReference: '',
  academicTermReference: '',
  invoiceReference: '',
  invoiceVersion: '1',
  guardianAuthorityReference: '',
  invoiceAmountUgx: '',
  alreadyPaidAmountUgx: '0',
  requestedAmountUgx: '',
});

function applicationStatusLabel(status, text) {
  const labels = {
    SUBMITTED: text('applicationStatusSubmitted'),
    NEEDS_MORE_INFORMATION: text('applicationStatusMoreInformation'),
    WITHDRAWN: text('applicationStatusWithdrawn'),
    CANCELLED: text('applicationStatusCancelled'),
    EXPIRED: text('applicationStatusExpired'),
  };
  return labels[String(status || '').toUpperCase()] || String(status || '—');
}

function Field({ id, label, value, onChange, type = 'text', required = true, min, step, help, autoComplete = 'off' }) {
  return (
    <div className="titech-edufinance-field">
      <label htmlFor={id}>{label}{required ? ' *' : ''}</label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        min={min}
        step={step}
        inputMode={type === 'number' ? 'numeric' : undefined}
        autoComplete={autoComplete}
      />
      {help ? <small>{help}</small> : null}
    </div>
  );
}

export default function EduFinancePage() {
  const { t, direction, locale, formatCurrency, formatDate } = useI18n();
  const { authenticated = false } = useAuth();
  const text = useCallback((key) => t(`education.${key}`), [t]);
  const [form, setForm] = useState({ ...INITIAL_FORM });
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [consentReference, setConsentReference] = useState('');
  const [applications, setApplications] = useState([]);
  const [applicationsLoading, setApplicationsLoading] = useState(false);
  const [applicationsError, setApplicationsError] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const hasSchoolRecipient = useMemo(() => Boolean(form.schoolTenantId.trim()), [form.schoolTenantId]);

  const loadApplications = useCallback(async () => {
    if (!APPLICATIONS_ENABLED || !authenticated) return;
    setApplicationsLoading(true);
    setApplicationsError('');
    try {
      const rows = await listMyEduFinanceApplications();
      setApplications(Array.isArray(rows) ? rows : []);
    } catch {
      setApplicationsError(text('applicationLoadError'));
    } finally {
      setApplicationsLoading(false);
    }
  }, [authenticated, text]);

  useEffect(() => {
    void loadApplications();
  }, [loadApplications]);

  const updateForm = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
    if (name === 'schoolTenantId') {
      setConsentReference('');
      setConsentAccepted(false);
    }
    setMessage('');
    setError('');
  };

  const recordConsent = async () => {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const language = ['en', 'sw', 'fr', 'ar'].includes(locale) ? locale : 'en';
      const result = await createEduFinanceApplicationConsent({
        schoolTenantId: form.schoolTenantId.trim(),
        accepted: true,
        language,
        noticeVersion: CONSENT_NOTICE_VERSION,
      });
      if (!result?.consentReference || result?.status !== 'GRANTED') {
        throw new Error(text('consentRecordInvalid'));
      }
      setConsentReference(result.consentReference);
      setConsentAccepted(true);
      setMessage(text('consentRecorded'));
    } catch (requestError) {
      setError(requestError?.response?.data?.error?.message || requestError?.message || text('operationFailed'));
    } finally {
      setBusy(false);
    }
  };

  const submitApplication = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      if (!consentAccepted || !consentReference) {
        throw new Error(text('consentRequired'));
      }
      const payload = buildEduFinanceApplicationPayload({
        ...form,
        guardianConsentReference: consentReference,
      });
      const result = await submitEduFinanceApplication(payload, generateIdempotencyKey());
      setMessage(text('applicationSubmitted'));
      setApplications((current) => [result, ...current.filter((item) => item.id !== result.id)]);
      setForm({ ...INITIAL_FORM });
      setConsentAccepted(false);
      setConsentReference('');
    } catch (requestError) {
      setError(requestError?.response?.data?.error?.message || requestError?.message || text('operationFailed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="titech-edufinance-page" dir={direction}>
      <header className="titech-edufinance-hero">
        <p className="titech-edufinance-eyebrow">TITech Community Capital · TITECH CAPITAL - SMC LTD.</p>
        <h1>{text('eduFinanceTitle')}</h1>
        <p className="titech-edufinance-subtitle">{text('eduFinanceSubtitle')}</p>
        <p className="titech-edufinance-tagline">{text('eduFinanceTagline')}</p>
        <p>{text('eduFinanceDescription')}</p>
        <div className="titech-edufinance-actions">
          <Link className="titech-edufinance-button titech-edufinance-button--primary" to="/book-a-demo">{text('eduFinancePartnerEnquiry')}</Link>
          <Link className="titech-edufinance-button titech-edufinance-button--secondary" to="/education-support">{text('eduFinanceCommunitySupport')}</Link>
        </div>
      </header>

      <section className="titech-edufinance-grid" aria-label={text('eduFinanceControlsHeading')}>
        <article className="titech-edufinance-card">
          <h2>{text('eduFinanceBorrowerHeading')}</h2>
          <p>{text('eduFinanceBorrower')}</p>
        </article>
        <article className="titech-edufinance-card">
          <h2>{text('eduFinancePartnerHeading')}</h2>
          <p>{text('eduFinancePartner')}</p>
        </article>
        <article className="titech-edufinance-card">
          <h2>{text('eduFinanceControlsHeading')}</h2>
          <p>{text('eduFinanceControls')}</p>
        </article>
      </section>

      <aside className="titech-edufinance-notice" role="note">
        <strong>{text('eduFinanceCurrentStateHeading')}</strong>
        <p>{text('eduFinanceCurrentState')}</p>
        <p>{text('eduFinanceAvailability')}</p>
      </aside>

      {!APPLICATIONS_ENABLED ? (
        <section className="titech-edufinance-card titech-edufinance-intake-state" aria-live="polite">
          <h2>{text('applicationIntakeHeading')}</h2>
          <p>{text('applicationFeatureDisabled')}</p>
        </section>
      ) : !(APPLICATIONS_ENABLED && authenticated) ? (
        <section className="titech-edufinance-card titech-edufinance-intake-state">
          <h2>{text('applicationIntakeHeading')}</h2>
          <p>{text('signInToApply')}</p>
          <Link className="titech-edufinance-button titech-edufinance-button--primary" to="/login">{text('signIn')}</Link>
        </section>
      ) : (
        <>
          <section className="titech-edufinance-card titech-edufinance-intake-state">
            <h2>{text('applicationIntakeHeading')}</h2>
            <p>{text('applicationIntakeIntro')}</p>
            <p className="titech-edufinance-field-help">{text('beneficiaryReferencePrivacy')}</p>
            {error ? <p className="titech-edufinance-message titech-edufinance-message--error" role="alert">{error}</p> : null}
            {message ? <p className="titech-edufinance-message" role="status">{message}</p> : null}

            <form className="titech-edufinance-form" onSubmit={submitApplication}>
              <div className="titech-edufinance-form-grid">
                <div className="titech-edufinance-field">
                  <label htmlFor="applicationType">{text('applicationTypeLabel')} *</label>
                  <select id="applicationType" value={form.applicationType} onChange={(event) => updateForm('applicationType', event.target.value)} required>
                    <option value="TUITION_FEES">{text('typeTuition')}</option>
                    <option value="EXAMINATION_FEES">{text('typeExamination')}</option>
                    <option value="BOARDING_FEES">{text('typeBoarding')}</option>
                    <option value="VOCATIONAL_TUITION">{text('typeVocational')}</option>
                  </select>
                </div>
                <div className="titech-edufinance-field">
                  <label htmlFor="guardianRelationship">{text('guardianRelationshipLabel')} *</label>
                  <select id="guardianRelationship" value={form.guardianRelationship} onChange={(event) => updateForm('guardianRelationship', event.target.value)} required>
                    <option value="PARENT">{text('relationshipParent')}</option>
                    <option value="LEGAL_GUARDIAN">{text('relationshipLegalGuardian')}</option>
                    <option value="AUTHORIZED_CAREGIVER">{text('relationshipAuthorizedCaregiver')}</option>
                  </select>
                </div>
                <Field id="schoolTenantId" label={text('schoolTenantIdLabel')} value={form.schoolTenantId} onChange={(value) => updateForm('schoolTenantId', value)} help={text('schoolTenantIdHelp')} />
                <Field id="schoolReference" label={text('schoolReferenceLabel')} value={form.schoolReference} onChange={(value) => updateForm('schoolReference', value)} />
                <Field id="studentBeneficiaryReference" label={text('studentBeneficiaryReferenceLabel')} value={form.studentBeneficiaryReference} onChange={(value) => updateForm('studentBeneficiaryReference', value)} help={text('beneficiaryReferencePrivacy')} />
                <Field id="academicYearReference" label={text('academicYearReferenceLabel')} value={form.academicYearReference} onChange={(value) => updateForm('academicYearReference', value)} />
                <Field id="academicTermReference" label={text('academicTermReferenceLabel')} value={form.academicTermReference} onChange={(value) => updateForm('academicTermReference', value)} />
                <Field id="invoiceReference" label={text('invoiceReferenceLabel')} value={form.invoiceReference} onChange={(value) => updateForm('invoiceReference', value)} />
                <Field id="invoiceVersion" label={text('invoiceVersionLabel')} value={form.invoiceVersion} onChange={(value) => updateForm('invoiceVersion', value)} type="number" min="1" step="1" />
                <Field id="guardianAuthorityReference" label={text('guardianAuthorityReferenceLabel')} value={form.guardianAuthorityReference} onChange={(value) => updateForm('guardianAuthorityReference', value)} help={text('guardianAuthorityHelp')} />
                <Field id="invoiceAmountUgx" label={text('invoiceAmountLabel')} value={form.invoiceAmountUgx} onChange={(value) => updateForm('invoiceAmountUgx', value)} type="number" min="1" step="1" />
                <Field id="alreadyPaidAmountUgx" label={text('alreadyPaidAmountLabel')} value={form.alreadyPaidAmountUgx} onChange={(value) => updateForm('alreadyPaidAmountUgx', value)} type="number" min="0" step="1" />
                <Field id="requestedAmountUgx" label={text('requestedAmountLabel')} value={form.requestedAmountUgx} onChange={(value) => updateForm('requestedAmountUgx', value)} type="number" min="1" step="1" />
              </div>

              <fieldset className="titech-edufinance-consent">
                <legend>{text('consentHeading')}</legend>
                <p>{text('consentNotice')}</p>
                <label className="titech-edufinance-checkbox">
                  <input
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(event) => {
                      setConsentAccepted(event.target.checked);
                      if (!event.target.checked) setConsentReference('');
                    }}
                    disabled={Boolean(consentReference) || busy}
                  />
                  <span>{text('consentAcceptance')}</span>
                </label>
                <button type="button" className="titech-edufinance-button titech-edufinance-button--secondary" onClick={recordConsent} disabled={busy || !consentAccepted || !hasSchoolRecipient || Boolean(consentReference)}>
                  {busy && !consentReference ? text('working') : text('recordConsent')}
                </button>
                {consentReference ? <p className="titech-edufinance-consent-status" role="status">{text('consentReferenceRecorded')}</p> : null}
              </fieldset>

              <div className="titech-edufinance-form-actions">
                <p>{text('amountPrecisionHelp')}</p>
                <button type="submit" className="titech-edufinance-button titech-edufinance-button--primary" disabled={busy || !consentReference || !consentAccepted}>
                  {busy ? text('working') : text('submitApplication')}
                </button>
              </div>
            </form>
          </section>

          <section className="titech-edufinance-card titech-edufinance-applications" aria-labelledby="edufinance-applications-heading">
            <div className="titech-edufinance-section-heading">
              <h2 id="edufinance-applications-heading">{text('myApplicationsHeading')}</h2>
              <button type="button" className="titech-edufinance-button titech-edufinance-button--secondary" onClick={() => void loadApplications()} disabled={applicationsLoading}>
                {text('refreshApplications')}
              </button>
            </div>
            {applicationsLoading ? <p role="status">{text('applicationsLoading')}</p> : null}
            {applicationsError ? <p className="titech-edufinance-message titech-edufinance-message--error" role="alert">{applicationsError}</p> : null}
            {!applicationsLoading && !applicationsError && applications.length === 0 ? <p>{text('applicationsEmpty')}</p> : null}
            {applications.length > 0 ? (
              <div className="titech-edufinance-application-list">
                {applications.map((application) => (
                  <article className="titech-edufinance-application-row" key={application.id}>
                    <div>
                      <strong>{application.schoolReference} · {application.invoiceReference}</strong>
                      <p>{text('requestedAmountLabel')}: {formatCurrency(application.requestedAmountMinor, application.currency || 'UGX')}</p>
                      <small>{application.submittedAt ? formatDate(application.submittedAt) : '—'}</small>
                    </div>
                    <span className="titech-edufinance-status">{applicationStatusLabel(application.status, text)}</span>
                  </article>
                ))}
              </div>
            ) : null}
            <p className="titech-edufinance-field-help">{text('applicationStatusBoundary')}</p>
          </section>
        </>
      )}
    </main>
  );
}
