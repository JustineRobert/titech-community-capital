import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TITECH_OFFICIAL_CONTACTS, TITECH_OFFICIAL_POSTAL_ADDRESS } from '../frontend/src/branding/officialContacts.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPORT = path.join(ROOT, 'reports', 'official-company-contact-gate.json');
const read = (relativePath) => fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
const checks = [];
const add = (name, ok, detail) => checks.push({ name, status: ok ? 'PASS' : 'FAIL', detail });

const profile = JSON.parse(read('branding/TITECH_ORGANIZATION_PROFILE.json'));
const expected = profile.officialContacts ?? {};
const brandSource = read('frontend/src/branding/brand.js');
const tagline = 'Community Finance. Stronger Together.';

add(
  'official-product-and-organization-identity',
  profile.productName === 'TITech Community Capital'
    && profile.organizationDisplayName === 'TITECH CAPITAL - SMC LTD'
    && brandSource.includes(`tagline: '${tagline}'`)
    && brandSource.includes("displayName: 'TITECH CAPITAL - SMC LTD'"),
  'Product remains TITech Community Capital; legal organization remains TITECH CAPITAL - SMC LTD; approved tagline is unchanged.',
);

add(
  'official-profile-contact-values',
  expected.email === 'titechcapital@gmail.com'
    && expected.telephone === '+256782397907'
    && expected.whatsapp === '+256772123546',
  'Organization profile contains the exact owner-supplied email, telephone and WhatsApp numbers.',
);

const linkedinGroup = profile.socialMedia?.linkedinGroup;
add(
  'official-linkedin-social-channel',
  linkedinGroup?.url === 'https://www.linkedin.com/groups/40605720/'
    && linkedinGroup?.sourceStatus === 'USER_SUPPLIED_LINK'
    && brandSource.includes("linkedinGroup: 'https://www.linkedin.com/groups/40605720/'")
    && read('frontend/src/components/Footer.jsx').includes('titech-footer-linkedin')
    && read('frontend/src/components/Footer.jsx').includes('target=\"_blank\"')
    && read('frontend/src/components/Footer.jsx').includes('rel=\"noopener noreferrer\"')
    && read('frontend/src/components/Footer.jsx').includes('aria-label={`Open the ${companyName} LinkedIn group`}')
    && read('frontend/src/components/Footer.jsx').includes('className=\"social-link social-link--text\"')
    && read('frontend/src/components/Footer.jsx').includes('<span>LinkedIn Group</span>')
    && read('frontend/src/components/Footer.css').includes('.social-link--text'),
  'The owner-supplied LinkedIn group is recorded in the organization profile and exposed as a visible, styled text link in the shared application footer.',
);

add(
  'runtime-contact-source-of-truth',
  TITECH_OFFICIAL_CONTACTS.email === expected.email
    && TITECH_OFFICIAL_CONTACTS.telephone === expected.telephone
    && TITECH_OFFICIAL_CONTACTS.whatsapp === expected.whatsapp
    && TITECH_OFFICIAL_CONTACTS.telephoneDisplay === '+256 782 397907'
    && TITECH_OFFICIAL_CONTACTS.whatsappDisplay === '+256 772 123546'
    && TITECH_OFFICIAL_CONTACTS.whatsappHref === 'https://wa.me/256772123546',
  'Legal presentation imports verified contact values from the same frontend brand profile used by the footer.',
);

add(
  'postal-address-is-not-misrepresented',
  TITECH_OFFICIAL_POSTAL_ADDRESS.postalAddress === 'P.O. Box 601200'
    && TITECH_OFFICIAL_POSTAL_ADDRESS.postalLocation === 'Clock Tower'
    && TITECH_OFFICIAL_POSTAL_ADDRESS.country === 'Uganda',
  'The supplied postal correspondence address remains distinct from any unverified physical or registered-office address.',
);

const legalSurfaces = [
  'frontend/src/legal/legalConfig.js',
  'frontend/src/legal/PrivacyPolicy.jsx',
  'frontend/src/pages/PrivacyPolicy.jsx',
  'frontend/src/legal/TermsOfService.jsx',
  'frontend/src/legal/Disclaimer.jsx',
  'frontend/src/legal/documents/PrivacyPolicy.jsx',
  'frontend/src/legal/documents/TermsOfService.jsx',
  'frontend/src/legal/documents/GeneralDisclaimer.jsx',
  'frontend/src/legal/documents/FinancialDisclaimer.jsx',
  'frontend/src/pages/Legal.jsx',
];
const surfacesMissingSharedContacts = legalSurfaces.filter((file) => {
  if (file === 'frontend/src/pages/PrivacyPolicy.jsx') {
    return !read(file).includes('LEGAL_CONTACTS') || !read('frontend/src/legal/legalConfig.js').includes('officialContacts.js');
  }
  return !read(file).includes('officialContacts.js');
});
add(
  'legal-surfaces-use-shared-contact-source',
  surfacesMissingSharedContacts.length === 0,
  surfacesMissingSharedContacts.length
    ? `Missing shared contact source: ${surfacesMissingSharedContacts.join(', ')}`
    : `${legalSurfaces.length} legal configuration and presentation surfaces use officialContacts.js.`,
);

const sourceRoot = path.join(ROOT, 'frontend', 'src');
const scanned = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (/\.(?:js|jsx|ts|tsx|json)$/i.test(entry.name)) scanned.push(absolute);
  }
}
walk(sourceRoot);
const prohibited = [
  'privacy@titechcommunity.app',
  'dpo@titechcommunity.app',
  '+256 (394) 324760',
  '+256394324760',
];
const stale = [];
for (const absolute of scanned) {
  const contents = fs.readFileSync(absolute, 'utf8');
  for (const value of prohibited) {
    if (contents.toLowerCase().includes(value.toLowerCase())) stale.push(`${path.relative(ROOT, absolute)}: ${value}`);
  }
}
add(
  'no-unverified-legacy-contact-channels',
  stale.length === 0,
  stale.length ? stale.join('; ') : `No obsolete privacy/DPO aliases or unrelated telephone numbers remain in ${scanned.length} frontend source/config files.`,
);


const privacyPage = read('frontend/src/pages/PrivacyPolicy.jsx');
add(
  'no-unverified-data-protection-officer-designation',
  !privacyPage.includes('DPO_EMAIL')
    && !privacyPage.includes('Data Protection Contact:')
    && privacyPage.includes('Privacy and data-protection enquiries:')
    && privacyPage.includes('PRIVACY_WHATSAPP_HREF'),
  'Privacy requests use the official company inbox and WhatsApp without implying a separately appointed DPO.',
);

const forbiddenTaglineSource = scanned.filter((absolute) => {
  const contents = fs.readFileSync(absolute, 'utf8');
  return /BUILD LESS\.\s*PROVE MORE/i.test(contents);
});
add(
  'active-tagline-is-not-obsolete',
  forbiddenTaglineSource.length === 0,
  forbiddenTaglineSource.length
    ? `Obsolete active tagline appears in: ${forbiddenTaglineSource.map((file) => path.relative(ROOT, file)).join(', ')}`
    : `The active frontend product source contains no obsolete BUILD LESS. PROVE MORE tagline.`,
);

const result = {
  generatedAt: new Date().toISOString(),
  gate: 'official-company-contacts',
  status: checks.every((check) => check.status === 'PASS') ? 'PASS' : 'FAIL',
  checks,
  provenance: {
    organizationProfile: 'branding/TITECH_ORGANIZATION_PROFILE.json',
    sharedRuntimeContact: 'frontend/src/branding/officialContacts.js',
    scannedFrontendFiles: scanned.length,
  },
};
fs.mkdirSync(path.dirname(REPORT), { recursive: true });
fs.writeFileSync(REPORT, `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result, null, 2));
if (result.status !== 'PASS') process.exitCode = 1;
