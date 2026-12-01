# Sprint 5 — AI Coach progress

**Created:** November 3, 2026 (America/New_York)

**Branch:** `sprint-05-ai-coach`

**Starting point:** main at `0017bbf`, the approved Sprint 4 merge.

**Status:** Backend foundation and invitation Coach controls implemented November 4. Real OpenAI integration and deployment remain unimplemented. Normal startup
returns Coach unavailable; successful suggestions in tests are mocked.

## Current summary — November 4

Superseded in part by the backend implementation entry below; earlier planning
statements describe their own checkpoint.

Latest submitted source is `8614173` (frontend) following `b136587` (backend).
Both were committed/pushed; earlier local-only statements are historical. Claude's
independent review and the approved local fix work are recorded at the end.

- Sprint 4 implementation, review fixes, and merge are complete. Recorded final
  checks: 267 simulated backend and 92 mocked Chromium tests, plus static checks
  and scratch build; earlier live report: 101 assertions.
- AI Coach design and provider comparison are documented. Shorena selected
  OpenAI as the provider direction; model/configuration and implementation still
  need approval. No AI implementation or paid calls have occurred.
- Focused carry-over: human keyboard-only testing in Sprint 5, separately designed
  30-day invitation retry, and deployment/login-policy/dependency-override review.
  See the [plan](sprint-5.md) and [central deferred list](../deferred-tasks.md).
- The meeting agenda now includes deployment requirements, Spring 2027 enrollment
  and daytime meetings, a project-based business-agent proposal, and both HBS links.
- Latest submitted Sprint 5 checkpoint is `d996d33`, matching the local origin
  tracking reference when this cleanup began. Current documentation edits remain
  uncommitted; no fetch, test suite, or hosted check was run for this cleanup.

The dated entries below preserve their original checkpoints. Their earlier
“uncommitted,” “no provider selected,” and “questions not yet supplied” statements
are historical and superseded by this summary. Shorena requested removal of
repeated old checklists from active planning. Older report limitations remain
recorded, not silently converted into passing results. This documentation request
authorizes neither runtime changes nor Git submission.

## November 3 — Branch, documentation, and meeting preparation

Shorena asked to create Sprint 5 with its Markdown records, schedule the meeting
for next Tuesday, and transfer all Meeting 4 questions to Meeting 5. On November 3,
next Tuesday is **November 10, 2026**.

The Desktop checkout was clean on retained Sprint 4 at `61184fc`. Main was
`0017bbf`, matching the local origin/main ref from the just-completed push. The
requested branch was created from main and the Desktop checkout switched to it.
No old sprint branch was deleted and no worktree was created or removed.

Documents prepared:

- [Folder index](README.md).
- [Sprint plan and checklist](sprint-5.md), including the explicit unfinished
  live/manual verification inherited from the merged work.
- This progress record.
- [Command guide](commands_sprint-05.md), based on the current package scripts.
- [Meeting 5 — November 10](../meetings/meeting-5_2026-11-10.md), with an updated
  agenda and all five Meeting 4 question sections preserved verbatim.
- The earlier November 3 Meeting 5 draft is retained with a rescheduling note;
  historical references are not broken and no advisor responses are invented.

## Verified starting behavior and evidence

The merged application includes accounts, invitations, private conversations,
message history/replies, and owner-saved Social Battery with private partner
visibility. AI suggestions/refinement are not implemented yet. The planned
technology remains the actual React/Vite, Express, native MongoDB driver, and
JavaScript/checkJs stack; no provider, SDK, model, or AI schema was selected.

Immediately before the merge, the final runtime source passed **267 backend
tests** (simulated storage; 100% lines/functions, 98.35% branches), **92 Chromium
tests** (mocked APIs with axe), lint, type checks, and scratch build. Claude's
reviews covered `589032c` and follow-up fixes at `a4bc652`; small polish followed
in `61184fc`. These are historical checkpoints, not suites rerun for setup.
The earlier independent live record reports 101 assertions and identifies its
limits. Human checks, restart/database/backup evidence, and selected boundaries
remain open in the new checklist.

Parent Quality runs passed before merging. Main merge `0017bbf` was pushed; its
new Quality run was in progress when last checked. No hosted success is inferred
from the merge or branch creation.

## Verification performed for this setup

- Inspected current Git/branches/worktrees, sprint plan, existing command scripts,
  previous progress records, and meeting questions.
- Checked Markdown formatting, local links, the Tuesday date, preservation of
  all five original question sections, and the documentation-only edit scope.
- No application tests, package installations, private environment reads, live
  API/database checks, AI-provider calls, or audits were performed for setup.

## Next approved-step workflow

Read the plan/checklist, inspect current source, then explain the first AI Coach
backend design using WHAT, WHY, HOW, WHERE, IMPACT, and RECOMMENDATION. Obtain
Shorena's approval before implementation. Keep explanations practical and work
one step at a time. Additional meeting questions can be added when supplied.

This branch is local and has not been pushed. These documents are uncommitted;
setup is not a Git submission or final implementation approval. The curated
memory still describes its earlier snapshot: inspect this record and current Git
when restoring. No new Save Session or full transcript archive was requested here.

## November 4 — Design proposal and low-cost testing discussion

This dated entry supersedes the earlier setup's local/unpushed status. At the
start of this documentation update, Desktop was clean on `sprint-05-ai-coach` at
`4aebeab`, matching its local origin tracking reference. No new fetch was run.
Setup was submitted as `8c37a03`; the separately approved design-only Git flow
committed and pushed `4aebeab` with the normal formatting hook passing.

Shorena approved creating the [AI Coach design proposal](ai-coach-design.md),
then asked questions about provider-specific behavior, controlled test doubles,
using her personal ChatGPT subscription, when to claim credits, Render hosting,
and Amazon alternatives. Her stated priority is minimal spending for class and
testing. She then explicitly requested recording this discussion in Markdown.

The design now explains:

- Prepared provider responses let backend tests rehearse success, delays, and
  failures without paid AI calls; they do not evaluate real model quality.
- The proposed sequence from design approval through local mocked tests,
  credit checks, approved live calls, deployment, review, and closeout.
- Her exact personal ChatGPT plan remains unknown. Check eligibility now and
  claim eligible API credits near the first real test, considering expiry.
  No subscription upgrade, credit purchase, or activation is recommended now.
- OpenAI and Amazon Bedrock are candidates, not selections. Current official
  credit/pricing documentation was consulted during the questions; account
  eligibility and actual balances were not inspected.
- One free Render service serving React and Express is a demo proposal, with
  deployment preparation covering routing, Node/build/start, HTTPS origin,
  proxy/secure cookies, secrets, Atlas access, budgets, and deployed verification.
  Free hosting and AI usage are separate; cold starts and usage limits apply.

Only Markdown records were updated for this request: the design, this progress
file, and a dated handoff pointer in Sprint 4 progress on the active Sprint 5
branch. No completed sprint branch was checked out or altered. No application
code, package, schema, account setting, deployment, or private `.env` was changed.
No provider calls, installations, application test suites, credit applications,
or hosted Quality checks were performed. Documentation formatting, local links,
and whitespace were checked; this is not runtime verification.

Provider/model/SDK, dollar budget, final UI/API design, quota persistence, and
deployment remain undecided and require their explained approvals. Shorena plans
to supply professor questions next; none were invented. These follow-up edits
remain local/uncommitted until a separately authorized Git submission. No curated
memory save or full transcript archive was requested.

## November 4 — Approved first backend implementation

Shorena reported having ChatGPT Pro, chose OpenAI as the provider direction, and
approved the explained backend-only foundation with local test doubles. Credit
eligibility/balance has not been verified or activated. This approval excludes
real API calls, packages, UI integration, database migrations, and deployment.

Implemented `POST /api/ai-coach/suggestions`, protected by the existing exact
origin/JSON, session, and freshly verified account guards. Input accepts only
`action` (`draft`/`refine`), `tone` (`natural`/`warm`/`direct`), and visible text
within 5,000 trimmed UTF-16 units; the separate 16 KB JSON limit still applies.
Provider output must be plain visible text within that same text limit.

The optional app-factory provider function receives only validated writing input
and an AbortSignal. Normal startup supplies no provider and returns 503 rather
than a pretend suggestion. Controlled test doubles exercise the success path.
No private account data, history, database access, or credential is passed to the
provider boundary. The endpoint never stores or sends an invitation.

Development guards allow five attempts/account/minute, including invalid and
failed handler attempts, and one active generation per account per app instance.
The default deadline is 20 seconds. Timeout/disconnection aborts the signal,
clears timers/listeners, releases the account slot, and ignores late results.
Provider cooperation is still required to stop its underlying work. These
process-local controls reset on restart and are not a durable daily cost budget.
Daily quotas and real-provider byte/token limits remain for the live integration.

Malformed provider output returns 502; controlled refusal 422; timeout 504;
missing/unavailable provider or arbitrary failure 503. Public errors are fixed
application text. Unexpected errors log an allowlisted generic operation without
inspecting provider errors or logging prompt/output. Responses are no-store.

Changed source: `backend/src/app.js`, `safe-logging.js`, new `ai-coach.js`,
`ai-coach-policy.js`, and `ai-coach-provider.js`. Added
`backend/test/ai-coach.test.js`. No frontend or database schema changed.

Verification actually performed:

- Whole-project lint and frontend/backend type checks passed.
- Initial 13 targeted tests passed after allowing local loopback ports. The
  first sandboxed attempt failed with listen EPERM, not application assertions.
- Full backend coverage suite after cancellation/late-result tests: **282 passed,
  zero failures/skips**, including **15 Coach tests**. Simulated storage and
  controlled provider doubles; **100% lines/functions, 98.47% branches** overall.
- Changed-file formatting and whitespace checks passed. No browser suite or
  frontend build rerun for this backend-only step; no frontend behavior changed.

No OpenAI request, private `.env` read, installation, network audit, database
connection, credit activation, deployment, Git submission, or Claude review was
performed. Existing uncommitted deferred/Sprint 4 checklist edits were preserved.
Implementation and documentation remain local for review. Next: review this
foundation, then separately approve frontend work or the real OpenAI adapter and
its budget/privacy/configuration details. No full transcript archive was created.

## November 4 — Approved frontend Coach controls

Shorena explicitly approved the proposed frontend implementation and local mocked
browser testing. The checkout began clean at `b136587`, matching its local origin
tracking reference. The backend foundation and checklist changes had been
separately committed/pushed; earlier uncommitted statements are historical.

Added an optional Coach section after recipient lookup. Draft from my intent
and Refine my message use Natural/Warm/Direct tone choices and explicit Generate
suggestion. The API client sends only action, text, and tone. It validates returned
text and renders it in a separate editable textarea, never HTML. The original
invitation remains unchanged until Use suggestion. Sending is a separate action.

Original-message edits made since generation require replacement confirmation.
The previous message can be restored; restoration also confirms before replacing
later edits. Empty/invisible/overlong suggestions remain editable but cannot be
applied. Keep original dismisses the suggestion and focuses Your message.
Choose Use suggestion or Keep original before requesting another suggestion,
so generation cannot overwrite a written suggestion. Successful invitation send
clears the Coach draft along with the existing invitation draft.

All writing stays in page memory. Cancellation, recipient changes, unmount, and
opening a conversation abort/invalidate generation; late results cannot apply.
Changing person confirms discarding Coach writing and retains the original
invitation message. Cancel also confirms when only Coach text is written.
Generation has a separate busy state: Your message remains editable, sending is
blocked, repeat generation is guarded, and Cancel generation remains available.
An old non-expiry Coach error clears when changing recipients. Session expiry
keeps written text copyable and requires explicit Sign in again; no automatic
redirect occurs from a Coach error. Reload and explicit sign-out can still lose
page-memory drafts; no browser-storage persistence was added.

Native labels/selects, visible focus, live status, and guarded aria-disabled
generation controls support keyboard use. Apply/restore/Keep original focus Your
message; Cancel generation focuses Generate suggestion. Current copy states that
OpenAI live generation is not yet connected, rather than implying mocked results
are real AI. The backend remains unchanged and normally returns 503.

Files: new `frontend/src/coach/{api.js,useCoach.js,Coach.jsx,coach.css}`;
invitation component/hook integration; new `frontend/e2e/ai-coach.spec.js`;
frontend README and Sprint 5 records. A small submission helper keeps existing
send behavior within the project's function-size rule. No lint rule was weakened.

Verification performed:

- Initial new tests exposed inaccurate exact-label locators after controlled
  textarea updates; corrected to accessible textbox-role locators. That run was
  stopped after two locator failures; it is not counted as passing evidence.
- A subsequent targeted run passed 31 Coach/existing-composer tests.
- Full combined mocked Chromium checkpoint passed **108 tests** (92 existing
  plus 16 Coach), with axe scans. Later small feedback cleanup and its additional
  regression passed a separate final targeted run: **33 tests** (17 Coach and
  16 existing composer). Do not call this a 109-test combined pass.
- Whole-project lint and frontend/backend types passed after the final source
  cleanup. Scratch Vite build passed in
  `/private/tmp/callingin-sprint05-ui-build.xWXZmv`; tracked dist was preserved.
- Narrow 390px viewport showed no horizontal overflow, axe scans passed, and the
  synthetic Coach screenshot was visually inspected. This is not an actual phone,
  Safari/VoiceOver check, or the pending human keyboard-only walkthrough.

No backend suite rerun for this frontend-only work; the previous 282-test result
remains separate evidence. No provider call, credential read, installation,
network audit, database change, deployment, Claude review, or Git submission was
performed. Changes remain local pending review. Next: independently review the
controls or separately approve the real OpenAI adapter, privacy disclosure,
model/configuration, credits, and durable budget controls before live testing.

## November 4 — Approved Claude review fixes

Read Claude's [independent review of `8614173`](quality-review-2026-11-04-8614173.md).
Claude recorded 282 backend tests and **109 mocked Chromium tests in one run**,
plus lint/types/formatting/scratch build. These are Claude's measured checkpoint,
separate from the earlier 108 combined / 33 focused implementation results.
The supplied report was untracked when this fix step began and is preserved
unchanged. It does not independently review the subsequent fixes.

Read-only public GitHub API inspection confirmed [Quality run 41863511358](https://github.com/ShorenaK/CallingIn_MasterProject/actions/runs/41863511358)
failed at Browser and accessibility tests. Lint/format/types/backend/build and
Chromium installation passed; audits were skipped. Existing gh credentials returned
401; anonymous metadata succeeded but log download returned 403. The exact hosted
test error was therefore not confirmed. The macOS-only screenshot path is a
source-supported portability problem, not an observed log diagnosis.

Shorena approved the recommended focused fixes. Implemented:

1. Screenshot output uses Playwright's `test.info().outputPath`, removing the
   hard-coded `/private/tmp` dependency from the permanent browser test.
2. Cancel generation remains rendered and focusable, guarded with aria-disabled
   when idle; a late success or error no longer removes the focused control.
3. Repeated Use suggestion preserves the first pre-Coach text. Restore original
   message restores that baseline; confirmation still protects subsequent edits.
4. Backend checks response/socket disconnection before dispatch and again at
   the queued dispatch boundary. A test disconnects during held account lookup
   and confirms no provider call. No real provider was used.
5. Expired lookup recovery renders only the retained invitation message, without
   active Coach controls. Normal Coach-request 401 retains its copyable writing.
6. Unavailable and rate-limit messages differ. Shared ApiError now optionally
   carries validated Retry-After delta-seconds (positive integer, at most 86,400);
   other callers retain their existing error behavior. Arbitrary/date header text
   is not displayed. This is guidance, not a client-side quota bypass or timer.
7. Change person → Keep writing returns focus to Change person; ordinary Cancel
   confirmation still returns focus to Cancel.
8. Backend Coach validation reuses `validInvitationMessage`; frontend uses the
   existing invitation `MESSAGE_MAX`, avoiding independently hard-coded limits.
9. Added current submission/review notes; historical dated records are retained.

Added regressions for held-response focus on success/error, two applies/direct
restore, confirmation opener focus, lookup expiry, safe retry headers, and opening
a conversation while generating. The last test confirms late results are ignored
while invitation/intent text remains when returning.

Verification actually run for this fix step:

- Targeted backend: **16 passed**; full backend coverage: **283 passed**, zero
  failures/skips, **100% lines/functions, 98.33% branches**. Simulated storage and
  provider doubles; new guard branches change the percentage, not the pass count.
- Targeted mocked Chromium: **41 passed** (25 Coach and 16 existing composer).
- Final full combined mocked Chromium suite: **117 passed** in one run (92
  existing and 25 Coach), including axe scans. This is actual local evidence for
  the fixes; Linux hosted Quality has not yet been rerun on them.
- Lint, frontend/backend types, whole-repository formatting passed. Scratch build
  passed at `/private/tmp/callingin-sprint05-review-build.HyFkhT`; tracked dist
  was preserved. Local Markdown links and whitespace checks passed.

No OpenAI call, package installation, private environment read, live database
check, audit, deployment, or Git submission is included. No colors were changed;
Shorena's word “cotorl” was queried to distinguish controls from colors.
These source/docs fixes remain local on top of `8614173`, pending review and a
separate Git flow. A new hosted Quality result will need verification after push;
local Mac success alone does not certify Linux CI. Durable budgets, provider
byte/token bounds, account credit verification, and live integration remain pending.

## November 4 — Approved 30-day decline timing foundation

Shorena asked to start the wait at decline time and explicitly approved the
explained backend calculation/tests step. Current source was `c726f4a`, matching
the local origin tracking reference. The preceding approved Git flow pushed the
Coach fixes; [hosted Quality 41873406810](https://github.com/ShorenaK/CallingIn_MasterProject/actions/runs/41873406810)
completed successfully, including browser/accessibility and all three audits.
That hosted result predates this timing work and was not rechecked here.
The existing uncommitted deferred-task update was preserved without editing it.

Added `backend/src/invitation-cooldown.js` with `declineRetryAt` and
`hasDeclineCooldownElapsed`. For a declined invitation, the existing `respondedAt`
is its server-recorded final decline time. The proposed next-eligible instant is
that time plus 30 × 24 hours. It does not start at invitation creation or an
earlier Maybe Later response. The exact deadline qualifies; one millisecond
before does not. Calendar months and DST do not shorten or extend elapsed days.

Pending/Maybe Later/accepted records, missing or invalid decline dates, date
overflow, and invalid clocks fail closed. Functions do not mutate stored dates.
The clock can be supplied by deterministic tests; future enforcement must use
server time, not browser input. An elapsed cooldown is only a timing result,
not permission to insert another invitation or a statement about current pair state.

Added eight unit tests in `backend/test/invitation-cooldown.test.js` and one
HTTP/storage-double regression in `invitation-response.test.js`: repeating a
decline a day later must leave respondedAt and the calculated deadline unchanged,
with only the original write. Existing response logic already preserves terminal
timestamps, so it required no production change.

The helper is deliberately not wired into invitation creation, API serialization,
or UI. The permanent unique pair index still blocks all repeat invitations,
including after 30 days. No live schema/index migration, resend endpoint/button,
eligible-date promise, cleanup, or database access is part of this step.

Verification: eight timing unit tests, whole-project lint, and frontend/backend
types passed. Full backend coverage/regressions: **292 passed**, zero failures,
skips, or cancellations (283 prior tests plus nine new). Coverage: **100%
lines/functions, 98.36% branches** overall; the new cooldown module reports 100%
lines/branches/functions. These use simulated storage, not a live database.
Changed-file formatting, local Markdown links, and whitespace checks passed.
No browser suite/build rerun for this isolated backend helper; no frontend changed.
No packages, private environment reads, external calls, Git submission, or merge.

Next requires a separate explained approval: design the history-preserving,
concurrency-safe replacement for permanent pair blocking and a reviewed migration
plan. Only after enforcement works should the API/UI offer a reliable resend date.

## November 4 — Approved resend implementation and migration preparation

After the timing review, Shorena clarified that the UI should say “30 days after
decline,” without a calculated date/countdown. She then explicitly approved the
explained code, UI, tests, and migration preparation, excluding live database
changes. Source started at `8cdfddd`; the timing review report was untracked and
has been preserved without rewriting its findings. Earlier “design next” notes
are historical; this is the approved continuation.

Implemented the [resend design and operator migration guide](invitation-resend.md):

- Default-off `INVITATION_RESEND_ENABLED` preserves the legacy permanent policy.
  Invalid settings fail startup. Enabled startup verifies migrated storage, never
  automatically drops indexes or backfills a live database.
- `invitationPairs` tracks one current invitation per canonical unordered pair.
  Native transactions read current state, enforce the server's decline cooldown,
  update the pair pointer, and insert a new invitation atomically. Snapshot reads
  and majority writes are requested; no nontransactional fallback is permitted.
- Either participant can initiate the next invitation after the exact deadline.
  Pending/Maybe Later/accepted current states still block repeats. All old records
  and existing conversation references remain intact. Missing/corrupt pair state
  or decline dates fail closed, and repeated old responses cannot redirect a pair.
- Gated list/response metadata advertises the simple policy only on the current
  valid decline. Superseded historical declines do not keep offering a new resend.
  Pair queries are batched for the authorized list page and internal keys are not
  serialized. Existing pagination and counterpart privacy rules remain.
- Sender cards display the agreed message only when the server policy is active.
  Cooldown/active-pair conflict codes explain rejected sends while retaining text.
  The original Find person/compose/Send flow creates the new invitation; no
  automatic resend or new date/countdown UI was added.
- Prepared a read-only migration planner and explicit operator apply script.
  It checks transaction-capable topology and legacy data, requires exact target,
  stopped-writer and backup acknowledgments, backfills/validates pair pointers,
  creates a nonunique history index, and removes the old unique index last.
  No invitation/message/account records are deleted. Conflicting data stops
  migration; partial pre-index-removal backfills can resume after review.

An acknowledgment is not proof of a backup or stopped writers. The procedure
requires independent review, actual backup/maintenance evidence, separately
approved live access, and a real transaction/index test before activation.
No migration script or `.env` was executed/read. No database, configuration,
provider, or network state was changed. This work remains local/uncommitted.

Verification checkpoints:

- Initial 43 focused backend tests passed; later full checkpoint: 314 passed.
- Final backend suite after the enabled API/history regression: **315 passed**,
  zero failures/skips; **99.93% lines, 100% functions, 97.83% branches**.
  Tests use local HTTP and simulated transactions/storage, not real MongoDB.
- Targeted mocked Chromium: **21 passed** (five new resend and 16 composer tests).
  Full combined mocked Chromium suite: **122 passed** in one run (117 existing
  and five new). These are mocked APIs, not live database timing tests.
- Final whole-project lint, frontend/backend types, repository formatting,
  local Markdown links and whitespace checks passed. Scratch Vite build passed
  at `/private/tmp/callingin-resend-build.UvRn9R`; tracked dist was unchanged.

The source/tests span invitation creation, storage/rollout, listing/response
serialization, lifecycle configuration, frontend API error handling and sender
cards. Migration and transaction behavior require focused Claude review and
separate live verification; passing doubles do not certify them. No full
transcript export, Git submission, branch change, merge, or deployment occurred.

## November 4 — Approved resend review follow-up

Read [Claude's review of `930f044`](quality-review-2026-11-04-930f044.md).
It independently records 315 backend passes, five mocked resend browser passes,
and static/build checks; it did not run the full browser suite, audits, or live
database checks. `930f044` is committed/pushed, superseding the preceding entry's
local/uncommitted handoff state. The review report was untracked when this step
began and is preserved unchanged.

Checked official MongoDB documentation because B1 was explicitly an unverified
assumption. [The manual permits basic and unique indexes with the same key pattern](https://www.mongodb.com/docs/manual/core/index-unique/#basic-and-unique-indexes-with-duplicate-key-patterns).
The claimed universal index blocker is therefore not accepted as established.
Retained the existing index design and did not teach the double a contrary rule.
This was documentation research, not a live database/version/index check. Actual
server compatibility and index behavior still require the approved rehearsal.

Shorena approved the remaining focused fixes:

- M1: disabled startup checks for the pair collection or migration history index
  and refuses to start before recreating permanent uniqueness, even before any
  resend. Partial-migration markers also block legacy writers. Updated rollback
  and recovery documentation; old application versions must remain stopped.
- L1: optional pair notice lookup failure no longer turns a saved decline into 503. The API returns the saved decision without a notice, logs a safe category,
  and a later idempotent retry can recover metadata without changing decline time.
- L3: added a mid-migration data-change regression. A changed invitation set
  between plan and recheck stops before creating or dropping any index.
- L2: added this current submission note. No historical review verdict was edited.

Added startup-marker helper and preparation-level tests, saved-decline/retry
coverage, and the data-change test. Updated existing legacy storage/cookie
fixtures to supply metadata reads required by the guard. An initial targeted run
found five incomplete fixture failures (`listIndexes` absent); those fixtures
were corrected, and the next focused run passed all **38 tests** before the
additional preparation-level regression. Full results are recorded on completion.

Final backend coverage run: **319 passed**, zero failures/skips/cancellations;
**100% lines/functions, 97.97% branches** overall. Whole-repository formatting,
local Markdown links and whitespace checks also passed. These results use
simulated storage, not live MongoDB.

Lint and frontend/backend types passed. No frontend production code changed;
the previous 122-browser result remains historical, not a fresh run for these
backend-only fixes. No installation, private environment read, live database
access, migration, activation, audit, network service check, Git submission,
or merge was performed. Live rehearsal remains a separate approval step after
focused review of these fixes.

## November 12 — Focused review and next database check

[Claude's review of `1974bf9`](quality-review-2026-11-12-1974bf9.md) confirms
that the earlier fixes look correct within simulated-storage testing. It records
319 passing backend tests and a successful scratch build. Real database behavior
still needs testing.

Updated the resend guide with two short instructions: record the MongoDB version
and test both indexes during a disposable rehearsal; if migration stops after
pair storage exists, keep writers stopped and follow the recovery steps because
legacy startup is blocked. A different history index would need review if the
rehearsal rejects the current design.

The report's statement that automated accessibility checks are absent is
incorrect: the existing Playwright suite includes axe scans. The independent
report is preserved. Optional extra tests and test-helper cleanup remain deferred.
No migration, activation, or live database check was performed for this update.

## November 12 — AI connection postponed to avoid costs

Shorena decided to leave the OpenAI connection for later to avoid API costs.
The app needs this connection to offer real AI-written invitation examples,
conversation starters, and message improvements. We will choose the final model,
write its instructions, set privacy and spending limits, and test real answers
when we return to this step. OpenAI is still our planned provider.

The Coach screen and backend code are built. Tests use sample answers instead
of calling OpenAI. The running app cannot give real AI answers yet and shows
that the service is unavailable. If we show sample answers in a demo, we must
explain that they are samples. The real AI feature is still unfinished.

We are also leaving deployment for later. The remaining work is to test the
30-day resend database update before turning it on, check the app using only
the keyboard, finish the notes and evaluation, prepare the local demo and paper,
and complete the final review before an approved merge.

This update changed only these notes. No new tests were run.

## November 30 — Accessibility tooling decision and remaining cleanup

Shorena approved keeping the current ESLint 10 setup and continuing with the
existing `@axe-core/playwright` accessibility scans and manual accessibility
testing. Revisit `eslint-plugin-jsx-a11y` when a released version officially
supports ESLint 10; do not force an unsupported installation or downgrade the
working lint setup for closeout. The current upstream package declares ESLint
support through version 9. See the
[official package information](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/main/package.json).

Axe checks rendered pages; the deferred plugin would check JSX source. Neither
replaces human keyboard and other manual accessibility checks. Those manual
checks remain pending; this decision does not establish accessibility conformance.

Documentation and file cleanup remain pending for final closeout. Review the
candidate files and explain proposed changes before making edits or removing
anything; preserve historical records and local work. This entry records the
decision only, with no dependency, configuration, or application changes and no
new tests run.

## November 30 — User-reported Chrome manual walkthrough

Shorena performed this walkthrough in Chrome on her computer and reported the
results in conversation. Codex supplied instructions but did not independently
observe or execute these checks. Browser version, operating system, exact window
width, and individual test times were not recorded. Shorena reported that her
`callingin-dev` Atlas cluster was active; its configuration was not inspected.
No credentials or private account details are recorded here.

| Check                      | Reported result                                                                                                                                                                                                                |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Keyboard sign-in and focus | Sign-in worked using the keyboard; Tab moved between controls and the selected control was visible.                                                                                                                            |
| Social Battery             | Keyboard selection, Save Status, confirmation, and retaining the saved status after page reload worked.                                                                                                                        |
| Invitation draft           | Keep writing retained the text and returned focus to the message; Discard cleared the draft.                                                                                                                                   |
| Conversation draft         | Back to invitations showed a discard confirmation; Keep writing retained the reply and returned focus. Discard reply and go back returned to the invitation view; reopening the conversation showed the unsent reply was gone. |
| Messaging                  | A message containing “test” was sent and seen by the other test account; a reply from that account appeared in the first account.                                                                                              |
| Coach unavailable state    | Generate suggestion displayed “AI Coach is unavailable. Your writing is kept; you can write and send your own invitation.” The entered text remained. Real AI is not connected; no generated suggestion was tested.            |
| 200% browser zoom          | The lower buttons were initially below the visible area; tabbing scrolled them into view and made them reachable. This is a limited reachability check, not a complete zoom/layout assessment.                                 |
| Narrow browser window      | Shorena reported readable text and reachable buttons without sideways scrolling. This was a computer browser window, not an actual phone.                                                                                      |
| Keyboard sign-out          | Sign-out returned to the signed-out screen.                                                                                                                                                                                    |
| Sign-in error recovery     | One incorrect-password attempt showed a clear error; the password field remained reachable by keyboard for correction.                                                                                                         |

These are reported passes for the paths above, not a full accessibility or
security certification. Screen-reader/VoiceOver, Safari, and actual-phone checks
remain unverified. This walkthrough did not test live AI generation, the deferred
resend feature or its migration, database restart/backup behavior, or every
previously documented live verification gap. The exact use of Refresh messages
for each received message was not separately recorded.

Only this progress entry was added for the approved recording step. No automated
checks were rerun, application code changed, files removed, or Git submissions
performed. Documentation cleanup and final closeout remain pending.

## November 30 — Approved Render deployment preparation

Shorena changed the earlier local-only direction and requested preparation of the
code for Render. This step prepares one service for the frontend and API; it does
not create a Render service, publish it, merge Sprint 5, or authorize new Git
submissions. Starting checkpoint: `0f16a90` on `sprint-05-ai-coach`, clean before
this work. The earlier README, ebook, covers, and application images had already
been committed and pushed at that checkpoint.

### Changes

- Added `backend/src/hosting.js` to validate explicit proxy settings and the
  production frontend build. Development keeps loopback binding; production
  listens on `0.0.0.0` using the assigned port.
- Express serves a fresh `frontend/build` in production. Existing API routes
  take precedence; unknown API paths return JSON 404. Unknown pages and assets
  do not fall back to the app, and dotfiles are not served.
- Proxy trust remains off by default. An explicit setting permits only one
  immediate hop; blanket trust and arbitrary larger values are rejected. Secure
  cookies follow Express's configured trust without weakening the existing
  session or origin/JSON protections. Extracted the existing authentication
  configuration validation to keep the app factory within the lint size limit.
- Added hosting, production-startup, secure-cookie, forwarded-identity, and
  rate-limit-isolation regressions using temporary servers and simulated storage.
- Updated the public environment example, generated-output exclusions, README
  deployment status, and the [Render guide](render-deployment.md). No packages
  were added or installed. The old tracked dist files remain unchanged.

### Verification Run During This Step

- **330 backend tests passed**, zero failures/skips; coverage **100% lines and
  functions, 98.04% branches**. The new hosting module measured 100% across all
  three categories. Storage is simulated, not live Atlas.
- **122 mocked Chromium tests passed in one run**, including the existing axe
  scans. No frontend coverage percentage is claimed.
- Lint, frontend/backend type checks, repository formatting, and whitespace
  checks passed. Changed-document local links were checked.
- Scratch Vite build passed at `/private/tmp/callingin-render-build.S3n2uU`.
  A temporary Express server served its real HTML, JS and CSS assets, health
  response, API 404, and private-path rejection successfully. This smoke check
  used no database, real login, private configuration, or AI service.

The first focused test attempt could not listen on localhost under the sandbox
and reported EPERM failures. After local-server execution was allowed, all 34
tests in that initial focused set passed. Lint initially found the expanded app
factory one line over the existing limit; extracting its authentication validation
resolved it without changing the lint rules. Later added regressions are included
in the final 330-test result.

### Still Required for Hosted Acceptance

Render creation, private environment settings, the chosen Atlas database and
network access, hosted login/cookie checks, actual proxy/client-IP isolation, and
the end-to-end hosted journey remain unverified. Render has multiple ingress
layers: one-hop trust may identify an intermediary and group visitors under one
rate limit. The guide requires checking this and stopping for focused review if
it occurs, rather than blindly increasing trust. Local header simulations do not
prove the real ingress behavior. Process-local rate limits remain a documented
single-instance demonstration limitation.

AI stays disconnected, resend defaults off, and no migration or live database
check ran. No private `.env` was read, credential printed, network dependency
audit run, service created, or Git submission performed. Focused independent
review and explicit Git approval remain before publishing the prepared code.
