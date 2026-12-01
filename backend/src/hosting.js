import express from 'express';
import { statSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @typedef {{trustProxyHops?: 0 | 1, frontendDirectory?: string}} HostingOptions */

/**
 * Local startup stays loopback-only. Production serves a freshly built frontend.
 * One trusted hop is an explicit deployment choice, never trust every sender's
 * forwarded chain. Verify the actual ingress topology before public acceptance.
 * @param {Record<string, string | undefined>} env
 * @returns {HostingOptions & {host: string}}
 */
export function readHostingConfiguration(env) {
  const hops = env.TRUST_PROXY_HOPS ?? '0';
  if (hops !== '0' && hops !== '1') {
    throw new Error('TRUST_PROXY_HOPS must be 0 or 1.');
  }
  const production = env.NODE_ENV === 'production';
  const frontendDirectory = production
    ? (env.FRONTEND_BUILD_DIR ??
      fileURLToPath(new URL('../../frontend/build/', import.meta.url)))
    : undefined;
  if (frontendDirectory !== undefined) verifyFrontend(frontendDirectory);
  return {
    host: production ? '0.0.0.0' : '127.0.0.1',
    trustProxyHops: hops === '1' ? 1 : 0,
    frontendDirectory,
  };
}

/** Fail startup rather than silently serving the obsolete tracked dist build.
 * @param {string} directory
 */
function verifyFrontend(directory) {
  try {
    if (
      isAbsolute(directory) &&
      statSync(join(directory, 'index.html')).isFile()
    )
      return;
  } catch {
    // Do not expose filesystem paths or native errors in startup logs.
  }
  throw new Error(
    'Frontend build is missing. Build frontend/build before production startup.',
  );
}

/** Mount after API routes so static files cannot replace an API response.
 * The app uses one page with in-page navigation; unknown paths are genuine 404s.
 * @param {import('express').Express} app
 * @param {string | undefined} directory
 */
export function serveFrontend(app, directory) {
  if (!directory) return;
  app.use('/api', (_request, response) => {
    response.status(404).json({ error: 'API route not found.' });
  });
  app.use(
    express.static(directory, {
      index: false,
      redirect: false,
      dotfiles: 'deny',
    }),
  );
  app.get('/', (_request, response) => {
    response.sendFile('index.html', {
      root: directory,
      headers: { 'Cache-Control': 'no-cache' },
    });
  });
}
