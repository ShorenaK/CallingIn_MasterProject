# Quality review: sprint-05-ai-coach, 2026-11-30, scope: full

Read-only review. No files were changed by the review. The uncommitted
`doc/sprint-05/sprint-05-progress.md` change was preserved. The build went to a
scratch directory. No `.env` file or live database was accessed.

Scope decisions: no public deployment; real OpenAI integration postponed; the
30-day resend feature stays disabled and deferred; manual testing follows this
review.

## Summary

| Check                         | Result        | Key detail                                                         |
| ----------------------------- | ------------- | ------------------------------------------------------------------ |
| lint                          | PASS          | No errors or warnings printed; exit code not captured              |
| format:check                  | PASS          | "All matched files use Prettier code style!"                       |
| typecheck                     | PASS          | Frontend and backend `tsc` printed nothing; exit code not captured |
| tests + coverage              | PASS          | 319 tests, 319 pass, 0 fail, 0 skipped                             |
| build (scratch dir)           | PASS          | 54 modules; JS 272 kB (83 kB gzip); built in 306 ms                |
| `npm audit` (root)            | NOT COMPLETED | Needs network; approval not given                                  |
| `npm --prefix frontend audit` | NOT COMPLETED | Same                                                               |
| `npm --prefix backend audit`  | NOT COMPLETED | Same                                                               |

- Shared-config changes: none in the working tree.
- Files created or changed by checks: none.
- Not run: Playwright/axe (`npm run test:e2e`). The specs exist and CI runs
  them, but they were not executed in this review.

## Measured

- Backend coverage: 100% lines and 100% functions in every file; 97.97%
  branches overall.
- Files below 100% branch coverage: `conversation-access.js` 90.00%,
  `ai-coach-provider.js` 92.31%, `recipient-lookup.js` 93.33%,
  `invitation-listing.js` 93.75%, `invitation-pagination.js` 93.55%,
  `invitation-pair-storage.js` 94.44%, `invitation-resend-migration.js` 94.74%,
  `conversation-opening.js` 96.43%, `invitation-response.js` 96.43%,
  `message-pagination.js` 96.55%, `invitation-creation.js` 96.97%,
  `invitation-storage.js` 96.97%, `authentication.js` 98.70%.
- The runner lists no uncovered lines (none exist) and does not list uncovered
  branches.
- Frontend coverage is not measured. Frontend tests are 12 Playwright specs
  (about 3,450 lines of e2e code); none ran in this review.

## Blockers

None found by the checks that ran. Caveats:

- The three audits are NOT COMPLETED, so dependency-vulnerability state is
  unknown.
- Manual testing is the remaining closeout gate.

## Judged (my reading, not tool output)

### Optional improvements

| #   | Severity | Where                                                     | Finding                                                                                                                                                                                                                                   | Why it matters                                                                                  | Proposed fix                                             |
| --- | -------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1   | Low      | `frontend/dist/` (tracked), `README.md:658-659`           | Tracked `dist` is the Oct 16 build; `src` last changed Nov 4. Its `index.html` references `index-DwchcDDA.js` (222 kB); today's build produced `index-DAG57LOV.js` (272 kB). Likely missing Coach and later work (bundle not decompiled). | If anything serves `dist` in the demo, it would show an old UI. README says cleanup is pending. | Untrack `dist` (`git rm --cached`) or rebuild if needed. |
| 2   | Low      | `README.md:385-396`                                       | Test summary omits AI Coach tests, resend tests, and the fact that resend is gated off.                                                                                                                                                   | Mild doc drift at closeout.                                                                     | Add one sentence on each.                                |
| 3   | Low      | backend `test:coverage` script                            | No enforced coverage threshold; branch coverage 97.97%.                                                                                                                                                                                   | A percentage shows executed code, not correctness. User decision.                               | Leave as is, or add a floor.                             |
| 4   | Low      | `backend/tsconfig.json`, `frontend/tsconfig.json` include | Typecheck covers `src` only; tests, `test-support`, e2e, `vite.config.js`, ESLint config are outside it.                                                                                                                                  | Type errors in tests go unnoticed.                                                              | Not worth doing before closeout.                         |
| 5   | Low      | `backend/src/ai-coach.js`, `ai-coach-provider.js`         | No provider wired, so the endpoint returns 503. Rate limit and in-flight set are in-memory, per process.                                                                                                                                  | Matches the "OpenAI postponed" scope. Demo sample answers must be labelled as samples.          | None.                                                    |

### Duplication, tests, documentation

Not every file was read line by line. Read: the Coach handler and provider,
app wiring, config files, the README quality section, and the CI workflow. No
new duplication needing action was found; no specific test was identified as
weak.

## Guardrail gaps (known list)

NEW / WORSENED: none.

UNCHANGED:

- No enforced coverage threshold.
- `frontend/dist` tracked despite being gitignored (and stale; see finding 1).
- Typecheck excludes tests, `test-support`, e2e, and configs.
- No duplication detector.
- No Dependabot, CodeQL, or secret scanning (`.github/` has only `workflows/`).
- No pre-push hook, CODEOWNERS, or PR template (`.husky/` has only `pre-commit`).
- No `jsx-a11y` lint plugin (README: deferred).

RESOLVED:

- Automated accessibility checks: `expectAccessible` (axe; WCAG 2 A/AA, 2.1
  A/AA, 2.2 AA; no exclusions) in `frontend/e2e/helpers.js`, called by 10 specs
  including `ai-coach.spec.js`. Not executed in this review.
- Frontend tests: Playwright specs exist.
- Rate limit on `/api/auth/register`: `backend/src/app.js:66`.
- Node-version declarations: `.nvmrc` is 26.0.0; all three `package.json`
  files say `>=26.0.0 <27`; consistent.

Other notes:

- CI (`.github/workflows/quality.yml`) runs lint, format, typecheck, coverage,
  build, e2e, and the three audits. Actions are pinned by commit SHA;
  permissions are `contents: read`.
- Whether branch protection requires these checks is a GitHub setting not
  visible here.

## Manual checklist

- [ ] Keyboard-only navigation and visible focus: NOT CHECKED
- [ ] Screen reader pass; color contrast: NOT CHECKED
- [ ] Real browser at mobile and desktop widths: NOT CHECKED
- [ ] Live MongoDB/Atlas behavior (including the resend migration): NOT CHECKED
- [ ] Security judgment (rate limiting, email enumeration, secrets): NOT CHECKED
- [ ] UX copy and tone: NOT CHECKED

## Not checked

- The three dependency audits (network).
- Playwright/axe execution.
- Everything on the manual checklist.
- Atlas behavior.
- A real OpenAI call, resend activation, and the 30-day resend migration
  (deferred by scope).
- Whether the backend serves `frontend/dist`.
- Exit codes for lint and typecheck (lost by the shell); those two results rest
  on output with no errors.

## Proposed fixes (awaiting choice)

1. Run the three audits (needs network approval).
2. Run `npm run test:e2e` locally (no network; writes to gitignored
   `playwright-report/` and `test-results/`).
3. Untrack stale `frontend/dist` (`git rm --cached`; user commits).
4. Add Coach and gated-resend sentences to the README test paragraph.
5. Leave the remaining items (threshold, typecheck scope, Dependabot, CodeQL,
   CODEOWNERS, `jsx-a11y`) as documented, deferred gaps.
