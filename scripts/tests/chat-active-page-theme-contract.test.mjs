import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const pagePath = new URL('../../frontend/src/pages/TITechChat.jsx', import.meta.url);
const stylePath = new URL('../../frontend/src/pages/TITechChat.css', import.meta.url);

const [page, styles] = await Promise.all([
  readFile(pagePath, 'utf8'),
  readFile(stylePath, 'utf8'),
]);

test('all active TITechChat render states enter the official theme token scope', () => {
  const scopedRootCount = (page.match(/'titech-chat-page'/g) ?? []).length;
  assert.equal(scopedRootCount, 3, 'checking, unavailable and ready render branches must share the page theme scope');
  assert.match(styles, /\.titech-chat-page\s*\{[\s\S]*?--chat-primary:\s*var\(--titech-brand-electric-blue\)/);
});

test('active master/detail selectors are styled and use semantic theme variables', () => {
  const classNames = [...new Set(page.match(/titech-chat__[a-z0-9-]+/g) ?? [])];
  assert.ok(classNames.length >= 20, 'expected the active page BEM contract to be present');
  const missing = classNames.filter((name) => !styles.includes(`.${name}`));
  assert.deepEqual(missing, [], `active JSX classes without CSS selectors: ${missing.join(', ')}`);
  assert.match(styles, /\.titech-chat__workspace\s*\{[\s\S]*?grid-template-columns:/);
  assert.match(styles, /\.titech-chat__sidebar--hidden\s*,\s*\.titech-chat__detail--hidden\s*\{\s*display:\s*none/);
  assert.match(styles, /:root\[data-titech-brand="official"\]\[data-theme="dark"\]/);
  assert.match(styles, /var\(--chat-(?:surface|text|border|primary)[a-z-]*\)/);
});

test('the active chat shell collapses to a single-pane mobile workspace', () => {
  assert.match(styles, /@media\s*\(max-width:\s*680px\)[\s\S]*?\.titech-chat__workspace\s*\{\s*display:\s*block/);
  assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(styles, /:focus-visible/);
});
