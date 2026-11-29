import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, HeartPulse, LockKeyhole, ShieldCheck, Users } from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';
import TITECH_BRAND from '../../branding/brand.js';
import TITECH_OFFICIAL_CONTACTS from '../../branding/officialContacts.js';
import './MindCarePage.css';

const pathways = [
  {
    title: 'Wellness information',
    label: 'Non-clinical',
    description: 'A planned library of general wellbeing education and practical information. Content will be reviewed before it is enabled as a service.',
    icon: HeartPulse,
  },
  {
    title: 'Community support',
    label: 'Partner-led',
    description: 'A planned route to facilitated community programmes for adults in refugee and host communities, with clear safeguarding and moderation responsibilities.',
    icon: Users,
  },
  {
    title: 'Professional support',
    label: 'Verification required',
    description: 'Professional discovery will be available only after qualifications, current practising authority, permitted scope and facility affiliations are independently verified.',
    icon: ShieldCheck,
  },
  {
    title: 'Connected care',
    label: 'Not enabled',
    description: 'Appointments, referrals, clinical records and telehealth require authorized healthcare partners, privacy controls and documented regulatory approval.',
    icon: HeartHandshake,
  },
];

export default function MindCarePage() {
  return (
    <main className="mindcare-page" data-testid="mindcare-public-page">
      <div className="mindcare-shell">
        <header className="mindcare-brand-row">
          <BrandLogo variant="transparent" size="lg" />
          <div className="mindcare-brand-copy">
            <strong>{TITECH_BRAND.fullName}</strong>
            <span>{TITECH_BRAND.organizationName}</span>
            <span>{TITECH_BRAND.tagline}</span>
          </div>
        </header>

        <section className="mindcare-hero" aria-labelledby="mindcare-title">
          <div className="mindcare-hero-copy">
            <p className="mindcare-eyebrow">COMMUNITY WELLNESS · PARTNER-GOVERNED SUPPORT</p>
            <h1 id="mindcare-title">TITech MindCare</h1>
            <p className="mindcare-positioning">Community Mental Wellness, Professional Support and Connected Care.</p>
            <p className="mindcare-intro">A planned, privacy-first pathway to respectful wellness information and support for adults in refugee and host communities, delivered only with appropriately verified institutional and healthcare partners.</p>
            <div className="mindcare-status" role="status">
              <span className="mindcare-status-dot" aria-hidden="true" />
              <span><strong>Discovery stage:</strong> this page provides service information only. MindCare clinical and operational services are not yet enabled.</span>
            </div>
            <div className="mindcare-hero-actions">
              <Link className="mindcare-primary-link" to="/contact-us">Institutional partnership enquiries <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link className="mindcare-secondary-link" to="/privacy">Read the privacy notice</Link>
            </div>
          </div>
          <div className="mindcare-hero-mark" aria-hidden="true"><div className="mindcare-mark-ring"><HeartPulse size={76} strokeWidth={1.35} /></div><span>Care with dignity</span></div>
        </section>

        <section className="mindcare-section" aria-labelledby="mindcare-pathways-title">
          <div className="mindcare-section-heading">
            <div><p className="mindcare-eyebrow">SERVICE PATHWAYS</p><h2 id="mindcare-pathways-title">Designed around safe, human support</h2></div>
            <p>Each pathway has its own access, privacy and operational approval requirements.</p>
          </div>
          <div className="mindcare-pathway-grid">
            {pathways.map(({ title, label, description, icon: Icon }) => (
              <article className="mindcare-pathway-card" key={title}>
                <div className="mindcare-card-icon"><Icon size={22} aria-hidden="true" /></div>
                <span className="mindcare-card-label">{label}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mindcare-safeguards" aria-labelledby="mindcare-safeguards-title">
          <div className="mindcare-safeguard-icon"><LockKeyhole size={24} aria-hidden="true" /></div>
          <div>
            <p className="mindcare-eyebrow">PRIVACY AND SAFETY FIRST</p>
            <h2 id="mindcare-safeguards-title">Your wellbeing information must stay separate from financial services.</h2>
            <p>MindCare is being designed as a separately governed service. Savings groups, SACCO administrators, employers, insurers and community moderators will not receive private clinical information merely because someone uses TITech. Any future disclosure must have an applicable lawful basis, an appropriate purpose and the required authorization.</p>
          </div>
        </section>

        <section className="mindcare-boundary" aria-labelledby="mindcare-boundary-title">
          <h2 id="mindcare-boundary-title">Important service boundaries</h2>
          <ul>
            <li>This is not a diagnosis, treatment, counselling or emergency-response service.</li>
            <li>No clinical assessment, patient intake, appointment booking, telehealth or clinical record is available through this page.</li>
            <li>Do not send symptoms, diagnoses, medical histories or other sensitive health information through general contact channels.</li>
            <li>If someone is in immediate danger or needs urgent help, contact the nearest appropriate health facility or locally verified emergency service. Do not wait for a response from TITech.</li>
            <li>Under-18 access remains outside the initial adult-user scope until child-protection and legal safeguards are approved.</li>
          </ul>
        </section>

        <footer className="mindcare-footer">
          <div><strong>{TITECH_BRAND.organizationName}</strong><span>{TITECH_BRAND.organization.postalAddress}, {TITECH_BRAND.organization.postalLocation}, {TITECH_BRAND.organization.country}</span></div>
          <div><a href={TITECH_OFFICIAL_CONTACTS.emailHref}>{TITECH_OFFICIAL_CONTACTS.email}</a><span>{TITECH_OFFICIAL_CONTACTS.telephoneDisplay} · WhatsApp {TITECH_OFFICIAL_CONTACTS.whatsappDisplay}</span></div>
          <small>MindCare discovery information · No service availability or clinical authorization is implied.</small>
        </footer>
      </div>
    </main>
  );
}
