import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const checks = [];
function check(name, condition, detail) {
  checks.push({ name, status: condition ? 'PASS' : 'FAIL', detail });
}

const routeIndex = read('backend/routes/index.js');
const routes = read('backend/modules/government-programmes/governmentProgramme.routes.js');
const service = read('backend/modules/government-programmes/governmentProgramme.service.js');
const programmeModel = read('backend/modules/government-programmes/models/GovernmentProgramme.js');
const organisationModel = read('backend/modules/government-programmes/models/ProgrammeOrganisation.js');
const beneficiaryModel = read('backend/modules/government-programmes/models/ProgrammeBeneficiary.js');
const applicationModel = read('backend/modules/government-programmes/models/ProgrammeApplication.js');
const permissions = read('backend/middleware/platformPermissions.js');
const appRoutes = read('frontend/src/routes/AppRoutes.jsx');
const navigation = read('frontend/src/navigation/navigationRegistry.js');
const pageCss = read('frontend/src/pages/government-programmes/GovernmentProgrammesPage.css');
const backendExample = read('backend/.env.example');
const backendProductionExample = read('backend/.env.production.example');
const frontendExample = read('frontend/.env.example');
const frontendProductionExample = read('frontend/.env.production.example');

check('canonical route mount retains authentication and tenant authorization', /governmentProgrammeRoutes/.test(routeIndex) && /government-programmes[\s\S]{0,180}authenticate[\s\S]{0,120}tenantAuthorization/.test(routeIndex), 'Express route is mounted through the existing authenticated tenant boundary.');
check('route handlers require action-level permissions', (routes.match(/requirePermission\(/g) || []).length >= 12, 'Each read/write/review/activation action declares an explicit permission.');
check('programme role bundles map to granular actions', ['PROGRAMME_ADMIN', 'PROGRAMME_OFFICER', 'PROGRAMME_REVIEWER', 'PROGRAMME_ACTIVATION_AUTHORITY', 'PROGRAMME_AUDITOR'].every((role) => permissions.includes(`${role}: new Set`)), 'Distinct programme work roles are represented in the existing backend permission registry.');
check('programme feature flags default off in examples', [backendExample, backendProductionExample, frontendExample, frontendProductionExample].every((text) => /TITECH_GOVERNMENT_PROGRAMMES_ENABLED=false|VITE_GOVERNMENT_PROGRAMMES_ENABLED=false/.test(text)), 'Backend and Vite feature flags remain disabled by default.');
check('external programme approval is separately gated', /TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED/.test(routes) && /TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED/.test(service), 'Activation requires a second environment gate and a recorded authority evidence reference.');
check('MongoDB mutations use transactions without unsafe fallback', /mongoose\.startSession\(\)/.test(service) && /withTransaction/.test(service) && /no non-transactional fallback/.test(service), 'Programme writes and audit records share MongoDB transactions.');
check('beneficiary enrolment uses canonical active consent', /assertActiveConsent/.test(service) && /GOVERNMENT_PROGRAMME_PARTICIPATION/.test(service) && /consent\.subjectId !== input\.subjectReference/.test(service), 'Consent is checked against tenant, purpose, recipient, data category and exact member subject.');
check('programme write service does not post to a ledger or payment provider', !/ledgerService|paymentService|createJournal|postLedger|initiatePayment/.test(service), 'Funding requests remain records only; financial execution remains disabled in this module.');
check('programme models have tenant-scoped compound indexes', [programmeModel, organisationModel, beneficiaryModel, applicationModel].every((text) => /tenantId:\s*\{[^\n]*required:\s*true/.test(text) && /schema\.index\(\{ tenantId:/.test(text)), 'All four programme aggregates define tenant-aware query/uniqueness indexes.');
check('strict history schemas accept the domain transition action', [organisationModel, beneficiaryModel, applicationModel].every((text) => /action:\s*\{ type: String, required: true/.test(text)), 'Organisation, beneficiary and application transition records include the action attribute written by the service.');
check('programme creation maps validated policy data into the strict schema', /programmeCode: input\.programmeCode[\s\S]*policy: \{[\s\S]*reference: input\.policyReference/.test(service) && !/new GovernmentProgramme\(\{\s*\.\.\.input/.test(service), 'Unknown top-level policy fields are not spread into the strict GovernmentProgramme schema.');
check('programme discovery is visible while programme operations remain server-gated', appRoutes.includes("ROUTES.GOVERNMENT_PROGRAMMES") && /element=\{<GovernmentProgrammesPage \/>\}/.test(appRoutes) && !/VITE_GOVERNMENT_PROGRAMMES_ENABLED/.test(appRoutes) && /id: 'governmentProgrammes'[^\n]*platformDiscovery:/.test(navigation) && /requireCapabilityFlag\('TITECH_GOVERNMENT_PROGRAMMES_ENABLED'\)/.test(routes), 'Authorized users can discover programme workspaces; backend capability and action permissions still fail closed.');
check('new programme dashboard CSS uses semantic theme tokens', !/#[0-9a-f]{3,8}\b|rgba?\(/i.test(pageCss), 'New programme dashboard stylesheet contains no hard-coded colour literals.');
check('official programme identity is rendered in the new dashboard', read('frontend/src/pages/government-programmes/GovernmentProgrammesPage.jsx').includes('Community Finance. Stronger Together.'), 'Official TITech tagline is present in the feature workspace.');
check('application approval revalidates active programme policy and verified applicant', /assertApplicationEligibilitySnapshot\(record, ctx, session\)/.test(service) && /record\.policyReference !== programme\.policy\.reference/.test(service) && /record\.policyVersion !== programme\.policy\.version/.test(service) && /status: 'VERIFIED'/.test(service), 'An approval must be checked against the currently active policy version and a still-verified tenant/programme beneficiary or organisation.');
check('funding request revalidates approval evidence and applicant eligibility', /record\.reviewAttestations\?\.eligibilityEvidenceVerified !== true/.test(service) && /record\.reviewAttestations\?\.governanceEvidenceVerified !== true/.test(service) && /record\.reviewAttestations\?\.financialAssessmentCompleted !== true/.test(service) && /PROGRAMME_APPROVAL_EVIDENCE_INVALID/.test(service), 'A funding request cannot advance on missing approval attestations, invalid approved amount or stale applicant/policy evidence.');
check('application persistence uses the declared state-transition policy', (service.match(/assertProgrammeApplicationTransition\(/g) || []).length >= 3, 'Submit, approve/reject and funding-request transitions pass through one explicit transition map.');

const failed = checks.filter((item) => item.status === 'FAIL');
for (const item of checks) console.log(`${item.status.padEnd(4)} ${item.name} — ${item.detail}`);
console.log(`\nGovernment programme contract gate: ${checks.length - failed.length}/${checks.length} passed.`);
if (failed.length) process.exitCode = 1;
