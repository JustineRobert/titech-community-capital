import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();

const surfaces = [
  {
    name: 'community dashboard',
    component: 'frontend/src/pages/Dashboard.jsx',
    stylesheet: 'frontend/src/pages/Dashboard.css',
    className: 'dashboard-eyebrow',
  },
  {
    name: 'platform administration dashboard',
    component: 'frontend/src/pages/admin/AdminDashboard.jsx',
    stylesheet: 'frontend/src/pages/admin/AdminDashboard.css',
    className: 'admin-eyebrow',
  },
  {
    name: 'groups directory',
    component: 'frontend/src/pages/GroupList.jsx',
    stylesheet: 'frontend/src/pages/GroupList.css',
    className: 'group-list-eyebrow',
  },
  {
    name: 'members directory',
    component: 'frontend/src/pages/Members.jsx',
    stylesheet: 'frontend/src/pages/Members.css',
    className: 'members-eyebrow',
  },
  {
    name: 'agriculture dashboard',
    component: 'frontend/src/pages/agriculture/AgricultureDashboard.jsx',
    stylesheet: 'frontend/src/pages/agriculture/AgricultureDashboard.css',
    className: 'agriculture-eyebrow',
  },
  {
    name: 'SACCO onboarding dashboard',
    component: 'frontend/src/pages/onboarding/OnboardingDashboard.jsx',
    stylesheet: 'frontend/src/pages/onboarding/OnboardingDashboard.css',
    className: 'onboarding-dashboard__identity',
  },
  {
    name: 'executive dashboard',
    component: 'frontend/src/pages/dashboard/ExecutiveDashboard.jsx',
    stylesheet: 'frontend/src/pages/dashboard/ExecutiveDashboard.css',
    className: 'executive-eyebrow',
  },
  {
    name: 'risk intelligence dashboard',
    component: 'frontend/src/pages/AdminRiskDashboard.jsx',
    stylesheet: 'frontend/src/pages/AdminRiskDashboard.css',
    className: 'risk-header-brand',
  },
  {
    name: 'system health dashboard',
    component: 'frontend/src/pages/dashboard/SystemHealth.jsx',
    stylesheet: 'frontend/src/pages/dashboard/SystemHealth.css',
    className: 'system-health-brand-lockup',
  },
  {
    name: 'enterprise admin dashboard',
    component: 'frontend/src/pages/dashboard/AdminDashboard.jsx',
    stylesheet: 'frontend/src/pages/dashboard/AdminDashboard.css',
    className: 'admin-dashboard-brand-lockup',
  },
];

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

test('core dashboard headers render the canonical organization, product and tagline', () => {
  for (const surface of surfaces) {
    const source = read(surface.component);
    assert.match(
      source,
      /import\s+(?:\{\s*TITECH_BRAND\s*\}|TITECH_BRAND)\s+from\s+['"][^'"]*branding\/brand['"]/,
      `${surface.name} must import the canonical brand contract`,
    );
    assert.match(
      source,
      /TITECH_BRAND\.organizationName\s*\}\s*·\s*\{\s*TITECH_BRAND\.fullName\s*\}\s*·\s*\{\s*TITECH_BRAND\.tagline/,
      `${surface.name} must render the legal entity, product and official tagline from the brand contract`,
    );
  }
});

test('core dashboard brand eyebrows wrap safely on narrow screens', () => {
  for (const surface of surfaces) {
    const css = read(surface.stylesheet);
    assert.ok(
      css.includes(`.${surface.className}`),
      `${surface.name} must have a scoped eyebrow style`,
    );
    assert.match(
      css,
      /overflow-wrap:\s*anywhere/,
      `${surface.name} must prevent the longer organization lockup from overflowing`,
    );
  }
});

test('the onboarding dashboard uses the centralized responsive light/dark dashboard theme', () => {
  const sharedTheme = read('frontend/src/branding/dashboard-theme.css');
  const onboardingStyles = read('frontend/src/pages/onboarding/OnboardingDashboard.css');
  assert.match(sharedTheme, /\.onboarding-dashboard/);
  assert.match(onboardingStyles, /var\(--titech-color-surface\)/);
  assert.match(onboardingStyles, /var\(--titech-color-background\)/);
  assert.match(onboardingStyles, /var\(--titech-official-electric-blue\)/);
  assert.match(onboardingStyles, /@media \(max-width:\s*720px\)/);
  assert.match(onboardingStyles, /prefers-reduced-motion/);
  assert.doesNotMatch(onboardingStyles, /#[0-9a-f]{3,8}\b/i, 'dashboard styling must use centralized theme tokens instead of hard-coded palette literals');
});

test('brand identity remains centralized in the official platform contract', () => {
  const brand = read('frontend/src/branding/brand.js');
  const profile = JSON.parse(read('branding/TITECH_ORGANIZATION_PROFILE.json'));

  assert.match(brand, /tagline:\s*'Community Finance\. Stronger Together\.'/);
  assert.equal(profile.productName, 'TITech Community Capital');
  assert.equal(profile.organizationDisplayName, 'TITECH CAPITAL - SMC LTD');
  assert.equal(profile.entityRegistrationNumber, '80049233029029');
  assert.equal(profile.officialContacts.email, 'titechcapital@gmail.com');
  assert.equal(profile.officialContacts.telephone, '+256782397907');
  assert.equal(profile.officialContacts.whatsapp, '+256772123546');
  assert.equal(profile.postalAddress, 'P.O. Box 601200');
});

test('inclusive participant and insurer workspace follows the official light/dark theme', () => {
  const sharedTheme = read('frontend/src/branding/dashboard-theme.css');
  const inclusiveStyles = read('frontend/src/pages/inclusive-onboarding/InclusiveOnboardingPage.css');
  assert.match(sharedTheme, /\.titech-inclusive-page/);
  assert.match(sharedTheme, /\.titech-inclusive-review-panel/);
  assert.match(sharedTheme, /\[data-theme=\"dark\"\]/);
  assert.match(inclusiveStyles, /var\(--titech-color-surface\)/);
  assert.match(inclusiveStyles, /var\(--titech-color-background\)/);
  assert.match(inclusiveStyles, /var\(--titech-state-danger\)/);
  assert.match(inclusiveStyles, /var\(--titech-state-success\)/);
  assert.match(inclusiveStyles, /var\(--titech-warning-surface\)/);
  assert.doesNotMatch(inclusiveStyles, /#[0-9a-f]{3,8}\b/i, 'inclusive workspace must not pin fixed light-mode colours');
});



test('all frontend dark-mode CSS follows the explicit TITech theme preference', () => {
  const sourceRoot = path.join(root, 'frontend/src');
  const cssFiles = [];
  const walk = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(fullPath);
      else if (entry.isFile() && entry.name.endsWith('.css')) cssFiles.push(fullPath);
    }
  };
  walk(sourceRoot);
  assert.ok(cssFiles.length >= 80, 'expected the current broad stylesheet coverage to be inspected');
  for (const file of cssFiles) {
    const content = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(content, /@media\s*\([^)]*prefers-color-scheme\s*:\s*dark/i, `${path.relative(root, file)} must not override the user's explicit TITech theme`);
  }
  const chatCss = read('frontend/src/pages/TITechChat.css');
  assert.match(chatCss, /:root\[data-titech-brand="official"\]\[data-theme="dark"\]\s+\.titech-chat-page/);
  assert.match(chatCss, /var\(--titech-(?:color-background|state-success|state-warning|state-danger)/);
});

test('TITechChat composer semantic color roles resolve through official theme tokens', () => {
  const composer = read('frontend/src/components/chat/composer.css');
  for (const [token, target] of [
    ['--titech-chat-primary', '--titech-official-electric-blue'],
    ['--titech-chat-primary-active', '--titech-official-deep-blue'],
    ['--titech-chat-success', '--titech-state-success'],
    ['--titech-chat-warning', '--titech-state-warning'],
    ['--titech-chat-danger', '--titech-state-danger'],
    ['--titech-chat-info', '--titech-state-info'],
    ['--titech-chat-border', '--titech-color-border'],
    ['--titech-chat-surface', '--titech-color-background'],
    ['--titech-chat-text', '--titech-color-text'],
  ]) {
    assert.match(composer, new RegExp(`${token}:\\s*var\\(${target}\\)`), `${token} must resolve through ${target}`);
  }
  assert.doesNotMatch(composer, /#[0-9a-f]{3,8}\b/i, 'Chat composer must not maintain a parallel fixed colour palette');
  assert.match(composer, /:root\[data-titech-brand="official"\]\[data-theme="dark"\][\s\S]*?--titech-chat-text:\s*var\(--titech-color-text\)/, 'explicit dark mode must use the dark theme text token');
  assert.match(composer, /:root\[data-titech-brand="official"\]\[data-theme="dark"\][\s\S]*?--titech-chat-surface:\s*var\(--titech-color-surface\)/, 'explicit dark mode must use the dark theme surface token');
});
