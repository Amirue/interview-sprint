SPRINT_DATA.quizzes = Object.assign(SPRINT_DATA.quizzes || {}, {
  sql: {
    id: 'sql',
    moduleId: 'sql',
    title: 'Quiz 1 · SQL on MS SQL Server',
    pass: 70,
    questions: [
      {
        q: 'Which clause filters <strong>groups</strong> after aggregation?',
        opts: ['<code>WHERE</code>', '<code>HAVING</code>', '<code>ORDER BY</code>', '<code>GROUP BY</code>'],
        a: 1,
        exp: 'WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY, for example HAVING SUM(amount) > 1000000.'
      },
      {
        q: 'Tables: <code>employees(id, name, dept_id, salary)</code>, <code>departments(id, name)</code>. Which query shows department names with more than 5 employees?',
        opts: [
          '<code>SELECT d.name, COUNT(*) FROM departments d JOIN employees e ON e.dept_id = d.id WHERE COUNT(*) &gt; 5 GROUP BY d.name;</code>',
          '<code>SELECT d.name, COUNT(*) AS total FROM departments d JOIN employees e ON e.dept_id = d.id GROUP BY d.id, d.name HAVING COUNT(*) &gt; 5;</code>',
          '<code>SELECT d.name, COUNT(*) FROM departments d LEFT JOIN employees e ON e.dept_id = d.id GROUP BY d.name ORDER BY COUNT(*) &gt; 5;</code>',
          '<code>SELECT department, COUNT(*) FROM employees GROUP BY department HAVING COUNT(*) &gt; 5;</code>'
        ],
        a: 1,
        exp: 'Aggregate filters belong in HAVING, and the department name comes from joining departments. Option B groups by the department key and name, then filters groups.'
      },
      {
        q: 'You write a <code>LEFT JOIN</code> from <code>members</code> to <code>contributions</code>, then add <code>WHERE c.period_date &gt;= \'20260101\'</code>. What happens?',
        opts: [
          'Nothing changes — LEFT JOIN always keeps every member',
          'Members with no matching contribution are filtered out, so it behaves like an INNER JOIN',
          'SQL Server throws a syntax error',
          'It automatically creates missing contribution rows'
        ],
        a: 1,
        exp: 'For unmatched members, c.period_date is NULL, and NULL fails the WHERE condition. To keep unmatched rows, put the date condition in the ON clause.'
      },
      {
        q: 'Which statement about <code>COUNT</code> is correct?',
        opts: [
          '<code>COUNT(*)</code> counts all rows; <code>COUNT(column)</code> ignores NULL values in that column',
          '<code>COUNT(*)</code> ignores NULLs; <code>COUNT(column)</code> counts all rows',
          'Both always return the same result',
          '<code>COUNT(column)</code> counts only distinct values automatically'
        ],
        a: 0,
        exp: 'COUNT(*) counts rows regardless of NULLs. COUNT(column) counts non-NULL values in that column. Use COUNT(DISTINCT column) to count unique non-NULL values.'
      },
      {
        q: 'Which query returns members who have <strong>no</strong> contribution records?',
        opts: [
          '<code>SELECT m.* FROM dbo.members m INNER JOIN dbo.contributions c ON c.member_no = m.member_no;</code>',
          '<code>SELECT m.* FROM dbo.members m LEFT JOIN dbo.contributions c ON c.member_no = m.member_no WHERE c.id IS NULL;</code>',
          '<code>SELECT m.* FROM dbo.members m LEFT JOIN dbo.contributions c ON c.member_no = m.member_no WHERE c.id = NULL;</code>',
          '<code>SELECT * FROM dbo.members WHERE contributions = 0;</code>'
        ],
        a: 1,
        exp: 'LEFT JOIN keeps all members; unmatched contribution columns are NULL. Use WHERE c.id IS NULL — never = NULL — and pick a non-nullable column from the right table.'
      },
      {
        q: 'What is the first safeguard before running a production <code>UPDATE</code> to fix wrong rows?',
        opts: [
          'Run the UPDATE, then check the table',
          'Preview the affected rows with the exact same WHERE and compare the count to what you expect',
          'Disable constraints so the update cannot fail',
          'Ask the user to refresh and see if it worked'
        ],
        a: 1,
        exp: 'Preview first with the exact predicate, confirm the rows and expected count, then apply in a transaction, check @@ROWCOUNT and verify before committing. Also follow change approval and backup rules.'
      },
      {
        q: 'Which window function gives each row a <strong>unique</strong> sequential number inside a partition, with ties broken by your ORDER BY?',
        opts: ['<code>RANK()</code>', '<code>DENSE_RANK()</code>', '<code>ROW_NUMBER()</code>', '<code>NTILE(4)</code>'],
        a: 2,
        exp: 'ROW_NUMBER() is unique per row within the partition. RANK() gives ties the same rank and leaves gaps; DENSE_RANK() ties without gaps. For "latest row per member" use ROW_NUMBER() plus a tie-breaker in ORDER BY.'
      },
      {
        q: 'Which approach best prevents SQL injection in a SQL Server-backed application?',
        opts: [
          'Escaping single quotes by hand in every string',
          'Hiding database error messages from users',
          'Passing values through parameters (for example @memberNo with a parameterised command or sp_executesql)',
          'Using SELECT * so column names stay hidden'
        ],
        a: 2,
        exp: 'Parameterised queries keep user input out of the SQL text, so it cannot change the query structure. Input validation and least-privilege DB accounts add defence in depth.'
      },
      {
        q: 'A member has five contribution rows. You join members to contributions and run <code>COUNT(*)</code> to count members. What is the problem?',
        opts: [
          'Nothing — COUNT(*) always counts distinct members',
          'The member is counted five times; use COUNT(DISTINCT m.member_no) or aggregate contributions first',
          'The query returns only one row',
          'COUNT(*) ignores members with contributions'
        ],
        a: 1,
        exp: 'A one-to-many join multiplies rows. COUNT(*) counts joined rows, not members. COUNT(DISTINCT m.member_no) counts unique members; alternatively aggregate in a derived table/CTE first.'
      },
      {
        q: 'Inside a transaction, your UPDATE reports 25 rows but you expected 20. What should you do?',
        opts: [
          'COMMIT — the UPDATE succeeded',
          'ROLLBACK, investigate why the WHERE matched 5 extra rows, fix the predicate, then retry',
          'Run a DELETE to remove the extra 5 rows and COMMIT',
          'Ignore it; 25 is close enough'
        ],
        a: 1,
        exp: 'A wrong row count means the predicate or assumptions are wrong. Roll back, inspect the extra rows, correct the script and re-verify. Never commit an unexpected data change.'
      }
    ]
  },

  js: {
    id: 'js',
    moduleId: 'js',
    title: 'Quiz 2 · JavaScript & TypeScript',
    pass: 70,
    questions: [
      {
        q: 'What does this log, and why?',
        code: 'for (var i = 1; i <= 3; i++) {\n  setTimeout(function () { console.log(i); }, 0);\n}',
        opts: ['1, 2, 3', '4, 4, 4', '1, 1, 1', 'undefined, undefined, undefined'],
        a: 1,
        exp: 'var is function-scoped: all three callbacks share the same i. The loop ends with i = 4 before the timers run. Using let creates a fresh binding per iteration and logs 1, 2, 3.'
      },
      {
        q: 'Which statement best describes a closure?',
        opts: [
          'A function that runs immediately after it is defined',
          'A function that keeps access to variables from the scope where it was defined, even after the outer function returns',
          'A copy of an object created with Object.assign',
          'A browser API for storing data locally'
        ],
        a: 1,
        exp: 'A closure is the function plus the lexical environment it captured. Example: a counter function that keeps incrementing a private count variable.'
      },
      {
        q: 'What is the result of this expression?',
        code: '[1, 2, 3, 4]\n  .filter(n => n % 2 === 0)\n  .map(n => n * 10)\n  .reduce((sum, n) => sum + n, 0)',
        opts: ['30', '60', '100', '24'],
        a: 1,
        exp: 'filter keeps [2, 4]; map makes [20, 40]; reduce sums them with initial value 0 → 60.'
      },
      {
        q: 'What order does this log in?',
        code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');",
        opts: ['A, B, C, D', 'A, D, B, C', 'A, D, C, B', 'A, C, D, B'],
        a: 2,
        exp: 'Synchronous code runs first (A, D). Promise callbacks are microtasks and run before timers (macrotasks), so C before B.'
      },
      {
        q: 'Which statement about <code>Promise.all([p1, p2, p3])</code> is correct?',
        opts: [
          'It resolves with an array of results when all fulfil; it rejects as soon as any one rejects',
          'It resolves even if every promise rejects, with null values',
          'It runs the promises one after another sequentially',
          'It only returns the first promise to settle'
        ],
        a: 0,
        exp: 'Promise.all waits for all to fulfil and returns their results in input order. If any rejects, the combined promise rejects immediately. Promise.allSettled waits for all outcomes.'
      },
      {
        q: 'Which statement about an <code>async</code> function is true?',
        opts: [
          'It runs on a new OS thread',
          'It always returns a Promise, and a thrown error becomes a rejected Promise',
          'It blocks the entire JavaScript thread until await finishes',
          'It can only contain one await statement'
        ],
        a: 1,
        exp: 'async/await is Promise syntax; it does not create threads. An async function always returns a Promise. await pauses that function only, and rejections can be caught with try/catch.'
      },
      {
        q: 'Which comparison evaluates to <code>true</code>?',
        opts: ["0 === ''", 'null === undefined', "0 == ''", 'NaN === NaN'],
        a: 2,
        exp: "Loose equality (==) coerces types, so 0 == '' is true. Strict equality (===) avoids that. NaN is not equal to anything, including itself; use Number.isNaN()."
      },
      {
        q: 'What does <code>const count = data?.items?.length ?? 0;</code> do?',
        opts: [
          'Throws an error if data is null',
          'Returns 0 only when count is negative',
          'Safely returns 0 when data/items is null or undefined or length is nullish; otherwise returns the length',
          'Always returns 1 when data exists'
        ],
        a: 2,
        exp: 'Optional chaining (?.) stops and yields undefined when a link is null/undefined. Nullish coalescing (??) falls back to 0 only for null or undefined — a real length of 0 is preserved.'
      },
      {
        q: 'In TypeScript, why is <code>unknown</code> often safer than <code>any</code> for a value you have not validated?',
        opts: [
          'unknown is faster at runtime',
          'unknown forces you to narrow the type before using it, while any disables checking',
          'unknown automatically validates API responses',
          'There is no difference'
        ],
        a: 1,
        exp: 'any opts out of type checking. unknown means "could be anything, prove it before use" — you must use typeof, a guard or a validator first. TypeScript types still do not validate runtime input.'
      }
    ]
  },

  react: {
    id: 'react',
    moduleId: 'react',
    title: 'Quiz 3 · React & component-based UI',
    pass: 70,
    questions: [
      {
        q: 'Which statement about props and state is correct?',
        opts: [
          'Props are owned and mutated by the child; state is passed from the parent',
          'Props are read-only inputs from the parent; state is internal data owned by the component',
          'Props disappear after the first render; state never changes',
          'Both are the same thing but with different names'
        ],
        a: 1,
        exp: 'Parents pass read-only props down. A component owns its state and updates it with the setter, which triggers a re-render.'
      },
      {
        q: 'What is the main purpose of the <code>key</code> prop when rendering a list?',
        opts: [
          'To style each list item uniquely',
          'To give each item a stable identity so React can match elements correctly between renders',
          'To make the list sortable by React',
          'To set the HTML id attribute automatically'
        ],
        a: 1,
        exp: 'Keys help React reconciliation. Use a stable unique ID from your data, not the array index for lists that can reorder or change.'
      },
      {
        q: 'When does <code>useEffect(() =&gt; { /* work */ }, [])</code> run?',
        opts: [
          'After every render',
          'Only when a prop changes',
          'After the first mount (and cleanup on unmount); React StrictMode may double-run it in development',
          'Before the first render, synchronously'
        ],
        a: 2,
        exp: 'An empty dependency array means the effect runs once after mount and its cleanup runs on unmount. In development StrictMode mounts, unmounts and remounts to surface missing cleanup.'
      },
      {
        q: 'A component calls <code>setData(x)</code> inside a <code>useEffect</code> that has no dependency array. What is the likely result?',
        opts: [
          'The effect runs once and stops',
          'The effect runs after every render, so updating state each time causes an infinite render loop',
          'A syntax error at compile time',
          'React automatically ignores the update'
        ],
        a: 1,
        exp: 'With no dependency array, the effect runs after every render. Setting state causes another render → effect runs again → loop. Add the right dependencies or move derived data out of the effect.'
      },
      {
        q: 'What does a controlled input require?',
        opts: [
          'Only a placeholder and a name',
          'A value bound to state and an onChange handler that updates that state',
          'A ref and no state',
          'A form action attribute'
        ],
        a: 1,
        exp: 'React state is the single source of truth: value={state} and onChange updates it. An uncontrolled input uses a ref instead.'
      },
      {
        q: 'A user types fast in a search box. An earlier API response arrives after a newer one. How should the fetch effect handle this?',
        opts: [
          'Ignore it — responses always arrive in order',
          'Use an ignore flag and/or AbortController cleanup so a stale response cannot overwrite newer results',
          'Call setState inside a loop until it matches',
          'Disable the search input while typing'
        ],
        a: 1,
        exp: 'Cleanup runs before the next effect: abort the previous request and mark it ignored. That prevents stale or out-of-order responses and setState-after-unmount warnings.'
      },
      {
        q: 'Which is a correct rule of hooks?',
        opts: [
          'Call hooks inside if statements when the condition is stable',
          'Call hooks only at the top level of a component or custom hook — not in loops, conditions or nested functions',
          'Call hooks only inside event handlers',
          'Hooks can be shared between components by exporting the call directly'
        ],
        a: 1,
        exp: 'React relies on the same hooks being called in the same order every render. Extract shared stateful logic into a custom hook (name starts with use) and call it at the top level.'
      },
      {
        q: 'An admin button is hidden in the UI for non-admin users. Is that enough authorisation?',
        opts: [
          'Yes — if the button is hidden, nobody can trigger the action',
          'No — the user can still call the API directly; the server must enforce role/permission checks on every request',
          'Yes, as long as the JavaScript bundle is minified',
          'Only if the app uses TypeScript'
        ],
        a: 1,
        exp: 'UI hiding is only user experience. Any client can craft requests, so authorisation must be enforced server-side, with least privilege and ownership checks.'
      }
    ]
  },

  api: {
    id: 'api',
    moduleId: 'api',
    title: 'Quiz 4 · Backend, REST APIs & auth',
    pass: 70,
    questions: [
      {
        q: 'A <code>POST /api/members</code> successfully creates a new member. Which status code is most appropriate?',
        opts: ['200 OK', '201 Created', '204 No Content', '302 Found'],
        a: 1,
        exp: '201 Created indicates a new resource was created, often with a Location header pointing to it. 200 is generic success; 204 means success with no response body.'
      },
      {
        q: 'A valid user tries to open another team\'s report and is refused. Which status code fits?',
        opts: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '500 Internal Server Error'],
        a: 1,
        exp: '401 means the user is not authenticated (missing/invalid credentials). 403 means they are authenticated but not authorised for that resource. 404 may be used to avoid revealing a resource exists, but 403 is the direct authorisation answer.'
      },
      {
        q: 'Which set of HTTP methods is idempotent by design?',
        opts: ['POST only', 'GET, PUT, DELETE', 'POST and PATCH', 'GET and POST only'],
        a: 1,
        exp: 'Repeating GET, PUT or DELETE has the same intended effect as doing it once. POST creates new resources each time unless protected by an idempotency key or unique constraint.'
      },
      {
        q: 'Which statement about a JWT is correct?',
        opts: [
          'Its payload is encrypted, so it is safe to store secrets there',
          'Its payload is encoded and readable — never put secrets in it; the server must validate the signature and claims',
          'It does not expire, so logout is unnecessary',
          'It can only be issued by an API gateway'
        ],
        a: 1,
        exp: 'JWT header and payload are Base64URL-encoded, not encrypted. The signature protects integrity, not confidentiality. Validate signature, expiry (exp), issuer/audience, then enforce permissions.'
      },
      {
        q: 'Which statement about SSO and OIDC is accurate?',
        opts: [
          'OIDC replaces TLS for encrypting API traffic',
          'OIDC adds an identity layer on top of OAuth 2.0; SSO lets one identity provider sign a user in across multiple applications',
          'SSO stores every user\'s password in each application',
          'OAuth 2.0 and OIDC are both database engines'
        ],
        a: 1,
        exp: 'OAuth 2.0 handles delegated authorisation. OIDC adds authentication/identity on top (an ID token). SSO uses a central identity provider so the user logs in once for many apps.'
      },
      {
        q: 'Which combination is a realistic responsibility of an API gateway?',
        opts: [
          'Routing, TLS termination, token validation, rate limiting and logging/metrics',
          'Owning all business rules and database transactions',
          'Writing SQL queries for each service',
          'Replacing application monitoring'
        ],
        a: 0,
        exp: 'An API gateway is the front door for cross-cutting API concerns. Business logic and fine-grained authorisation remain in the services.'
      },
      {
        q: 'What is the most balanced statement about microservices?',
        opts: [
          'They are always faster and simpler than a monolith',
          'They enable independent deployment and scaling but add network failures, distributed tracing and data consistency complexity',
          'They remove the need for APIs and monitoring',
          'They are required for every new application'
        ],
        a: 1,
        exp: 'Microservices trade local simplicity for distributed complexity. Use them where clear business boundaries and scaling/deployment needs justify the overhead.'
      },
      {
        q: 'A client\'s payment request times out and it retries the <code>POST</code>. How do you prevent a duplicate contribution payment?',
        opts: [
          'Ask the client to stop retrying',
          'Use an idempotency key stored with the result and/or a unique constraint on a natural key so retries are deduplicated safely',
          'Increase the timeout to 10 minutes',
          'Use GET for the payment request'
        ],
        a: 1,
        exp: 'Retries are normal in distributed systems. Idempotency keys or a unique business key ensure a repeated request does not create a second payment, and can return the original result.'
      }
    ]
  },

  devops: {
    id: 'devops',
    moduleId: 'devops',
    title: 'Quiz 5 · Git, CI/CD & testing',
    pass: 70,
    questions: [
      {
        q: 'Which is the cleanest Git workflow for a new feature?',
        opts: [
          'Commit directly to main, force-push, then tell the team',
          'Create a feature branch, commit small changes, open a pull request, get review and green checks, then merge',
          'Email the changed files to the reviewer',
          'Work only on a shared branch and never pull'
        ],
        a: 1,
        exp: 'Feature branch → commits → pull request → review + CI → merge. It isolates work in progress and creates an audit trail.'
      },
      {
        q: 'A merge conflict occurs. What is the correct approach?',
        opts: [
          'Delete the branch and start again immediately',
          'Open the conflicted files, understand both changes, choose/combine the correct code, test, then git add and complete the merge',
          'Always choose "ours" for every conflict',
          'Force-push until the error disappears'
        ],
        a: 1,
        exp: 'Conflicts mean both sides changed the same area. Read the markers, preserve the intended logic from both sides, test, stage the resolved files and commit. Don\'t blindly pick a side.'
      },
      {
        q: 'Why is <code>git revert</code> generally safer than <code>git reset --hard</code> on a shared branch?',
        opts: [
          'revert deletes the commit permanently',
          'revert creates a new commit that undoes the changes without rewriting shared history',
          'reset --hard automatically notifies the team',
          'There is no difference'
        ],
        a: 1,
        exp: 'revert adds a new inverse commit, preserving history others may already have pulled. reset --hard rewrites the branch and can discard work; avoid it on shared branches.'
      },
      {
        q: 'Which pair correctly describes CI and continuous delivery?',
        opts: [
          'CI automatically builds/tests each change; continuous delivery keeps every passing change releasable, often with a manual production approval',
          'CI uploads directly to production every night; CD writes unit tests',
          'CI only checks code style; CD only sends emails',
          'Both mean the same thing'
        ],
        a: 0,
        exp: 'CI is automated integration (build + tests). Continuous delivery means the pipeline produces a deployable artifact for every change; production release may still need approval. Continuous deployment removes that approval.'
      },
      {
        q: 'What is a blue–green deployment?',
        opts: [
          'Deploying to a test environment only',
          'Running two identical production environments and switching traffic to the new one, allowing a fast switch back',
          'A deployment that takes place only at night',
          'Deploying code in random chunks'
        ],
        a: 1,
        exp: 'Blue and green are parallel environments. Deploy to the idle one, test, then switch traffic; rollback is switching back.'
      },
      {
        q: 'Which best describes a smoke test?',
        opts: [
          'A full week of regression testing by business users',
          'A quick check of critical paths right after deployment to confirm the release is basically healthy',
          'A performance benchmark under 10x load',
          'A static code analysis scan'
        ],
        a: 1,
        exp: 'Smoke tests answer "is the service usable right now?" — login, health endpoint, core transaction. They are fast and run immediately after deploy.'
      },
      {
        q: 'A developer accidentally commits an API secret to Git. What should happen first?',
        opts: [
          'Delete the repository',
          'Rotate/revoke the secret immediately, then remove it from history, use a secret manager/CI secret and review access',
          'Just delete the commit locally — it was never exposed',
          'Rename the variable in the next release'
        ],
        a: 1,
        exp: 'Once a secret is pushed, assume it is compromised. Revoke/rotate first, then clean history, scan for other leaks and move secrets to an approved secret store. Deleting the commit is not enough.'
      },
      {
        q: 'A weekend production deployment finishes, but error rates spike in the monitoring dashboard. What do you do first?',
        opts: [
          'Start a deep root-cause analysis while users keep hitting errors',
          'Protect service — roll back or disable the feature flag — notify stakeholders, capture evidence, then investigate',
          'Wait until Monday to see if it settles',
          'Delete the new logs to free up disk'
        ],
        a: 1,
        exp: 'Restore service first with the safest rollback/mitigation, communicate clearly, and preserve evidence (logs, timings, metrics). Then investigate and document RCA.'
      }
    ]
  }
});
