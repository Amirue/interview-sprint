SPRINT_DATA.drills = [
  {
    id: 'd01', cat: 'Opening',
    q: 'Tell me about yourself.',
    hint: 'Aim for 90 seconds: who you are → what you build → proof → why this role. Do not recite your CV.',
    plan: `<ul><li><strong>Who:</strong> [Your Name], [role], [X years] of experience, [degree] from [university].</li><li><strong>Current:</strong> [Company] — [what you do: e.g. develop, enhance and troubleshoot live web applications] using [key technologies], plus hosting, integrations and production support.</li><li><strong>Proof:</strong> [Project Name] using [stack] — [scale/outcome]. Also mention [another project or contribution].</li><li><strong>Why here:</strong> the chance to work on systems where availability and data integrity matter. Strong in [your strengths]; eager to learn the team's stack and processes.</li><li><strong>Delivery:</strong> calm pace, clear numbers, stop after the last sentence. Use your edited pitch in Pitch & Stories.</li></ul>`
  },
  {
    id: 'd02', cat: 'Opening',
    q: 'Why this organisation, and why this role?',
    hint: 'Connect the organisation\'s mission → role fit → your experience. Avoid "any stable job".',
    plan: `<ul><li><strong>Mission:</strong> [specific thing the organisation does] — why that matters and why reliability/data integrity are important here.</li><li><strong>Why this team:</strong> the mix of building/enhancing modern systems and supporting mission-critical ones matches what you already do (features + production maintenance).</li><li><strong>Why you:</strong> production experience with live applications, relevant projects, strong web fundamentals, understanding of careful change and a willingness to learn the legacy/enterprise stack with structured mentoring.</li><li><strong>Growth:</strong> you want to become an engineer who can both build and safely support enterprise systems — long-term with this team.</li></ul>`
  },
  {
    id: 'd03', cat: 'Opening',
    q: 'Why are you leaving your current role?',
    hint: 'Stay positive and forward-looking. Never badmouth your employer.',
    plan: `<ul><li><strong>Appreciate what you have:</strong> strong ownership, broad exposure, real systems delivered for clients or users.</li><li><strong>What you want next:</strong> enterprise-scale systems, structured SDLC + support processes, deeper backend/database work, mentoring.</li><li><strong>Fit:</strong> this role combines development and production support, which is exactly the direction you want.</li><li><strong>Signal:</strong> be ready to state your notice period honestly.</li></ul>`
  },
  {
    id: 'd04', cat: 'Experience',
    q: 'Walk me through a project you\'re proud of. What did you build and what was your role?',
    hint: 'Architecture → key flows → scale → one measurable result → what you personally owned.',
    plan: `<ul><li><strong>What:</strong> [Project Name] — [what the system does and who uses it].</li><li><strong>Stack:</strong> [frontend], [backend], [database], [integrations].</li><li><strong>Scale:</strong> [number of users/events/records or other measurable scope].</li><li><strong>Result:</strong> [one specific improvement with a number, e.g. latency, reliability, adoption].</li><li><strong>Ownership:</strong> be accurate about what you personally built vs what the team or AI tools contributed. Explain one hard design decision and one bug you fixed.</li><li><strong>Link to role:</strong> data integrity, working under pressure, production support.</li></ul>`
  },
  {
    id: 'd05', cat: 'Experience',
    q: 'Tell me about a team project or platform you contributed to.',
    hint: 'Say "contributed to" if it was a team effort. Focus on the features you owned and how you tested them.',
    plan: `<ul><li><strong>What:</strong> [platform] serving [users] with [key workflows].</li><li><strong>Stack:</strong> [frontend], [backend], [database].</li><li><strong>Scale:</strong> [number of users/records].</li><li><strong>Your contribution:</strong> be specific about the features you built and how you verified them; mention roles/permissions or data correctness if relevant.</li><li><strong>Link to role:</strong> REST APIs, data correctness, working with existing code and stakeholders.</li></ul>`
  },
  {
    id: 'd06', cat: 'Experience',
    q: 'Tell me about a time you maintained or supported production systems.',
    hint: 'Talk about live applications, troubleshooting, security and reliability — and how you avoided breaking things.',
    plan: `<ul><li><strong>Scope:</strong> [number/type of live sites or systems] for [types of clients/users].</li><li><strong>Work:</strong> responsive pages, components, CMS structures, third-party integrations (email, payments, analytics).</li><li><strong>Support:</strong> troubleshooting errors, hosting, domain/DNS/SSL, caching/CDN, performance and testing before production changes.</li><li><strong>Discipline:</strong> changes tested and validated before deployment; careful with live systems; clear communication with stakeholders.</li><li><strong>Link to role:</strong> experience working in production environments where uptime and confidentiality matter; comfortable debugging unfamiliar code.</li></ul>`
  },
  {
    id: 'd07', cat: 'Experience',
    q: 'Tell me about a challenging production bug you diagnosed and fixed.',
    hint: 'Pick one REAL incident (outage, config/DNS/SSL issue, API failure, data bug, event-day bug). Use STAR and bring the timeline.',
    plan: `<ul><li><strong>Situation:</strong> what was broken, for whom, when; how you found out (alert/user report).</li><li><strong>Task:</strong> impact and your responsibility; any SLA/time pressure.</li><li><strong>Action:</strong> checks in order — reproduce, logs/console/network, recent changes, infrastructure, API calls, database/data; any workaround/rollback; communication and escalation.</li><li><strong>Result:</strong> how/when restored; affected users; measurable outcome; what you did to prevent recurrence (monitoring, checklist, test, documentation).</li><li><strong>Lesson:</strong> one sentence linking to how you would handle production support in this role.</li></ul>`
  },
  {
    id: 'd08', cat: 'Experience',
    q: 'Tell me about a performance improvement you made.',
    hint: 'Be ready for follow-ups: how you measured, the bottleneck, what changed, load and trade-offs.',
    plan: `<ul><li><strong>Measure first:</strong> what exactly took the time? How did you baseline it?</li><li><strong>Root cause:</strong> the real bottleneck you found.</li><li><strong>Change:</strong> the concrete optimisation (caching, batching, removing redundant work, pre-rendering, query tuning). Use what you actually did.</li><li><strong>Verify:</strong> before/after numbers under realistic load; no new correctness issues; fallback if something fails.</li><li><strong>Result:</strong> faster users, lower cost or more capacity.</li></ul>`
  },
  {
    id: 'd09', cat: 'Technical gaps',
    q: 'You don\'t have production experience with some technologies in the role. Why should we hire you?',
    hint: 'Honest gap → transferable foundation → legacy approach → learning evidence.',
    plan: `<ul><li><strong>Own it:</strong> “Not in production yet.”</li><li><strong>Foundation:</strong> JavaScript/TypeScript, Node.js, Laravel, React, SQL; OOP, REST, databases, debugging.</li><li><strong>What you know about legacy:</strong> .NET Framework is the older Windows-only generation (C#/ASP.NET/IIS); VBScript is legacy scripting for classic ASP and Windows automation.</li><li><strong>Approach:</strong> reproduce → trace entry point/logs/data flow → smallest safe change → test → review → document.</li><li><strong>Proof of learning:</strong> one example of learning quickly under a deadline. Finish with willingness to be mentored.</li></ul>`
  },
  {
    id: 'd10', cat: 'Technical gaps',
    q: 'What about Java and microservices?',
    hint: 'Do not claim Java experience. Show conceptual understanding and transferable API work.',
    plan: `<ul><li><strong>Foundation:</strong> built backend services and REST APIs with Node.js and Laravel; OOP concepts, HTTP, JSON, SQL, authentication.</li><li><strong>Java:</strong> runs on the JVM; Spring Boot is the common framework for REST APIs/microservices — controllers, services, dependency injection. You have studied the structure; no production claim.</li><li><strong>Microservices:</strong> independent deployment/scaling vs distributed complexity, tracing and data consistency; don't split for its own sake.</li><li><strong>Attitude:</strong> ready to learn the codebase and tooling with senior guidance.</li></ul>`
  },
  {
    id: 'd11', cat: 'Technical gaps',
    q: 'You\'ve used MySQL and PostgreSQL, not MS SQL Server. How ready are you for T-SQL?',
    hint: 'Lead with relational foundation, then T-SQL specifics and safe data-fix discipline.',
    plan: `<ul><li><strong>Foundation:</strong> joins, GROUP BY/HAVING, subqueries, transactions, indexing and query debugging across MySQL/PostgreSQL.</li><li><strong>T-SQL specifics:</strong> TOP/OFFSET-FETCH, ISNULL/COALESCE, CAST, SYSUTCDATETIME, dbo schema, ROW_NUMBER, @@ROWCOUNT, parameterised queries.</li><li><strong>Safety:</strong> preview SELECT with exact WHERE, approval/backup, transaction, row count, verify, commit/rollback, audit.</li><li><strong>Honesty:</strong> I'd learn the organisation's schemas and tools quickly; SQL is a core strength I use on real projects.</li></ul>`
  },
  {
    id: 'd12', cat: 'Technical gaps',
    q: 'You have [X] years of experience; this is an entry-level role. Why apply?',
    hint: 'Show self-awareness, ambition without entitlement, and commitment.',
    plan: `<ul><li>You are early-career and comfortable joining at entry/Analyst level.</li><li>You bring real production experience + broad full-stack exposure.</li><li>Why: you want enterprise-scale systems, structured SDLC/support, mentorship and deeper backend/database skills.</li><li>Commitment: looking for a place to grow long-term, not a title bump.</li></ul>`
  },
  {
    id: 'd13', cat: 'Support scenarios',
    q: 'A production system goes down at 11 PM on a Saturday. What do you do?',
    hint: 'Structure: acknowledge → impact → checks → restore → communicate → escalate → document.',
    plan: `<ul><li><strong>Acknowledge & scope:</strong> confirm alert/ticket, what service, how many users, data/security risk, recent changes.</li><li><strong>Check & restore:</strong> monitoring, logs, dependencies, runbook; look for a safe workaround, rollback, failover or feature off. Restore service first.</li><li><strong>Communicate:</strong> tell stakeholders impact, actions and next update time; keep the ticket updated.</li><li><strong>Escalate early</strong> if outside scope, high impact or SLA risk — include what you checked and suspect.</li><li><strong>After recovery:</strong> capture timeline/evidence, hand over if needed, do a blameless RCA with prevention actions.</li></ul>`
  },
  {
    id: 'd14', cat: 'Support scenarios',
    q: 'A user says the system is down, but other users are working fine. What do you check?',
    hint: 'Separate account/permission, client environment and server-side issues.',
    plan: `<ul><li><strong>Clarify:</strong> exact screen/URL, error/screenshot, since when, one user/branch/team, which function.</li><li><strong>Client-side:</strong> browser/version, hard refresh/cache/cookies, incognito, another browser/device, extensions, pop-up blocker, VPN/proxy, network.</li><li><strong>Account:</strong> login state, permissions/role, locked/expired account, access request.</li><li><strong>Evidence:</strong> DevTools console/network errors; server logs filtered to that user/time.</li><li><strong>Device integration</strong> (printer/scanner/QR): drivers, cable, connector service, permission.</li></ul>`
  },
  {
    id: 'd15', cat: 'Support scenarios',
    q: 'How do you safely fix wrong data in production with SQL?',
    hint: 'Change control, backup, preview, transaction, row count, verify, audit.',
    plan: `<ul><li>Understand the ticket: wrong rows, expected values, impact; get approval. Never bypass change control.</li><li>Back up affected rows or confirm a restore point.</li><li>Preview using the exact SELECT and expected count; dry-run on non-prod if possible.</li><li>BEGIN TRAN; explicit UPDATE with WHERE; check @@ROWCOUNT.</li><li>Verify affected rows; COMMIT only if correct, otherwise ROLLBACK.</li><li>Record script, approver, before/after counts, ticket; update the user and document prevention.</li></ul>`
  },
  {
    id: 'd16', cat: 'Support scenarios',
    q: 'A nightly batch job failed halfway through. What do you do?',
    hint: 'Partial data + rerun safety. Say "idempotent" and "reconcile".',
    plan: `<ul><li>Check the job log and exact failed step; identify cause (timeout, lock, bad data, dependency, disk).</li><li>Find what was committed and what was not; don't assume "failed = nothing happened".</li><li>Consult the runbook; rerun only the failed/remaining part, or a verified idempotent job. Don't blindly rerun a job that could double-post payments or contributions.</li><li>Reconcile counts/totals before closing; notify stakeholders; document.</li></ul>`
  },
  {
    id: 'd17', cat: 'Support scenarios',
    q: 'A user is angry and escalates to you. What do you say?',
    hint: 'Acknowledge impact, take ownership, plain language, realistic next update. No blame or jargon.',
    plan: `<ul><li><strong>Listen and acknowledge:</strong> “I understand this is affecting your work — I'm checking it now.”</li><li><strong>Own it:</strong> no blaming other teams or saying “works on my machine”.</li><li><strong>Update:</strong> what you know so far, what you're doing, when you will update again — then actually update.</li><li><strong>Plain language:</strong> avoid jargon; confirm the user understood the next step.</li><li><strong>After:</strong> fix, confirm with the user, document the ticket, flag a recurring issue as a problem.</li></ul>`
  },
  {
    id: 'd18', cat: 'Behavioral',
    q: 'Tell me about a mistake you made.',
    hint: 'Pick a real, non-catastrophic mistake. Own it, fix it, prevent it. Never "I never make mistakes."',
    plan: `<ul><li><strong>Situation/Task:</strong> what you were doing and what went wrong.</li><li><strong>Action:</strong> how you owned and communicated it quickly, how you restored/corrected it.</li><li><strong>Result:</strong> impact contained; what you learned.</li><li><strong>Prevention:</strong> the concrete change you made afterwards (checklist, test, review step, double-check) — this is the part interviewers remember.</li></ul>`
  },
  {
    id: 'd19', cat: 'Behavioral',
    q: 'Tell me about a time you worked under pressure or disagreed with someone.',
    hint: 'Pick ONE real story (live event, tight deadline, stakeholder disagreement). Show calm, prioritisation, communication.',
    plan: `<ul><li><strong>Context:</strong> what created the pressure/conflict; who was involved.</li><li><strong>Your action:</strong> how you prioritised, gathered facts, listened to the other view, proposed a path.</li><li><strong>Result:</strong> outcome and relationship preserved.</li><li><strong>Lesson:</strong> how you now handle pressure/conflict — early communication, data over ego, clear expectations.</li></ul>`
  },
  {
    id: 'd20', cat: 'Behavioral',
    q: 'How do you use AI-assisted development tools responsibly?',
    hint: 'Mention any real AI coding tools you have used, with verification and confidentiality.',
    plan: `<ul><li><strong>How it helps:</strong> scaffolding, debugging ideas, explaining unfamiliar code, tests and documentation — describe tools you have genuinely used on real work.</li><li><strong>Verification:</strong> read and understand every output; run tests; check edge cases and security; never merge blindly — AI can hallucinate or be subtly wrong.</li><li><strong>Confidentiality:</strong> only approved tools; no client code/PII/secrets in public tools; sanitise examples.</li><li><strong>Accountability:</strong> you own the code; normal review, tests and the organisation's AI policy apply.</li></ul>`
  },
  {
    id: 'd21', cat: 'Closing',
    q: 'Are you willing to work weekends, after-hours and standby?',
    hint: 'Clear yes (if true) + relevant example + process awareness + ask about rotation.',
    plan: `<ul><li><strong>Yes:</strong> “I understand production systems need support outside office hours.”</li><li><strong>Evidence:</strong> live event support / time-sensitive releases / weekend updates you have genuinely done.</li><li><strong>How:</strong> follow runbooks, assess impact, escalate early, communicate and hand over properly.</li><li><strong>Ask:</strong> “Could you share how the standby rotation works?” Only promise what's true for you.</li></ul>`
  },
  {
    id: 'd22', cat: 'Closing',
    q: 'What are your salary expectations and notice period?',
    hint: 'Know your current salary, notice and research range. Ask for their band; be flexible on total package.',
    plan: `<ul><li><strong>Starting point:</strong> “I'm open to a package aligned with the organisation's grade band and the market for this role. Could you share the range?”</li><li><strong>If pushed:</strong> give a researched range for the role in your market — don't invent a number. Say you're flexible depending on the total package (bonus, retirement contributions, allowances, learning).</li><li><strong>Current salary:</strong> know exact figures; answer honestly.</li><li><strong>Notice period:</strong> state your actual notice and any leave plans; don't say “immediate” unless true.</li><li><strong>Other:</strong> “I'll confirm whether I need to prepare my laptop for the assessment.”</li></ul>`
  },
  {
    id: 'd23', cat: 'Closing',
    q: 'Do you have any questions for us?',
    hint: 'Always yes. Pick 3–4 that weren\'t already answered. Show interest in the work and growth.',
    plan: `<ul><li>Is the role a fixed split between development and support, or do analysts rotate?</li><li>Which applications would I support first, and how does the team balance legacy maintenance with modern development?</li><li>How does mentoring and code review work for entry-level analysts?</li><li>What does the after-hours/standby and weekend deployment rotation look like?</li><li>What would success look like in the first six months? Does the organisation support certifications like ITIL 4 Foundation?</li></ul>`
  }
];

SPRINT_DATA.mock = {
  id: 'mock',
  title: 'Full Mock Assessment',
  minutes: 60,
  pass: 70,
  questions: [
    {
      id: 'm01', topic: 'SQL',
      q: 'Tables: <code>dbo.contributions(id, member_no, period_date, amount)</code>. Which query returns each member\'s total 2026 contribution, only for members whose total is greater than 10,000?',
      opts: [
        `<code>SELECT member_no, SUM(amount) AS total FROM dbo.contributions WHERE period_date &gt;= '20260101' AND period_date &lt; '20270101' GROUP BY member_no HAVING SUM(amount) &gt; 10000;</code>`,
        `<code>SELECT member_no, SUM(amount) AS total FROM dbo.contributions WHERE period_date &gt;= '20260101' AND period_date &lt; '20270101' AND SUM(amount) &gt; 10000 GROUP BY member_no;</code>`,
        `<code>SELECT member_no, SUM(amount) AS total FROM dbo.contributions WHERE period_date &gt;= '20260101' AND period_date &lt; '20270101' GROUP BY member_no ORDER BY SUM(amount) &gt; 10000;</code>`,
        `<code>SELECT member_no, amount AS total FROM dbo.contributions WHERE period_date &gt;= '20260101' AND period_date &lt; '20270101' GROUP BY member_no;</code>`
      ],
      a: 0,
      exp: 'Aggregate the filtered rows with SUM(amount), group by member_no, then filter groups with HAVING. WHERE cannot contain SUM, ORDER BY does not filter, and amount must be aggregated in the SELECT list.'
    },
    {
      id: 'm02', topic: 'SQL',
      q: 'You suspect some contribution rows reference a <code>member_no</code> that no longer exists in <code>dbo.members</code>. Which query finds those orphan rows?',
      opts: [
        `<code>SELECT c.* FROM dbo.contributions c INNER JOIN dbo.members m ON m.member_no = c.member_no;</code>`,
        `<code>SELECT c.* FROM dbo.contributions c LEFT JOIN dbo.members m ON m.member_no = c.member_no WHERE m.member_no IS NULL;</code>`,
        `<code>SELECT c.* FROM dbo.contributions c LEFT JOIN dbo.members m ON m.member_no = c.member_no WHERE m.member_no = NULL;</code>`,
        `<code>SELECT DISTINCT member_no FROM dbo.contributions;</code>`
      ],
      a: 1,
      exp: 'Keep all contributions via LEFT JOIN; unmatched members yield NULL on the right side. Filter with IS NULL, not = NULL. INNER JOIN hides orphans; DISTINCT only lists member numbers.'
    },
    {
      id: 'm03', topic: 'SQL',
      q: 'Which is the safest end-to-end order for a production data fix?',
      opts: [
        'Backup → UPDATE → COMMIT → tell the user → write a ticket',
        'Understand the ticket → get approval → back up → preview exact rows → transaction UPDATE → check row count and verify → commit or roll back → document',
        'Dry-run on production with a small UPDATE first → ask for approval after',
        'Disable triggers and constraints → UPDATE without WHERE'
      ],
      a: 1,
      exp: 'Approval and backup protect you; preview verifies the predicate; the transaction and row-count check catch surprises; verification before COMMIT and documentation close the loop.'
    },
    {
      id: 'm04', topic: 'SQL',
      q: 'You run an UPDATE inside a transaction that changes 3 rows, but the ticket expected 20. What should you do?',
      opts: [
        'COMMIT and close the ticket — the UPDATE succeeded',
        'ROLLBACK, inspect the WHERE predicate and the data, correct the script, and verify again before retrying',
        'Update the other 17 rows manually with separate UPDATEs and COMMIT',
        'Run DELETE on the table and restore from backup'
      ],
      a: 1,
      exp: 'An unexpected row count is a stop signal. Roll back, find out why 17 rows did not match, fix the predicate or data assumptions, and retry with verification.'
    },
    {
      id: 'm05', topic: 'SQL',
      q: 'Which statement about DELETE and TRUNCATE is correct?',
      opts: [
        'TRUNCATE can filter rows with WHERE; DELETE cannot.',
        'DELETE removes rows and can use WHERE; TRUNCATE removes all rows, cannot use WHERE, is minimally logged and resets identity.',
        'Both can use WHERE and are logged identically.',
        'TRUNCATE is used to update a single column in place.'
      ],
      a: 1,
      exp: 'TRUNCATE is a fast, whole-table operation that cannot be filtered and resets IDENTITY. DELETE is row-based, can have a WHERE, and is fully logged. Neither is casual production tooling.'
    },
    {
      id: 'm06', topic: 'SQL',
      q: 'A query filters <code>WHERE YEAR(created_at) = 2026</code> and is slow even though <code>created_at</code> is indexed. Why?',
      opts: [
        'Indexes only work for primary keys',
        'Applying YEAR() to the column usually prevents an index seek; rewrite as created_at >= \'20260101\' AND created_at < \'20270101\'',
        'SQL Server cannot filter dates',
        'The index needs to be rebuilt after every SELECT'
      ],
      a: 1,
      exp: 'A function on the indexed column makes the predicate non-SARGable, so SQL Server usually scans. Rewrite as a range on the bare column so it can seek.'
    },
    {
      id: 'm07', topic: 'JavaScript',
      q: 'What order does this log in?',
      code: "Promise.resolve().then(() => console.log('micro'));\nsetTimeout(() => console.log('macro'), 0);\nconsole.log('sync');",
      opts: ['sync, macro, micro', 'sync, micro, macro', 'micro, sync, macro', 'macro, micro, sync'],
      a: 1,
      exp: 'Synchronous code runs first. Promise callbacks are microtasks and run before timers (macrotasks), so the order is sync → micro → macro.'
    },
    {
      id: 'm08', topic: 'JavaScript',
      q: 'What is wrong with this code?',
      code: "items.forEach(async (item) => {\n  await saveItem(item);\n});\nconsole.log('All saved');",
      opts: [
        'Nothing — forEach waits for each async callback before continuing',
        "forEach does not await async callbacks, so 'All saved' logs before the saves finish; use for…of with await or await Promise.all(items.map(...))",
        'async callbacks cannot contain await',
        'await only works inside setTimeout'
      ],
      a: 1,
      exp: 'forEach ignores the returned Promises. Use for…of with await for sequential work or Promise.all(items.map(...)) for parallel work when you need to wait for completion.'
    },
    {
      id: 'm09', topic: 'JavaScript',
      q: 'Which statement about TypeScript types and runtime validation is correct?',
      opts: [
        'Interfaces automatically reject malformed JSON at runtime',
        'TypeScript performs runtime validation of fetch responses',
        'Type annotations are compile-time only and erased; untrusted API input still needs runtime validation',
        'unknown validates the shape automatically'
      ],
      a: 2,
      exp: 'Types help at compile time only. Real API input, form data and environment values must be validated at runtime with checks or a schema validator.'
    },
    {
      id: 'm10', topic: 'React',
      q: 'A component stores <code>fullName</code> in state and updates it inside <code>useEffect</code> whenever <code>firstName</code> or <code>lastName</code> changes. What is the better design?',
      opts: [
        'Keep it — effects are the only way to compute derived values',
        'Compute <code>const fullName = firstName + \' \' + lastName</code> during render; derived values do not need state or an effect',
        'Put fullName in a global variable',
        'Use three separate useEffects'
      ],
      a: 1,
      exp: 'If a value can be calculated directly from props/state during render, do that. Storing derived data in state adds an extra render and risks it going out of sync.'
    },
    {
      id: 'm11', topic: 'React',
      q: 'In a search component, a slow response for "Ali" arrives after the response for "Aina". What is the best fix?',
      opts: [
        'Ignore it — responses always arrive in order',
        'In the useEffect cleanup, abort the previous request and/or ignore its result (AbortController + a flag)',
        'Increase the timeout to 30 seconds',
        'Call setState in a loop until the results match'
      ],
      a: 1,
      exp: 'Network responses can arrive out of order. Cleanup aborts/stale-guards the previous effect run so an older response cannot overwrite newer results or set state after unmount.'
    },
    {
      id: 'm12', topic: 'APIs & Security',
      q: 'A POST request is well-formed JSON, but it fails a business rule (for example, the contribution period is closed). Which status code is most appropriate?',
      opts: ['200 OK', '201 Created', '422 Unprocessable Entity', '503 Service Unavailable'],
      a: 2,
      exp: '422 signals the request is syntactically valid but cannot be processed because of semantic/business rules. 400 can also be used for bad input; 500/503 are server-side failures; 201 means created.'
    },
    {
      id: 'm13', topic: 'APIs & Security',
      q: 'Which is the most RESTful endpoint for listing a member\'s contributions?',
      opts: [
        '<code>GET /getContributions?memberNo=12345</code>',
        '<code>GET /api/members/12345/contributions</code>',
        '<code>POST /api/members/getContributions</code>',
        '<code>GET /api/getAllContributionsForEveryMember</code>'
      ],
      a: 1,
      exp: 'REST models resources as nouns: a member has a contributions sub-resource, and a read uses GET. The URL describes the resource, not an RPC verb.'
    },
    {
      id: 'm14', topic: 'APIs & Security',
      q: 'An admin screen needs to display an announcement that may contain formatted text from an API. What is the safest React approach?',
      opts: [
        'Render it with dangerouslySetInnerHTML directly — React protects it',
        'Render as plain text (React escapes it), or if HTML is required, sanitise it with a maintained sanitiser before rendering; never pass untrusted HTML straight into dangerouslySetInnerHTML',
        'Evaluate it with eval()',
        'Put it in an unsandboxed iframe'
      ],
      a: 1,
      exp: 'React escapes text by default. dangerouslySetInnerHTML bypasses that protection and can lead to XSS. Prefer plain text; sanitise if rich HTML is a hard requirement.'
    },
    {
      id: 'm15', topic: 'APIs & Security',
      q: 'Which statement about an API gateway is correct?',
      opts: [
        'It can validate tokens and rate limit requests, but backend services must still enforce business-level authorisation',
        'Once a request passes the gateway, no service needs to check permissions',
        'An API gateway is a database proxy that replaces the database',
        'It only handles CSS and images'
      ],
      a: 0,
      exp: 'The gateway centralises routing, TLS, token validation, rate limiting and logging. Fine-grained/business authorisation and business logic remain in the services.'
    },
    {
      id: 'm16', topic: 'DevOps',
      q: 'Which database change approach is safest for a zero-downtime deployment?',
      opts: [
        'Drop the old column first, then deploy the new code',
        'Expand then contract: add a compatible nullable column, deploy code that writes both, backfill, switch reads, then remove the old column later',
        'Rename columns directly while the app is live',
        'Run a blocking ALTER on the main table during peak hours'
      ],
      a: 1,
      exp: 'Expand–contract keeps old and new code compatible during rollout. Dropping or renaming first breaks running code; blocking changes at peak risk downtime.'
    },
    {
      id: 'm17', topic: 'DevOps',
      q: 'A Friday 11 PM deployment passes smoke tests, but ten minutes later error rates climb sharply. What should you do first?',
      opts: [
        'Start a full RCA before touching the system',
        'Roll back or disable the new feature, notify stakeholders, preserve evidence, then investigate with logs and monitoring',
        'Wait until Monday to see if it stabilises',
        'Deploy another change on top immediately without review'
      ],
      a: 1,
      exp: 'Restore service first: rollback or feature-flag off, communicate, keep the logs/metrics. Root-cause analysis and prevention follow once impact is contained.'
    },
    {
      id: 'm18', topic: 'Support & ITIL',
      q: 'A P1 batch failure is affecting thousands of member contributions, and you also have an open P3 report formatting ticket. How do you handle it?',
      opts: [
        'Work on the P3 first because it is easier',
        'Focus on the P1 (assess impact, restore/mitigate, communicate, escalate as needed); record/triage the P3 and tell the user when it will be looked at',
        'Close both tickets',
        'Ignore the P1 until the P3 is done'
      ],
      a: 1,
      exp: 'Prioritise by impact and urgency. P1 gets immediate restoration and communication; the P3 still gets an owner and expectation so it is not lost.'
    },
    {
      id: 'm19', topic: 'Support & ITIL',
      q: 'A certificate-expiry bug causes the same outage every Monday. The investigation to find the underlying cause and stop it recurring is a ______; each Monday\'s outage is a ______.',
      opts: ['incident / problem', 'problem / incident', 'change / service request', 'problem / change'],
      a: 1,
      exp: 'A problem finds and removes the root cause. Incidents restore service each time. The certificate fix would be delivered through change management.'
    },
    {
      id: 'm20', topic: 'Support & ITIL',
      q: 'A member says a contribution appears in the database but not on the portal. What is your best first diagnostic move?',
      opts: [
        'Update the database immediately',
        'Confirm the exact member and period, verify the database values, then trace the API/service/UI layer (logs, response, cache) to find where it drops',
        'Ask the member to try another browser and close the ticket',
        'Restart all production servers'
      ],
      a: 1,
      exp: 'Locate the layer where the data disappears: DB correct? API returning it? cache/UI filtering it? Gather evidence before changing anything; production changes follow controls.'
    },
    {
      id: 'm21', topic: 'Support & ITIL',
      q: 'What is the purpose of a disaster recovery (DR) test?',
      opts: [
        'To check that backup jobs show "completed" in the console',
        'To prove that backups can be restored and failover works within RTO/RPO, and expose gaps to fix',
        'To give developers a chance to test new features in production',
        'To replace monitoring and alerting'
      ],
      a: 1,
      exp: 'A completed backup is not proof of recovery. DR testing exercises restore/failover, measures against RTO/RPO, and records gaps with owners.'
    },
    {
      id: 'm22', topic: 'Legacy & AI',
      q: 'Which answer about VBScript/.NET Framework is most credible for you?',
      opts: [
        'I have used .NET Framework for years',
        'I have not used them in production yet. I understand VBScript is legacy scripting for classic ASP and Windows admin, and .NET Framework is the older Windows-only .NET generation. I would learn the codebase by reproducing issues, tracing logs and flow, and making minimal reviewed changes.',
        'VBScript is the same as JavaScript',
        'I would rewrite every legacy module in React first'
      ],
      a: 1,
      exp: 'Honesty plus accurate understanding plus a safe method for legacy code. Bluffing fails on the first follow-up; a rewrite-first attitude is risky in a mission-critical environment.'
    },
    {
      id: 'm23', topic: 'Legacy & AI',
      q: 'Which is the most appropriate way to use an AI coding assistant on confidential company source code?',
      opts: [
        'Paste code into any public chatbot that gives the best answer',
        'Use only approved tools, keep confidential code/PII out of unapproved tools, review and test every output, and follow company policy',
        'Upload the whole repository to a public forum for peer review',
        'Skip code review and testing because the AI wrote it'
      ],
      a: 1,
      exp: 'Use approved tools only, protect confidentiality, and stay accountable: review and test output as normal. AI output is a draft, not an authority.'
    },
    {
      id: 'm24', topic: 'Judgement',
      q: 'During the interview, you are asked about a technology you have never used. What is the best response?',
      opts: [
        'Invent an answer confidently so you look knowledgeable',
        'Say you have not used it in production yet, explain how you would approach it based on what you know, and say you would confirm details with the team',
        'Stay silent until they move on',
        'Say that technology is not important'
      ],
      a: 1,
      exp: 'Interviewers reward honest reasoning and learning approach. Bluffing damages trust when they probe; honest structured thinking shows how you would handle unfamiliar problems on the job.'
    },
    {
      id: 'm25', topic: 'Judgement',
      q: 'Why does after-hours and standby support matter in a mission-critical organisation?',
      opts: [
        'Because developers are expected to work every weekend',
        'Because critical services support customers, payments and regulatory obligations; prolonged outages or failed batches can affect transactions, public trust and compliance, so service continuity matters',
        'Because monitoring tools only run at night',
        'Because it removes the need for documentation'
      ],
      a: 1,
      exp: 'Mission-critical continuity: outages or failed batches can affect customer transactions, data integrity and public trust. Standby and recovery exist to protect service continuity — with process, escalation and handover.'
    }
  ]
};
