import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp } from '../src/app.js';
import { readHostingConfiguration } from '../src/hosting.js';
import { startTestServer } from '../test-support/server.js';

async function frontend(t) {
  const directory = await mkdtemp(join(tmpdir(), 'callingin-hosting-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await mkdir(join(directory, 'assets'));
  await writeFile(
    join(directory, 'index.html'),
    '<!doctype html><title>CallingIn fixture</title>',
  );
  await writeFile(
    join(directory, 'assets', 'app.js'),
    'window.callinginFixture = true;',
  );
  await writeFile(join(directory, '.env'), 'PUBLIC_TEST_FIXTURE_NOT_A_SECRET');
  return directory;
}

test('local hosting ignores a forwarded identity and does not expose frontend files', async (t) => {
  const hosting = readHostingConfiguration({});
  assert.equal(hosting.host, '127.0.0.1');
  const app = createApp(undefined, undefined, undefined, hosting);
  app.get('/connection', (req, res) =>
    res.json({ ip: req.ip, secure: req.secure }),
  );
  const url = await startTestServer(t, app);
  const connection = await fetch(`${url}/connection`, {
    headers: { 'X-Forwarded-For': '192.0.2.20', 'X-Forwarded-Proto': 'https' },
  });
  const body = await connection.json();
  assert.match(body.ip, /127\.0\.0\.1/);
  assert.equal(body.secure, false);
  assert.equal((await fetch(`${url}/`)).status, 404);
});

test('production serves the built website and assets while keeping API responses separate', async (t) => {
  const directory = await frontend(t);
  const hosting = readHostingConfiguration({
    NODE_ENV: 'production',
    FRONTEND_BUILD_DIR: directory,
    TRUST_PROXY_HOPS: '1',
  });
  assert.equal(hosting.host, '0.0.0.0');
  const app = createApp(undefined, undefined, undefined, hosting);
  const url = await startTestServer(t, app);
  const page = await fetch(`${url}/`);
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type'), /text\/html/);
  assert.equal(page.headers.get('cache-control'), 'no-cache');
  assert.match(await page.text(), /CallingIn fixture/);
  const asset = await fetch(`${url}/assets/app.js`);
  assert.equal(asset.status, 200);
  assert.match(await asset.text(), /callinginFixture/);
  assert.equal(asset.headers.get('set-cookie'), null);
  const health = await fetch(`${url}/api/health`);
  assert.deepEqual(await health.json(), { status: 'ok' });
  const missing = await fetch(`${url}/api/unknown`);
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), { error: 'API route not found.' });
});

test('static hosting does not expose dotfiles, source, missing assets, or unknown pages', async (t) => {
  const directory = await frontend(t);
  const app = createApp(undefined, undefined, undefined, {
    frontendDirectory: directory,
  });
  const url = await startTestServer(t, app);
  for (const path of [
    '/.env',
    '/backend/src/server.js',
    '/assets/missing.js',
    '/unknown',
  ]) {
    const response = await fetch(`${url}${path}`);
    assert.equal(response.status, 404, path);
    assert.doesNotMatch(
      await response.text(),
      /CallingIn fixture|PUBLIC_TEST_FIXTURE/,
    );
  }
  assert.equal((await fetch(`${url}/`, { method: 'POST' })).status, 404);
});

test('one-hop proxy trust uses the nearest forwarded address rather than attacker-supplied earlier entries', async (t) => {
  const app = createApp(undefined, undefined, undefined, { trustProxyHops: 1 });
  app.get('/connection', (req, res) =>
    res.json({ ip: req.ip, secure: req.secure }),
  );
  const url = await startTestServer(t, app);
  const response = await fetch(`${url}/connection`, {
    headers: {
      'X-Forwarded-For': '192.0.2.99, 198.51.100.20',
      'X-Forwarded-Proto': 'https',
    },
  });
  assert.deepEqual(await response.json(), {
    ip: '198.51.100.20',
    secure: true,
  });
});

test('hosting rejects blanket and invalid proxy trust instead of silently broadening it', () => {
  for (const value of ['true', '2', '-1', '', 'loopback']) {
    assert.throws(
      () => readHostingConfiguration({ TRUST_PROXY_HOPS: value }),
      /TRUST_PROXY_HOPS/,
    );
  }
});

test('proxy IP limits separate clients and do not reset when an earlier forwarded entry changes', async (t) => {
  const app = createApp(undefined, undefined, undefined, { trustProxyHops: 1 });
  const url = await startTestServer(t, app);
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const response = await fetch(`${url}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-For': `192.0.2.${attempt + 1}, 198.51.100.20`,
      },
      body: '{}',
    });
    assert.equal(response.status, attempt < 5 ? 400 : 429);
  }
  const other = await fetch(`${url}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Forwarded-For': '198.51.100.21',
    },
    body: '{}',
  });
  assert.equal(other.status, 400);
});

test('production fails safely for missing, relative, or empty build paths', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'callingin-missing-build-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const path of [directory, 'relative/build', '']) {
    assert.throws(
      () =>
        readHostingConfiguration({
          NODE_ENV: 'production',
          FRONTEND_BUILD_DIR: path,
        }),
      {
        message:
          'Frontend build is missing. Build frontend/build before production startup.',
      },
    );
  }
  await mkdir(join(directory, 'index.html'));
  assert.throws(
    () =>
      readHostingConfiguration({
        NODE_ENV: 'production',
        FRONTEND_BUILD_DIR: directory,
      }),
    /Frontend build is missing/,
  );
});
