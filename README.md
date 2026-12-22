# Interview Sprint

A self-contained study web app for technical interviews in **Full-Stack Developer** and **Application Support / Analyst** roles. Everything runs locally in the browser; progress is saved in `localStorage`.

## Run it

Use the local server — the runnable SQL labs load WebAssembly (`sql-wasm.wasm`), which browsers block on `file://`.

```powershell
npm start
# or
node server.js
```

Then open <http://localhost:4173>.

## What's inside

- **Fundamentals (8 runnable labs)** — the *Start here* tab. Short 5–8 minute basics, each with a lab you actually run in the browser:
  - **SQL basics (4):** SELECT/WHERE/ORDER BY, COUNT/SUM/GROUP BY/HAVING, LEFT JOIN & missing rows, safe UPDATE. Runs against a real in-browser SQLite database (via `sql.js`) with a small `members` / `contributions` / `payments` schema.
  - **JavaScript basics (3):** functions & return values, arrays/objects with `filter`/`map`, async/await & API errors. Runs in a dedicated Web Worker with test calls and a 3-second timeout.
  - **React basics (1):** components, props and JSX, written as a runnable string-returning component.
  - Each lab shows the idea → lets you write/run code → compares with the expected result → links to the matching assessment class.
- **Dashboard** — readiness score, next best action, today's focus, module status.
- **Plan & Schedule** — two-day sprint blocks, review day and interview-day checklist.
- **Classes (9)** — SQL on SQL Server, JavaScript/TypeScript, React, REST APIs & auth, Git/CI-CD/testing, Production support/ITIL/RCA/DR, .NET/VBScript/Java awareness, Security/cloud/observability, Behavioral/pitch/company context. Assessment-style depth, each with a class quiz (70% pass bar).
- **Mock Assessment** — 25 mixed questions, 60-minute timer, auto-submit, topic breakdown, answer review.
- **Interview Drill** — 23 interview questions with hints, answer plans and self-rating.
- **Flashcards** — 70+ key terms; filter by needs-review/mastered.
- **Review Queue** — missed quiz/mock questions collected automatically.
- **Pitch & Stories** — editable 90-second pitch template, "Why this organisation?", STAR story builder and printable cheat sheet.
- **Checklist** — before-interview tasks, what to pack, logistics.
- **Settings** — export/import progress as JSON, reset.

## Design assets

- **Brand mark** — `assets/brand-logo.svg`, a custom neutral mark for this project.
- **Class logos** — `assets/class-logos/`: SQL Server, JavaScript, TypeScript, React, Node.js, Git, .NET and Java from [Devicon](https://devicon.dev/) (MIT); IT service-management, security and behavioural emblems are custom SVGs made for this app.
- **Fonts** — bundled locally in `assets/fonts/`: **Source Sans 3** for body/UI and **Source Serif 4** for headings (SIL Open Font License, via Fontsource). No internet is needed to load them.
- **SQL lab engine** — `assets/vendor/sql-wasm.js` + `sql-wasm.wasm` from [sql.js](https://github.com/sql-js/sql.js) (MIT). The mini database is rebuilt in memory for every check.

## Notes

- Pass bar for class quizzes and the mock assessment is **70%**.
- **Next best action** walks you through the 8 Fundamentals labs first, then the 9 classes, mock, drill and logistics.
- Readiness weights: Fundamentals 20% · Classes 20% · quiz average 25% · mock best 15% · interview drill 10% · checklist 10%.
- Lesson/quiz tasks in the plan are auto-ticked when the lesson is marked complete **and** the quiz is passed. The Day 1 "Fundamentals first" task auto-ticks when all 8 labs are passed.
- SQL labs need the local server (http://localhost:4173); JavaScript labs run in a dedicated Web Worker and need no server features.
- Progress lives in this browser only. Use **Settings → Export progress** to back it up.
- The mock assessment timer runs continuously while the attempt is active; navigating away discards an unfinished attempt.
