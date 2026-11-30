import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  LayoutDashboard,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import TITECH_BRAND from '../../branding/brand';
import { getNavigationItems } from '../../navigation/navigationRegistry';
import './PlatformHomePage.css';

function getDisplayName(user) {
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim();
  return name || user?.fullName || user?.name || 'there';
}

function getRoleNames(user) {
  const roles = [user?.role, ...(Array.isArray(user?.roles) ? user.roles : [])]
    .filter((role) => typeof role === 'string' && role.trim());
  return [...new Set(roles.map((role) => role.replaceAll('_', ' ')))];
}

export default function PlatformHomePage() {
  const { user } = useAuth() || {};
  const roles = useMemo(
    () => [user?.role, ...(Array.isArray(user?.roles) ? user.roles : [])].filter(Boolean),
    [user?.role, user?.roles],
  );
  const serviceCards = useMemo(
    () => getNavigationItems(Boolean(user), roles)
      .filter((item) => item.platformDiscovery || item.discovery)
      .map((item) => ({ ...item, platformDetails: item.platformDiscovery || item.discovery })),
    [roles, user],
  );
  const roleNames = getRoleNames(user);

  return (
    <main className="platform-home" data-brand-surface="surface">
      <section className="platform-home__hero" data-brand-gradient="primary" aria-labelledby="platform-home-title">
        <div className="platform-home__identity">
          <img
            className="platform-home__logo"
            src={TITECH_BRAND.assets.icon192}
            alt="TITech Community Capital"
            width="64"
            height="64"
          />
          <div>
            <p className="platform-home__eyebrow">{TITECH_BRAND.organizationName}</p>
            <h1 id="platform-home-title">Platform Home</h1>
            <p className="platform-home__tagline">{TITECH_BRAND.tagline}</p>
          </div>
        </div>
        <div className="platform-home__welcome">
          <p className="platform-home__welcome-label">Signed-in workspace</p>
          <h2>Welcome, {getDisplayName(user)}</h2>
          <p>Discover the TITech services available through your authenticated account.</p>
          <div className="platform-home__hero-actions">
            <Link className="platform-home__primary-action" to="/dashboard">
              <LayoutDashboard size={17} aria-hidden="true" />
              Open Dashboard
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <span className="platform-home__role-chip">
              <ShieldCheck size={15} aria-hidden="true" />
              {roleNames.length ? roleNames.join(' · ') : 'Authenticated account'}
            </span>
          </div>
        </div>
      </section>

      <section className="platform-home__section" aria-labelledby="platform-services-title">
        <div className="platform-home__section-heading">
          <div>
            <p className="platform-home__section-kicker">Service discovery</p>
            <h2 id="platform-services-title">Your TITech service directory</h2>
            <p>Routes are shown from the canonical navigation registry and filtered by the role information in your authenticated session.</p>
          </div>
          <span className="platform-home__count" aria-label={`${serviceCards.length} service routes listed`}>
            {serviceCards.length} <span>listed</span>
          </span>
        </div>

        {serviceCards.length > 0 ? (
          <div className="platform-home__grid">
            {serviceCards.map((item) => (
              <article className="platform-service-card" key={item.id}>
                <div className="platform-service-card__topline">
                  <span className="platform-service-card__category">{item.platformDetails.category}</span>
                  <span className="platform-service-card__route-state">Route registered</span>
                </div>
                <h3>{item.label}</h3>
                <p className="platform-service-card__description">{item.platformDetails.description}</p>
                <p className="platform-service-card__access">{item.platformDetails.accessLabel}</p>
                <Link className="platform-service-card__link" to={item.to}>
                  Open service <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="platform-home__empty" role="status">
            <Compass size={24} aria-hidden="true" />
            <h3>No service links are registered for this role</h3>
            <p>Contact an authorized platform or institutional administrator to review your assigned access.</p>
          </div>
        )}
      </section>

      <section className="platform-home__assurance" aria-label="Access and operational assurance">
        <ShieldCheck size={22} aria-hidden="true" />
        <div>
          <strong>Access and service status are not the same thing.</strong>
          <p>This directory confirms registered navigation paths only. Each destination and API enforces its own authorization; backend, database, payment-provider and partner readiness are not inferred from a visible link.</p>
        </div>
      </section>

      <footer className="platform-home__footer">
        <div>
          <strong>{TITECH_BRAND.fullName}</strong>
          <span>{TITECH_BRAND.organizationName} · ERN {TITECH_BRAND.organization.entityRegistrationNumber}</span>
        </div>
        <div>
          <span>{TITECH_BRAND.organization.postalAddress}, {TITECH_BRAND.organization.postalLocation}, Uganda</span>
          <a href={`mailto:${TITECH_BRAND.organization.officialContacts.email}`}>{TITECH_BRAND.organization.officialContacts.email}</a>
          <a href={`tel:${TITECH_BRAND.organization.officialContacts.telephone}`}>{TITECH_BRAND.organization.officialContacts.telephone}</a>
        </div>
      </footer>
    </main>
  );
}
