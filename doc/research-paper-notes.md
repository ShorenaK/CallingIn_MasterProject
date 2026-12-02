# CallingIn — Research Paper Notes

Started November 30, 2026 (America/New_York).

These are working notes for the academic paper, not the finished paper. They
combine the current README reflection with additional experiences Shorena wants
to discuss. New reflection passages below are drafts based on her account and
remain open to revision in her own voice.

## Reflection from the README

Copied from the [README learning reflection](../README.md#learning-reflection)
on November 30, 2026. Later README edits will not automatically update this copy.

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

## Additional Reflection — Bringing the Work Together

As I prepared to finish CallingIn, I began to see another part of working with
LLM agents: deciding how to divide the work while staying involved myself. I was
working on deploying the application to Render while Codex prepared a
presentation using two earlier decks I provided as examples. I also wanted to
involve Claude in further review. It felt less like asking one tool to do
everything and more like learning to coordinate different responsibilities.

Deployment was still in progress when I recorded these notes. Preparing code for
hosting, reviewing it, and confirming that the hosted application works are
separate steps. The paper should describe what actually happened and what I
learned once the deployment outcome is known.

Before starting CallingIn, I had considered developing it into a product that
could be monetized. My direction has changed. For now, I plan to pause further
product development temporarily while completing the academic work. That does
not erase the value of the project. It gives me time to consider what I want to
continue, what I would change, and where I want to put my effort next.

## Additional Reflection — Tokens, Context, and Attention

Managing token use was a challenge with both Codex and Claude. I spent time
trying to understand how to use each agent within the limits available to me.
I felt that putting large amounts of content into the chat and repeating context
made the process harder to manage. I want to examine that experience in the
paper without presenting it as a measured comparison of token costs.

For my next project, I want to plan token use from the beginning. I would keep
clear task instructions, save decisions in an organized place, and restore the
relevant context when returning to work. I would create more reusable skills for
both agents and think more carefully about which agent to use for each task.
These are approaches I want to try; I have not yet demonstrated that they reduce
costs or prevent hallucinations.

## Workspace and Tools — Details to Add

I want the paper to explain how I actually worked, including my workspace, the
products I used, how I moved between them, and what helped or interrupted my
concentration. Efficiency should include my ability to understand and review the
work, not only how quickly code appeared.

The following roles are supported by the current project account:

| Tool or resource      | Role in the project                                                                     | Reflection to develop                                            |
| --------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Codex                 | Implementation, explanations, checks, and presentation preparation                      | When did its explanations help me understand a decision?         |
| Claude                | Design discussions, guardrails, and independent review through a project-specific skill | How did token limits affect the work I assigned it?              |
| Git and GitHub        | Branches, change history, reviews, and sharing the repository                           | What became easier as I learned to follow changes?               |
| Project memory folder | Curated decisions and session handoffs                                                  | What save-and-restore routine do I still need to establish?      |
| MongoDB Atlas         | Hosted application data and sessions                                                    | What did I learn about keeping the database available?           |
| Render                | Deployment being attempted at the time of these notes                                   | What happened during setup, and what was verified after hosting? |
| Google Slides         | Earlier presentation examples and the CallingIn presentation                            | How did examples help me communicate the project?                |

Details still to supply:

- My editor or editors, terminal setup, and the way I arranged the workspace.
- The specific products, plans, or versions relevant to my experience, if known.
- A concrete example of switching between deployment, implementation, and review.
- A moment when an explanation helped me make a decision independently.
- What felt efficient or repetitive, and why.
- Any actual usage records I choose to include; do not estimate missing figures.

## Professor's Reflection Prompts

Use these prompts to organize the final account:

1. What did I learn, and how did the experience change the way I think?
2. Where did I struggle, and how did I work through it?
3. What do I still need to learn or overcome?
4. What would I improve, try differently, or explore next?

Future ideas can address both CallingIn itself and my way of working with LLM
agents. The professor emphasized that the reflection is mainly for my learning;
it can live in the README or a separate repository file.

## Evidence and Follow-up for the Paper

Keep personal observations separate from documented implementation and testing.
The paper should not claim measured improvements in productivity, learning,
communication outcomes, token efficiency, or cost without supporting records.

- [Current README](../README.md): features, architecture, limitations, and reflection.
- [Sprint 5 progress](sprint-05/sprint-05-progress.md): dated development and testing notes.
- [November 30 quality review](sprint-05/quality-review-2026-11-30.md): recorded review and checks.
- [Render deployment guide](sprint-05/render-deployment.md): setup and hosted checks.
- [Project journey](project-journey.md): historical material; verify dates and completeness before citing.
- [CallingIn presentation](https://docs.google.com/presentation/d/15nzKAY4xDQGUjBMIm_a19WvKMEbe93wyT8amU9Iodi8/edit): presentation prepared using the two reference decks.
- [Ebook](ebook/If_Words_Had_a_Soul_and_the_Right_to_Choose.pdf): creative writing inspired during development.

Before turning these notes into the paper:

- Record the actual Render outcome and hosted checks, including any problems.
- Record any further Claude review only after it happens, with its scope and findings.
- Add the workspace details in Shorena's own account.
- Confirm the wording about the original monetization idea and temporary pause.
- Check research claims against evidence; real AI generation is not connected.
- Agree on the paper's structure, academic requirements, and references.

## November 30 Update — Render Link and Next Writing Session

Shorena supplied the [Render application link](https://callingin-masterproject.onrender.com/)
after reporting difficulties with deployment. The specific errors and resolution
have not yet been recorded here. Supplying a live URL does not itself establish
that all hosted flows have been tested.

The README now includes a short reflection on this challenge. The paper should
expand on what went wrong, how Shorena investigated it, what changed, and what
she learned. Preserve the earlier notes as the account written while deployment
was still in progress.

Work on the paper is planned for December 1, 2026. Use the reflection and notes
above as starting material; the final paper has not yet been written.

## December 1 — Guardrails and a Dependency-Audit Failure

Professor Albert Lionelle helped Shorena establish guardrails during the first
two sprints. She described learning to ask what would change, why it was needed,
and how it would work before approving changes. Credit his guidance without
attributing every tool choice or implementation detail to him.

### Five Practical Layers in the Current Workflow

These five layers are a way of grouping the implemented workflow, not a formal
security certification or five independent automatic barriers. The same checks
appear at more than one stage.

| Layer                                     | What is implemented                                                                                                                                                                                                          | Scope and limits                                                                                                                                                 |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Human decisions and agent instructions | Approval rules in AGENTS.md; explanation before changes; Codex/Claude responsibilities; curated project memory and session handoffs                                                                                          | Instructions and saved context support human oversight. They do not prevent all agent errors or guarantee accurate recall.                                       |
| 2. Local verification                     | ESLint, Prettier, strict JavaScript checking through TypeScript/JSDoc, backend tests with coverage, Playwright browser tests, axe scans, frontend builds, root/frontend/backend npm audits, and reported manual walkthroughs | Checks must be run and their results interpreted. Mocked browser tests, coverage, and automated accessibility scans do not prove every real interaction works.   |
| 3. Before committing                      | Husky pre-commit hook invokes lint-staged; staged frontend/backend JavaScript receives ESLint checks, and supported staged text/code files receive a Prettier check                                                          | This hook checks applicable staged files for lint and formatting; it does not automatically run the full test suite or dependency audits. Hooks can be bypassed. |
| 4. Independent review                     | The manually invoked Claude quality-review skill runs checks and reviews code, documentation, and tests                                                                                                                      | Review is read-only and requires invocation. It is not an automatic background review or a guarantee of correctness.                                             |
| 5. Repository verification                | GitHub Actions runs on main/sprint pushes, main pull requests, or manual dispatch; installs locked dependencies and runs lint, formatting, types, backend coverage, build, browser/axe tests, and three dependency audits    | A failed run marks the quality result red. The workflow alone does not block a push or establish enforced branch protection.                                     |

Sources checked in the repository: [agent instructions](../AGENTS.md),
[package scripts](../package.json), [pre-commit hook](../.husky/pre-commit),
[staged-file configuration](../.lintstagedrc.json),
[ESLint configuration](../eslint.config.mjs),
[JavaScript type-check configuration](../tsconfig.base.json),
[Claude review skill](../.claude/skills/quality-review/SKILL.md), and
[GitHub workflow](../.github/workflows/quality.yml).

### What Happened on December 1

- The earlier [run for 870c7c8](https://github.com/ShorenaK/CallingIn_MasterProject/actions/runs/46578283698) passed.
- The [run for b42d31a](https://github.com/ShorenaK/CallingIn_MasterProject/actions/runs/46580717772) failed at Audit shared dependencies. Lint, formatting, types, backend coverage tests, frontend build, and browser/accessibility tests had passed. The frontend and backend audit steps were skipped after the failure.
- A subsequent local root audit reported one critical advisory in cross-spawn 7.0.6, an indirect development dependency used by ESLint. This supports the diagnosis, although the exact server audit log was not retrieved.
- The [GitHub advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) describes Windows batch-command injection and identifies 7.1.0 as a patched release. Its GitHub database publication/review date is December 1. Do not describe this as an application feature failing or evidence of an exploited app.
- With Shorena's approval, a targeted update resolved cross-spawn to 7.1.2. Only its version, download URL, and integrity entry changed in the root package-lock.json; package.json and application source stayed unchanged.
- Verification after the update: root npm audit reported zero vulnerabilities; lint, lockfile formatting, and Git whitespace checks passed. The full suites and frontend/backend audits were not rerun as part of this targeted local fix.
- At the time these notes were written, the fix was local and had not yet received a new GitHub Actions result. A later commit/push or green run must be verified separately.

The lesson is that checks overlap and can detect different problems at different
times. This was not proof that a previous local audit missed an advisory that
was already available. Dependency findings can change as advisory data changes.
The failed GitHub result did not stop the commit from reaching the repository.

### Personal Reflection — Communication Beyond the Project

I also noticed an unexpected change outside the project. While trying to manage
token use with Codex and Claude, I developed a habit of asking shorter, more
direct questions and expecting clearer answers. I began noticing that habit in
everyday conversations too: fewer words, less explanation, and more direct
questions. It made me reflect on how working with LLM agents was influencing
not only my development process, but also the way I communicated with people.

This passage records Shorena's own observation. No token savings, communication
efficiency, productivity gains, or causal change in behavior have been measured.
The paper can explore what this directness felt like and when more explanation
was still useful, without inventing experiences or research results.

## December 1 Update: First Research Paper Draft

The [first research paper draft (PDF)](CallingIn_Research_Paper_First_Draft.pdf)
has been added to the repository and linked from the README. It is a first
draft, not the final paper. The earlier planning notes above remain historical
context and material for revision.

The README Challenges section now covers GitHub Actions quality-check failures,
Render deployment, token use and session context, and understanding and
organizing agent-generated work. This wording reflects Shorena's account and
the development notes; it does not claim measured token savings or productivity
gains. Further paper review should verify claims and references against evidence.
