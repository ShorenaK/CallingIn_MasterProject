# CallingIn on Render

This guide prepares one Render Web Service for the React website and Express
API. MongoDB Atlas continues storing accounts, sessions, invitations, and messages.
AI remains disconnected. Invitation resending stays disabled; no migration is
part of deployment. Preparation and local tests are not proof of a live deployment.

## Before Creating the Service

- Review the deployment changes and obtain approval for their commit and push.
  Use the reviewed Sprint 5 branch; deploying it does not require merging main.
- Keep the existing local app and database records. Do not delete or recreate
  collections, weaken validators, or run the resend migration.
- Prefer a dedicated demonstration database and a database user limited to that
  database. Startup prepares validators and indexes, so its permissions must
  support the documented setup. If using an existing database, explicitly choose
  it with awareness that the public app can write to it through normal features.
- Use dedicated demonstration accounts. Do not put passwords or connection strings
  in the README, chat, screenshots, or repository.

## Render Service Settings

Choose **New → Web Service** and select the CallingIn GitHub repository.

| Setting           | Value                                                                         |
| ----------------- | ----------------------------------------------------------------------------- |
| Runtime           | Node                                                                          |
| Branch            | The reviewed `sprint-05-ai-coach` commit, until a separate merge is approved. |
| Root Directory    | Leave empty; commands run at the repository root.                             |
| Instance Type     | Free, for the academic demonstration.                                         |
| Start Command     | `npm --prefix backend start`                                                  |
| Health Check Path | `/api/health`                                                                 |
| Auto-Deploy       | Disable automatic deployment while preparing and reviewing changes.           |

**Build Command:**

```bash
npm --prefix frontend ci --include=dev && npm --prefix backend ci --omit=dev && npm --prefix frontend run build -- --outDir build --emptyOutDir
```

The frontend's build tools are needed even with `NODE_ENV=production`, hence
`--include=dev`. The build creates `frontend/build`, an ignored directory used by
production startup. It does not use or update the older tracked `frontend/dist`.
Render reads the root `.nvmrc` for Node 26.0.0; remove any conflicting service-level
Node version override rather than silently using Render's default version.

## Private Environment Settings

Enter these in Render's Environment settings. Do not upload the local `.env`.

| Setting                   | Value                                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------------------- |
| NODE_ENV                  | `production`                                                                                       |
| APP_ORIGIN                | The exact assigned HTTPS URL, such as `https://your-service.onrender.com`, with no trailing slash. |
| MONGODB_URI               | Private Atlas URI for the selected database user.                                                  |
| MONGODB_DB_NAME           | The explicitly selected demonstration database.                                                    |
| SESSION_SECRET            | A new private random signing secret, at least 32 bytes; use Render's secret generator.             |
| TRUST_PROXY_HOPS          | `1`, subject to the ingress verification below.                                                    |
| INVITATION_RESEND_ENABLED | `false`                                                                                            |

Let Render supply `PORT`. Production binds to `0.0.0.0` on that port, while local
development remains on `127.0.0.1`. Leave `FRONTEND_BUILD_DIR` unset on Render;
the normal production directory is `frontend/build`.

The service URL must be known before setting `APP_ORIGIN`. If the dashboard only
assigns the URL after creation, an initial missing-origin startup will fail
closed; set the exact URL, save, and redeploy. Do not substitute a wildcard or
remove origin protection to make the first start succeed.

In Atlas, allow the service's displayed outbound IP ranges in the network access
list. Use those ranges rather than opening database access to every address.
Existing local access rules can remain for local development. Choose the database
and review any access changes before making them.

## What the Code Does

- Validates proxy configuration and the presence of a frontend build before
  opening a database connection. Missing builds fail startup with a safe message.
- Serves only the generated frontend directory, not the repository, ebook, or
  private backend files. The root page requests revalidation instead of caching
  the HTML indefinitely. Missing assets and unknown pages return 404.
- Keeps `/api` routes separate. An unknown API request returns JSON 404, not the
  website's HTML.
- Uses the existing MongoDB-backed sessions with HttpOnly, SameSite=Lax cookies.
  Production cookies remain Secure. Express must recognize HTTPS through the
  reviewed ingress for sign-in cookies to be issued.
- Keeps the exact-origin and JSON write protections, existing limits, and
  participant checks. No CORS relaxation or automatic proxy discovery is added.

## Proxy and Public Acceptance Checks

`TRUST_PROXY_HOPS=1` trusts the immediate ingress hop. It does **not** trust every
address in a caller-supplied `X-Forwarded-For` chain. The code only permits `0`
(direct/local) or `1`; it rejects blanket `true` and arbitrary larger values.
The production endpoint must be reached through the reviewed Render ingress,
which must supply the original HTTPS protocol and a trustworthy forwarded chain.
Do not reuse this setting for a different hosting topology without review.

Render documents multiple edge/proxy layers. A one-hop configuration may identify
an ingress address instead of an individual visitor, grouping visitors under the
same rate limit. Local simulated-header tests cannot establish Render's real
header behavior. Before accepting the hosted demonstration:

1. Open the assigned HTTPS URL and verify the current interface and `/api/health`.
2. Sign in using a demonstration account. In browser developer tools, confirm the
   session cookie has Secure, HttpOnly, and SameSite=Lax. Reload, then sign out;
   confirm the prior session no longer authorizes account access.
3. Check client isolation with controlled invalid registration requests, which
   do not create accounts: five requests from one test network should return 400
   and the sixth 429. Changing an attacker-controlled earlier forwarded entry must
   not bypass that limit. A second independent network should retain its own
   allowance. This intentionally uses the first network's 15-minute allowance.
4. If visitors share a limiter unexpectedly or forwarded headers can bypass it,
   stop acceptance testing and review the actual ingress/header chain. Do not
   increase the hop count or enable blanket trust as an unverified workaround.
5. Using two isolated test accounts, verify invitation acceptance, conversation
   access, messages in both directions, and saved Social Battery status. Check
   that a third account cannot access their room.
6. Confirm the Coach unavailable message keeps written text and that the resend
   feature remains off. Record actual results separately from local test results.

The process-local limits reset on service restart and are not shared across
multiple instances. The existing login policy also permits temporary email
lockout and shares an IP allowance among people on one network. These are
documented demonstration limitations, not a production-scale abuse-control design.

## Free Service Limits and Recovery

Render's Free service sleeps after 15 minutes without inbound traffic; waking
can take about a minute. Monthly usage limits apply, and local filesystem changes
do not persist. Data and sessions use Atlas, not Render's local filesystem.
Keep one backend instance for the current process-local limit design.

Check startup logs for safe error categories. A missing frontend build, database
access problem, origin mismatch, or session configuration error must be corrected
in the relevant setting; do not disable guards. An unsupported existing database
validator or resend migration marker needs its own reviewed recovery action.

To roll back, redeploy the last reviewed compatible commit. Do not roll back
across an activated resend migration; none is authorized here. A rollback or
restart does not delete Atlas records. Keep the local demonstration available
until hosted acceptance is complete.

## References

- [Render web services and port binding](https://render.com/docs/web-services)
- [Render Node version selection](https://render.com/docs/node-version)
- [Render free service limitations](https://render.com/docs/free)
- [Render edge protection and proxy layers](https://render.com/articles/how-render-handles-ddos-attacks)
- [Express proxy trust](https://expressjs.com/en/guide/behind-proxies/)
- [Rate limiting behind proxies](https://express-rate-limit.mintlify.app/guides/troubleshooting-proxy-issues)
