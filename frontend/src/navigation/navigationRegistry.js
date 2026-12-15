/**
 * Canonical TITech Community Capital navigation registry.
 * Navigation is discovery/presentation only; protected routes and APIs enforce authorization.
 */
import { hasTitechRole, TITECH_ROLES } from '../security/rbacPolicy.js';

export const NAVIGATION_REGISTRY = Object.freeze([
  { id: 'dashboard', label: 'Dashboard', to: '/dashboard', icon: 'LayoutDashboard', access: 'authenticated' },
  { id: 'platformHome', label: 'Platform Home', to: '/platform', icon: 'Compass', access: 'authenticated' },
  { id: 'tenantGateway', label: 'Institution', to: '/tenant', icon: 'Building2', access: 'authenticated', platformDiscovery: { category: 'Institution membership', description: 'Review the institution context attached to this authenticated account or redeem an authorized institution invitation. Tenant identity and membership authorization remain server-controlled.', accessLabel: 'Authenticated · server-authorized membership' } },
  { id: 'members', label: 'Members', to: '/members', icon: 'Users', access: 'authenticated', platformDiscovery: { category: 'Member administration', description: 'Institution-scoped member records and membership access. Identity verification, privacy and financial-history controls remain governed by canonical services.', accessLabel: 'Authenticated workspace' } },
  { id: 'savings', label: 'Savings', to: '/savings', icon: 'Wallet', access: 'authenticated', platformDiscovery: { category: 'Community finance', description: 'Savings and contribution workspace connected to the platform financial core. Transaction authorization and balances remain server-authoritative.', accessLabel: 'Authenticated · permission-controlled' } },
  { id: 'loans', label: 'Loans', to: '/loans', icon: 'HandCoins', access: 'authenticated', platformDiscovery: { category: 'Credit administration', description: 'Loan records and workflows where enabled for the active institution. Listing a service does not imply a lending licence, credit approval or disbursement authority.', accessLabel: 'Authenticated · institution and policy dependent' } },
  { id: 'transactions', label: 'Transactions', to: '/transactions', icon: 'ArrowLeftRight', access: 'authenticated', platformDiscovery: { category: 'Financial records', description: 'Read the financial transaction history exposed to the signed-in user. Posted financial records remain controlled by canonical transaction and ledger services.', accessLabel: 'Authenticated · permission-controlled' } },
  { id: 'reports', label: 'Reports', to: '/reports', icon: 'ChartNoAxesCombined', access: 'authenticated', platformDiscovery: { category: 'Institutional reporting', description: 'Review reports available to the active institution and role. A report is not a substitute for reconciliation or formal financial statements.', accessLabel: 'Authenticated · scope dependent' } },
  { id: 'platformBilling', label: 'Billing Control Centre', to: '/platform/billing', icon: 'CreditCard', access: 'authenticated', roles: [TITECH_ROLES.PLATFORM_ADMIN, TITECH_ROLES.FINANCE_OFFICER, TITECH_ROLES.FINANCE_AUDITOR], platformDiscovery: { category: 'Platform billing', description: 'Read-only visibility into subscription, invoice and payment records returned by the tenant-scoped billing read API. This entry does not initiate payments, issue invoices or post ledger entries.', accessLabel: 'Authenticated · Platform Admin / Finance Officer / Finance Auditor' } },
  { id: 'institutionBilling', label: 'My Billing', to: '/settings/billing', icon: 'Receipt', access: 'authenticated', roles: [TITECH_ROLES.TENANT_ADMIN] },
  { id: 'finance', label: 'Finance', to: '/finance', icon: 'FileText', access: 'authenticated', roles: [TITECH_ROLES.PLATFORM_ADMIN, TITECH_ROLES.FINANCE_OFFICER, TITECH_ROLES.FINANCE_AUDITOR], platformDiscovery: { category: 'Finance operations', description: 'Open TITech Finance and Collections workspaces. Financial posting, settlement, reconciliation and ledger operations remain governed by their canonical services and authorization controls.', accessLabel: 'Authenticated · Platform Admin / Finance Officer / Finance Auditor' } },
  { id: 'bankConnect', label: 'BankConnect', to: '/bankconnect', icon: 'Landmark', access: 'authenticated', roles: [TITECH_ROLES.PLATFORM_ADMIN, TITECH_ROLES.TENANT_ADMIN], discovery: { discoveryType: 'service', category: 'Bank connectivity and reconciliation', description: 'Institution-scoped bank-account authorization, encrypted statement evidence and reconciliation investigation. Bank API connections and payment execution require formal external approval.', accessLabel: 'Authenticated · institution-admin workspace', requiresAuthentication: true } },
  { id: 'governmentProgrammes', label: 'Government & Community Development Programmes', to: '/programmes', icon: 'Landmark', access: 'authenticated', roles: [TITECH_ROLES.PLATFORM_ADMIN, TITECH_ROLES.TENANT_ADMIN, 'PROGRAMME_ADMIN', 'PROGRAMME_OFFICER', 'PROGRAMME_REVIEWER', 'PROGRAMME_ACTIVATION_AUTHORITY', 'PROGRAMME_AUDITOR'], platformDiscovery: { category: 'Government & Community Development Programmes', description: 'Discover PDM and Emyooga programme workspaces, scope and current capability status. Operational programme records, review and funding-request actions remain disabled until the backend capability and applicable authority controls are enabled.', accessLabel: 'Authenticated · discovery available · operational actions require backend permissions and capability approval' } },
  { id: 'groups', label: 'Groups', to: '/groups', icon: 'Users', access: 'authenticated', discovery: { discoveryType: 'service', category: 'Community finance', description: 'Manage institution-scoped groups and membership. Financial actions remain subject to tenant permissions and the canonical ledger.', accessLabel: 'Authenticated workspace', requiresAuthentication: true } },
  { id: 'createGroup', label: 'Create Group', to: '/create-group', icon: 'UserPlus', access: 'authenticated', roles: [TITECH_ROLES.PLATFORM_ADMIN, TITECH_ROLES.TENANT_ADMIN] },
  { id: 'meetings', label: 'Meetings', to: '/meetings', icon: 'CalendarDays', access: 'authenticated' },
  { id: 'chat', label: 'TITechChat', to: '/chat', icon: 'MessageCircle', access: 'authenticated', featureFlag: 'VITE_TITECH_CHAT_ENABLED', featureFlagDefault: true, platformDiscovery: { category: 'Communication and collaboration', description: 'Secure authenticated one-to-one messaging within the verified tenant. Server-authoritative availability and conversation membership are checked; group conversations and private attachments remain disabled until their separate governance and security gates pass.', accessLabel: 'Authenticated · tenant and conversation membership required' } },
  { id: 'inclusiveOnboarding', label: 'Inclusive onboarding', to: '/inclusive-onboarding', icon: 'ShieldCheck', access: 'authenticated', discovery: { discoveryType: 'service', category: 'Inclusion, insurance and protection', description: 'Institution-led onboarding for refugee and host-community participants through legitimate partners. Authorized insurers and approved intermediaries can use institution-scoped licence review, explicit participant consent, enrolment, premium-evidence and claims-reference workflows; underwriting and coverage decisions remain with the authorized insurer.', accessLabel: 'Authenticated · partner-governed · insurer approval required', requiresAuthentication: true } },
  { id: 'mindCare', label: 'MindCare', to: '/mindcare', icon: 'HeartPulse', access: 'public', discovery: { discoveryType: 'service', category: 'Community mental wellness', description: 'Discover TITech MindCare’s planned adult wellness and partner-led support pathways for refugee and host communities. This is informational only; clinical care, appointments, crisis response and telehealth are not yet enabled.', accessLabel: 'Public information · services not yet operational', requiresAuthentication: false } },
  { id: 'retirementSupport', label: 'TITech PensionConnect', to: '/retirement-support', icon: 'ShieldCheck', access: 'authenticated', discovery: { discoveryType: 'service', category: 'Institutional services', description: 'Retirement-support case coordination and contribution review. Scheme determinations, insurance, regulated lending and benefit decisions remain with authorized providers.', accessLabel: 'Authenticated · partner-dependent', requiresAuthentication: true } },
  { id: 'educationSupport', label: 'Education support', to: '/education-support', icon: 'GraduationCap', access: 'public', discovery: { discoveryType: 'service', category: 'Education support', description: 'Discover partner-approved education support campaigns. Campaign information does not imply payment collection, custody, receipts or disbursement.', accessLabel: 'Public campaign directory', requiresAuthentication: false } },
  { id: 'eduFinance', label: 'EduFinance', to: '/edufinance', icon: 'GraduationCap', access: 'public', discovery: { discoveryType: 'product', category: 'Education finance', description: 'Coordinate verified school-fee information and guardian applications with authorized lending partners. An application is not a credit approval or disbursement.', accessLabel: 'Public product information', requiresAuthentication: false } },
  { id: 'agriculture', label: 'Agriculture', to: '/agriculture', icon: 'Sprout', access: 'public', discovery: { discoveryType: 'product', category: 'Agriculture', description: 'Institutional workspace for agriculture programmes and operational evidence. Settlement and financial finality are never inferred from reported activity.', accessLabel: 'Authenticated workspace', requiresAuthentication: true } },
  { id: 'ubuntuFloat', label: 'UbuntuFloat', to: '/ubuntu-float', icon: 'Network', access: 'public', discovery: { discoveryType: 'product', category: 'Liquidity infrastructure', description: 'Partner-governed agent-network capability status. Provider balances, advances and live transfers remain gated and are not inferred from interface state.', accessLabel: 'Authenticated · capability-gated', requiresAuthentication: true } },
  { id: 'partnerSupport', label: 'Partner Support', to: '/partner-support', icon: 'LifeBuoy', access: 'public', discovery: { discoveryType: 'service', category: 'Institutional partnerships', description: 'Authorized partner case management, technical issue reporting and contextual onboarding, subject to institutional and account permissions.', accessLabel: 'Authenticated · partner roles', requiresAuthentication: true } },
  { id: 'donations', label: 'Donations', to: '/donations', icon: 'HeartHandshake', access: 'public', discovery: { discoveryType: 'service', category: 'Community giving', description: 'Explore approved community campaigns and non-binding commitments. Campaign discovery does not imply collection, custody, receipts or disbursement.', accessLabel: 'Public campaign directory', requiresAuthentication: false } },
  { id: 'faithGivingManage', label: 'Giving administration', to: '/faith-community-giving/manage', icon: 'ShieldCheck', access: 'authenticated', roles: [TITECH_ROLES.PLATFORM_ADMIN, TITECH_ROLES.TENANT_ADMIN, 'FAITH_GIVING_ADMIN', 'FAITH_GIVING_REVIEWER', 'COMPLIANCE_OFFICER', 'AUDITOR'] },
  { id: 'platformAdministration', label: 'Administration Centre', to: '/admin', icon: 'ShieldCheck', access: 'authenticated', roles: [TITECH_ROLES.PLATFORM_ADMIN], platformDiscovery: { category: 'Platform governance', description: 'Open the current Platform Admin dashboard and its connected administration functions. Resource-management coverage is documented separately and is not implied to be complete by this route.', accessLabel: 'Platform Admin only' } },
]);

/**
 * Public catalogue data is derived from the canonical navigation registry.
 * It describes discoverability and access paths only, never permission or
 * operational readiness. Backend authorization remains authoritative.
 */
export const PUBLIC_PRODUCT_DISCOVERY = Object.freeze(
  NAVIGATION_REGISTRY
    .filter((item) => item.discovery)
    .map((item) => Object.freeze({ ...item, ...item.discovery })),
);


/**
 * Resolve a presentation/discovery flag without granting server authority.
 * An explicit `false` hides an entry; otherwise each item uses its declared
 * safe default. Items without a default remain disabled when unset,
 * preserving the existing fail-closed behavior for other feature flags.
 */
export function isNavigationFeatureEnabled(item, environment = import.meta.env ?? {}) {
  if (!item?.featureFlag) return true;
  const configured = environment?.[item.featureFlag];
  if (configured === 'true') return true;
  if (configured === 'false') return false;
  return item.featureFlagDefault === true;
}

export function getNavigationItems(isAuthenticated = false, roles = []) {
  return NAVIGATION_REGISTRY.filter((item) => {
    const accessAllowed = item.access === 'public' || (item.access === 'authenticated' && isAuthenticated);
    const roleAllowed = !item.roles || hasTitechRole(roles, item.roles);
    const featureAllowed = isNavigationFeatureEnabled(item);
    return accessAllowed && roleAllowed && featureAllowed;
  });
}
