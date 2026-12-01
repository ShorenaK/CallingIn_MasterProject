# CallingIn

### Helping people begin the conversations that matter most

![CallingIn logo: two people joined by a heart](public/images/logo1.png)

**Developed by Shorena K. Anzhilov**

**CS 8674 – Project Course | M.S. in Computer Science (ALIGN)**

**Faculty advisor:** Professor Albert Lionelle

**Project period:** September–December 2026

CallingIn is a full-stack communication application built with React, Express,
and MongoDB. It helps people invite someone into a conversation while respecting
that person's choice to accept, wait, or take space.

**Current status:** Accounts, invitations, private messaging, and Social Battery
work in the local application. AI Coach controls and the backend foundation are
built, but real AI generation is not connected. Sprint 5 remains on its own branch
pending final review and merge approval. Render deployment is being prepared;
the app is not yet confirmed live. See the
[deployment guide](doc/sprint-05/render-deployment.md).

## Table of Contents

- [Project Description](#project-description)
- [Project Objective and Research Question](#project-objective-and-research-question)
- [Main Features](#main-features)
- [Example User Journey](#example-user-journey)
- [Design and Images](#design-and-images)
- [Technologies Used](#technologies-used)
- [Architecture and Database](#architecture-and-database)
- [Running Locally](#running-locally)
- [Testing and Quality Checks](#testing-and-quality-checks)
- [Challenges and Learning Reflection](#challenges-and-learning-reflection)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Personal Writing](#personal-writing)
- [Project Documentation and Academic Deliverables](#project-documentation-and-academic-deliverables)
- [Developed By and Usage](#developed-by-and-usage)

## Project Description

Starting a conversation can be harder than sending a message. Someone may want
to reconnect with a friend, express appreciation, offer an apology, or discuss
something difficult but feel unsure how to begin.

CallingIn gives that first step a clear structure. A person writes an invitation,
and the recipient decides whether they are ready to connect. Acceptance opens
access to a private text conversation. Social Battery lets each person share
whether they are open to conversation, busy, or taking personal space.

The longer-term vision includes optional AI assistance to help people find words
while preserving their own voice. In the current app, people write and send their
own invitations. AI suggestions are demonstrated only through controlled test
responses; they are not available from a connected AI service.

The project emphasizes thoughtful expression, privacy, personal boundaries, and
human choice. CallingIn is a communication project, not a tool for diagnosing or
treating mental health conditions.

## Project Objective and Research Question

The software objective is to build and explain a working communication journey:
create an account, invite someone, respect their response, and exchange private
messages after acceptance.

The original research question is:

> How can Generative AI assist individuals in initiating meaningful interpersonal
> conversations while preserving authenticity and emotional intent?

The current work provides a foundation for exploring that question. Because live
AI integration is postponed, it does not establish the quality of real AI output
or demonstrate that AI improves communication. The research account also examines
the development process, design decisions, testing, and learning through work
with coding assistants.

## Main Features

### Accounts and Profiles

- Create an account with a display name, email address, and password.
- Sign in and sign out, with Show password / Hide password controls.
- Optionally stay signed in for up to 90 days of inactivity.
- Edit the display name; email and password editing are not implemented.
- Store password hashes and keep login sessions in MongoDB.
- Show validation, sign-in errors, and session-expiry guidance.

New passwords must contain 8–18 characters, no whitespace, and must not include
the full account email address. Existing accounts retain compatible sign-in
support for their original passwords, up to 128 characters. This is the current
project policy, not a claim of production security readiness.

### Conversation Invitations

- Find a registered person using their exact CallingIn email address.
- Write and send an invitation containing up to 5,000 JavaScript text units
  after trimming; some emoji count as two.
- Browse Received and Sent invitations, with more results available in pages.
- See the participant's name and invitation status.
- Confirm before discarding written invitation text.
- Keep written text available after supported errors or session expiry.
- Prevent duplicate invitations between the same two accounts under the current
  default policy.

Recipients have three choices:

| Choice            | What happens                                                   |
| ----------------- | -------------------------------------------------------------- |
| Accept            | Either participant can open their shared private conversation. |
| Maybe Later       | The invitation remains available for a later decision.         |
| I need some space | The invitation closes without opening a conversation.          |

Final acceptance or decline is protected from later changes. A recipient is not
required to respond or to connect later.

### Private One-to-One Messaging

- Open a shared conversation from an accepted invitation.
- Send and read text messages between its two participants.
- Load older messages and manually refresh for new messages.
- Keep an unsent reply when choosing Keep writing.
- Confirm before discarding a reply when returning to invitations or the account.
- Retain reply text through supported request errors and session expiry.

The backend checks participation on every message-history and send request.
Private means access is restricted to the participants; messages are not
end-to-end encrypted.

### Social Battery

Users choose and explicitly save one of three availability states:

- **Open to Conversations** — full green battery.
- **Busy** — half-filled amber battery.
- **Taking Personal Space** — low coral battery.

Accepted conversation partners can view the saved status and refresh it manually.
The status remains until changed, and accounts without a choice show Not set.
Words and fill levels accompany the colors. Social Battery does not automatically
assess emotions or block invitations and messages.

### AI Coach Foundation — Real Generation Postponed

The invitation form includes optional controls for:

- **Draft from my intent** or **Refine my message**.
- **Natural**, **Warm**, or **Direct** tone.
- Generating, editing, applying, or keeping a suggestion in controlled tests.
- Preserving the original writing and confirming before replacing changed text.

The normal application has no real AI provider connected. Generate suggestion
shows an unavailable message while preserving the user's writing. OpenAI remains
the planned provider; model selection, privacy details, spending controls, and
real-output evaluation are future work.

Only **Send invitation** sends an invitation. Requesting a suggestion never sends
it automatically. Test suggestions are samples, not results from a live AI call.

## Example User Journey

1. Create an account or sign in.
2. Optionally save your Social Battery status.
3. Find someone by their registered email address.
4. Write an invitation in your own words.
5. Send it when you are ready.
6. The recipient accepts, chooses Maybe Later, or asks for space.
7. After acceptance, either person opens the conversation.
8. Exchange messages and refresh to see new replies or availability changes.

For a local demonstration, use two dedicated test accounts in separate browser
sessions. Register them through the app; credentials are not published here.

## Design and Images

The images below record the design journey. **They are concepts and wireframes,
not screenshots proving that every pictured feature is implemented.** Some show
Trusted Circle or paid features that remain outside the working application.
Current application screenshots will be added for the final feature walkthrough.

### Original Interface Concept

![Original CallingIn interface concept](public/images/callingin_concept.png)

### Original Wireframe

![Original CallingIn application wireframe](public/images/figma_wire_frame.png)

### Updated Social Battery Concept

![CallingIn design concept with horizontal Social Battery icons](public/images/social-battery-horizontal.png)

### Updated Communication Flow

![CallingIn communication flow wireframe](public/images/communication-flow-wireframe.png)

## Technologies Used

| Area                   | Technologies                                                     |
| ---------------------- | ---------------------------------------------------------------- |
| Frontend               | React 19, JavaScript, HTML, CSS, Vite, Fetch API                 |
| Backend                | Node.js 26, Express 5, JavaScript with JSDoc                     |
| Database               | MongoDB Atlas, using the native MongoDB driver                   |
| Authentication         | express-session, connect-mongo, salted scrypt password hashes    |
| Code checks            | ESLint, Prettier, TypeScript checking JavaScript with checkJs    |
| Automated testing      | Node's test runner, Playwright, axe-core                         |
| Workflow               | Git, GitHub, GitHub Actions, Husky, lint-staged                  |
| Development assistance | Codex for approved implementation; Claude for independent review |

Application source remains JavaScript. TypeScript checks it without generating
code. Passport.js is not used in this implementation. No OpenAI SDK or live
provider is connected.

## Architecture and Database

The application has three main parts:

1. **React frontend:** Displays accounts, invitations, conversations, and Social
   Battery. It sends requests to the backend using the Fetch API.
2. **Express backend:** Validates requests, manages sessions, checks permissions,
   and applies the invitation and messaging rules.
3. **MongoDB:** Stores the data used by the backend. The browser never connects
   directly to the database.

| Collection    | Purpose                                                               |
| ------------- | --------------------------------------------------------------------- |
| users         | Account details, password hashes, and optional Social Battery status. |
| sessions      | Server-side login sessions and their expiry.                          |
| invitations   | Sender, recipient, invitation text, status, and response timing.      |
| conversations | The shared room linked to an accepted invitation.                     |
| messages      | Conversation messages with server-controlled sender and timestamps.   |

The deferred resend implementation also includes separate pair-tracking storage
and migration code. It is not activated by the normal default configuration.
Do not run its migration as part of ordinary setup.

Feature code is organized under `frontend/src/account/`, `invitations/`,
`conversations/`, `social-battery/`, and `coach/`. Backend routes are assembled in
[app.js](backend/src/app.js); database and startup coordination live in
[database.js](backend/src/database.js) and [lifecycle.js](backend/src/lifecycle.js).

## Running Locally

CallingIn can be demonstrated locally, and hosting is being prepared on Render.
**MongoDB must still be available** for accounts, sessions, invitations, messages,
and Social Battery.

### 1. Install Dependencies

Use Node.js 26.x. The repository's `.nvmrc` selects `26.0.0`, also used by CI.
If you use nvm, run `nvm install` and `nvm use` in the project folder.

From the repository root:

```bash
npm ci
npm --prefix frontend ci
npm --prefix backend ci
```

These install the shared development tools and the two application packages.
The root installation also prepares the local pre-commit hook.

### 2. Configure the Backend

Use [backend/.env.example](backend/.env.example) as the template for a private
`backend/.env`. If the private file does not already exist:

```bash
cp -n backend/.env.example backend/.env
```

Set these values privately:

| Setting         | What it is for                                                |
| --------------- | ------------------------------------------------------------- |
| MONGODB_URI     | Your MongoDB connection string.                               |
| MONGODB_DB_NAME | The database to use, such as callingin_dev.                   |
| SESSION_SECRET  | A private random session-signing secret of at least 32 bytes. |
| APP_ORIGIN      | The exact browser origin: http://127.0.0.1:5173.              |
| PORT            | Keep 3001 to match the development proxy.                     |
| NODE_ENV        | Use development for this local HTTP setup.                    |

Keep the database accessible to the backend, including the required Atlas network
access and database-user permissions. The backend loads its private `.env` file
automatically. Never commit credentials or put them in screenshots. The frontend
does not need an environment file. Leave the resend feature disabled.

### 3. Start the Backend

In a terminal at the repository root:

```bash
npm --prefix backend run dev
```

### 4. Start the Frontend

In a second terminal at the repository root:

```bash
npm --prefix frontend run dev
```

Open **http://127.0.0.1:5173/**. Use this address rather than switching to
`localhost`, because the configured browser origin must match exactly.
Keep both terminals running. Stop each server with **Ctrl+C** when finished.

## Testing and Quality Checks

Testing combines automated checks, independent code review, and manual use of
the application. Each provides different evidence.

| Check                | What it tells us                                                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint and typecheck | Detect coding-rule violations and inconsistent data use.                                                                               |
| Backend tests        | Exercise accounts, invitations, conversations, messages, battery, Coach handling, and deferred resend behavior with simulated storage. |
| Playwright and axe   | Test browser interactions and common accessibility issues using mocked API responses.                                                  |
| npm audits           | Check dependency packages for known security vulnerabilities.                                                                          |
| Human walkthrough    | Checks the actual interface and interactions reported by the person testing it.                                                        |

### Recorded Results

- The [November 30 Claude review](doc/sprint-05/quality-review-2026-11-30.md)
  records **319 passing backend tests**, **100% line and function coverage**, and
  **97.97% branch coverage**, plus formatting and a scratch build. It found no
  blockers within its reviewed scope. Lint and typecheck showed no errors, but
  their exit codes were not captured in that review.
- After the review, I reported that lint, typecheck, Playwright, and all three
  dependency audits passed, with **zero vulnerabilities reported**. These were
  commands I ran; the complete outputs and browser-test count were not archived
  in the review report.
- In the November 30 **Chrome walkthrough on my computer**, I reported successful
  keyboard sign-in and sign-out, sign-in error recovery, Social Battery saving
  and reload persistence, invitation and reply discard choices, two-way messaging,
  and Coach unavailable handling without losing text. Tabbing reached lower
  controls at 200% zoom; a narrow computer window needed no sideways scrolling.
  Details and limitations are in the
  [Sprint 5 progress notes](doc/sprint-05/sprint-05-progress.md#november-30--user-reported-chrome-manual-walkthrough).
- The earlier [November 3 live report](doc/sprint-04/live-verification-2026-11-03.md)
  records **101 live assertions** against the running app and MongoDB at that
  earlier checkpoint. It is historical evidence, not a new run for Sprint 5.

Coverage measures executed code, not correctness. Mocked browser tests do not
verify live MongoDB, real AI output, or complete accessibility. No frontend
coverage percentage has been measured.

### Run the Checks

From the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test:coverage
npm run test:e2e
npm audit
npm --prefix frontend audit
npm --prefix backend audit
```

The audits need internet. Browser tests require the project's Chromium setup;
see the [browser and accessibility guide](doc/sprint-03/browser-accessibility-testing.md).
They run separately from the local demonstration and do not need Atlas credentials.

For a build that preserves the older tracked `frontend/dist` files:

```bash
npm --prefix frontend run build -- --outDir /private/tmp/callingin-review-build --emptyOutDir
```

Use that directory only as dedicated scratch output. The older tracked build
remains pending cleanup; use the development servers above for the current demo.
`npm run check` runs lint, formatting, typecheck, backend tests, and the normal
build, which writes to `frontend/dist`. It does not include Playwright or audits.

GitHub Actions runs the quality checks on configured pushes and pull requests.
A workflow existing in the repository is not proof that the latest hosted run
passed or that branch protection requires it.

Axe is already part of the browser suite. The JSX accessibility lint plugin stays
deferred until it officially supports ESLint 10. Snyk is an optional future
security tool, not part of the current checks. Manual testing remains necessary.

## Challenges and Learning Reflection

Working with coding agents was new to me. At first, I was excited by how much
an agent could produce, but I sometimes lost track of the changes and did not
understand them as they happened. Git branches, worktrees, file organization,
and keeping context between sessions were areas of struggle. I changed my
approach by asking what would change, why it was needed, and how it would work
before approving a step. Short explanations and everyday analogies helped me
connect commands to their purpose. I also learned to keep scope decisions,
implementation, review findings, and completed verification separate.

Another lesson was that building a feature and proving how it behaves are
different tasks. A working backend still needs a usable screen, and a high
coverage number does not mean every user experience has been checked. Preserving
an unsent reply, confirming before discarding it, and testing with the keyboard
made these details concrete. Codex assisted with approved implementation and
Claude supplied independent review, while I remained responsible for choices
and approval. For future projects, I want to understand the workflow earlier,
keep documentation easier to navigate, and evaluate future AI suggestions for
meaning, tone, and user control. I have not measured productivity gains or proved
that this workflow improves learning; this reflection describes my experience.

This summary draws on the dated [project journey](doc/project-journey.md).
The research paper will expand on the process, evidence, challenges, and future
ideas rather than treating personal impressions as measured research findings.

## Known Limitations

- **No real AI generation:** The Coach foundation is built, but the real provider
  connection and output evaluation remain unfinished and postponed to avoid costs.
- **Resending remains disabled:** The 30-day-after-decline code and migration
  preparation exist, but live rehearsal, migration, and activation are deferred.
  The normal policy still allows only one invitation per account pair.
- **Manual refresh:** New messages and a partner's battery status do not appear
  through automatic real-time delivery.
- **Drafts are temporary:** Unsent writing stays in page memory, not persistent
  browser storage. Reloading or closing the page can lose it.
- **Limited accessibility evidence:** The Chrome walkthrough and axe scans do not
  establish full accessibility. VoiceOver/screen-reader, Safari, and actual-phone
  checks remain unverified; the zoom test only confirmed reachability of controls.
- **Local demonstration scope:** Rate-limit counters are process-local. Shared
  limits, proxy settings, login recovery trade-offs, and hosting protections need
  further review before deployment.
- **Remaining live verification gaps:** Database restart, raw validator/index,
  backup, natural session-expiry, and other scenarios remain limited as described
  in the dated reports. Reload persistence is not proof of restart recovery.
- **No end-to-end encryption, attachments, group chats, voice/video calls, read
  receipts, or password reset.**

## Future Improvements

- Connect the planned OpenAI provider with agreed privacy boundaries, cost limits,
  response validation, and evaluation of real suggestions.
- Rehearse and verify the **30-day invitation resend** migration before enabling
  it, preserving history and enforcing the wait on the server.
- Add account recovery, password reset, and safely linked Google sign-in.
- Expand accessibility testing across screen readers, browsers, and real devices.
- Explore real-time messaging, message-delivery feedback, and stronger privacy.
- Add multilingual interface options and optional translation while preserving
  original text and user review.
- Explore **Trusted Circle**, a private space for human support without requiring
  AI, and voluntary feedback about the strengths friends see in one another.
- Consider a private **Gratitude List** and **Life Reflections**, with explicit
  choices about sharing.
- Evaluate native mobile applications and any future paid offering separately.

A memoir-writing assistant or a separate Trusted Circle application are additional
personal ideas for later exploration. These are possibilities, not implemented
features or promised delivery dates.

## Personal Writing

### If Words Had a Soul and the Right to Choose

My ebook explores the meaning we give words, the emotions they awaken, and how
they can stay with someone long after a conversation ends. Through personal
stories and philosophical reflections, I consider the difference between what
we intend to say and what another person hears.

The book and CallingIn share an interest in thoughtful communication. The book
reflects on the effect of words; CallingIn gives people a way to begin a
conversation while respecting another person's readiness to respond.

<p>
  <img src="public/images/front_book_cover.png" alt="Front cover of If Words Had a Soul and the Right to Choose, by SKA" width="260">
  <img src="public/images/backcover_final_Words_Witha_Soul%20_ortex.png" alt="Back cover describing the book's reflections on words, emotions, and their lasting effects" width="260">
</p>

- [Read or download the full ebook (PDF)](doc/ebook/If_Words_Had_a_Soul_and_the_Right_to_Choose.pdf).
- [View the ebook on Payhip](https://payhip.com/b/htFDl).

The full PDF is shared here with my permission. The book remains © 2026 SKA;
all rights reserved.

## Project Documentation and Academic Deliverables

The repository is the starting point for the feature demonstration and technical
questions. Supporting records explain how the work developed:

- [Semester plan](doc/sprint-plan.md) and
  [original project proposal](doc/CS8674_Project_Proposal_and_Semester_Plan_Shorena_Anzhilov.pdf).
- [Sprint 5 overview](doc/sprint-05/README.md),
  [progress and testing evidence](doc/sprint-05/sprint-05-progress.md), and
  [checklist](doc/sprint-05/sprint-5.md).
- [AI Coach design](doc/sprint-05/ai-coach-design.md),
  [resend design and migration guide](doc/sprint-05/invitation-resend.md), and
  [Social Battery design](doc/sprint-04/social-battery.md).
- [Independent quality review](doc/sprint-05/quality-review-2026-11-30.md) and
  [browser/accessibility testing guide](doc/sprint-03/browser-accessibility-testing.md).
- [Development journey and detailed reflections](doc/project-journey.md).
- [Advisor meeting records](doc/meetings/) and
  [daily command reference](doc/daily-commands.md).
- [Frontend development guide](frontend/README.md) and
  [agent responsibilities and approval rules](AGENTS.md).
- [Render deployment guide](doc/sprint-05/render-deployment.md), including private
  settings and hosted verification still to complete.

The **research paper** and **presentation deck** are being prepared. Their final
links will be added here when the reviewed artifacts exist. The presentation
will show the app's value and working features, explain design and technology
choices, and discuss learning and future ideas. The paper will provide the
detailed development account and reflection.

Earlier sprint records, archived READMEs, and meeting drafts are retained as
history. Their descriptions apply to their recorded dates and may differ from
the current implementation.

## Developed By and Usage

**Shorena K. Anzhilov**

[GitHub](https://github.com/ShorenaK) ·
[LinkedIn](https://www.linkedin.com/in/shorenaanzhilov/)

© 2026 Shorena K. Anzhilov. All rights reserved. This source code is publicly
available for viewing purposes only. No permission is granted to copy, modify,
distribute, or use this code without prior written permission.
