import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  Compass,
  CreditCard,
  FileText,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  HeartPulse,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  MessageCircle,
  Network,
  PiggyBank,
  Receipt,
  Search,
  ShieldCheck,
  Sprout,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import TITECH_BRAND from '../../branding/brand';
import { getNavigationItems } from '../../navigation/navigationRegistry';
import OperatingJourney from '../../components/operating-journey/OperatingJourney.jsx';
import './PlatformHomePage.css';

const SERVICE_ICONS = Object.freeze({
  Building2,
  Users,
  Wallet,
  PiggyBank,
  HandCoins,
  CreditCard,
  Receipt,
  FileText,
  Banknote,
  CalendarDays,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Network,
  LifeBuoy,
  MessageCircle,
  Sprout,
  ChartNoAxesCombined,
  LayoutDashboard,
  ShieldCheck,
});

function getDisplayName(user) {
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim();
  return name || user?.fullName || user?.name || 'there';
}

function getRoleNames(user) {
  const roles = [user?.role, ...(Array.isArray(user?.roles) ? user.roles : [])]
    .filter((role) => typeof role === 'string' && role.trim());
  return [...new Set(roles.map((role) => role.replaceAll('_', ' ')))];
}

function getDiscoveryDetails(item) {
  return item.platformDiscovery || item.discovery || {};
}

export default function PlatformHomePage() {
  const { user } = useAuth() || {};
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All services');

  const roles = useMemo(
    () => [user?.role, ...(Array.isArray(user?.roles) ? user.roles : [])].filter(Boolean),
    [user?.role, user?.roles],
  );

  const serviceCards = useMemo(
    () => getNavigationItems(Boolean(user), roles)
      .filter((item) => item.platformDiscovery || item.discovery)
      .map((item) => ({ ...item, platformDetails: getDiscoveryDetails(item) })),
    [roles, user],
  );

  const categories = useMemo(() => {
    const counts = new Map();
    serviceCards.forEach((item) => {
      const category = item.platformDetails.category || 'Other services';
      counts.set(category, (counts.get(category) || 0) + 1);
    });
    return [...counts.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([name, count]) => ({ name, count }));
  }, [serviceCards]);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return serviceCards.filter((item) => {
      const details = item.platformDetails;
      const matchesCategory = selectedCategory === 'All services'
        || (details.category || 'Other services') === selectedCategory;
      const searchableText = [
        item.label,
        details.category,
        details.description,
        details.accessLabel,
      ].filter(Boolean).join(' ').toLowerCase();
      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [searchQuery, selectedCategory, serviceCards]);

  const roleNames = getRoleNames(user);
  const displayRole = roleNames.length ? roleNames.join(' · ') : 'Authenticated account';

  return (
    <main className="platform-home" data-brand-surface="surface">
      <header className="platform-home__topbar">
        <Link className="platform-home__brand" to="/platform" aria-label="TITech Community Capital Platform Home">
          <img
            src={TITECH_BRAND.assets.icon192}
            alt=""
            width="42"
            height="42"
          />
          <span>
            <strong>{TITECH_BRAND.fullName}</strong>
            <small>{TITECH_BRAND.tagline}</small>
          </span>
        </Link>
        <div className="platform-home__topbar-actions">
          <span className="platform-home__session-chip">
            <ShieldCheck size={15} aria-hidden="true" />
            {displayRole}
          </span>
          <Link className="platform-home__dashboard-link" to="/dashboard">
            <LayoutDashboard size={16} aria-hidden="true" />
            Dashboard
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <div className="platform-home__workspace">
        <aside className="platform-home__sidebar" aria-label="Service directory filters">
          <div className="platform-home__sidebar-heading">
            <p className="platform-home__section-kicker">Discover</p>
            <h2>Services</h2>
            <p>Find TITech workspaces and partner pathways available to your account.</p>
          </div>

          <label className="platform-home__search-label" htmlFor="platform-service-search">Search services</label>
          <div className="platform-home__search-box">
            <Search size={17} aria-hidden="true" />
            <input
              id="platform-service-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search services"
              autoComplete="off"
            />
            {searchQuery ? (
              <button type="button" onClick={() => setSearchQuery('')} aria-label="Clear service search">
                <X size={15} aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <nav className="platform-home__categories" aria-label="Filter by service category">
            <button
              type="button"
              className={selectedCategory === 'All services' ? 'is-active' : ''}
              onClick={() => setSelectedCategory('All services')}
              aria-pressed={selectedCategory === 'All services'}
            >
              <span><Compass size={16} aria-hidden="true" /> All services</span>
              <span className="platform-home__category-count">{serviceCards.length}</span>
            </button>
            {categories.map(({ name, count }) => (
              <button
                type="button"
                key={name}
                className={selectedCategory === name ? 'is-active' : ''}
                onClick={() => setSelectedCategory(name)}
                aria-pressed={selectedCategory === name}
              >
                <span>{name}</span>
                <span className="platform-home__category-count">{count}</span>
              </button>
            ))}
          </nav>

          <div className="platform-home__sidebar-note">
            <ShieldCheck size={19} aria-hidden="true" />
            <div>
              <strong>Access is account-scoped</strong>
              <p>Services are listed using the current signed-in role set. The destination and its APIs still enforce their own authorization.</p>
            </div>
          </div>
        </aside>

        <section className="platform-home__content" aria-labelledby="platform-home-title">
          <div className="platform-home__hero" data-brand-gradient="primary">
            <div className="platform-home__hero-copy">
              <p className="platform-home__eyebrow">TITech Community Capital · Secure workspace</p>
              <h1 id="platform-home-title">Welcome, {getDisplayName(user)}</h1>
              <p>One connected platform for community finance, institutional operations and partner-enabled services.</p>
              <div className="platform-home__hero-meta">
                <span><ShieldCheck size={15} aria-hidden="true" /> {displayRole}</span>
                <span>{serviceCards.length} service {serviceCards.length === 1 ? 'path' : 'paths'} in your directory</span>
              </div>
            </div>
            <div className="platform-home__hero-mark" aria-hidden="true">
              <img src={TITECH_BRAND.assets.icon192} alt="" width="88" height="88" />
            </div>
          </div>

          <OperatingJourney />

          <div className="platform-home__catalog-heading">
            <div>
              <p className="platform-home__section-kicker">Your workspace</p>
              <h2>Explore TITech services</h2>
              <p>Choose a registered service route to continue. Availability and permitted actions depend on its own configuration and authorization.</p>
            </div>
            <span className="platform-home__result-count" aria-live="polite">
              {filteredServices.length} <small>{filteredServices.length === 1 ? 'result' : 'results'}</small>
            </span>
          </div>

          {filteredServices.length > 0 ? (
            <div className="platform-home__grid">
              {filteredServices.map((item) => {
                const details = item.platformDetails;
                const Icon = SERVICE_ICONS[item.icon] || Compass;
                const accessType = item.roles?.length
                  ? 'Role-restricted route'
                  : item.access === 'authenticated'
                    ? 'Authenticated route'
                    : 'Public information route';
                return (
                  <article className="platform-service-card" key={item.id}>
                    <div className="platform-service-card__topline">
                      <span className="platform-service-card__icon"><Icon size={19} aria-hidden="true" /></span>
                      <span className="platform-service-card__route-state">Route registered</span>
                    </div>
                    <p className="platform-service-card__category">{details.category || 'TITech service'}</p>
                    <h3>{item.label}</h3>
                    <p className="platform-service-card__description">{details.description}</p>
                    <div className="platform-service-card__foot">
                      <span>{details.accessLabel || accessType}</span>
                      <Link className="platform-service-card__link" to={item.to} aria-label={`Open ${item.label}`}>
                        Open <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="platform-home__empty" role="status">
              <Compass size={25} aria-hidden="true" />
              <h3>No matching services</h3>
              <p>{serviceCards.length
                ? 'Try another search term or select a different category.'
                : 'No service links are registered for this role. Contact an authorized platform or institutional administrator to review your assigned access.'}</p>
              {(searchQuery || selectedCategory !== 'All services') ? (
                <button type="button" onClick={() => { setSearchQuery(''); setSelectedCategory('All services'); }}>
                  Clear filters
                </button>
              ) : null}
            </div>
          )}

          <section className="platform-home__assurance" aria-label="Platform service assurance">
            <ShieldCheck size={21} aria-hidden="true" />
            <div>
              <strong>A listed route is not a production-readiness claim.</strong>
              <p>This directory reflects the canonical navigation registry and current role filtering. It does not independently establish live provider connectivity, settlement, regulatory authorization, insurer approval, partner agreement or operational readiness. The backend remains authoritative for every protected action.</p>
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
              <a href={`https://wa.me/${TITECH_BRAND.organization.officialContacts.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">WhatsApp {TITECH_BRAND.organization.officialContacts.whatsapp}</a>
              <strong className="platform-home__footer-tagline">{TITECH_BRAND.tagline}</strong>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
