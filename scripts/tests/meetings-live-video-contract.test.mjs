import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Meetings page provides an embedded, short-lived conference surface', async () => {
  const meetings = await read('../../frontend/src/pages/meetings/Meetings.jsx');
  assert.match(meetings, /<iframe/);
  assert.match(meetings, /allow="autoplay; camera; microphone; fullscreen; display-capture"/);
  assert.match(meetings, /referrerPolicy="no-referrer"/);
  assert.match(meetings, /setConferenceOpen\(true\)/);
  assert.match(meetings, /closeConference/);
  assert.match(meetings, /joinUrl/);
  assert.doesNotMatch(meetings, /DAILY_API_KEY|DAILY_DOMAIN/);
});

test('conference catalog uses consistent localized action keys', async () => {
  for (const locale of ['en', 'sw', 'fr', 'ar']) {
    const catalog = JSON.parse(await read(`../../frontend/src/i18n/locales/${locale}/meetings.json`));
    for (const key of ['videoConfigured', 'rejoinVideo', 'leaveVideo', 'openVideoWindow', 'liveConference', 'conferenceNotice']) {
      assert.equal(typeof catalog[key], 'string');
      assert.ok(catalog[key].trim().length > 0);
    }
  }
});
