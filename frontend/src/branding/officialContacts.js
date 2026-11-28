/**
 * Canonical public contact presentation for TITech Community Capital.
 *
 * The immutable values are sourced from the official organization profile in
 * brand.js. This module only formats those values for links and display; it
 * does not assert that a separate DPO, legal department, or support office has
 * been appointed. Privacy, legal, and support inquiries use the supplied
 * organization inbox unless a separately verified channel is configured.
 */
import TITECH_BRAND from './brand.js';

const configured = TITECH_BRAND.organization.officialContacts;

function digitsOnly(value) {
  return String(value ?? '').replace(/\D/g, '');
}

function displayUgandaNumber(value) {
  const digits = digitsOnly(value);
  if (digits.length === 12 && digits.startsWith('256')) {
    return `+256 ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  return String(value ?? '');
}

const whatsappDigits = digitsOnly(configured.whatsapp);

export const TITECH_OFFICIAL_CONTACTS = Object.freeze({
  email: configured.email,
  emailHref: `mailto:${configured.email}`,
  telephone: configured.telephone,
  telephoneDisplay: displayUgandaNumber(configured.telephone),
  telephoneHref: configured.telephone,
  whatsapp: configured.whatsapp,
  whatsappDisplay: displayUgandaNumber(configured.whatsapp),
  whatsappHref: `https://wa.me/${whatsappDigits}`,
});

export const TITECH_OFFICIAL_POSTAL_ADDRESS = Object.freeze({
  organization: TITECH_BRAND.organization.displayName,
  postalAddress: TITECH_BRAND.organization.postalAddress,
  postalLocation: TITECH_BRAND.organization.postalLocation,
  country: TITECH_BRAND.organization.country,
  full: `${TITECH_BRAND.organization.displayName}, ${TITECH_BRAND.organization.postalAddress}, ${TITECH_BRAND.organization.postalLocation}, ${TITECH_BRAND.organization.country}`,
});

export default TITECH_OFFICIAL_CONTACTS;
