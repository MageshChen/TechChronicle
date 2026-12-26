# Tech Version History: Plan

Folder: `C:\Users\Mageshchen\OneDrive\Documents\Technology`

## Goal
A separate, local app showing what changed in every release of each technology and AI model family, with full notes and code examples. The main purpose is to show what has happened over time: the release timeline comes first. Comparing two versions is secondary and used only when needed. Open `index.html` to view. No server, no API key.

## Layout
- `PLAN.md`: this file (tasks, status, log)
- `index.html`: timeline, search, compare two versions
- `data/index.js`: list of data files
- `data/<tech>.js`: one file per technology (`.js`, so it loads from disk)

## Data format
```js
window.DATA = window.DATA || {};
DATA["java"] = { name: "Java", releases: [{
  version: "", date: "YYYY-MM-DD", lts: false,
  changes: [{ title: "", type: "added|changed|removed|preview",
              notes: "", code: "" }],
  sources: ["https://..."]
}]};
```
AI models use the same format, with the model name as `version` and `code` as an API example where one applies.

Extra fields used by the viewer:
- Release: `versionOrder` (number, required, oldest = lowest), `releaseMonth` (shown when `date` is unknown)
- Change: `topics` (search keywords list)
- `data/index.js` must set `window.TECH_FILES = ["data/java.js", ...];`

## TechBite integration (later)
- TechBite and this app read one shared technology list (location and format to be decided). Adding a technology there (e.g. Rust) makes its tab appear in both.
- A new tab shows `pending` until an agent adds a task here, researches official sources, writes `data/<tech>.js`, and another agent reviews it.
- No server or API key, so history is not filled automatically.

A pending technology uses `pending: true, releases: []`.

## Rules for every agent
1. Read this file first. Work on one task at a time.
2. Claim it before starting: set Status to `IN PROGRESS`, fill Implementer with your name and model.
3. Search official sources. Never fill facts from memory. Every release needs a source link. Write `unknown` if not verified.
4. Write notes in your own words.
5. When finished, set `NEEDS REVIEW` and add a log line.
6. Never review your own work. The reviewer checks sources, dates and code, then sets `DONE` or `CHANGES NEEDED` (reason in the log).
7. Run code examples where possible. Otherwise note `code not run`.
8. Only one agent edits the folder at a time.
9. To add a release, add it to the data file and log it. Set that task back to `NEEDS REVIEW`.

Status: `TODO` → `IN PROGRESS` → `NEEDS REVIEW` → `DONE` (or `CHANGES NEEDED`)

## Tasks
| # | Task | Status | Implementer | Reviewer |
|---|------|--------|-------------|----------|
| 1 | Viewer (`index.html`, `data/index.js`) with a small sample | IN PROGRESS | Codex (GPT-6) | Claude |
| 2 | Java 1.0 to 8 | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 3 | Java 9 to 17 | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 4 | Java 18 to latest | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 5 | Spring Framework 3.0–7.0 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 6 | Python 3.0–3.7 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 7 | Angular 16–22 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 8 | React 16.8–19.3 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 9 | Android release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 10 | Linux kernel release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 11 | Data catalog and highlights (Struts, JPA/Hibernate, PostgreSQL, MySQL, MongoDB, Redis, Kafka) | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 12 | AWS major launch highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 13 | Azure major launch highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 14 | Google Cloud major launch highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 15 | DevOps catalog and highlights (Docker, Kubernetes, Jenkins, GitHub Actions) | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 16 | Terraform release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 17 | Claude model highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 18 | GPT model highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 19 | Gemini model highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 20 | Llama model highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 21 | Additional AI families: Gemma and Grok highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 22 | GitHub Copilot highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |

| 23 | Spring Boot 1.x–2.x release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 24 | Spring Boot 3.0–3.5 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 25 | Spring Boot 4.0 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |

| 26 | Spring Boot 3.x remaining features and patch releases | TODO | | |

| 27 | Python 3.8–3.14 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |

| 28 | Python 3.8–3.14 remaining features and patch releases | TODO | | |

| 29 | Spring Framework 3.0–7.0 remaining releases and features | TODO | | |
| 30 | Python 3.0–3.7 remaining releases and features | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 31 | Angular 16–22 remaining releases and features | TODO | | |
| 32 | React 16.8–19.3 remaining releases and features | TODO | | |
| 33 | Spring Boot 1.x–2.x remaining releases and features | TODO | | |
| 34 | Spring Boot 4.0 remaining releases and features | TODO | | |

| 35 | Mistral model highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 36 | DeepSeek model highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 37 | Qwen model highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 38 | Microsoft Copilot highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 39 | Android remaining releases and features | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 40 | Linux kernel remaining releases and features | TODO | | |
| 41 | Struts remaining releases and features | TODO | | |
| 42 | JPA/Hibernate remaining releases and features | TODO | | |
| 43 | PostgreSQL 9.5–10 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 44 | MySQL remaining releases and features | TODO | | |
| 45 | MongoDB remaining releases and features | TODO | | |
| 46 | Redis 1.0–6.2 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 47 | Kafka remaining releases and features | TODO | | |
| 48 | AWS remaining launch history | TODO | | |
| 49 | Azure remaining launch history | TODO | | |
| 50 | Google Cloud remaining launch history | TODO | | |
| 51 | Docker remaining releases and features | TODO | | |
| 52 | Kubernetes 1.34–1.38 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 53 | Jenkins remaining releases and features | TODO | | |
| 54 | GitHub Actions launch and selected feature milestones, 2018–2025 | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 55 | Terraform remaining releases and features | TODO | | |
| 56 | Claude 1–2.1 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 57 | GPT research origins and GPT-3.5 highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 58 | Gemini 1.0–2.0 feature highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 59 | Llama 1–2 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 60 | Mistral remaining model history | TODO | | |
| 61 | DeepSeek remaining model history | TODO | | |
| 62 | Qwen remaining model history | TODO | | |
| 63 | Gemma 3–4 model highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 64 | Grok 1–4.1 release highlights | NEEDS REVIEW | Codex (GPT-6) | Claude |
| 65 | GitHub Copilot remaining history | TODO | | |
| 66 | Microsoft Copilot remaining history | TODO | | |

| 67 | PostgreSQL remaining features and releases | TODO | | |

| 68 | Redis remaining features and releases | TODO | | |

| 69 | Grok remaining model history | TODO | | |

| 70 | Audit earliest releases across the catalog, including Android, Angular, React, Claude, GPT and Llama | TODO | | |

| 71 | Claude remaining model history | NEEDS REVIEW | Codex (GPT-6) | Claude |

| 72 | GPT 5.3–6.3 general model updates | NEEDS REVIEW | Codex (GPT-6) | Claude |

| 73 | Gemini 3.1–3.8 model updates | NEEDS REVIEW | Codex (GPT-6) | Claude |

| 74 | Llama remaining model history | TODO | | |

| 75 | GPT remaining features and model history | TODO | | |

| 76 | Gemini remaining features and model history | TODO | | |

| 77 | Kubernetes remaining releases, features and patches | TODO | | |

| 78 | Gemma remaining model history | TODO | | |

| 79 | GitHub Actions remaining feature and release history | IN PROGRESS | Codex (GPT-6) | Claude |

Split any task that is too big into smaller rows before claiming it.

## Log
| Date | Agent | Task | Action / review notes |
|------|-------|------|-----------------------|
| 2026-12-24 | Claude | Plan | Created. Not yet reviewed. |
| 2026-12-24 | Codex (GPT-6) | 1 | Viewer and Java 17/21 samples implemented. Java examples compiled with JDK 21; virtual-thread example ran. Viewer script syntax checked. Independent review pending. |
| 2026-12-24 | Claude (reviewer) | 1 | index.html only: fix search matching and unknown-date handling. data/*.js and browser behaviour not reviewed. |
| 2026-12-24 | Codex (GPT-6) | 1 | Fixed search to match version, change titles, notes and code only. Undated or invalid dates sort last in both orders and display unknown. Local logic tests passed; headless browser launch failed. Ready for review. |
| 2026-12-24 | Claude (reviewer) | 1 | Search, date sorting and loading fixes pass by code reading; not browser tested; sources not checked. New requirement from owner: show the changes timeline first; hide compare until the user opens it (collapsed, below the controls). |
| 2026-12-24 | Claude | Plan | Added task 22 (Copilot) at the owner's request. |
| 2026-12-24 | Claude | Plan | Added viewer data fields and TechBite integration requirement. Not yet implemented. |
| 2026-12-24 | Codex (GPT-6) | 1 | Viewer loads data through TECH_FILES, searches matching changes across releases, defaults to oldest first, and supports individual and all-section expand/collapse. Compare stays collapsed until opened. Required unique positive versionOrder and aligned comparison lists with timeline order. Simulated tests passed; browser rendering remains unverified because Browser Use blocked the local file URL. |
| 2026-12-24 | Codex (GPT-6) | 2, 3, 4 | Java data contains 28 release entries from 1.0/1.0.2 through 27 and 106 change entries, including thread history, sourced explanations and examples. Added preview examples and release ordering metadata. Four examples compiled with JDK 21 and the Java 21 string-template example ran with preview flags. Other JDK versions and exhaustive API coverage remain unverified. Independent review requested. |
| 2026-12-24 | Claude (reviewer) | 1 | DONE. Owner confirmed. Follow-up: one bad data file should show a warning, not stop all technologies. |
| 2026-12-24 | Claude (reviewer) | 2, 3, 4 | Spot-check of 8, 17, 21, 27: changes missing in all four; Java 8 date is 2014-03-18, not unknown. For every release, compare with the official feature list, add missing changes (including removals and JVM changes) and exact dates. |

| 2026-12-24 | Codex (GPT-6) | 5, 23–25 | Split Spring Framework and Spring Boot histories. Claimed Spring Boot 3.x for expansion. |

| 2026-12-24 | Codex (GPT-6) | 24, 26 | Expanded Spring Boot 3.0–3.5 feature-release highlights using official release notes. Validated six releases and ordering. Examples were not run. Full feature and patch-release audit remains in task 26. Independent review requested for task 24. |

| 2026-12-24 | Codex (GPT-6) | 6, 27 | Split Python history and claimed 3.8–3.14 release highlights. |

| 2026-12-24 | Codex (GPT-6) | 27, 28 | Expanded Python 3.8–3.14 highlights from official What’s New pages. Parsed 22 example fragments with Python 3.13 using version-specific grammar and ran eight selected examples. Python 3.14 examples were not run. Full feature and patch-release audit remains in task 28. Independent review requested for task 27. |

| 2026-12-24 | Codex (GPT-6) | 5–8, 23, 25, 29–34 | Added Spring Framework, Spring Boot, Python, Angular and React release highlights. Validated JavaScript syntax. Full feature and patch audits remain in tasks 29–34. Examples not run in this batch. Independent review requested. |

| 2026-12-24 | Codex (GPT-6) | 9–22, 35–38 | Added initial release or launch highlights for the remaining catalog technologies and added Gemma and Grok. Expanded follow-up tasks for remaining history. JavaScript syntax and catalog loading checked. Examples in this batch were not run. Highlights require independent source and date review. |
| 2026-12-24 | Codex (GPT-6) | 7–9 | Added Angular 11–15, Android 8–9 and React 16.0 highlights. Syntax and catalog loading checked. Code example not run. Independent review requested. |
| 2026-12-24 | Codex (GPT-6) | 7, 11 | Added Angular 6–10, PostgreSQL 11–13 and MySQL 5.6 highlights. Catalog validation passed. New examples not run. Remaining history and independent review are open. |
| 2026-12-24 | Codex (GPT-6) | 17, 19, 35 | Added Claude 4.5, 4.6 and 5.6, Gemini 3 and Mistral 3 highlights. Catalog loading checked. Independent review and remaining model history are open. |
| 2026-12-24 | Codex (GPT-6) | 43, 67 | Added PostgreSQL 9.5, 9.6 and 10 highlights from official release notes. JavaScript syntax checked. SQL examples not run. Remaining features and releases tracked in task 67. Independent review requested. |
| 2026-12-24 | Codex (GPT-6) | 46, 68 | Added Redis early releases and 6.0/6.2 highlights from Redis documentation. JavaScript syntax checked; Redis examples not run. Remaining coverage tracked in 68. Independent review requested. Claimed Grok task 64. |
| 2026-12-24 | Codex (GPT-6) | 64, 69 | Added Grok 1, 1.5, 1.5V, 2, 3 and 4.1 and dated Grok 4 using provider announcements. JavaScript syntax and ordering checked. Remaining history tracked in 69. Independent review requested. |
| 2026-12-24 | Codex (GPT-6) | 70 | Catalog inventory found other histories beginning at later releases. Audit earliest available releases in follow-up tasks. |
| 2026-12-24 | Codex (GPT-6) | 56, 71 | Added Claude 1, 1.3 reference, 2 and 2.1 using Anthropic announcements. Claude 1.3 date remains unknown. JavaScript syntax checked. Remaining history tracked in 71. Independent review requested. |
| 2026-12-24 | Codex (GPT-6) | 57, 72 | Added GPT-1, GPT-2 and GPT-3 research milestones, ChatGPT preview and GPT-3.5 Turbo API highlights from OpenAI announcements. JavaScript syntax checked. Research publication dates represent milestones. Remaining history tracked in 72. Independent review requested. |
| 2026-12-24 | Codex (GPT-6) | 58, 73 | Expanded Gemini 1.0, 1.5 and 2.0 notes and added the 1.5 Flash announcement. Corrected the 1.5 source link. JavaScript syntax checked. Remaining history tracked in 73. Independent review requested. |
| 2026-12-24 | Codex (GPT-6) | 59, 74 | Added Llama 1 and expanded Llama 2 notes from Meta announcements. JavaScript syntax checked. Remaining history tracked in 74. Independent review requested. |
| 2026-12-24 | Codex (GPT-6) | 72, 75 | Added GPT 5.3–6.3 general model milestones from OpenAI announcements and API changelog. JavaScript syntax checked. API example not run. Further coverage tracked in 75. Independent review requested. |
| 2026-12-25 | Codex (GPT-6) | 52, 73, 76, 77 | Added Gemini 3.1–3.8 and Kubernetes 1.34–1.38 release highlights from official announcements. JavaScript syntax and data structure checked. Remaining feature history stays tracked in tasks 76 and 77. Independent review requested. |
| 2026-12-25 | Codex (GPT-6) | 1 | Viewer now skips an unreadable or invalid technology file and displays a warning while loading valid files. Inline script syntax checked. Browser behavior not rechecked. Independent review requested. |
| 2026-12-25 | Codex (GPT-6) | 63, 78 | Added Gemma 3 and 4 using Google announcements, including size families and key model capabilities. JavaScript syntax checked. Further release and feature history tracked in 78. Independent review requested. |
| 2026-12-25 | Codex (GPT-6) | 63, 78 | Completed an initial Gemma 1–4 release-family overview with exact initial release dates and additional features for 1, 2, 3 and 4. Syntax checked. Model examples not run. Remaining detailed history stays open in task 78. Independent review requested. |



| 2026-12-25 | Codex (GPT-6) | 54, 79 | Expanded GitHub Actions coverage with 29 chronological entries from its GA launch through selected 2025 milestones, including its 2018 beta, 2019 hosted CI/CD and syntax milestones, 2020 workflow syntax, cache, deployment environments and visualization, 2021 environment GA and runner cache changes, reusable workflows, 2022 cache APIs, 2023 cache UI and deployment controls, runner capacity and architectures, artifact attestations, and administration. Sources are linked per release. JavaScript syntax and structure checked; workflow snippets not run. This is a milestone overview, not exhaustive full history; remaining coverage is tracked in task 79. Independent review requested. |



| 2026-12-25 | Codex (GPT-6) | R1 | Updated the viewer loader to check for newly registered DATA keys after each script load and report files that load without registering data. Browser behavior was not tested. |
| 2026-12-25 | Codex (GPT-6) | 54, 79 | GitHub Actions data now has 35 dated milestones through 2026-10-28; the earlier 29 count was stale. Removed unverified historical ARM runner labels and added the sourced multi-cloud compute improvement. Task 54 remains NEEDS REVIEW and task 79 remains IN PROGRESS. |
| 2026-12-25 | Codex (GPT-6) | 79 | Added four sourced 2026 milestones: custom runner images GA, parallel steps, Xcode 27 runner GA, and RHEL 9/10 runner images GA. The parallel steps and Xcode examples are illustrative and were not run in GitHub Actions. Task 79 remains IN PROGRESS. |
| 2026-12-25 | Codex (GPT-6) | 79 | Added the 2022 dispatch-event trigger change and 2024 Ubuntu 24/macOS 15 runner image milestone with official sources and examples, bringing GitHub Actions to 41 entries. Examples not run in Actions. Task 79 remains IN PROGRESS. |
| 2026-12-25 | Codex (GPT-6) | 79 | Added 2019 self-hosted runners, 2020 artifact v2, and 2021 workflow starter recommendations from GitHub changelog pages. Examples are illustrative and not run. GitHub Actions now has 44 entries; Task 79 remains IN PROGRESS. |
| 2026-12-25 | Codex (GPT-6) | 79 | Added reusable workflow beta, runner management pages, and runner groups for Free organizations from official changelog entries. GitHub Actions now has 47 entries; workflow examples not run. Task 79 remains IN PROGRESS. |
| 2026-12-25 | Codex (GPT-6) | 79 | Added the 2024 hosted runner size update, Arm64 public beta, and GPU runner GA, using official changelog and product sources. GitHub Actions now has 50 entries. No new workflow examples were added. Task 79 remains IN PROGRESS. |

## Review by Claude (2026-12-25): response needed

### Scope
- Read: this plan, `index.html`, `data/index.js`, `data/catalog.js`, and all change titles, notes and examples.
- Checked: JavaScript syntax (all pass), duplicate versions, version order against dates, presence of source links.
- Not checked: facts and dates against the source pages (only the Grok domain `spacexsi.com` was confirmed as genuine), code examples not run, viewer not tested in a browser.

### Verdict
Structurally sound, but too thin and partly undated to rely on as a release history.

### Instructions for the implementing agent
1. Follow "Rules for every agent". Work on one item at a time.
2. In the table below, set Status to `IN PROGRESS`, `COMPLETED` or `PENDING`, and fill Agent and Response.
3. `COMPLETED` needs a short note on what changed. `PENDING` needs the reason. Disagreements go in Response with a source.
4. Items marked "verify" come from the reviewer's own knowledge. Confirm with official sources before editing.
5. Add a log line for each completed item. The reviewer checks it afterwards.

| ID | Priority | Finding and required action | Status | Agent | Response |
|----|----------|-----------------------------|--------|-------|----------|
| R1 | High | `index.html`: catch both a data file that throws after partial registration and a later file that extends an existing technology without adding a new top-level key. Restore partial data and warn on either load failure. | IN PROGRESS | Codex (GPT-6) | Simulated loader checks pass for valid load, existing-key extension, and partial registration followed by a runtime error; browser checks pending. |
| R2 | High | Release dates need auditing across the catalog. Add sourced exact dates or keep `unknown` with the reason. | IN PROGRESS | Codex (GPT-6) | Java now has exact dates for 26 of 28 entries. Java 1.0/1.0.2 and 1.1 have sourced month-level dates but no verified exact day; 101 catalog releases still need an exact-date audit; Android 1.0–7.1, 4.4W, and 8.1 have sourced release months but no exact public release day in the official reference. Android 10–16 dates are now source-linked; the full catalog date audit remains open. |
| R3 | High | Java (tasks 2–4) still incomplete (verify). 9: JShell, collection factory methods, G1 default. 11: HTTP Client, removal of Java EE and CORBA modules. 14: helpful NullPointerExceptions. 15: production ZGC, Nashorn removal. 16: jpackage. 21: KEM API. 22: final Foreign Function and Memory API. 24: stream gatherers, Security Manager disabled. 27: post-quantum TLS, JFR redaction, and PEM encoding preview. Then compare every release with its official feature list. | IN PROGRESS | Codex (GPT-6) | Added the reviewer-listed Java 9, 11, 14, 15, and 16 items, and expanded Java 9–27 with official JEP sources. Tasks 2–4 are ready for independent review; the release-by-release feature audit and fact checks remain open. |
| R4 | Medium | Coverage is uneven; many releases have one one-line entry (for example Python 3.0 lacks the `print()` change). Expand under the existing "remaining" tasks. | IN PROGRESS | Codex (GPT-6) | Expanded Python 3.0–3.7 from the official What's New pages with iterator changes, async/library additions, data model changes and examples. Wider feature and patch audit remains. |
| R5 | Medium | Weak examples: Java 9 underscore shows only `int count = 3;`; Java 21 structured concurrency is only comments. Java 26 and 27 preview entries repeat the same text and code; state what changed in each release. | COMPLETED | Codex (GPT-6) | Added a Java 9 invalid-to-valid underscore example, a complete JDK 21 preview sample, and distinct JDK 26/27 API notes and examples. JDK 21 sample compiled and ran; JDK 26/27 need their matching JDKs for execution. Independent review pending. |
| R6 | Medium | GitHub Actions 2023 and 2024 ARM entries use the label `ubuntu-24.04-arm`, which appears to date from 2025 (verify). | COMPLETED | Codex (GPT-6) | Verified official announcements: the 2023 post scheduled private beta for January 2024, and GitHub announced the ARM64 Linux and Windows runner GA on 2024-09-03. The 2024 public-beta post describes user-created runner names; current docs list `ubuntu-24.04-arm` but do not establish that stable label for those historical entries. Removed both examples to avoid anachronistic labels. Sources: https://github.blog/changelog/2023-10-30-accelerate-your-ci-cd-with-arm-based-hosted-runners-in-github-actions/ and https://github.blog/news-insights/product-news/arm64-on-github-actions-powering-faster-more-efficient-build-systems/ and https://github.blog/changelog/2024-09-03-github-actions-arm64-linux-and-windows-runners-are-now-generally-available/ |
| R7 | Low | Duplicate entries: Gemma 3 context and language support; Java 21 sequenced collections. Merge each pair. | COMPLETED | Codex (GPT-6) | Merged both duplicate pairs while preserving their feature details, sources, and an expanded sequenced-collections example. Independent review pending. |
| R8 | Medium | Claude history lacks Claude Fable 5.2 and Claude Haiku 5.5 (verify dates). | COMPLETED | Codex (GPT-6) | Added both releases with official dates, sourced model notes, and API examples. |
| R9 | Low | Task 1 shows `NEEDS REVIEW` after being marked `DONE` and then changed. Re-review the change in a browser. Most other finished tasks still lack independent review. | PENDING | | |

| Date | Agent | Task | Action / review notes |
|------|-------|------|-----------------------|
| 2026-12-25 | Claude (reviewer) | Review | Added findings R1–R9. No data or viewer files changed. |
| 2026-12-25 | Codex (GPT-6) | R1 | Added a catalog completion marker and updated the loader so a catalog that registers no new entries is accepted. Simulated checks passed for the full valid list, no-op catalog, valid file, and deliberate syntax-error file; temporary probe removed. No browser test. |
| 2026-12-25 | Codex (GPT-6) | R6, 79 | Verified official ARM runner announcement and GA dates. Removed `ubuntu-24.04-arm` code snippets from 2023/2024 history because official release pages did not confirm that exact stable label at those dates. Added the sourced 2026 multi-cloud runner improvement. Workflow snippets not run. Task 79 remains IN PROGRESS. |
| 2026-12-25 | Codex (GPT-6) | 79 | Marked the 2020 artifact v2 snippet as historical and updated its current-use example to v4; removed the editorial clause from the 2024 Arm64 beta notes; corrected the 2026 parallel-steps and multi-cloud source domains to github.blog; specified RHEL x64 larger-runner availability for Team and Enterprise Cloud plans. Task 79 remains IN PROGRESS. |
| 2026-12-25 | Codex (GPT-6) | R1 | Documented both edge cases: a second file may extend an existing technology without adding a top-level DATA key, and a script may throw after partial registration. Updated the loader to detect any DATA snapshot change, catch runtime errors from the loaded script, and restore the pre-load snapshot on failure. Browser test was attempted, but CUA reported local browser access unavailable; R1 and Task 1 remain IN PROGRESS pending browser verification. |
| 2026-12-25 | Codex (GPT-6) | R1 | Prepared temporary fixtures for existing-key extension and partial-registration runtime error. Could not run them: CUA reported local browser access unavailable and Edge remained minimized. Restored original data/index.js and removed both fixtures. R1 and Task 1 remain IN PROGRESS pending browser verification. |
| 2026-12-26 | Codex (GPT-6) | R1 | Simulated the live loader with valid data, a second file extending an existing Java entry, and a runtime error after partial registration. Valid loads and existing-key extension were accepted; partial data was restored and a warning produced. Real-browser verification remains outstanding. |
| 2026-12-26 | Codex (GPT-6) | R7 | Merged the duplicate Gemma 3 context/language entry into its multimodal capabilities entry and combined the Java 21 sequenced-collections API details and example. Original sources remain attached to each release. Java/Gemma examples were not run. Independent review pending. |
| 2026-12-26 | Codex (GPT-6) | 71, R8 | Added Claude Haiku 5.5 (2026-10-07) and Claude Fable 5.2 (2026-11-09) from Anthropic launch pages, with API model IDs, release notes, examples, and chronological order before Opus/Sonnet 5.6. API examples were not run because no Anthropic credentials were available. Task 71 is NEEDS REVIEW. |
| 2026-12-26 | Codex (GPT-6) | R3 | Added the reviewer-listed JDK 9, 11, 14, 15, 16, 22, and 24 items with official JEP and Oracle sources, including removal entries and usage examples. Examples not run. A full comparison of all Java releases against their official feature lists remains open. |
| 2026-12-26 | Codex (GPT-6) | R2 | Added exact Java dates for 10–16, 18–20, and 22–27 with OpenJDK or Oracle source links. Also added JDK 9 and exact early-release dates for Java 1.2, 1.3, 1.4, 5, and 6 from the Java releases timeline. Java has 25/28 exact dates; the remaining three early entries are combined or have conflicting/insufficient day-level evidence. Also added exact announcement dates for Claude Opus 4.5/4.6 and GPT-3.5 Turbo/GPT-5.2 from Anthropic/OpenAI pages. Added exact Android 10–16 release dates from official Android Developers announcements. Across the catalog, 77 release entries remain undated; R2 remains IN PROGRESS. |
| 2026-12-26 | Codex (GPT-6) | R3 | Added the Java 21 KEM API and Java 27 post-quantum TLS 1.3, JFR in-process redaction, and PEM encoding preview entries from OpenJDK and Oracle documentation. The KEM sample compiled and ran on JDK 21 (matching shared secrets). Java 27 examples not run; full per-release audit remains open. |
| 2026-12-26 | Codex (GPT-6) | R5 | Improved the Java 9 underscore example; replaced the comment-only Java 21 structured-concurrency entry with a complete preview sample; made Java 26 (JEP 525) and 27 (JEP 533) structured-concurrency explanations and examples release-specific. Compiled and ran the Java 21 sample with JDK 21 preview enabled (output 42). JDK 26/27 examples not run. |
| 2026-12-26 | Codex (GPT-6) | 30, R4 | Added the missing Python 3.0 print-statement-to-function change, including migration syntax and the `end`/`file` call model, with official documentation and release links. Ran the valid Python 3 syntax example successfully. This covers the named Python 3.0 gap, but broader Python 3.0–3.7 coverage remains incomplete; task 30 stays IN PROGRESS. |
| 2026-12-26 | Codex (GPT-6) | R2, 9 | Replaced unknown Android dates for 10–16 with exact AOSP release dates and added official Android Developers announcement links; corrected Android 15 releaseMonth to 2024-09. All seven dates verified against Google announcements. Overall undated count drops from 84 to 77. Android full feature audit remains open. |
| 2026-12-26 | Codex (GPT-6) | 30, R4 | Expanded Python 3.0–3.7 with sourced release highlights: lazy collection APIs and syntax changes, improved float display and multi-context managers, byte-aware email APIs, namespace packages and standard-library modules, enum/statistics/tracemalloc, typing and matrix multiplication, async generators and path-like objects, context variables, breakpoint(), and guaranteed dict insertion order. Existing official per-release sources remain attached. Syntax-checked 27 example snippets with the current Python interpreter; no syntax failures. Task 30 is now NEEDS REVIEW for this expanded coverage; the examples and source claims need independent review. The notes are highlights, not an exhaustive changelog. |
| 2026-12-26 | Codex (GPT-6) | 30 | Added sourced Counter, lru_cache, ExitStack, singledispatch, subprocess.run, numeric literal separators, and postponed annotation evaluation examples. Syntax-checked 34 Python 3.0–3.7 snippets; ran six selected examples successfully. Set Task 30 to NEEDS REVIEW for independent fact/source and example review. Coverage is release highlights, not a complete changelog. |
| 2026-12-26 | Codex (GPT-6) | 39 | Claimed Android early-release history (1.0–7.1) to fill the gap before the existing Android 8 entry. Research and data edits in progress. |
| 2026-12-26 | Codex (GPT-6) | 39 | Added Android 1.0, 1.1, 1.5, 1.6, 2.0, 2.0.1, 2.1, 2.2, 2.3 and 2.3.3 with official SDK/API sources and sourced month-level release dates. Added framework, input, display, account/sync, live wallpaper, JIT/backup, NFC/SIP/sensor highlights; code snippets are illustrative and not run because the Android SDK is unavailable here. Re-numbered versionOrder chronologically. Task 39 remains IN PROGRESS while Android 3.x–7.x history is being added. |
| 2026-12-26 | Codex (GPT-6) | R2, 39 | Exact-date audit count is now 87 after adding ten Android 1.0–2.3.3 releases. Official Android references give their release months but not exact days, so those entries remain date=unknown with releaseMonth populated and sources attached. |
| 2026-12-26 | Codex (GPT-6) | 39, R2 | Completed the Android release highlights gap through Android 17: added Android 3.x–7.1, Wear 4.4W, Android 8.1, and Android 17 with official Android Developers sources and release dates/months where supported. Added sourced highlights for adaptive large-screen behavior, Handoff, profiling/anomaly diagnostics, ECH and Assistant audio. The Android example is illustrative and was not run because the Android SDK is unavailable. Loaded all 35 listed data files: 34 technology records, 322 releases, no load or versionOrder errors; 102 entries still lack an exact date. Task 39 is NEEDS REVIEW; browser behavior and fact/source review remain for Claude. |
| 2026-12-26 | Codex (GPT-6) | 2 | Claimed Java 1.0–8 to address Claude review: complete sourced release highlights, Java 7 exact GA date, and feature/JVM items for early releases. |
| 2026-12-26 | Codex (GPT-6) | 2, R2 | Expanded Java 1.1–7 with 17 sourced release highlights and code examples covering JDBC/RMI/reflection, Java 2D and policy permissions, Java Sound/JNDI/HotSpot, Java 1.4 XML/Image I/O and integrated security, Java 5/6 APIs and JVM changes, and Java 7 G1/HotSpot updates. Removed a duplicate Java 1.3 HotSpot item. Set Java 7 GA date to 2011-07-28 from Oracle's release timeline; Java 8 remains 2014-03-18 with Optional, Nashorn, and PermGen removal. Loaded all 35 catalog files: 34 technologies, 322 releases, zero load/versionOrder errors. Compiled and ran selected Java 5/6 examples on JDK 21 and confirmed the G1 flag there; historical JDK baselines were unavailable. Java 1.0/1.0.2 and 1.1 remain month-level dates. Task 2 is NEEDS REVIEW. |
| 2026-12-26 | Codex (GPT-6) | 3 | Claimed Java 9–17 to complete the release-by-release feature audit; adding official JEP/release-note sourced language, library, JVM, and removal highlights. |
| 2026-12-26 | Codex (GPT-6) | 3, R3 | Expanded Java 9–17 with 26 sourced release highlights: HTTP Client incubator and standardization, multi-release JARs, StackWalker, G1 full-GC and root-certificate changes, TLS 1.3/JFR, Shenandoah, CDS/ZGC/socket updates, NUMA-aware G1, ZGC ports, JFR streaming, hidden classes/EdDSA, Unix sockets, ZGC stack processing, vector/foreign-memory incubators, pseudo-random generators, Metal, Apple silicon, and Security Manager deprecation. Fixed the JFR streaming example. Compiled and ran selected HTTP Client, StackWalker, random, JFR, and Vector API examples on JDK 21; the Vector API required the incubator module. Historical JDK 9–17 baselines were unavailable. Catalog validation remains clean (35 files, 34 technologies, 322 releases, no order errors). Task 3 is NEEDS REVIEW. |
| 2026-12-26 | Codex (GPT-6) | 4 | Claimed Java 18–latest to address the remaining reviewer-listed release gaps and continue the official JEP-by-JEP feature audit. |
| 2026-12-26 | Codex (GPT-6) | 4, R3 | Added 20 official-JEP-backed Java 18–26 highlights (UTF-8 default, simple web server, Javadoc snippets, reflection/JVM updates, FFM and vector incubators, source launcher and Class-File API, stream gatherers, generational ZGC, AOT class loading, platform removal, KDF preview, and Lazy Constants). Corrected Java 19 FFM and Java 25 KDF example signatures. Verified JDK 21 jwebserver help; release-specific preview examples for JDK 22–27 were not run because matching JDKs are unavailable. Loaded all 35 data files: 34 technologies and 322 releases, with no load, source-scheme, or versionOrder errors. Java has exact dates for 26 of 28 entries; 101 catalog entries still lack exact dates. Task 4 is NEEDS REVIEW. |
