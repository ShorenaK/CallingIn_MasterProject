# Quality review (full): Render deployment preparation

Date: 2026-11-30. Branch `sprint-05-ai-coach`, base `0f16a90`, including all 15
uncommitted files. Read-only review: nothing was edited, installed, staged,
committed, pushed, or deployed. No `.env` file was opened and no credentials
were printed.

**Verdict:** No code blockers. Ready for a first controlled deployment only if
the acceptance gates in section 4 are treated as pass/fail gates.

## 1. Blockers

None in code. Two hosting assumptions could stop acceptance and cannot be tested
locally.

**B1. `TRUST_PROXY_HOPS=1` probably will not identify the visitor on Render
(unverified; treat as likely).**

- Render's own pages, as read in search results and not independently tested,
  say traffic passes through Cloudflare and Render load balancers, that Render
  appends to a caller-supplied `X-Forwarded-For`, and that `CF-Connecting-IP` is
  recommended for the real client IP.
- With one trusted hop, Express uses the last `X-Forwarded-For` entry. On Render
  that is probably an edge or load-balancer address, not the visitor.
- Spoofing probably does not work: the probe confirmed an attacker-set earlier
  entry is ignored.
- The risk is the opposite: many visitors may share one rate-limit bucket.
  Registration allows 5 per 15 minutes (`backend/src/registration-rate-limit.js:13`);
  login allows 100 per 15 minutes per IP (`backend/src/login-rate-limit.js:32`).
  A shared bucket could make registration fail for the whole demo.
- Guide step 3 (`doc/sprint-05/render-deployment.md:108-112`) spends the 5-request
  allowance. If the bucket is shared, it locks out everyone for 15 minutes.
- The guide warns about this (`render-deployment.md:99-102`) and says to stop,
  but does not name a header to try instead. `CF-Connecting-IP` is what Render's
  guidance points to; applicability to this service is unverified.

**B2. Node 26.0.0 on Render is unverified.**

- Render's docs say `.nvmrc` is honored, behind `NODE_VERSION` and
  `.node-version`. They list a default of 24.22.1 for services created on or
  after 2026-10-21. Availability of 26.0.0 was not confirmed.
- The repo pins `>=26 <27`. If Render cannot supply it, build or runtime may
  fail or differ from what was tested.
- The guide relies on `.nvmrc` (`render-deployment.md:44`). Setting
  `NODE_VERSION=26.0.0` explicitly would take precedence.

## 2. Measured results

| Check                                          | Result                                                                                                                                 |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                                 | Passed                                                                                                                                 |
| `npm run format:check`                         | Passed                                                                                                                                 |
| `npm run typecheck`                            | Passed                                                                                                                                 |
| `npm run test:coverage`                        | 330 of 330 passed, 0 failed or skipped. 100% lines, 98.04% branches, 100% functions. `hosting.js`, `app.js`, `lifecycle.js` each 100%. |
| Frontend build to a fresh scratchpad directory | Passed (`index-DAG57LOV.js`, 272 kB)                                                                                                   |
| Full Playwright suite                          | 122 of 122 passed, including axe                                                                                                       |
| `npm audit` (root, frontend, backend)          | NOT COMPLETED: network approval not given                                                                                              |
| `git status` after checks                      | Identical to before                                                                                                                    |
| Tracked `frontend/dist` hash                   | Unchanged                                                                                                                              |
| Playwright outputs                             | Regenerated gitignored `playwright-report/` and `test-results/`                                                                        |

A scratch probe loaded the repo's `createApp` and `readHostingConfiguration`
against the real scratch build on loopback, with no database:

- `/` returns 200 with `no-cache`; `/api/health` returns 200.
- `/api`, `/api/` and `/api/unknown` return JSON 404 for GET and POST.
- `/assets`, `/assets/missing.js`, `/login`, `/favicon.ico`, `/.git/config` and
  `/%00` return 404.
- Eight path-traversal variants (plain, encoded `..`, encoded slashes) return 404.
- POST to a real asset returns 404; HEAD `/` returns 200.
- With trust 1: a single `X-Forwarded-For` value is used as `req.ip`; a
  multi-entry list yields the last entry; a spoofed earlier entry is ignored.
- `/API/health` returns 200 (Express routing is case-insensitive; harmless).
- The built `index.html` and `frontend/src` use only root-relative `/assets` and
  `/api` paths, with no hardcoded hosts or ports.

## 3. Code-review judgments

These are readings of the code, not Render tests.

1. **Startup and binding.** Hosting configuration is read before the database
   connects (`backend/src/lifecycle.js:130-131`). Production binds `0.0.0.0`
   (`backend/src/hosting.js:27`) on `PORT`, defaulting to 3001
   (`lifecycle.js:128`). Local development stays on `127.0.0.1`. A missing build
   or bad hop value fails with a safe message (`backend/src/server.js:3-5`).
2. **Static serving.** Only the build directory is served. `index.html` is sent
   with `no-cache` (`hosting.js:68-73`). Dotfiles are denied and unknown paths
   get no SPA fallback (`hosting.js:61-67`).
3. **API routing.** It is mounted after the real routes, so it cannot shadow
   them (`backend/src/app.js:116`).
4. **Secure cookies.** `secure` is on only in production
   (`backend/src/session.js:42`) and depends on Express recognizing HTTPS via
   trust proxy 1. If `TRUST_PROXY_HOPS` is forgotten in production, no cookie is
   issued and login fails with no clear message. That fails closed and is tested
   (`backend/test/session.test.js:136-167`).
5. **Trust setting.** Only 0 or 1 is accepted. `true`, `2`, `-1`, empty and
   `loopback` are rejected (`hosting.js:17-19`, tested at
   `backend/test/hosting.test.js:109-116`). Not spoofable via earlier entries
   with one hop; fully spoofable if the app port were reachable directly,
   bypassing the proxy (unverified on Render).
6. **Local development.** `trust proxy` defaults to false; the Vite `/api`
   proxy is unchanged.
7. **Tests.** The new tests exercise real behavior including negative paths; no
   hollow assertions were found.

## 4. Unverified hosting assumptions

Each is a pass/fail gate for the first deployment:

- The real `X-Forwarded-For` chain and which entry is the visitor (B1).
- That Render sends `X-Forwarded-Proto: https`, so cookies get `Secure`.
- That Render's port is reachable only through its proxy.
- That Render's secret generator exists in the dashboard
  (`render-deployment.md:57`).
- That the displayed outbound IP ranges can be allow-listed in Atlas as described.
- That Node 26.0.0 is available (B2).
- Free-tier 15-minute sleep and cold-start time.

## 5. Optional improvements

1. Stale comment: `backend/src/login-rate-limit.js:23-24` still says "Keep proxy
   trust disabled until deployment topology is known."
2. Guide step 3 (`render-deployment.md:108-112`) is incomplete: curl without
   `Origin: <APP_ORIGIN>` and `Content-Type: application/json` gets 403 or 415
   before the limiter (`app.js:67-68`) and never counts. Add the headers and an
   example body.
3. Guide wording (`render-deployment.md:92-97`): state that on Render the last
   entry is probably an edge address, and name `CF-Connecting-IP` as the
   fallback to investigate.
4. Warn at startup when `NODE_ENV=production` and `TRUST_PROXY_HOPS=0`.
5. Startup log prints `http://0.0.0.0:<port>` (`lifecycle.js:167-168`); cosmetic.
6. Hashed assets are served with `max-age=0` (the 898 kB logo revalidates on
   every load); `X-Powered-By` is not disabled; no security headers or
   compression.
7. Test gap: `/api` 404 and static-serving order are tested only without
   authentication. No test covers the authenticated production composition.
8. Playwright runs against the Vite dev server in e2e mode
   (`playwright.config.js:16-18`), so its 122 passes validate the interface only,
   not Express hosting.

## 6. Checks not completed

- All three `npm audit` runs (network approval pending).
- A repo-wide search for other stale hosting statements in Markdown (the search
  errored on a shell glob and was not rerun).
- Anything on live Render, Atlas, or real browser cookies.

## 7. Proposed fixes (none applied)

1. Set `NODE_VERSION=26.0.0` explicitly in the Render settings in the guide (B2).
2. Add a "limiter is shared" branch to the guide with `CF-Connecting-IP` as the
   candidate, and make step 3 safer, since it can lock out a shared bucket (B1).
3. Fix the stale comment at `login-rate-limit.js:23-24`.
4. Complete step 3's curl instructions with `Origin` and `Content-Type`.
5. Add the production warning for `TRUST_PROXY_HOPS=0` (optional).
6. Add a test for the authenticated production composition (optional).
7. Cache headers, `X-Powered-By`, and security headers (optional, later).

## Sources

- [Render: setting your Node.js version](https://render.com/docs/node-version)
- [Render: how Render handles DDoS attacks](https://render.com/articles/how-render-handles-ddos-attacks)
- [Render community: accessing client IPs in a Node/Express app](https://community.render.com/t/accessing-client-ips-in-a-node-express-app/36282)
- [Render: host PocketBase on Render](https://render.com/articles/host-pocketbase-on-render)
