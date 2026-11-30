import React from 'react';
import { ArrowRight, Building2, CircleHelp, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';
import TITECH_BRAND from '../branding/brand';
import { normalizeTitechRole, TITECH_ROLES } from '../security/rbacPolicy';
import './TenantGatewayPage.css';

/**
 * Tenant gateway based only on the tenant context returned by the authenticated
 * profile endpoint. The browser never selects or supplies an institution ID.
 *
 * The current backend supports one User.tenantId association. This page does
 * not claim multi-institution membership or offer client-side tenant switching.
 */
export default function TenantGatewayPage() {
  const { user, tenantId } = useAuth();
  const hasTenantContext = typeof tenantId === 'string' && tenantId.trim().length > 0;
  const isPlatformAdministrator = normalizeTitechRole(user?.role) === TITECH_ROLES.PLATFORM_ADMIN;

  return (
    <section className="titech-tenant-gateway" aria-labelledby="tenant-gateway-title">
      <header className="tenant-gateway-hero">
        <div className="tenant-gateway-brand">
          <BrandLogo variant="icon" size="md" alt="TITech Community Capital" />
          <div>
            <p className="tenant-gateway-eyebrow">{TITECH_BRAND.organizationName}</p>
            <p className="tenant-gateway-tagline">{TITECH_BRAND.tagline}</p>
          </div>
        </div>
        <h1 id="tenant-gateway-title">Institution gateway</h1>
        <p>Access an institution through the membership context attached to your authenticated TITech account.</p>
      </header>

      {hasTenantContext ? (
        <section className="tenant-gateway-status tenant-gateway-status--active" aria-live="polite">
          <span className="tenant-gateway-status__icon" aria-hidden="true"><Building2 size={23} /></span>
          <div className="tenant-gateway-status__copy">
            <span className="tenant-gateway-status__label">Institution context attached</span>
            <h2>Your account is linked to an institution</h2>
            <p>The authenticated server profile returned an institution context for this session. Continue to your workspace; institution-level permissions and status are still checked by the backend on every protected operation.</p>
            <Link className="tenant-gateway-primary" to="/dashboard">Continue to dashboard <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>
      ) : (
        <section className="tenant-gateway-status" aria-live="polite">
          <span className="tenant-gateway-status__icon" aria-hidden="true"><Users size={23} /></span>
          <div className="tenant-gateway-status__copy">
            <span className="tenant-gateway-status__label">Institution membership required</span>
            <h2>No institution context is attached to this session</h2>
            <p>To join an institution, obtain an invitation code from its authorized administrator. TITech validates and redeems the code on the server; this page cannot create an institution or grant a role.</p>
            {isPlatformAdministrator && (
              <p className="tenant-gateway-admin-note">Platform administration is separate from institutional membership. A platform role does not automatically grant access to an institution’s members or financial records.</p>
            )}
            <Link className="tenant-gateway-primary" to="/tenant/join">Join an institution <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>
      )}

      <section className="tenant-gateway-information" aria-label="Membership and security guidance">
        <article>
          <ShieldCheck size={21} aria-hidden="true" />
          <div>
            <h3>Server-authorized membership</h3>
            <p>Institution identity is derived from the authenticated profile or a validated invitation—not from URL parameters, request fields or browser-selected IDs.</p>
          </div>
        </article>
        <article>
          <CircleHelp size={21} aria-hidden="true" />
          <div>
            <h3>Need an invitation?</h3>
            <p>Contact your institution administrator or TITech at <a href={`mailto:${TITECH_BRAND.organization.officialContacts.email}`}>{TITECH_BRAND.organization.officialContacts.email}</a>.</p>
          </div>
        </article>
      </section>

      <footer className="tenant-gateway-footer">
        <span>{TITECH_BRAND.organizationName}</span>
        <span>Community Finance. Stronger Together.</span>
      </footer>
    </section>
  );
}
