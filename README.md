# CallingIn <img src="public/images/logo-symbol-white.png" alt="" width="32" height="32">

### Helping people begin the conversations that matter most

CallingIn is my Fall 2026 project for **CS 8674 – Project Course** in the
**M.S. in Computer Science (ALIGN)** program.

- **Developed by:** Shorena K. Anzhilov
- **Faculty advisor:** Professor Albert Lionelle
- **Project period:** September–December 2026
- **Status:** The application is hosted on [Render](https://callingin-masterproject.onrender.com/).
  Real AI generation is not connected.

## Table of Contents

- [Overview](#overview)
- [Mission](#mission)
- [Why AI-Assisted Communication?](#why-ai-assisted-communication)
- [Project Links](#project-links)
- [Main Features](#main-features)
- [Application Screenshots](#application-screenshots)
- [Application Design and Communication Flow](#application-design-and-communication-flow)
- [Technologies Used](#technologies-used)
- [Personal Writing and Ebook](#personal-writing)
- [Project Objective and Research Focus](#project-objective-and-research-focus)
- [Example User Journey](#example-user-journey)
- [Architecture and Database](#architecture-and-database)
- [Running Locally](#running-locally)
- [Testing and Quality Checks](#testing-and-quality-checks)
- [Challenges](#challenges)
- [Learning Reflection](#learning-reflection)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Project Documentation and Academic Deliverables](#project-documentation-and-academic-deliverables)
- [Developed By and Usage](#developed-by-and-usage)

## Overview

Starting a conversation can be harder than sending a message.

Someone may want to reconnect with a friend, express appreciation, offer an
apology, or discuss something difficult but feel unsure how to begin. CallingIn
provides a way to take that first step without assuming the other person is
ready to talk.

A person writes an invitation, and the recipient chooses whether to accept,
respond later, or take some space. After acceptance, the two people can open a
private text conversation. Social Battery lets them share their availability.

The longer-term vision includes optional AI assistance to help people find the
words while keeping their own voice. The current app works with messages people
write themselves. Its AI Coach screen is built, but the live AI connection is
postponed.

## Mission

**Some relationships end because they should. Others end because no one knew what to say or how to say it.**

Words can build relationships, destroy them, and leave people carrying the consequences for years or even a lifetime.

CallingIn exists to challenge the way we communicate. Its mission is to help people address what has been misunderstood, say what has been left unsaid, and move forward without unnecessary resentment, uncertainty, or regret.

Whether the intention is to **Reconnect, Restore, or Release**, CallingIn provides a space for honest and meaningful communication while respecting each person's boundaries and right to choose.

**Not every relationship needs to be saved, but not every relationship needs to be lost.**

---

## The Philosophy Behind CallingIn

**Words may be forgotten, but the emotions they leave behind can last a lifetime.**

This observation is also central to my book, _If Words Had a Soul and the Right to Choose_, which explores the power of words, their misuse, and their lasting consequences on human relationships.

Conflict can arise not only from the words exchanged but also from the emotions those words awaken. Even when the original words are forgotten, the feelings they created may remain.

CallingIn seeks to address this problem through AI-assisted communication, positioning AI as a mediator between human intention and expression.

---

## Why AI-Assisted Communication?

**What we mean, what we say, and what another person hears are not always the same.**

Even with good intentions, the words we choose can create misunderstandings, deepen disagreements, or complicate relationships unnecessarily.

CallingIn introduces the concept of AI as an optional communication mediator, designed to bridge the gap between intention, expression, and interpretation. Its purpose is to help individuals reconsider their choice of words, recognize potential misunderstandings, and communicate more clearly without losing their authentic voice.

**AI should help us choose our words, not speak on our behalf.**

The individual remains the author, the decision-maker, and the owner of their words. AI is not there to judge, take sides, or determine the future of a relationship.

_The AI interface is currently implemented, but live AI generation is not yet connected. This remains a direction for future development and evaluation._

---

_CallingIn is a communication application. It is not intended to diagnose or treat mental health conditions or replace professional care._

## Project Links

| Resource                                           | Link or status                                                                                                                |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Live application                                   | [Open CallingIn](https://callingin-masterproject.onrender.com/)                                                               |
| GitHub repository                                  | [CallingIn](https://github.com/ShorenaK/CallingIn_MasterProject)                                                              |
| Research paper                                     | [Beyond Code — Research Paper (PDF)](doc/CallingIn_Research_Paper.pdf)                                                        |
| Presentation deck                                  | [View the presentation](https://docs.google.com/presentation/d/15nzKAY4xDQGUjBMIm_a19WvKMEbe93wyT8amU9Iodi8/edit)             |
| Ebook: If Words Had a Soul and the Right to Choose | [Read the full PDF](doc/ebook/If_Words_Had_a_Soul_and_the_Right_to_Choose.pdf) · [View on Payhip](https://payhip.com/b/htFDl) |

## Main Features

### Accounts and Profiles

- Create an account with a display name, email, and password.
- Sign in, sign out, and show or hide the password while typing.
- Choose Keep me signed in for up to 90 days of inactivity.
- Edit the display name and see confirmation when it is saved.

### Conversation Invitations

- Find another registered person by their exact email address.
- Write an invitation of up to 5,000 characters; some emoji count as two.
- View Received and Sent invitations, their messages, and their status.
- Load more invitations when additional results are available.
- Choose Keep writing or Discard before leaving a written invitation draft.

The recipient decides what happens next:

| Response          | What happens                                              |
| ----------------- | --------------------------------------------------------- |
| Accept            | Either person can open their shared private conversation. |
| Maybe Later       | The invitation stays available for a later decision.      |
| I need some space | The invitation closes without opening a conversation.     |

A final acceptance or decline cannot be changed afterward. Under the current
policy, the same two accounts cannot send another invitation to each other.
The proposed 30-day resend feature remains disabled.

### Private Messaging

- Open a conversation after an invitation has been accepted.
- Send and read text messages between the two participants.
- Load older messages and press Refresh messages to check for new replies.
- Keep an unsent reply or confirm before discarding it when leaving the chat.
- Keep writing available after supported request errors or session expiry.

The server checks that someone belongs to a conversation before allowing them to
read or send messages. Private access does not mean end-to-end encryption.

### Social Battery

Users choose and save how available they are for conversation:

- **Open to Conversations:** a full green battery.
- **Busy:** a half-filled amber battery.
- **Taking Personal Space:** a low coral battery.

Accepted conversation partners can see the saved status and refresh it manually.
The status stays until changed. It communicates availability; it does not block
invitations or messages or automatically decide how someone feels.

### AI Coach — Built Foundation, Future Connection

The invitation form includes Draft from my intent and Refine my message, with
Natural, Warm, and Direct tone choices. The suggestion-editing flow is covered by
automated tests using sample responses.

**Real AI generation is not connected.** In the running app, Generate suggestion
shows an unavailable message and keeps the person's writing. People can still
write and send their own invitation. OpenAI is the planned provider for future
integration.

Generating a suggestion never sends an invitation. Sending always requires the
person to choose **Send invitation**.

## Application Screenshots

These five screenshots show the current application using test accounts.

### Welcome Page

The opening introduces CallingIn and its purpose.

![CallingIn welcome page with its message about beginning meaningful conversations](public/images/profie_page.png)

### Account and Profile

People can change their display name, save it, and sign out.

![CallingIn account showing a saved display name and profile controls](public/images/user_account_page.png)

### Social Battery

The three choices use words and battery fill levels alongside color.

![Social Battery with Open to Conversations, Busy, and Taking Personal Space choices](public/images/social_battery_oage.png)

### Received and Sent Invitations

People can review invitations, see their status, and decide how to respond.

![Received and Sent invitation lists showing response choices and invitation statuses](public/images/invation_page_receved_sent.png)

### Finding Someone and Opening a Conversation

The invitation area includes email lookup and an Open conversation button for an
accepted invitation. This image shows the invitation screen, not the chat itself.

![Invitation area with Find person and an accepted invitation offering Open conversation](public/images/initaion_page_accpted.png)

## Application Design and Communication Flow

These updated design images show the wider vision for CallingIn. They are
concepts, separate from the application screenshots above. Real AI generation,
paid plans, and some of the pictured navigation remain future ideas.

### Updated Application Design

The design brings together preparing a message, receiving an invitation, and
sharing availability through the horizontal Social Battery.

![Updated CallingIn interface concept showing message preparation, invitation responses, and horizontal Social Battery](public/images/social-battery-horizontal.png)

### Communication Flow Wireframe

The wireframe maps the proposed journey from choosing someone to contact through
writing, reviewing, and responding to an invitation. Page names, text limits, and
some features in this planning image differ from the current implementation.

![Updated CallingIn communication flow wireframe showing message preparation, optional AI assistance, recipient choices, and Social Battery](public/images/communication-flow-wireframe.png)

## Technologies Used

| Area                 | Technologies                                                     |
| -------------------- | ---------------------------------------------------------------- |
| Frontend             | React 19, JavaScript, HTML, CSS, Vite, Fetch API                 |
| Backend              | Node.js 26, Express 5                                            |
| Database             | MongoDB Atlas and the native MongoDB driver                      |
| Sign-in sessions     | express-session and connect-mongo                                |
| Password storage     | Salted scrypt hashes                                             |
| Code checks          | ESLint, Prettier, TypeScript checking JavaScript with JSDoc      |
| Testing              | Node's test runner, Playwright, axe-core                         |
| Development workflow | Git, GitHub, GitHub Actions, Husky, lint-staged                  |
| Coding assistance    | Codex for approved implementation; Claude for independent review |
| Hosting              | Render; hosted verification remains separate from local checks   |

The application is written in JavaScript. TypeScript checks the source without
converting it or producing extra code files. MongoDB stores sessions as well as
application data, so signing in does not depend on an in-memory session store.

## Personal Writing

### If Words Had a Soul and the Right to Choose

While developing CallingIn, I was inspired to write _If Words Had a Soul and the
Right to Choose_. Working on the project encouraged me to reflect on how words
carry meaning, affect people, and shape conversations.

My ebook explores the meaning we give words, the emotions they awaken, and how
they can stay with someone long after a conversation ends. Through personal
stories and philosophical reflections, I consider the difference between what
we intend to say and what another person hears.

The book and CallingIn share an interest in thoughtful communication. The book
reflects on the effect of words; CallingIn gives people a way to begin a
conversation while respecting another person's readiness to respond.

<p>
  <img src="public/images/front_book_cover.png" alt="Front cover of If Words Had a Soul and the Right to Choose, by SKA" width="220">
  <img src="public/images/backcover_final_Words_Witha_Soul%20_ortex.png" alt="Back cover describing the book's reflections on words, emotions, and their lasting effects" width="220">
</p>

- [Read or download the full ebook (PDF)](doc/ebook/If_Words_Had_a_Soul_and_the_Right_to_Choose.pdf).
- [View the ebook on Payhip](https://payhip.com/b/htFDl).

The full PDF is shared here with my permission. The book remains © 2026 SKA;
all rights reserved.

## Project Objective and Research Focus

CallingIn's software goal is to support a complete communication journey:
creating an account, inviting someone, respecting their response, and exchanging
messages after acceptance.

The research paper examines my experience learning to develop software alongside
LLM-based coding agents. CallingIn provides the practical setting for exploring
how I directed Codex and Claude, established guardrails with Professor Albert
Lionelle's guidance, reviewed generated work, managed context and token use, and
remained responsible for decisions.

The paper brings together documented development and testing evidence with my
personal reflections, challenges, and ideas for future projects. It also
considers how this experience influenced my thinking and communication. Personal
observations are distinguished from measured findings.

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

## Architecture and Database

The React frontend displays the interface and sends requests to the Express
backend. The backend checks input, sessions, and permissions before reading or
writing MongoDB data. The browser does not connect directly to the database.

| Collection    | Stores                                                                       |
| ------------- | ---------------------------------------------------------------------------- |
| users         | Account details, password hashes, and optional Social Battery status.        |
| sessions      | Login sessions and their expiry.                                             |
| invitations   | Sender, recipient, invitation message, status, and response time.            |
| conversations | The shared room for an accepted invitation.                                  |
| messages      | The messages in a conversation, with sender and time recorded by the server. |

Frontend folders group the account, invitation, conversation, Social Battery, and
Coach features. Backend routes are brought together in [app.js](backend/src/app.js),
with startup handled by [lifecycle.js](backend/src/lifecycle.js).

Resend-related storage and migration code are prepared but remain inactive.
No migration is needed for ordinary local setup or the planned demo deployment.

## Running Locally

CallingIn is hosted on [Render](https://callingin-masterproject.onrender.com/)
and can also be demonstrated locally.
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

### Automated Checks

- **ESLint and type checks** look for coding mistakes and inconsistent data use.
- **Backend tests** cover accounts, invitations, messaging, Social Battery, Coach
  handling, and deferred resend behavior using simulated database storage.
- **Playwright** tests browser interactions using sample API responses.
- **Axe** checks rendered pages for common accessibility problems.
- **npm audit** checks installed packages for known security vulnerabilities.

The [November 30 Render review](doc/sprint-05/quality-review-2026-11-30.md)
independently records **330 passing backend tests** and **122 passing browser
tests**, including axe scans. Backend coverage was **100% of lines and functions**
and **98.04% of branches**. Lint, formatting, types, and a fresh build also passed.
It found no code blockers for a first controlled deployment, with hosted checks
still required. These results do not prove that every possible scenario works.

I separately reported that the three dependency audits returned **zero
vulnerabilities**. They were not rerun in the later Render review.

### Manual Testing

On November 30, I tested CallingIn in Chrome on my computer and reported that:

- Keyboard sign-in, sign-out, and sign-in error recovery worked.
- Social Battery could be selected, saved, and retained after a page reload.
- Keep writing and Discard worked for invitation and conversation drafts.
- Two accounts could exchange messages in both directions.
- The Coach unavailable message kept the text I had written.
- Tabbing reached lower controls at 200% zoom.
- A narrow browser window remained usable without sideways scrolling.

These are my reported observations, recorded in the
[Sprint 5 progress notes](doc/sprint-05/sprint-05-progress.md#november-30--user-reported-chrome-manual-walkthrough).

An earlier [live test report](doc/sprint-04/live-verification-2026-11-03.md)
records 101 assertions against the running application and MongoDB at the
November 3 checkpoint. It is separate from the later tests using simulated data.

### Running the Checks

From the project root:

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

Audits need internet. The browser suite requires Chromium; see the
[browser testing guide](doc/sprint-03/browser-accessibility-testing.md).
Automated tests do not require private Atlas credentials or a live AI connection.

For a build into a dedicated temporary output folder:

```bash
npm --prefix frontend run build -- --outDir /private/tmp/callingin-review-build --emptyOutDir
```

The older tracked `frontend/dist` files still await cleanup. The Render build uses
`frontend/build` instead. See the [deployment guide](doc/sprint-05/render-deployment.md)
for the build command and checks to perform once the service is online.

Axe and manual testing remain our accessibility approach. The JSX accessibility
lint plugin is deferred because it does not officially support our ESLint 10
setup. Snyk is an optional future tool.

## Challenges

### GitHub Actions Quality Checks

Repeated failures in GitHub Actions became a significant challenge during the
project. We worked through dependency security warnings, browser-testing issues,
and installation failures on GitHub's testing computer. Understanding which
step had failed and whether the problem came from the code, a dependency, or the
testing environment required careful review.

### Render Deployment

Getting CallingIn online through Render was another hurdle. The application
worked locally, but preparing and completing deployment required additional
troubleshooting. Moving from a local project to a shareable application became
a separate learning experience.

### Token Use and Session Context

I ran out of available tokens quickly while working with Codex and Claude. This
affected how I divided tasks and how much work I could complete with each agent.
Repeating explanations and restoring context between sessions were frustrating.
I began asking more direct questions and thinking more carefully about what
information each task needed.

### Understanding and Organizing the Work

At times, the agents produced changes faster than I could understand them. Git
branches, worktrees, file locations, and documentation became difficult to
follow. I had to slow down, ask questions, and review what had changed so I could
remain responsible for the project.

## Learning Reflection

### More Than Building an Application

When I started CallingIn, I thought I was going to learn how to build an
application with AI. I did not expect the experience to challenge me personally
or change the way I think. It was exciting, frustrating, overwhelming, and
rewarding, sometimes all at once.

Working with LLM-based coding agents felt like entering a new era. I was
fascinated by the possibilities, but I also felt uncomfortable with how quickly
things were moving. An idea could become code within minutes, yet I sometimes
struggled to understand what had actually been created. There were moments when
I felt excited about my progress and other moments when I questioned whether I
was truly learning or simply watching AI build something for me. That uncertainty
was difficult to accept.

Eventually, I began to see CallingIn as a team of three: myself, Codex, and Claude.
I liked the idea of having teammates, but I did not yet know how to lead them.
I had to discover their strengths, recognize their limitations, and learn how to
communicate my expectations. I found Claude particularly helpful in design, while
I relied more on Codex for implementation. However, because I did not fully
understand how to manage token consumption, I could not always use Claude as
effectively as I wanted. I eventually focused its role on establishing guardrails
and auditing the work, for which I created a project-specific review skill.

I am grateful to Professor Lionelle for helping me find direction. During the
first two sprints, we spent time establishing guardrails. As the project became
more complex, I began to understand their importance. Whenever I felt unsure
about a change, three simple questions—_What, why, and how?_—gave me a way to
pause and understand the decision. They encouraged me to question the agents,
communicate more clearly, and develop confidence in my own judgment.

Our workflow grew into five practical layers of guardrails: human approval and
agent instructions; local automated and manual checks; staged-file lint and formatting checks before
committing; independent review through Claude's project skill; and GitHub
Actions checks after changes reached the repository. This is how I describe the
workflow, rather than a guarantee that every mistake will be caught. The layers
overlap, and some depend on us choosing to run them.

A dependency warning on December 1 made this concrete. An earlier GitHub run had
passed, but a later dependency audit flagged a critical advisory in a helper
used by ESLint. The quality check failed even though lint, types, tests, and the
build had passed. Updating that helper cleared the local audit. I learned that
passing one check, or passing yesterday, does not mean the work is finished.
GitHub marked the run as failed; it did not prevent the commit from being pushed.

One of my biggest frustrations was dealing with hallucinations and losing
context between sessions. There were moments when I felt that I was repeating
conversations, explaining decisions we had already made, or questioning
information that the agents presented with complete confidence. Understanding
token usage was another challenge, and it is something I still want to improve.
Although we created a project memory folder, I have not yet mastered a consistent
way of preserving and restoring context across sessions.

If I were starting another project today, I would approach it differently.
I would invest more time in creating reusable skills for both Codex and Claude,
establishing a better system for managing session context, and learning how to
use tokens more strategically. I would build on the review skill I created for
CallingIn and develop additional skills that help agents verify their claims,
audit their work, and respect established project decisions. Saved notes and
skills would support that process, while I would still need to check the results.

I also noticed an unexpected change outside the project. While trying to manage
token use with Codex and Claude, I developed a habit of asking shorter, more
direct questions and expecting clearer answers. I began noticing that habit in
everyday conversations too: fewer words, less explanation, and more direct
questions. It made me reflect on how working with LLM agents was influencing
not only my development process, but also the way I communicated with people.
This is a personal observation, not a measured change in communication or token
savings.

Toward the end of CallingIn, I began learning how to coordinate work in parallel.
While I worked on deploying the application to Render, Codex prepared the
presentation using two earlier decks I provided as examples. I remained
responsible for reviewing the results and deciding what represented my project.
This experience helped me think more carefully about dividing responsibilities
while staying involved in the work.

### What I Take Forward

Perhaps the most meaningful lesson was realizing that I did not need to have all
the answers, but I needed to learn how to ask better questions. I learned that
trusting AI does not mean accepting everything it produces, and that questioning
its decisions is an essential part of collaboration.

CallingIn changed more than my understanding of software development. It changed
my relationship with technology and my understanding of my own role in the
development process. I entered this project wanting to learn how to build with
AI. As I prepare to finish it, I have a deeper appreciation for something I
consider even more valuable: learning how to think independently while working
alongside AI.

I still have much to learn, and that is what makes this experience so exciting.
CallingIn is not just the application I built; it is the beginning of a different
way of learning, creating, and thinking.

## Known Limitations

- **AI is not connected.** The app cannot produce real AI-written suggestions yet.
- **Resending is disabled.** The 30-day-after-decline feature needs a separate
  database rehearsal and activation before it can be used.
- **Messages refresh manually.** There are no live updates, typing indicators,
  read receipts, or attachments.
- **Unsent drafts are temporary.** Reloading or closing the page can lose them.
- **Testing has limits.** Automated tests and the Chrome walkthrough do not
  establish full accessibility. Additional browser, screen-reader, device,
  database-restart, backup, and session-expiry checks remain documented in the
  dated reports.
- **Hosting is not yet verified.** Render sign-in, cookies, and visitor separation
  for request limits need checking after deployment. Request-limit counters reset
  on restart and are not shared across multiple backend instances.
- **Account recovery is not implemented.** Email/password editing, password reset,
  and Google sign-in remain future work.
- **Messages are not end-to-end encrypted.** The app also has no group chats,
  voice/video calls, or automatic emotion assessment.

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

The **presentation deck** is available in [Project Links](#project-links).
It covers the app's value and working features, design and technology choices,
learning, and future ideas. The **research paper** is available as a
[Beyond Code — Research Paper (PDF)](doc/CallingIn_Research_Paper.pdf). The
[research notes](doc/research-paper-notes.md) collect reflection material,
workspace prompts, and evidence for further revision.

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
