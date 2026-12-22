SPRINT_DATA.meta = {
  candidate: 'Your Name',
  firstName: 'there',
  role: 'Full-Stack Developer / Application Support',
  department: 'Application Development & Support',
  company: 'Your target organisation',
  interviewDateLabel: 'Your interview date',
  interviewStart: '',
  interviewTimeLabel: 'Your interview slot',
  arriveBy: 'Arrive early',
  venue: 'Your interview venue',
  attire: 'Smart formal attire',
  contact: '',
  timeline: [
    { label: 'Fundamentals', detail: '8 runnable basics' },
    { label: 'Assessment classes', detail: '9 classes + quizzes' },
    { label: 'Mock + drill', detail: 'Timed practice + interview answers' },
    { label: 'Interview day', detail: 'Rehearse, arrive early, stay calm' }
  ]
};

SPRINT_DATA.defaultPitch = `Good afternoon. I'm [Your Name], a [role] with [X years] of experience building and supporting production web applications. I graduated from [University] with a degree in [Field].

Currently at [Company], I [what you do — e.g. develop, enhance and troubleshoot live web applications] covering [key technologies and responsibilities].

One project I'm proud of is [Project Name], where I [what you built] using [stack]. The result was [a measurable outcome — speed, reliability, adoption or scale].

What attracts me to this role is [a specific reason tied to the team's mission and systems]. I'm strong in [your strengths], and I'm here to learn [their stack and processes] and contribute to the team.`;

SPRINT_DATA.days = [
  {
    id: 'pre',
    label: 'Start here',
    dateLabel: 'Anytime',
    range: 'Getting ready',
    note: 'Skim the plan, try the first Fundamentals lab, and read the pitch template once out loud.',
    tasks: [
      { id: 'pre-fundamentals', title: 'Start the 8 Fundamentals labs', meta: '~50 min total · SQL + JavaScript in the browser', link: '#/fundamentals' },
      { id: 'pre-pitch', title: 'Read the pitch template in Pitch & Stories', meta: '5 min', link: '#/notes' },
      { id: 'pre-plan', title: 'Skim the plan and how the app works', meta: '5 min', link: '#/plan' }
    ]
  },
  {
    id: 'day1',
    label: 'Day 1',
    dateLabel: 'Technical core',
    range: 'Technical core',
    note: 'Start with the 8 hands-on Fundamentals labs, then five assessment-style classes with quizzes. Take real breaks and aim for 70%+ on every quiz.',
    tasks: [
      { id: 'd1-fundamentals', title: 'Fundamentals first · 8 runnable basics', meta: '~50 min total · SQL + JavaScript in the browser', link: '#/fundamentals' },
      { id: 'd1-sql', moduleId: 'sql', title: 'Class 1 · SQL on MS SQL Server', meta: '~65 min · includes Quiz 1', link: '#/lesson/sql' },
      { id: 'd1-js', moduleId: 'js', title: 'Class 2 · JavaScript & TypeScript', meta: '~55 min · includes Quiz 2', link: '#/lesson/js' },
      { id: 'd1-react', moduleId: 'react', title: 'Class 3 · React & component-based UI', meta: '~55 min · includes Quiz 3', link: '#/lesson/react' },
      { id: 'd1-api', moduleId: 'api', title: 'Class 4 · Backend, REST APIs, auth & API gateway', meta: '~60 min · includes Quiz 4', link: '#/lesson/api' },
      { id: 'd1-devops', moduleId: 'devops', title: 'Class 5 · Git, CI/CD, testing & deployment', meta: '~55 min · includes Quiz 5', link: '#/lesson/devops' },
      { id: 'd1-recap', title: 'Day 1 recap: Review Queue + redo any quiz below 70%', meta: '20–30 min', link: '#/review' },
      { id: 'd1-homework', title: 'Homework: write 5 SQL queries from memory', meta: '30 min · use the prompts in Class 1', link: '#/lesson/sql' }
    ]
  },
  {
    id: 'day2',
    label: 'Day 2',
    dateLabel: 'Support + simulation',
    range: 'Support + simulation',
    note: 'Four classes, then a full 60-minute mock assessment, error review, a real mock interview drill and pitch polish.',
    tasks: [
      { id: 'd2-warmup', title: 'Warm-up: Day 1 flashcards', meta: '10 min · no notes', link: '#/flashcards' },
      { id: 'd2-support', moduleId: 'support', title: 'Class 6 · Production support, ITIL, SLA, RCA & DR', meta: '~65 min · includes Quiz 6', link: '#/lesson/support' },
      { id: 'd2-legacy', moduleId: 'legacy', title: 'Class 7 · .NET, VBScript & Java awareness', meta: '~55 min · includes Quiz 7', link: '#/lesson/legacy' },
      { id: 'd2-security', moduleId: 'security', title: 'Class 8 · Security, cloud, containers & observability', meta: '~55 min · includes Quiz 8', link: '#/lesson/security' },
      { id: 'd2-behavioral', moduleId: 'behavioral', title: 'Class 9 · Behavioral, pitch & company context', meta: '~60 min · includes Quiz 9', link: '#/lesson/behavioral' },
      { id: 'd2-mock', title: 'Full mock assessment — 60 minutes, closed book', meta: 'Aim for 70%+ · 25 questions, mixed topics', link: '#/mock' },
      { id: 'd2-review', title: 'Review mock mistakes + clear Review Queue', meta: '20–30 min', link: '#/review' },
      { id: 'd2-drill', title: 'Interview Drill: answer 8 questions aloud + self-rate', meta: '25–30 min', link: '#/drill' },
      { id: 'd2-notes', title: 'Finish your pitch and 4 STAR stories', meta: '20 min', link: '#/notes' }
    ]
  },
  {
    id: 'monday',
    label: 'Review',
    dateLabel: 'Final polish',
    range: 'Light review + logistics',
    note: 'No new topics. Protect your energy. Rehearse out loud, pack your bag and sleep.',
    tasks: [
      { id: 'mon-flash', title: 'Flashcards: filter "Needs review"', meta: '15–20 min · no new topics', link: '#/flashcards' },
      { id: 'mon-errors', title: 'Clear Review Queue + redo one weak quiz', meta: '20 min', link: '#/review' },
      { id: 'mon-pitch', title: 'Say your pitch + 4 STAR stories out loud twice', meta: '15 min · record once if you can', link: '#/notes' },
      { id: 'mon-questions', title: 'Pick 4 questions to ask the interviewers', meta: '5 min', link: '#/notes' },
      { id: 'mon-logistics', title: 'Plan route, outfit and pack your bag', meta: '20 min · see Checklist', link: '#/checklist' },
      { id: 'mon-sleep', title: 'Sleep 7–8 hours. No cramming after 9 PM.', meta: 'Recovery matters more than one more fact' }
    ]
  },
  {
    id: 'tuesday',
    label: 'Interview',
    dateLabel: 'Interview day',
    range: 'Interview day',
    note: 'Arrive early, stay calm, think aloud. You have prepared for this. Stay honest, structured and curious.',
    tasks: [
      { id: 'tue-leave', title: 'Leave early — arrive 15–20 minutes before your slot', meta: 'Plan your route in advance', link: '#/checklist' },
      { id: 'tue-kit', title: 'Bring printed resumes, ID, pen, notebook and your interview details', meta: 'Phone silenced before you enter', link: '#/checklist' },
      { id: 'tue-interview', title: 'Interview + assessment', meta: 'Calm, honest, structured answers. Think aloud in the assessment.' },
      { id: 'tue-followup', title: 'Send a short thank-you email after the interview', meta: 'Same day or next morning · reference one thing you discussed' }
    ]
  }
];

SPRINT_DATA.checklistSections = [
  {
    id: 'before',
    title: 'Before the interview',
    note: 'Small things that sharpen your answers in the final 24 hours.',
    items: [
      { id: 'check-research', title: 'Research the organisation, team and role', meta: 'Products, mission, recent news and what the team builds' },
      { id: 'check-pitch', title: 'Rehearse your 90-second pitch and 4 STAR stories out loud', meta: 'Use Pitch & Stories' },
      { id: 'check-questions', title: 'Pick 4 thoughtful questions to ask the interviewers', meta: 'Edit them in Pitch & Stories' },
      { id: 'check-role', title: 'Re-read the job description and match 3 examples from your experience' },
      { id: 'check-logistics', title: 'Confirm the interview time, format, location or video link' }
    ]
  },
  {
    id: 'pack',
    title: 'Pack for interview day',
    note: 'Put everything in one folder/bag the night before.',
    items: [
      { id: 'pack-resume', title: '3 printed copies of your resume' },
      { id: 'pack-id', title: 'Original ID and any certificates requested' },
      { id: 'pack-portfolio', title: 'Portfolio / project links ready on your phone or laptop' },
      { id: 'pack-pen', title: 'Pen + small notebook' },
      { id: 'pack-laptop', title: 'Laptop + charger — only if the assessment requires it' },
      { id: 'pack-details', title: 'Printed or offline copy of the interview details and contact numbers' },
      { id: 'pack-questions', title: 'Your 4 questions to ask the interviewers' }
    ]
  },
  {
    id: 'logistics',
    title: 'Logistics & readiness',
    note: 'Protect your focus on the day.',
    items: [
      { id: 'log-route', title: 'Route, travel time or video-call setup checked in advance' },
      { id: 'log-outfit', title: 'Smart formal attire ready (pressed and comfortable)' },
      { id: 'log-certs', title: 'Only claim certifications or experience you actually have', meta: 'Be ready to say you are pursuing relevant certifications' },
      { id: 'log-sleep', title: 'Sleep 7–8 hours the night before' },
      { id: 'log-phone', title: 'Phone silenced and notifications off before you start' },
      { id: 'log-calm', title: 'Read your STAR stories once — no cramming in the lobby' }
    ]
  }
];

SPRINT_DATA.flashcards = [
  { id: 'f-pk', tag: 'SQL', term: 'Primary key vs foreign key', def: 'A primary key uniquely identifies each row in its table. A foreign key is a column (or set) in one table that references a primary/unique key in another table, enforcing referential integrity.' },
  { id: 'f-where-having', tag: 'SQL', term: 'WHERE vs HAVING', def: 'WHERE filters rows before grouping. HAVING filters groups after GROUP BY and aggregation.' },
  { id: 'f-joins', tag: 'SQL', term: 'INNER JOIN vs LEFT JOIN', def: 'INNER JOIN returns only matching rows from both tables. LEFT JOIN returns every row from the left table plus matches; unmatched right-side columns become NULL.' },
  { id: 'f-count', tag: 'SQL', term: 'COUNT(*) vs COUNT(column)', def: 'COUNT(*) counts all rows. COUNT(column) counts non-NULL values in that column. COUNT(DISTINCT column) counts unique non-NULL values.' },
  { id: 'f-window', tag: 'SQL', term: 'ROW_NUMBER vs RANK', def: 'ROW_NUMBER gives every row a unique sequence within its partition. RANK gives ties the same number and leaves gaps; DENSE_RANK gives ties without gaps.' },
  { id: 'f-cte', tag: 'SQL', term: 'CTE (Common Table Expression)', def: 'A named temporary result set defined with WITH name AS (...) that makes a query easier to read. It is not automatically faster than a subquery.' },
  { id: 'f-txn', tag: 'SQL', term: 'Transaction / ROLLBACK', def: 'A transaction groups statements as one unit (BEGIN TRAN … COMMIT/ROLLBACK). Used for data fixes so an error or wrong row count can be undone safely.' },
  { id: 'f-rowcount', tag: 'SQL', term: '@@ROWCOUNT', def: 'SQL Server system variable that returns the number of rows affected by the previous statement. Check it during a data fix to confirm the expected row count.' },
  { id: 'f-index', tag: 'SQL', term: 'Index', def: 'A structure that speeds up data lookup on one or more columns. Indexes improve reads but add overhead to inserts/updates and take storage.' },
  { id: 'f-sarg', tag: 'SQL', term: 'SARGable predicate', def: 'A WHERE condition that can use an index seek — for example created_at >= \'20260101\' AND created_at < \'20270101\'. Wrapping the column in YEAR(created_at) usually prevents that.' },
  { id: 'f-null', tag: 'SQL', term: 'NULL handling', def: 'NULL means unknown. Test with IS NULL / IS NOT NULL, never = NULL. COUNT(col) ignores NULLs; SUM ignores NULLs but returns NULL if every value is NULL.' },
  { id: 'f-param', tag: 'SQL', term: 'Parameterised query', def: 'A query where user values are passed as parameters (@memberNo) instead of concatenated into SQL text. Prevents SQL injection and helps plan reuse.' },

  { id: 'f-closure', tag: 'JavaScript', term: 'Closure', def: 'A function that keeps access to variables from the scope where it was defined, even after the outer function has returned.' },
  { id: 'f-var-let', tag: 'JavaScript', term: 'var vs let/const', def: 'var is function-scoped and hoisted as undefined. let/const are block-scoped with a temporal dead zone. const prevents reassigning the binding, not mutating an object.' },
  { id: 'f-strict', tag: 'JavaScript', term: '=== vs ==', def: '=== (strict equality) compares without type coercion. == (loose equality) coerces types and produces surprises like 0 == \'\' being true.' },
  { id: 'f-promise', tag: 'JavaScript', term: 'Promise', def: 'An object representing a future result. It is pending, then fulfilled or rejected, and settles only once.' },
  { id: 'f-async', tag: 'JavaScript', term: 'async / await', def: 'Syntax over Promises. An async function always returns a Promise; await pauses that function (not the whole thread) until the Promise settles. Use try/catch for errors.' },
  { id: 'f-eventloop', tag: 'JavaScript', term: 'Event loop order', def: 'Synchronous code runs first, then microtasks (Promise callbacks), then macrotasks (setTimeout, I/O). Hence: A, D, C, B in the classic log-order question.' },
  { id: 'f-all', tag: 'JavaScript', term: 'Promise.all vs allSettled', def: 'Promise.all fulfils with all results and rejects on the first rejection. Promise.allSettled waits for every Promise and returns each outcome (fulfilled/rejected).' },
  { id: 'f-array', tag: 'JavaScript', term: 'map / filter / reduce', def: 'map transforms each item keeping length; filter keeps items that pass a test; reduce folds the list into one value (sum, count, lookup map). They return new arrays/values; they do not mutate the original.' },
  { id: 'f-nullish', tag: 'JavaScript', term: '?. and ??', def: 'Optional chaining (?.) stops when a value is null/undefined. Nullish coalescing (??) falls back only for null/undefined — not for 0 or an empty string.' },
  { id: 'f-unknown', tag: 'TypeScript', term: 'unknown vs any', def: 'any disables type checking. unknown means "prove it before use" and forces narrowing. TypeScript types are compile-time only; they do not validate runtime API data.' },

  { id: 'f-props-state', tag: 'React', term: 'Props vs state', def: 'Props are read-only inputs from the parent. State is data owned by the component; updating it through the setter triggers a re-render.' },
  { id: 'f-key', tag: 'React', term: 'key in lists', def: 'A stable unique identifier (usually a database ID) that lets React match elements between renders. Don\'t use array indexes for lists that can reorder.' },
  { id: 'f-effect', tag: 'React', term: 'useEffect dependency array', def: 'Omitted: runs after every render. []: once after mount, cleanup on unmount. [value]: runs after mount and whenever value changes. Always clean up subscriptions/fetches.' },
  { id: 'f-lift', tag: 'React', term: 'Lifting state', def: 'Moving shared state up to the closest common parent and passing it down as props / callback props, instead of trying to share state sideways between siblings.' },
  { id: 'f-controlled', tag: 'React', term: 'Controlled input', def: 'An input whose value comes from state and whose onChange updates that state. React state is the single source of truth.' },
  { id: 'f-cleanup', tag: 'React', term: 'Effect cleanup', def: 'A function returned from useEffect that runs before the next effect and on unmount. Used to cancel timers, subscriptions and fetches (AbortController / ignore flag) and avoid stale updates.' },
  { id: 'f-hooks', tag: 'React', term: 'Rules of hooks', def: 'Call hooks only at the top level of a component or custom hook — never inside conditions, loops or nested functions. React relies on the same call order every render.' },
  { id: 'f-ref', tag: 'React', term: 'useRef', def: 'Holds a mutable value across renders without causing a re-render — for example a timer ID or a reference to a DOM element.' },
  { id: 'f-memo', tag: 'React', term: 'useMemo / useCallback', def: 'Performance optimisations that memoise a value or function between renders. Use them for measured expensive work or stable props to memoised children — not by default.' },

  { id: 'f-rest', tag: 'APIs', term: 'REST', def: 'An architectural style: resources identified by URLs, standard HTTP methods/status codes, stateless requests and representations such as JSON.' },
  { id: 'f-idem', tag: 'APIs', term: 'Idempotency', def: 'Repeating the same request has the same effect as sending it once. GET, PUT, DELETE are idempotent by design; POST needs an idempotency key or unique constraint to be retry-safe.' },
  { id: 'f-401-403', tag: 'APIs', term: '401 vs 403', def: '401 Unauthorized = not authenticated (missing/invalid credentials). 403 Forbidden = authenticated but not allowed to perform this action.' },
  { id: 'f-codes', tag: 'APIs', term: 'Key status codes', def: '200 OK · 201 Created · 204 No Content · 400 Bad Request · 401 Unauthenticated · 403 Forbidden · 404 Not Found · 409 Conflict · 422 Business validation failure · 429 Too Many Requests · 500 Server Error · 503 Service Unavailable.' },
  { id: 'f-jwt', tag: 'APIs', term: 'JWT', def: 'JSON Web Token: header.payload.signature. Payload is encoded, not encrypted — no secrets in it. The server must validate signature, expiry and issuer/audience, then enforce permissions.' },
  { id: 'f-sso', tag: 'APIs', term: 'OAuth2 / OIDC / SSO', def: 'OAuth2 is delegated authorisation. OIDC adds an identity layer on top (ID token). SSO lets one identity provider log a user into many applications using OIDC or SAML.' },
  { id: 'f-gateway', tag: 'APIs', term: 'API gateway', def: 'The front door for APIs: routing, TLS, token validation, rate limiting, logging/metrics. Business logic and fine-grained authorisation stay in the services.' },
  { id: 'f-micro', tag: 'APIs', term: 'Microservices trade-off', def: 'Pro: independent deployment and scaling, clear ownership. Con: network failures, distributed tracing, data consistency and operational complexity. Not automatically better than a modular monolith.' },

  { id: 'f-ci-cd', tag: 'DevOps', term: 'CI vs CD', def: 'CI automatically builds and tests every change. Continuous delivery keeps every passing change releasable (often manual prod approval); continuous deployment releases automatically.' },
  { id: 'f-pr', tag: 'DevOps', term: 'Pull request', def: 'A request to merge a branch into another, with a description, automated checks and review. It gives a record of what changed, why and who approved it.' },
  { id: 'f-conflict', tag: 'DevOps', term: 'Merge conflict', def: 'Two branches changed the same lines. Open the files, understand both sides, keep the correct combined logic, test, then git add and complete the merge/rebase.' },
  { id: 'f-revert', tag: 'DevOps', term: 'git revert vs reset', def: 'revert creates a new commit that undoes a commit — safe on shared branches. reset --hard moves the branch and discards work — dangerous on shared history.' },
  { id: 'f-bluegreen', tag: 'DevOps', term: 'Blue–green deployment', def: 'Two identical environments; deploy to the idle one, test, then switch traffic. Rollback is switching traffic back.' },
  { id: 'f-canary', tag: 'DevOps', term: 'Canary release', def: 'Release to a small percentage of users/traffic first, watch metrics, then roll out to everyone if healthy. Limits blast radius.' },
  { id: 'f-flag', tag: 'DevOps', term: 'Feature flag', def: 'A toggle that enables/disables functionality without redeploying. Decouples deployment from release and gives a fast off-switch.' },
  { id: 'f-smoke', tag: 'DevOps', term: 'Smoke test', def: 'A quick check of critical paths right after deployment (login, health endpoint, core transaction) to confirm the release is basically healthy.' },
  { id: 'f-rollback', tag: 'DevOps', term: 'Rollback plan', def: 'The pre-agreed way to return to the last known good state: previous artifact, blue–green switch, feature-flag off, and a backward-compatible DB migration path.' },

  { id: 'f-itil', tag: 'Support', term: 'Incident vs Problem vs Change', def: 'Incident restores service quickly. Problem finds the root cause and prevents recurrence. Change is a controlled modification with approval and risk management.' },
  { id: 'f-sev-pri', tag: 'Support', term: 'Severity vs Priority', def: 'Severity is the impact on the business/service. Priority is the order of response based on impact and urgency. They are related but not identical.' },
  { id: 'f-sla', tag: 'Support', term: 'SLA', def: 'Service Level Agreement — agreed response and resolution targets for a service or ticket severity. Escalate early when at risk of breach.' },
  { id: 'f-rca', tag: 'Support', term: 'RCA / 5 Whys', def: 'Root-cause analysis finds the underlying actionable cause, not a person to blame. 5 Whys drills from symptom to cause; output is corrective/preventive actions with owners.' },
  { id: 'f-rto', tag: 'Support', term: 'RTO vs RPO', def: 'RTO = maximum acceptable time to restore service. RPO = maximum acceptable amount of data loss (measured in time).' },
  { id: 'f-dr', tag: 'Support', term: 'DR test', def: 'A planned exercise to prove backups can be restored and failover works, measuring against RTO/RPO and recording gaps to fix.' },
  { id: 'f-batch', tag: 'Support', term: 'Halfway batch failure', def: 'A batch job that fails partway may have committed some records. Check logs/step, find the boundary, rerun only the failed/remaining part or a verified idempotent job, and reconcile totals.' },
  { id: 'f-known', tag: 'Support', term: 'Known error / KEDB', def: 'A problem with a documented root cause and workaround, stored in the Known Error Database so support can resolve repeats quickly.' },
  { id: 'f-escalate', tag: 'Support', term: 'Escalation', def: 'Raising an incident to someone with more authority/skills when impact is high, it is outside your scope or SLA is at risk. Include impact, evidence, what you checked and what you need.' },

  { id: 'f-net', tag: 'Legacy', term: '.NET Framework vs modern .NET', def: '.NET Framework is the older Windows-only platform; modern .NET (.NET Core/.NET 5+) is cross-platform and open source. Not a binary-compatible drop-in upgrade.' },
  { id: 'f-vb', tag: 'Legacy', term: 'VBScript', def: 'Legacy Microsoft scripting language used in classic ASP server pages and Windows automation. Loosely typed, not a modern web language.' },
  { id: 'f-asp', tag: 'Legacy', term: 'Classic ASP vs ASP.NET', def: 'Classic ASP interprets inline VBScript/JScript on IIS. ASP.NET is the newer compiled framework using C# or VB.NET. Separate generations.' },
  { id: 'f-java', tag: 'Legacy', term: 'Java / Spring Boot', def: 'Java runs on the JVM; Spring Boot is the common framework for building production REST APIs and microservices with dependency injection and embedded servers.' },
  { id: 'f-iis', tag: 'Legacy', term: 'IIS', def: 'Microsoft Internet Information Services — the Windows web server that commonly hosts ASP.NET and classic ASP applications.' },

  { id: 'f-cia', tag: 'Security', term: 'CIA triad', def: 'Confidentiality (only the right people see data), Integrity (data is accurate and tamper-evident) and Availability (services are available when needed).' },
  { id: 'f-injection', tag: 'Security', term: 'SQL injection', def: 'User input changes the meaning of a SQL query. Prevent with parameterised queries, input validation and least-privilege database accounts.' },
  { id: 'f-xss', tag: 'Security', term: 'XSS', def: 'Attacker script runs in another user\'s browser. React escapes text by default; avoid dangerouslySetInnerHTML, and sanitise/encode rich HTML.' },
  { id: 'f-csrf', tag: 'Security', term: 'CSRF', def: 'Forged state-changing request sent using a logged-in user\'s cookies. Mitigate with anti-CSRF tokens, SameSite cookies and avoiding GET for state changes.' },
  { id: 'f-idor', tag: 'Security', term: 'IDOR / broken access control', def: 'Changing an ID in a URL to access someone else\'s data. Fix with server-side object-level authorisation checks and deny by default.' },
  { id: 'f-secrets', tag: 'Security', term: 'Secrets management', def: 'Keep passwords/keys in an approved secret manager or CI/CD secret store, injected at runtime, least privilege and rotated if leaked. Never in Git or client code.' },
  { id: 'f-container', tag: 'Cloud', term: 'Container vs VM', def: 'A container packages the app and dependencies and shares the host OS kernel — lighter and faster. A VM runs its own guest OS on virtualised hardware — heavier, stronger isolation.' },
  { id: 'f-k8s', tag: 'Cloud', term: 'Kubernetes basics', def: 'Pod = smallest deployable unit (one or more containers). Deployment = desired replica count and rolling updates. Service = stable network endpoint. Ingress = external HTTP routing.' },
  { id: 'f-obs', tag: 'Cloud', term: 'Observability pillars', def: 'Logs (timestamped events), metrics (numeric time series: latency, errors, traffic, saturation) and traces (path of one request across services).' },
  { id: 'f-apm', tag: 'Cloud', term: 'Dynatrace / APM', def: 'Application Performance Monitoring: instruments apps/infrastructure, traces transactions, maps dependencies, detects anomalies and helps find root cause of slow/failing requests.' },
  { id: 'f-ai', tag: 'Cloud', term: 'Safe AI-assisted development', def: 'Use approved tools only; never paste confidential code, PII or credentials into unapproved tools; review, test and own every output; follow your organisation\'s AI policy.' },

  { id: 'f-star', tag: 'Behavioral', term: 'STAR', def: 'Situation → Task → Action → Result (then a one-line lesson). Use "I" for your actions, be specific with numbers, and keep it to 60–90 seconds.' },
  { id: 'f-why-org', tag: 'Behavioral', term: 'Your "Why this organisation?" hook', def: 'Connect the organisation\'s mission, systems and customers to the role and to your strengths. Show genuine interest in the team\'s work — not just "a stable job".' },
  { id: 'f-standby', tag: 'Behavioral', term: 'After-hours / standby answer', def: 'Clear yes + relevant example (live events / time-sensitive releases) + how you would work (runbooks, early escalation, handover) + ask how the rotation works.' }
];
