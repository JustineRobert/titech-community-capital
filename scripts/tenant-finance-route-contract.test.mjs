import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relativePath) => readFile(path.join(root, relativePath), 'utf8');

test('Finance root and Billing Operations are registered beneath the existing protected route tree', async () => {
  const source = await read('frontend/src/routes/AppRoutes.jsx');
  assert.match(source, /FINANCE:\s*'\/finance'/);
  assert.match(source, /<Route\s+path=\{ROUTES\.FINANCE\}\s+element=\{<Outlet\s*\/>\}\s*>[\s\S]*?<Route\s+index\s+element=\{<FinanceOverviewPage\s*\/>\}\s*\/>[\s\S]*?<Route\s+path="billing-operations"\s+element=\{<BillingDashboardPage\s*\/>\}\s*\/>/);
  assert.match(source, /BillingRoleRoute allowedRoles=\{\[TITECH_ROLES\.PLATFORM_ADMIN, TITECH_ROLES\.FINANCE_OFFICER, TITECH_ROLES\.FINANCE_AUDITOR\]\}/);
  assert.match(source, /path=\{ROUTES\.FINANCE\}/);
});

test('Tenant gateway and invitation join are authenticated and reuse the canonical redemption endpoint', async () => {
  const routes = await read('frontend/src/routes/AppRoutes.jsx');
  const joinPage = await read('frontend/src/pages/TenantJoinPage.jsx');
  const gatewayPage = await read('frontend/src/pages/TenantGatewayPage.jsx');
  assert.match(routes, /<Route\s+element=\{\s*<ProtectedRoute\s*\/>\s*\}\s*>[\s\S]*?<Route\s+path=\{ROUTES\.TENANT\}\s+element=\{<TenantGatewayPage\s*\/>\}\s*\/>/);
  assert.match(routes, /<Route\s+path=\{ROUTES\.TENANT_JOIN\}\s+element=\{<TenantJoinPage\s*\/>\}\s*\/>/);
  assert.match(joinPage, /api\.post\('\/auth\/tenant-invitations\/redeem',\s*\{\s*code:\s*normalizedCode\s*\}\)/);
  assert.match(joinPage, /window\.location\.replace\('\/tenant'\)/);
  assert.match(gatewayPage, /const \{ user, tenantId \} = useAuth\(\)/);
  assert.doesNotMatch(gatewayPage, /switchTenant|setTenantId|(?:^|[;,])\s*tenantId\s*=/);
});

test('Authenticated profile exposes tenant context from the server-loaded user only', async () => {
  const controller = await read('backend/controllers/authController.js');
  const authContext = await read('frontend/src/context/AuthContext.jsx');
  const meStart = controller.indexOf('async function me(req, res)');
  const meEnd = controller.indexOf('async function updateMe(req, res)', meStart);
  assert.ok(meStart >= 0 && meEnd > meStart, 'expected canonical /auth/me controller');
  const meHandler = controller.slice(meStart, meEnd);
  assert.match(meHandler, /tenantId:\s*user\.tenantId\s*\?\s*String\(user\.tenantId\)\s*:\s*null/);
  assert.match(authContext, /response\?\.data\?\.tenantId/);
  assert.doesNotMatch(meHandler, /req\.body|query\.tenantId|headers?\[['"]x-tenant/);
});

test('Invitation redemption retains hashed tokens, expiry, tenant derivation, atomic use and audit', async () => {
  const controller = await read('backend/controllers/authController.js');
  const model = await read('backend/models/TenantInvitation.js');
  const start = controller.indexOf('async function redeemTenantInvitation(req, res)');
  const end = controller.indexOf('\nasync function ', start + 1);
  assert.ok(start >= 0 && end > start, 'expected canonical invitation redemption handler');
  const redeem = controller.slice(start, end);
  assert.match(model, /codeHash/);
  assert.match(redeem, /codeHash:\s*hashToken\(code\)/);
  assert.match(redeem, /expiresAt:\s*\{\s*\$gt:\s*new Date\(\)\s*\}/);
  assert.match(redeem, /session\.withTransaction/);
  assert.match(redeem, /invitation\.tenantId/);
  assert.match(redeem, /TENANT\.MEMBERSHIP_JOINED_BY_INVITATION/);
  assert.doesNotMatch(redeem, /req\.body\.tenantId|req\.body\.role/);
});

test('Official product identity and theme tokens remain canonical across the shared dashboard shell', async () => {
  const brand = await read('frontend/src/branding/brand.js');
  const theme = await read('frontend/src/branding/official-theme.css');
  const shell = await read('frontend/src/layouts/AdminLayout.css');
  const finance = await read('frontend/src/pages/finance/FinanceOverviewPage.jsx');
  const tenant = await read('frontend/src/pages/TenantGatewayPage.jsx');
  assert.match(brand, /fullName:\s*'TITech Community Capital'/);
  assert.match(brand, /displayName:\s*'TITECH CAPITAL - SMC LTD'/);
  assert.match(brand, /tagline:\s*'Community Finance\. Stronger Together\.'/);
  for (const hex of ['#0030a0', '#0058d8', '#0066e8', '#00b8f8', '#008000', '#a8f000', '#f8d800', '#082b67', '#ffffff']) {
    assert.ok(theme.toLowerCase().includes(hex), `official theme is missing ${hex}`);
  }
  assert.match(theme, /data-theme="dark"/);
  assert.match(shell, /--sidebar-bg:\s*var\(--titech-color-surface\)/);
  assert.match(shell, /--sidebar-text-active:\s*var\(--titech-brand-electric-blue\)/);
  assert.match(finance, /TITECH_BRAND\.tagline|TITECH_BRAND\.fullName/);
  assert.match(tenant, /TITECH_BRAND\.tagline/);
});

test('Route metadata and navigation registry include the repaired destinations', async () => {
  const metadata = await read('frontend/src/routes/routeConfig.js');
  const navigation = await read('frontend/src/navigation/navigationRegistry.js');
  assert.match(metadata, /path:\s*'\/finance'/);
  assert.match(metadata, /path:\s*'\/finance\/billing-operations'/);
  assert.match(metadata, /path:\s*'\/tenant'/);
  assert.match(metadata, /path:\s*'\/tenant\/join'/);
  assert.match(metadata, /Symbol\.for\('react\.lazy'\)/);
  assert.match(navigation, /to:\s*'\/finance'/);
  assert.match(navigation, /to:\s*'\/tenant'/);
});
