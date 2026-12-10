'use strict';

/**
 * ============================================================================
 * TITech Community Capital
 * Enterprise Application Footer
 * ============================================================================
 *
 * File:
 *   frontend/src/components/Footer.jsx
 *
 * Purpose:
 *   Production-grade, accessible, responsive global application footer for
 *   TITech Community Capital.
 *
 * Responsibilities
 * ----------------------------------------------------------------------------
 * ✓ Company identity and product positioning
 * ✓ Primary application navigation
 * ✓ Legal navigation
 * ✓ Support and contact channels
 * ✓ Telephone/email accessibility
 * ✓ Semantic HTML structure
 * ✓ React Router integration
 * ✓ Safe external/action links
 * ✓ Stable test selectors
 * ✓ Automatic copyright year
 * ✓ Configurable footer sections
 * ✓ Customizable contact information
 * ✓ Graceful handling of optional content
 * ✓ Keyboard accessibility
 * ✓ Screen-reader support
 * ✓ Reduced-motion compatibility through CSS
 * ✓ TITech branding consistency
 *
 * Security boundary
 * ----------------------------------------------------------------------------
 * This component is presentation-only.
 *
 * It MUST NOT be treated as an authorization, tenant-isolation, licensing,
 * compliance, or security boundary. Sensitive backend information must never
 * be rendered directly into the footer.
 *
 * ============================================================================
 */

import React, {
  Fragment,
  memo,
  useMemo,
} from 'react';

import {
  Link,
} from 'react-router-dom';

import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  MessageCircle,
  Linkedin,
} from 'lucide-react';

import PropTypes from 'prop-types';

import TITECH_BRAND from '../branding/brand';
import './Footer.css';
import BrandLogo from './BrandLogo';

/* ============================================================================
 * Constants
 * ========================================================================== */

export const FOOTER_CONSTANTS = Object.freeze({
  COMPANY_NAME:
    TITECH_BRAND.fullName,

  COMPANY_LEGAL_NAME:
    TITECH_BRAND.legalName,

  COMPANY_ENTITY_REGISTRATION_NUMBER:
    TITECH_BRAND.organization.entityRegistrationNumber,

  COMPANY_ENTITY_REGISTRATION_STATUS:
    TITECH_BRAND.organization.entityRegistrationNumberVerification,

  COMPANY_DESCRIPTION:
    'Community financial infrastructure for a stronger, more inclusive Africa — connecting trusted records, payments, communities, capital and opportunity.',

  CONTACT_EMAIL:
    TITECH_BRAND.organization.officialContacts.email,

  SUPPORT_EMAIL:
    TITECH_BRAND.organization.officialContacts.email,

  LEGAL_EMAIL:
    TITECH_BRAND.organization.officialContacts.email,

  PHONE_NUMBER:
    TITECH_BRAND.organization.officialContacts.telephone,

  DISPLAY_PHONE:
    '+256 782 397907',

  WHATSAPP_NUMBER:
    TITECH_BRAND.organization.officialContacts.whatsapp,


  // No physical office address has been independently verified. Keep this
  // optional field empty; the registered postal correspondence address below
  // is not represented as a physical office or registered office.
  COMPANY_ADDRESS:
    null,

  COMPANY_POSTAL_ADDRESS:
    TITECH_BRAND.organization.postalAddress,

  COMPANY_POSTAL_LOCATION:
    TITECH_BRAND.organization.postalLocation,

  COMPANY_COUNTRY:
    TITECH_BRAND.organization.country,

  TEST_ID:
    'titech-footer',
});

const {
  COMPANY_NAME,
  COMPANY_LEGAL_NAME,
  COMPANY_ENTITY_REGISTRATION_NUMBER,
  COMPANY_ENTITY_REGISTRATION_STATUS,
  COMPANY_DESCRIPTION,
  CONTACT_EMAIL,
  SUPPORT_EMAIL,
  LEGAL_EMAIL,
  PHONE_NUMBER,
  DISPLAY_PHONE,
  WHATSAPP_NUMBER,
  COMPANY_ADDRESS,
  COMPANY_POSTAL_ADDRESS,
  COMPANY_POSTAL_LOCATION,
  COMPANY_COUNTRY,
  TEST_ID,
} = FOOTER_CONSTANTS;

/* ============================================================================
 * Navigation Configuration
 * ========================================================================== */

export const QUICK_LINKS = Object.freeze([
  Object.freeze({
    label: 'Book a Demo',
    to: '/book-a-demo',
  }),

  Object.freeze({
    label: 'Contact Us',
    to: '/contact-us',
  }),

  Object.freeze({
    label: 'Chat with TITech',
    to: '/chat-with-titech',
  }),
  Object.freeze({
    label: 'Dashboard',
    to: '/dashboard',
  }),

  Object.freeze({
    label: 'Savings Groups',
    to: '/groups',
  }),

  Object.freeze({
    label: 'Create Group',
    to: '/create-group',
  }),

  Object.freeze({
    label: 'Support',
    href: `mailto:${SUPPORT_EMAIL}`,
    external: true,
  }),
]);

export const LEGAL_LINKS = Object.freeze([
  Object.freeze({
    label: 'Legal Information',
    to: '/legal',
  }),

  Object.freeze({
    label: 'Terms of Service',
    to: '/terms',
  }),

  Object.freeze({
    label: 'Privacy Policy',
    to: '/privacy',
  }),

  Object.freeze({
    label: 'Contact Legal',
    href: `mailto:${LEGAL_EMAIL}`,
    external: true,
  }),
]);

export const BOTTOM_LEGAL_LINKS = Object.freeze([
  Object.freeze({
    label: 'Legal',
    to: '/legal',
  }),

  Object.freeze({
    label: 'Terms',
    to: '/terms',
  }),

  Object.freeze({
    label: 'Privacy',
    to: '/privacy',
  }),
]);

/* ============================================================================
 * Utility Helpers
 * ========================================================================== */

/**
 * Safely join CSS class names.
 */
const cn = (...values) =>
  values
    .filter(
      (value) =>
        typeof value === 'string' &&
        value.trim().length > 0,
    )
    .join(' ');

/**
 * Normalizes a phone URI.
 *
 * Accepts either:
 *   +256782397907
 *   tel:+256782397907
 *   +256 782 397907
 */
const normalizePhoneHref = (
  phone,
  phoneHref,
) => {
  if (
    typeof phoneHref === 'string' &&
    phoneHref.trim()
  ) {
    return phoneHref.trim();
  }

  if (
    typeof phone !== 'string' ||
    !phone.trim()
  ) {
    return '';
  }

  const normalizedPhone =
    phone
      .trim()
      .replace(/[^\d+]/g, '');

  return normalizedPhone
    ? `tel:${normalizedPhone}`
    : '';
};

/** Build a WhatsApp deep link from an E.164 phone number. */
const normalizeWhatsAppHref = (phone) => {
  if (typeof phone !== 'string' || !phone.trim()) return '';
  const digits = phone.trim().replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : '';
};

/**
 * Safely creates a mailto URI.
 */
const createMailtoHref = (
  email,
) => {
  if (
    typeof email !== 'string' ||
    !email.trim()
  ) {
    return '';
  }

  return `mailto:${email.trim()}`;
};

/* ============================================================================
 * Footer Internal Link
 * ========================================================================== */

const FooterInternalLink = memo(
  function FooterInternalLink({
    to,
    children,
    className,
    ...props
  }) {
    if (
      typeof to !== 'string' ||
      !to.trim()
    ) {
      return null;
    }

    return (
      <Link
        to={to}
        className={cn(
          'footer-link',
          className,
        )}
        {...props}
      >
        {children}
      </Link>
    );
  },
);

FooterInternalLink.displayName =
  'TITechFooterInternalLink';

FooterInternalLink.propTypes = {
  to:
    PropTypes.string.isRequired,

  children:
    PropTypes.node.isRequired,

  className:
    PropTypes.string,
};

/* ============================================================================
 * Footer External / Action Link
 * ========================================================================== */

const FooterExternalLink = memo(
  function FooterExternalLink({
    href,
    children,
    className,
    target,
    rel,
    ...props
  }) {
    if (
      typeof href !== 'string' ||
      !href.trim()
    ) {
      return null;
    }

    const isExternalHttp =
      /^https?:\/\//i.test(
        href.trim(),
      );

    return (
      <a
        href={href}
        className={cn(
          'footer-link',
          className,
        )}
        target={
          target ||
          (isExternalHttp
            ? '_blank'
            : undefined)
        }
        rel={
          rel ||
          (isExternalHttp
            ? 'noopener noreferrer'
            : undefined)
        }
        {...props}
      >
        {children}

        {isExternalHttp ? (
          <ArrowUpRight
            className="footer-external-icon"
            size={14}
            aria-hidden="true"
            focusable="false"
          />
        ) : null}
      </a>
    );
  },
);

FooterExternalLink.displayName =
  'TITechFooterExternalLink';

FooterExternalLink.propTypes = {
  href:
    PropTypes.string.isRequired,

  children:
    PropTypes.node.isRequired,

  className:
    PropTypes.string,

  target:
    PropTypes.string,

  rel:
    PropTypes.string,
};

/* ============================================================================
 * Footer Navigation Item
 * ========================================================================== */

const FooterNavLink = memo(
  function FooterNavLink({
    item,
  }) {
    if (
      !item ||
      typeof item !== 'object'
    ) {
      return null;
    }

    const {
      label,
      to,
      href,
      external = false,
    } = item;

    if (
      typeof label !== 'string' ||
      !label.trim()
    ) {
      return null;
    }

    if (
      external &&
      href
    ) {
      return (
        <FooterExternalLink
          href={href}
          aria-label={label}
        >
          {label}
        </FooterExternalLink>
      );
    }

    if (to) {
      return (
        <FooterInternalLink
          to={to}
          aria-label={label}
        >
          {label}
        </FooterInternalLink>
      );
    }

    if (href) {
      return (
        <FooterExternalLink
          href={href}
          aria-label={label}
        >
          {label}
        </FooterExternalLink>
      );
    }

    return null;
  },
);

FooterNavLink.displayName =
  'TITechFooterNavLink';

FooterNavLink.propTypes = {
  item:
    PropTypes.shape({
      label:
        PropTypes.string.isRequired,

      to:
        PropTypes.string,

      href:
        PropTypes.string,

      external:
        PropTypes.bool,
    }),
};

/* ============================================================================
 * Footer Section
 * ========================================================================== */

const FooterSection = memo(
  function FooterSection({
    title,
    links,
    headingId,
  }) {
    if (
      typeof title !== 'string' ||
      !title.trim() ||
      !Array.isArray(links) ||
      links.length === 0
    ) {
      return null;
    }

    return (
      <section
        className="footer-section footer-navigation-section"
        aria-labelledby={headingId}
      >
        <h2
          id={headingId}
          className="footer-section-title"
        >
          {title}
        </h2>

        <ul
          className="footer-links"
          aria-label={title}
        >
          {links.map(
            (item, index) => {
              if (!item) {
                return null;
              }

              const key =
                item.to ||
                item.href ||
                item.label ||
                `footer-link-${index}`;

              return (
                <li key={key}>
                  <FooterNavLink
                    item={item}
                  />
                </li>
              );
            },
          )}
        </ul>
      </section>
    );
  },
);

FooterSection.displayName =
  'TITechFooterSection';

FooterSection.propTypes = {
  title:
    PropTypes.string.isRequired,

  links:
    PropTypes.arrayOf(
      PropTypes.shape({
        label:
          PropTypes.string.isRequired,

        to:
          PropTypes.string,

        href:
          PropTypes.string,

        external:
          PropTypes.bool,
      }),
    ).isRequired,

  headingId:
    PropTypes.string.isRequired,
};

/* ============================================================================
 * Footer Contact Action
 * ========================================================================== */

const FooterContactAction = memo(
  function FooterContactAction({
    href,
    label,
    title,
    testId,
    children,
  }) {
    if (
      !href ||
      !label
    ) {
      return null;
    }

    return (
      <a
        href={href}
        className="social-link"
        aria-label={label}
        title={title || label}
        data-testid={testId}
      >
        {children}

        <span className="sr-only">
          {label}
        </span>
      </a>
    );
  },
);

FooterContactAction.displayName =
  'TITechFooterContactAction';

FooterContactAction.propTypes = {
  href:
    PropTypes.string.isRequired,

  label:
    PropTypes.string.isRequired,

  title:
    PropTypes.string,

  testId:
    PropTypes.string,

  children:
    PropTypes.node.isRequired,
};

/* ============================================================================
 * Footer Component
 * ========================================================================== */

function Footer({
  companyName,
  companyLegalName,
  companyEntityRegistrationNumber,
  companyEntityRegistrationStatus,
  description,
  email,
  supportEmail,
  legalEmail,
  phone,
  phoneHref,
  whatsapp,
  address,
  postalAddress,
  postalLocation,
  country,
  showQuickLinks,
  showLegalLinks,
  showContact,
  showSocialActions,
  showPoweredBy,
  quickLinks,
  legalLinks,
  bottomLegalLinks,
  className,
  testId,
}) {
  const currentYear =
    new Date().getFullYear();

  const contactEmailHref =
    useMemo(
      () =>
        createMailtoHref(
          email,
        ),
      [email],
    );

  const supportEmailHref =
    useMemo(
      () =>
        createMailtoHref(
          supportEmail,
        ),
      [supportEmail],
    );

  const legalEmailHref =
    useMemo(
      () =>
        createMailtoHref(
          legalEmail,
        ),
      [legalEmail],
    );

  const resolvedPhoneHref =
    useMemo(
      () =>
        normalizePhoneHref(
          phone,
          phoneHref,
        ),
      [
        phone,
        phoneHref,
      ],
    );

  const resolvedWhatsAppHref =
    useMemo(() => normalizeWhatsAppHref(whatsapp), [whatsapp]);

  const resolvedQuickLinks =
    useMemo(
      () => {
        if (
          !Array.isArray(
            quickLinks,
          )
        ) {
          return [];
        }

        return quickLinks.map(
          (item) => {
            if (
              !item ||
              typeof item !==
                'object'
            ) {
              return item;
            }

            if (
              item.label ===
                'Support' &&
              supportEmailHref
            ) {
              return {
                ...item,
                href:
                  supportEmailHref,
              };
            }

            return item;
          },
        );
      },
      [
        quickLinks,
        supportEmailHref,
      ],
    );

  const resolvedLegalLinks =
    useMemo(
      () => {
        if (
          !Array.isArray(
            legalLinks,
          )
        ) {
          return [];
        }

        return legalLinks.map(
          (item) => {
            if (
              !item ||
              typeof item !==
                'object'
            ) {
              return item;
            }

            if (
              item.label ===
                'Contact Legal' &&
              legalEmailHref
            ) {
              return {
                ...item,
                href:
                  legalEmailHref,
              };
            }

            return item;
          },
        );
      },
      [
        legalLinks,
        legalEmailHref,
      ],
    );

  const footerClassName =
    cn(
      'footer',
      className,
    );

  return (
    <footer
      className={
        footerClassName
      }
      data-testid={testId}
      data-component="titech-footer"
      data-company="TITech"
    >
      <div className="footer-content">

        {/* ==================================================================
            Main Footer
            ================================================================== */}

        <div className="footer-main">

          {/* ================================================================
              Company Information
              ================================================================ */}

          <section
            className="footer-section footer-company"
            aria-labelledby={`${testId}-company`}
          >
            <div className="footer-brand-lockup">
              <BrandLogo
                variant="transparent"
                size="md"
                alt="TITech Community Capital"
                className="footer-brand-lockup__logo"
              />
            </div>

            <h2
              id={`${testId}-company`}
              className="footer-title"
            >
              {companyName}
            </h2>

            <p className="footer-description">
              {description}
            </p>

            <p className="footer-tagline">
              {TITECH_BRAND.tagline}
            </p>

            {showSocialActions ? (
              <nav
                className="footer-social"
                aria-label={`Contact ${companyName}`}
              >
                <FooterContactAction
                  href={
                    resolvedPhoneHref
                  }
                  label={`Call ${companyName}`}
                  title={`Call ${companyName}`}
                  testId="titech-footer-phone"
                >
                  <Phone
                    size={20}
                    aria-hidden="true"
                    focusable="false"
                  />
                </FooterContactAction>

                {resolvedWhatsAppHref ? (
                  <FooterContactAction
                    href={resolvedWhatsAppHref}
                    label={`WhatsApp ${companyName}`}
                    title={`WhatsApp ${companyName}`}
                    testId="titech-footer-whatsapp"
                  >
                    <MessageCircle size={20} aria-hidden="true" focusable="false" />
                  </FooterContactAction>
                ) : null}

                <FooterContactAction
                  href={
                    contactEmailHref
                  }
                  label={`Email ${companyName}`}
                  title={`Email ${companyName}`}
                  testId="titech-footer-email"
                >
                  <Mail
                    size={20}
                    aria-hidden="true"
                    focusable="false"
                  />
                </FooterContactAction>

                <a
                  href="#footer-contact-address"
                  className="social-link"
                  aria-label={`View ${companyName} address`}
                  title={`View ${companyName} address`}
                  data-testid="titech-footer-location"
                >
                  <MapPin
                    size={20}
                    aria-hidden="true"
                    focusable="false"
                  />

                  <span className="sr-only">
                    View address
                  </span>
                </a>
              </nav>
            ) : null}

            {showSocialActions && TITECH_BRAND.organization.socialMedia?.linkedinGroup ? (
              <nav
                className="footer-social footer-social--platforms"
                aria-label={`${companyName} social media`}
              >
                <span className="footer-social__label">Social media</span>
                <a
                  href={TITECH_BRAND.organization.socialMedia.linkedinGroup}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the ${companyName} LinkedIn group`}
                  title="LinkedIn group"
                  data-testid="titech-footer-linkedin"
                >
                  <Linkedin size={20} aria-hidden="true" focusable="false" />
                  <span className="sr-only">LinkedIn group</span>
                </a>
              </nav>
            ) : null}
          </section>

          {/* ================================================================
              Quick Links
              ================================================================ */}

          {showQuickLinks ? (
            <FooterSection
              title="Quick Links"
              links={
                resolvedQuickLinks
              }
              headingId={`${testId}-quick-links`}
            />
          ) : null}

          {/* ================================================================
              Legal
              ================================================================ */}

          {showLegalLinks ? (
            <FooterSection
              title="Legal"
              links={
                resolvedLegalLinks
              }
              headingId={`${testId}-legal-links`}
            />
          ) : null}

          {/* ================================================================
              Contact
              ================================================================ */}

          {showContact ? (
            <section
              className="footer-section footer-contact"
              aria-labelledby={`${testId}-contact`}
            >
              <h2
                id={`${testId}-contact`}
                className="footer-section-title"
              >
                Contact
              </h2>

              <address
                className="contact-info"
                id="footer-contact-address"
              >
                <ul>
                  {email ? (
                    <li>
                      <a
                        href={
                          contactEmailHref
                        }
                        aria-label={`Email ${companyName} at ${email}`}
                      >
                        {email}
                      </a>
                    </li>
                  ) : null}

                  {phone ? (
                    <li>
                      <a
                        href={
                          resolvedPhoneHref
                        }
                        aria-label={`Call ${companyName} at ${phone}`}
                      >
                        {phone}
                      </a>
                    </li>
                  ) : null}

                  {whatsapp ? (
                    <li data-testid="titech-footer-whatsapp-number">
                      <a href={resolvedWhatsAppHref} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${companyName} at ${whatsapp}`}>
                        <strong>WhatsApp:</strong>{' '}{whatsapp.replace(/^\+256/, '+256 ')}
                      </a>
                    </li>
                  ) : null}

                  {companyEntityRegistrationNumber ? (
                    <li data-testid="titech-footer-entity-registration-number">
                      <span>
                        <strong>Entity Registration Number (ERN):</strong>{' '}
                        {companyEntityRegistrationNumber}
                        {companyEntityRegistrationStatus === 'CERTIFICATE_PROVIDED_NOT_INDEPENDENTLY_VERIFIED'
                          ? ' (certificate supplied; independent verification pending)'
                          : ''}
                      </span>
                    </li>
                  ) : null}

                  {postalAddress ? (
                    <li data-testid="titech-footer-postal-address">
                      <span>
                        <strong>Postal address:</strong>{' '}
                        {postalAddress}
                      </span>
                    </li>
                  ) : null}

                  {postalLocation ? (
                    <li data-testid="titech-footer-postal-location">
                      <span>
                        <strong>Location:</strong>{' '}
                        {postalLocation}{country ? `, ${country}` : ''}
                      </span>
                    </li>
                  ) : null}

                  {address ? (
                    <li data-testid="titech-footer-additional-address">
                      <span>
                        <strong>Additional address on file:</strong>{' '}
                        {address}
                      </span>
                    </li>
                  ) : null}
                </ul>
              </address>

              {supportEmail ? (
                <p className="footer-support">
                  Need assistance?{' '}
                  <a
                    href={
                      supportEmailHref
                    }
                    aria-label={`Contact ${companyName} support`}
                  >
                    Contact Support
                  </a>
                </p>
              ) : null}

              {legalEmail ? (
                <span className="sr-only">
                  Legal enquiries:{' '}
                  {legalEmail}
                </span>
              ) : null}
            </section>
          ) : null}
        </div>

        {/* ==================================================================
            Footer Bottom
            ================================================================== */}

        <div className="footer-bottom">
          <div className="footer-bottom-content">

            <p className="copyright">
              <span>
                &copy; {currentYear}{' '}
                {companyLegalName}.
              </span>{' '}
              <span>
                All rights reserved.
              </span>
            </p>

            {showLegalLinks &&
            bottomLegalLinks.length > 0 ? (
              <nav
                className="footer-legal-bottom"
                aria-label="Footer legal navigation"
              >
                {bottomLegalLinks.map(
                  (
                    item,
                    index,
                  ) => (
                    <Fragment
                      key={
                        item.to ||
                        item.href ||
                        item.label ||
                        index
                      }
                    >
                      {index > 0 ? (
                        <span
                          className="divider"
                          aria-hidden="true"
                        >
                          •
                        </span>
                      ) : null}

                      <FooterNavLink
                        item={item}
                      />
                    </Fragment>
                  ),
                )}
              </nav>
            ) : null}

            {showPoweredBy ? (
              <p className="footer-powered-by">
                <span>
                  Built for communities by
                </span>{' '}
                <strong>
                  TITech
                </strong>
              </p>
            ) : null}

          </div>
        </div>

      </div>
    </footer>
  );
}

/* ============================================================================
 * Metadata
 * ========================================================================== */

Footer.displayName =
  'TITechFooter';

/* ============================================================================
 * PropTypes
 * ========================================================================== */

Footer.propTypes = {
  companyName:
    PropTypes.string,

  companyLegalName:
    PropTypes.string,

  companyEntityRegistrationNumber:
    PropTypes.string,

  companyEntityRegistrationStatus:
    PropTypes.string,

  description:
    PropTypes.string,

  email:
    PropTypes.string,

  supportEmail:
    PropTypes.string,

  legalEmail:
    PropTypes.string,

  phone:
    PropTypes.string,

  phoneHref:
    PropTypes.string,

  whatsapp:
    PropTypes.string,

  address:
    PropTypes.string,

  postalAddress:
    PropTypes.string,

  postalLocation:
    PropTypes.string,

  country:
    PropTypes.string,

  showQuickLinks:
    PropTypes.bool,

  showLegalLinks:
    PropTypes.bool,

  showContact:
    PropTypes.bool,

  showSocialActions:
    PropTypes.bool,

  showPoweredBy:
    PropTypes.bool,

  quickLinks:
    PropTypes.arrayOf(
      PropTypes.shape({
        label:
          PropTypes.string
            .isRequired,

        to:
          PropTypes.string,

        href:
          PropTypes.string,

        external:
          PropTypes.bool,
      }),
    ),

  legalLinks:
    PropTypes.arrayOf(
      PropTypes.shape({
        label:
          PropTypes.string
            .isRequired,

        to:
          PropTypes.string,

        href:
          PropTypes.string,

        external:
          PropTypes.bool,
      }),
    ),

  bottomLegalLinks:
    PropTypes.arrayOf(
      PropTypes.shape({
        label:
          PropTypes.string
            .isRequired,

        to:
          PropTypes.string,

        href:
          PropTypes.string,

        external:
          PropTypes.bool,
      }),
    ),

  className:
    PropTypes.string,

  testId:
    PropTypes.string,
};

/* ============================================================================
 * Default Props
 * ========================================================================== */

Footer.defaultProps = {
  companyName:
    COMPANY_NAME,

  companyLegalName:
    COMPANY_LEGAL_NAME,

  companyEntityRegistrationNumber:
    COMPANY_ENTITY_REGISTRATION_NUMBER,

  companyEntityRegistrationStatus:
    COMPANY_ENTITY_REGISTRATION_STATUS,

  description:
    COMPANY_DESCRIPTION,

  email:
    CONTACT_EMAIL,

  supportEmail:
    SUPPORT_EMAIL,

  legalEmail:
    LEGAL_EMAIL,

  phone:
    DISPLAY_PHONE,

  phoneHref:
    `tel:${PHONE_NUMBER}`,

  whatsapp:
    WHATSAPP_NUMBER,

  address:
    COMPANY_ADDRESS,

  postalAddress:
    COMPANY_POSTAL_ADDRESS,

  postalLocation:
    COMPANY_POSTAL_LOCATION,

  country:
    COMPANY_COUNTRY,

  showQuickLinks:
    true,

  showLegalLinks:
    true,

  showContact:
    true,

  showSocialActions:
    true,

  showPoweredBy:
    true,

  quickLinks:
    QUICK_LINKS,

  legalLinks:
    LEGAL_LINKS,

  bottomLegalLinks:
    BOTTOM_LEGAL_LINKS,

  className:
    '',

  testId:
    TEST_ID,
};

/* ============================================================================
 * Export
 * ========================================================================== */

export default memo(Footer);