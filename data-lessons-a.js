window.SPRINT_DATA = window.SPRINT_DATA || {};
SPRINT_DATA.modules = (SPRINT_DATA.modules || []).concat([
  {
    id: 'sql',
    num: 1,
    title: 'SQL on Microsoft SQL Server',
    kicker: 'Technical core · Highest priority',
    minutes: 65,
    summary: 'Query, investigate and safely fix data in a mission-critical SQL Server database.',
    why: 'The JD names Microsoft SQL Server explicitly: support analysts write SQL to investigate defects and correct data issues. Expect SQL in the assessment and the interview.',
    objectives: [
      'Read a schema and choose the right JOIN',
      'Use GROUP BY / HAVING, subqueries and window functions',
      'Write a safe data-fix script with a transaction and row-count check',
      'Explain how parameterised queries prevent SQL injection'
    ],
    sections: [
      {
        title: '1. The query you write vs the order SQL Server runs it',
        html: `
          <p>You write <code>SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY</code>, but SQL Server evaluates the parts in a different logical order:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Step</th><th>Clause</th><th>What it does</th></tr></thead>
            <tbody>
              <tr><td>1</td><td><code>FROM / JOIN</code></td><td>Choose tables and combine rows</td></tr>
              <tr><td>2</td><td><code>WHERE</code></td><td>Filter individual rows <em>before</em> grouping</td></tr>
              <tr><td>3</td><td><code>GROUP BY</code></td><td>Collapse rows into groups</td></tr>
              <tr><td>4</td><td><code>HAVING</code></td><td>Filter groups <em>after</em> aggregation</td></tr>
              <tr><td>5</td><td><code>SELECT</code></td><td>Choose output columns, aliases, window functions</td></tr>
              <tr><td>6</td><td><code>ORDER BY</code> / <code>TOP</code></td><td>Sort and limit the result</td></tr>
            </tbody>
          </table></div>
          <p><strong>The classic trap:</strong> <code>WHERE SUM(amount) &gt; 1000000</code> fails. Use <code>HAVING SUM(amount) &gt; 1000000</code>.</p>
          <pre><code>SELECT m.status,
       COUNT(DISTINCT m.member_no) AS members,
       SUM(c.amount) AS total_amount
FROM dbo.members AS m
JOIN dbo.contributions AS c
  ON c.member_no = m.member_no
WHERE c.period_date &gt;= '20260101'
  AND c.period_date &lt;  '20270101'
GROUP BY m.status
HAVING SUM(c.amount) &gt; 1000000
ORDER BY total_amount DESC;</code></pre>
          <div class="note info"><strong>Say it in the interview:</strong> <code>WHERE</code> filters rows before grouping; <code>HAVING</code> filters groups after aggregation. <code>COUNT(DISTINCT …)</code> avoids double-counting when a join multiplies rows.</div>
        `
      },
      {
        title: '2. Joins, duplicates and missing records',
        html: `
          <p><code>INNER JOIN</code> returns only matching rows. <code>LEFT JOIN</code> keeps every row from the left table and fills <code>NULL</code> where there is no match.</p>
          <p><strong>Find members with duplicate emails:</strong></p>
          <pre><code>SELECT email, COUNT(*) AS occurrences
FROM dbo.members
GROUP BY email
HAVING COUNT(*) &gt; 1;</code></pre>
          <p><strong>Find members with no contribution record:</strong></p>
          <pre><code>SELECT m.member_no, m.name
FROM dbo.members AS m
LEFT JOIN dbo.contributions AS c
  ON c.member_no = m.member_no
WHERE c.id IS NULL;</code></pre>
          <div class="note warn"><strong>Careful:</strong> putting <code>WHERE c.period_date &gt;= '20260101'</code> on a <code>LEFT JOIN</code> removes the <code>NULL</code> rows and silently turns it into an <code>INNER JOIN</code>. If you need to keep unmatched rows, put the date filter in the <code>ON</code> clause (or accept the inner-join behaviour deliberately).</div>
          <p><strong>Duplicates from a join:</strong> if one member has five contributions, joining members to contributions repeats the member five times. That is why you use <code>COUNT(DISTINCT m.member_no)</code> or aggregate in a subquery first.</p>
        `
      },
      {
        title: '3. Grouping, subqueries and window functions',
        html: `
          <p><strong>Latest contribution per member</strong> — a support query you should be able to write from memory:</p>
          <pre><code>WITH ranked AS (
  SELECT c.*,
         ROW_NUMBER() OVER (
           PARTITION BY c.member_no
           ORDER BY c.period_date DESC, c.id DESC
         ) AS rn
  FROM dbo.contributions AS c
)
SELECT member_no, period_date, amount, status
FROM ranked
WHERE rn = 1;</code></pre>
          <p><code>ROW_NUMBER()</code> gives every row a unique number inside each partition. <code>RANK()</code> gives ties the same rank and leaves gaps; <code>DENSE_RANK()</code> gives ties the same rank with no gaps. For “latest row per member” use <code>ROW_NUMBER()</code> with a tie-breaker.</p>
          <p><strong>Second-highest salary (classic warm-up):</strong></p>
          <pre><code>SELECT MAX(salary) AS second_highest
FROM dbo.employees
WHERE salary &lt; (SELECT MAX(salary) FROM dbo.employees);</code></pre>
          <div class="table-wrap"><table>
            <thead><tr><th>Topic</th><th>What to remember</th></tr></thead>
            <tbody>
              <tr><td><code>NULL</code></td><td>Use <code>IS NULL</code> / <code>IS NOT NULL</code>, never <code>= NULL</code>. <code>COUNT(col)</code> ignores NULLs; <code>COUNT(*)</code> counts rows. <code>SUM</code> ignores NULLs but returns NULL if every value is NULL — wrap with <code>ISNULL(SUM(x), 0)</code>.</td></tr>
              <tr><td>CTE</td><td><code>WITH name AS (…)</code> makes a complex query readable. It is not automatically faster.</td></tr>
              <tr><td><code>UNION</code> vs <code>UNION ALL</code></td><td><code>UNION</code> removes duplicates (slower); <code>UNION ALL</code> keeps everything.</td></tr>
              <tr><td><code>DELETE</code> vs <code>TRUNCATE</code></td><td><code>DELETE</code> is row-by-row and can be filtered; <code>TRUNCATE</code> empties the table, is minimally logged and resets identity. Never casually run either in production.</td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        title: '4. The safe data-fix pattern (memorise this)',
        html: `
          <p>Support work means you may be asked to correct wrong data. The interview will test your discipline more than your syntax. Follow this order every time:</p>
          <ol>
            <li><strong>Understand the ticket:</strong> what is wrong, which rows, expected values, business impact.</li>
            <li><strong>Get approval</strong> following the organisation's change/incident process. Never bypass change control.</li>
            <li><strong>Back up</strong> the affected rows (or confirm a restore point / point-in-time backup exists).</li>
            <li><strong>Preview</strong> with the exact <code>SELECT</code> and compare the row count to what you expect.</li>
            <li><strong>Dry-run</strong> on a non-production copy where possible.</li>
            <li><strong>Apply inside a transaction</strong> with an explicit <code>WHERE</code>; check <code>@@ROWCOUNT</code>.</li>
            <li><strong>Verify</strong> the affected rows; then <code>COMMIT</code> only if everything is right — otherwise <code>ROLLBACK</code>.</li>
            <li><strong>Record</strong> the script, ticket, approver, before/after counts and send a clear update.</li>
          </ol>
          <pre><code>-- Capture the exact target rows once
DECLARE @target TABLE (id INT PRIMARY KEY);
INSERT INTO @target (id)
SELECT id
FROM dbo.payments
WHERE status = 'FAILED'
  AND created_at &gt;= '20261201'
  AND amount &gt; 0;

SELECT COUNT(*) AS expected_rows FROM @target;

BEGIN TRAN;

UPDATE p
SET status = 'PENDING_REVIEW',
    updated_at = SYSUTCDATETIME()
FROM dbo.payments AS p
JOIN @target AS t ON t.id = p.id;

SELECT @@ROWCOUNT AS rows_updated;

-- Verify before you commit
SELECT p.id, p.status, p.updated_at
FROM dbo.payments AS p
JOIN @target AS t ON t.id = p.id;

-- COMMIT TRAN;    -- only if row count and values are correct
-- ROLLBACK TRAN;  -- if anything is off</code></pre>
          <div class="note danger"><strong>Hard rules:</strong> no <code>UPDATE</code> or <code>DELETE</code> without a <code>WHERE</code>; never run a fix directly in production as your first test; never “just try it” without approval, backup and a rollback path. If you don't know the data model, stop and investigate first.</div>
          <p><strong>What about constraints and triggers?</strong> Don't disable them to force a fix. Find out why they fired — that is often the real defect.</p>
        `
      },
      {
        title: '5. MS SQL Server specifics and performance basics',
        html: `
          <ul>
            <li><strong>T-SQL flavour:</strong> <code>SELECT TOP (10) …</code>, <code>OFFSET … FETCH NEXT …</code>, <code>ISNULL</code>, <code>COALESCE</code>, <code>CAST</code>/<code>CONVERT</code>, <code>GETUTCDATE()</code> / <code>SYSUTCDATETIME()</code>, schema-qualified names like <code>dbo.members</code>, <code>IDENTITY(1,1)</code>.</li>
            <li><strong>Unicode:</strong> use <code>NVARCHAR</code> for text that may contain non-ASCII characters and prefix literals with <code>N'…'</code>.</li>
            <li><strong>Parameters, not string concatenation:</strong> use <code>@member_no</code> / <code>sp_executesql</code> or parameterised calls from the application. This prevents SQL injection and helps SQL Server reuse plans.</li>
            <li><strong>SARGable predicates:</strong> <code>WHERE created_at &gt;= '20261201' AND created_at &lt; '20270101'</code> can use an index; <code>WHERE YEAR(created_at) = 2026</code> usually cannot.</li>
            <li><strong>Indexes</strong> speed up reads (especially on foreign keys and filter columns) but add cost to writes. A clustered index defines physical row order; a non-clustered index is a separate lookup structure.</li>
            <li><strong>Performance inspection:</strong> look at the estimated/actual execution plan, logical reads, and whether a query scans a whole table when it should seek. Avoid <code>SELECT *</code> in production code.</li>
            <li><strong>Transactions:</strong> keep them short; a long-open transaction can block other sessions. <code>SET XACT_ABORT ON</code> rolls back on many runtime errors, but you still need error handling.</li>
          </ul>
          <div class="note tip"><strong>Your honest positioning:</strong> you have used SQL with MySQL and PostgreSQL. Say that. Then add: “I've revised T-SQL specifics and the safe production-fix pattern, and I'm comfortable reading schemas and verifying changes with SELECT and row counts.” Don't claim production SQL Server experience you don't have.</div>
        `
      }
    ],
    interviewQs: [
      {
        q: 'A member says their January contribution is missing. How would you investigate?',
        a: `<ol><li>Clarify the member number, period, employer and expected amount; confirm whether it is missing in the database, the API or only the screen.</li><li>Query the member and their contribution records for the period; check statuses (pending, posted, rejected).</li><li>Trace the batch/file/job that processes contributions; check logs for failures, rejected rows or delays.</li><li>Check for duplicates, wrong member linkage or recent data/configuration changes.</li><li>Report findings, then correct through the approved change process with backup, preview, transaction and audit trail.</li><li>Update the ticket and document the RCA and any prevention step.</li></ol>`
      },
      {
        q: 'How do you safely fix wrong data in production?',
        a: 'Follow change control and approval → back up → preview with the exact SELECT and count → dry-run if possible → transaction with explicit WHERE → check @@ROWCOUNT → verify rows → commit or rollback → document. Never test directly in production.'
      },
      {
        q: 'What is the difference between WHERE and HAVING?',
        a: 'WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY / aggregation, for example HAVING SUM(amount) > 1000000.'
      },
      {
        q: 'Write a query to find duplicate member emails.',
        a: '<code>SELECT email, COUNT(*) FROM dbo.members GROUP BY email HAVING COUNT(*) &gt; 1;</code>'
      },
      {
        q: 'You have MySQL and PostgreSQL experience but no production SQL Server. Why should we trust you with SQL here?',
        a: 'Anchor on the transferable foundation: relational modelling, joins, aggregates, subqueries, transactions and query debugging across MySQL and PostgreSQL. Then show you have learned T-SQL specifics and, more importantly, the production discipline — preview, transaction, row-count verification, rollback and documentation. Be honest that the first weeks will include learning the organisation\'s schemas and tools.'
      }
    ],
    teachBack: 'Explain to a non-technical business user why we preview an UPDATE and check the row count before committing — and what could go wrong if we skip it.'
  },
  {
    id: 'js',
    num: 2,
    title: 'JavaScript & TypeScript',
    kicker: 'Technical core · Your home turf',
    minutes: 55,
    summary: 'The JavaScript and TypeScript concepts interviewers actually probe, plus the async traps.',
    why: 'The JD names modern JavaScript, component-based web front ends and Node.js backends. This is your strongest area — make sure you can explain it, not just use it.',
    objectives: [
      'Explain scope, closures and the var/let loop bug',
      'Use array methods and immutable updates confidently',
      'Explain promises, async/await and the event loop in order',
      'Speak accurately about TypeScript types and unknown vs any'
    ],
    sections: [
      {
        title: '1. Scope, hoisting and closures',
        html: `
          <p><code>var</code> is function-scoped (or global); <code>let</code> and <code>const</code> are block-scoped. <code>const</code> prevents reassignment of the binding, but the object it points to can still be mutated.</p>
          <pre><code>for (var i = 1; i &lt;= 3; i++) {
  setTimeout(function () { console.log(i); }, 0);
}
// logs 4, 4, 4 — there is only one i, shared by all callbacks

for (let j = 1; j &lt;= 3; j++) {
  setTimeout(function () { console.log(j); }, 0);
}
// logs 1, 2, 3 — each iteration gets its own block-scoped binding</code></pre>
          <p><strong>Closure:</strong> a function keeps access to variables from the scope where it was defined, even after that outer function has returned.</p>
          <pre><code>function makeCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}
const next = makeCounter();
next(); // 1
next(); // 2</code></pre>
          <p><strong>Hoisting:</strong> <code>var</code> declarations are hoisted and initialised to <code>undefined</code>; <code>let</code>/<code>const</code> are hoisted but stay in a “temporal dead zone” until their declaration is evaluated. Function declarations are hoisted and callable before their line.</p>
        `
      },
      {
        title: '2. Values, functions and modern syntax',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Concept</th><th>What to say</th></tr></thead>
            <tbody>
              <tr><td><code>===</code> vs <code>==</code></td><td><code>===</code> compares without type coercion. Use it by default. <code>==</code> coerces types and produces surprises like <code>0 == ''</code>.</td></tr>
              <tr><td>Falsy values</td><td><code>false</code>, <code>0</code>, <code>-0</code>, <code>0n</code>, <code>''</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code>. Everything else — including <code>[]</code> and <code>{}</code> — is truthy.</td></tr>
              <tr><td><code>this</code></td><td>Usually depends on how the function is called. Arrow functions do not have their own <code>this</code>; they inherit it from the surrounding scope, which is why they are handy in callbacks and React handlers.</td></tr>
              <tr><td>Spread / rest</td><td>Spread expands an iterable: <code>[...items, newItem]</code>. Rest collects arguments: <code>function sum(...nums) {}</code>.</td></tr>
              <tr><td>Destructuring</td><td><code>const { member_no, name } = member;</code> and <code>const [first, ...others] = list;</code></td></tr>
              <tr><td>Optional chaining / nullish</td><td><code>member?.contributions?.length ?? 0</code>. <code>??</code> falls back only for <code>null</code> or <code>undefined</code>, not for <code>0</code> or <code>''</code>.</td></tr>
            </tbody>
          </table></div>
          <pre><code>const members = [
  { name: 'Aina', status: 'active' },
  { name: 'Bala', status: 'active' },
  { name: 'Chen', status: 'closed' }
];

const active = members
  .filter(m =&gt; m.status === 'active')
  .map(m =&gt; m.name);            // ['Aina', 'Bala']

const countsByStatus = members.reduce((acc, m) =&gt; {
  acc[m.status] = (acc[m.status] || 0) + 1;
  return acc;
}, {});
// { active: 2, closed: 1 }</code></pre>
          <p><strong>Why immutability matters in React:</strong> <code>items.push(x)</code> mutates the existing array; React relies on a new reference to notice a change. Use <code>[x, ...items]</code>, <code>items.map(…)</code> or <code>items.filter(…)</code> to create new arrays/objects.</p>
        `
      },
      {
        title: '3. Promises, async/await and the event loop',
        html: `
          <p>JavaScript runs on one main thread with an event loop. Synchronous code runs first; promise callbacks run as microtasks before the next timer (macrotask).</p>
          <pre><code>console.log('A');
setTimeout(() =&gt; console.log('B'), 0);
Promise.resolve().then(() =&gt; console.log('C'));
console.log('D');
// A, D, C, B</code></pre>
          <ul>
            <li><strong>Promise:</strong> an object representing a future result. It is pending, then fulfilled or rejected, and settles only once.</li>
            <li><strong><code>await</code></strong> pauses the current <code>async</code> function until the promise settles, then returns its value (or throws the rejection). It does not block the whole thread.</li>
            <li>An <code>async</code> function always returns a Promise. Wrap <code>await</code> in <code>try/catch</code> to handle failures.</li>
            <li><code>Promise.all</code> waits for all and rejects fast on the first rejection. <code>Promise.allSettled</code> waits for all and reports each outcome.</li>
          </ul>
          <pre><code>async function loadMember(memberNo) {
  try {
    const res = await fetch('/api/members/' + encodeURIComponent(memberNo));
    if (!res.ok) throw new Error('Request failed: ' + res.status);
    return await res.json();
  } catch (err) {
    console.error('Could not load member', err);
    throw err;
  }
}</code></pre>
          <div class="note warn"><strong>Pitfall:</strong> <code>array.forEach(async (x) =&gt; { await save(x); })</code> does <em>not</em> wait for the saves. Use a <code>for…of</code> loop for sequential work, or <code>await Promise.all(array.map(…))</code> for parallel work. Also <code>fetch</code> does not reject on HTTP 4xx/5xx — check <code>res.ok</code>.</div>
        `
      },
      {
        title: '4. TypeScript essentials',
        html: `
          <p>TypeScript adds a static type layer that is erased at build time. It catches mistakes before runtime, but it does not replace validation of real API input.</p>
          <pre><code>type MemberStatus = 'active' | 'closed' | 'suspended';

interface Member {
  memberNo: string;
  name: string;
  status: MemberStatus;
}

function formatMember(member: Member): string {
  return member.memberNo + ' — ' + member.name;
}

async function getMember(id: string): Promise&lt;Member&gt; {
  const res = await fetch('/api/members/' + encodeURIComponent(id));
  if (!res.ok) throw new Error('Request failed');
  return (await res.json()) as Member;
}</code></pre>
          <ul>
            <li><strong><code>any</code></strong> turns type-checking off — avoid it. <strong><code>unknown</code></strong> is the safe alternative: you must narrow the type before using it.</li>
            <li><strong>Generics</strong> let one function/type work with many types while keeping the relationship: <code>function first&lt;T&gt;(items: T[]): T | undefined</code>.</li>
            <li>TypeScript can't validate data at runtime; server responses and form input still need checks (for example with a schema validator).</li>
          </ul>
        `
      }
    ],
    interviewQs: [
      { q: 'What is a closure, and where have you used one?', a: 'A function remembers variables from its lexical scope even after the outer function returns. Example: a debounce helper, an event handler capturing a member number, or a React hook callback.' },
      { q: 'Why does setTimeout inside a var loop log the final value?', a: 'var has function scope, so all callbacks share one i. The loop finishes with i = 4 before timers run. Use let/const to get a fresh binding per iteration.' },
      { q: 'Difference between a Promise and async/await?', a: 'async/await is syntax over Promises: an async function returns a Promise and await waits for it; use try/catch for errors. Under the hood it is still Promises and the microtask queue.' },
      { q: 'How do you handle errors from fetch?', a: 'fetch rejects only on network failure. Check res.ok, throw or handle HTTP errors, parse JSON in try/catch, show a clear error state and avoid unhandled rejections.' },
      { q: 'When would you use reduce instead of map/filter?', a: 'When you need to collapse a list into a single value — totals, counts, lookup maps or grouped objects.' }
    ],
    teachBack: 'Explain closures and the event loop using a real example from your React or Node work, as if you were mentoring a junior.'
  },
  {
    id: 'react',
    num: 3,
    title: 'React & component-based UI',
    kicker: 'Technical core · Show your depth',
    minutes: 55,
    summary: 'The component model, hooks, effects, forms, and the mistakes interviewers listen for.',
    why: 'The role asks for component-based front ends using modern JavaScript and responsive, secure web interfaces. Use examples from your own projects to speak from experience.',
    objectives: [
      'Explain props, state and one-way data flow',
      'Use useEffect correctly, including cleanup and race conditions',
      'Build accessible forms and lists with stable keys',
      'Spot common React bugs and security mistakes'
    ],
    sections: [
      {
        title: '1. The mental model',
        html: `
          <p>A React app is a tree of components. Each component is a function that returns UI from its inputs. The core equation is <strong>UI = f(props, state)</strong>.</p>
          <ul>
            <li><strong>Props</strong> are read-only inputs passed down from a parent. A component must never mutate its props.</li>
            <li><strong>State</strong> is data owned by a component that persists between renders and triggers a re-render when updated through its setter.</li>
            <li><strong>One-way data flow:</strong> data flows down through props; events flow up through callback props. Need two siblings to share data? <em>Lift state</em> to their closest common parent.</li>
            <li><strong>JSX</strong> is syntax sugar for function calls. Use <code>className</code>, close tags, and wrap siblings in a fragment <code>&lt;&gt;…&lt;/&gt;</code>.</li>
          </ul>
          <pre><code>function StatusBadge({ status }) {
  return &lt;span className={'badge badge-' + status}&gt;{status}&lt;/span&gt;;
}

function MemberRow({ member, onSelect }) {
  return (
    &lt;tr&gt;
      &lt;td&gt;{member.memberNo}&lt;/td&gt;
      &lt;td&gt;{member.name}&lt;/td&gt;
      &lt;td&gt;&lt;StatusBadge status={member.status} /&gt;&lt;/td&gt;
      &lt;td&gt;&lt;button type="button" onClick={() =&gt; onSelect(member.memberNo)}&gt;Open&lt;/button&gt;&lt;/td&gt;
    &lt;/tr&gt;
  );
}</code></pre>
        `
      },
      {
        title: '2. State, events and forms',
        html: `
          <ul>
            <li><code>useState</code> returns the value and a setter. State updates are asynchronous/batched: use the functional updater when the next value depends on the previous one.</li>
            <li>Never mutate state directly: <code>items.push(x)</code> does nothing useful. Create a new array/object.</li>
            <li><strong>Controlled inputs</strong> bind <code>value</code> to state and update it in <code>onChange</code>; the component is the single source of truth.</li>
            <li><strong>Keys</strong> in lists must be stable and unique — usually the database ID. Do not use array index for reorderable or editable lists; React uses keys to match elements between renders.</li>
          </ul>
          <pre><code>const [items, setItems] = useState([]);

// add
setItems(prev =&gt; [...prev, newItem]);

// update one item immutably
setItems(prev =&gt;
  prev.map(item =&gt; (item.id === id ? { ...item, status: 'reviewed' } : item))
);

// controlled form
const [email, setEmail] = useState('');
&lt;input
  id="email"
  type="email"
  value={email}
  onChange={e =&gt; setEmail(e.target.value)}
/&gt;</code></pre>
          <p>Always give inputs an accessible label (<code>&lt;label htmlFor="email"&gt;</code>) and set <code>type="button"</code> on non-submit buttons.</p>
        `
      },
      {
        title: '3. useEffect: side effects done right',
        html: `
          <p>Use <code>useEffect</code> for things outside React's render step: data fetching, subscriptions, timers and direct browser APIs. Do not use it for data that can simply be computed during render (derived values).</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Dependency array</th><th>When the effect runs</th></tr></thead>
            <tbody>
              <tr><td>omitted</td><td>After every render — rarely what you want</td></tr>
              <tr><td><code>[]</code></td><td>After the first mount; cleanup on unmount</td></tr>
              <tr><td><code>[query]</code></td><td>After mount and whenever any listed value changes</td></tr>
            </tbody>
          </table></div>
          <p><strong>Cleanup</strong> prevents leaks and stale updates. Always return a function to cancel subscriptions/timers or abort a request:</p>
          <pre><code>function MemberSearch() {
  const [q, setQ] = useState('');
  const [members, setMembers] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | error | success

  useEffect(() =&gt; {
    if (q.trim().length &lt; 2) {
      setMembers([]);
      setStatus('idle');
      return;
    }

    let ignore = false;
    const controller = new AbortController();
    setStatus('loading');

    fetch('/api/members?q=' + encodeURIComponent(q), { signal: controller.signal })
      .then(res =&gt; {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(data =&gt; {
        if (!ignore) {
          setMembers(data);
          setStatus('success');
        }
      })
      .catch(err =&gt; {
        if (err.name !== 'AbortError' &amp;&amp; !ignore) setStatus('error');
      });

    return () =&gt; {
      ignore = true;
      controller.abort();
    };
  }, [q]);

  return (
    &lt;section&gt;
      &lt;label htmlFor="member-search"&gt;Search members&lt;/label&gt;
      &lt;input
        id="member-search"
        value={q}
        onChange={e =&gt; setQ(e.target.value)}
      /&gt;

      {status === 'loading' &amp;&amp; &lt;p&gt;Searching…&lt;/p&gt;}
      {status === 'error' &amp;&amp; &lt;p role="alert"&gt;Could not load members. Please try again.&lt;/p&gt;}
      {status === 'success' &amp;&amp; members.length === 0 &amp;&amp; &lt;p&gt;No members found.&lt;/p&gt;}

      &lt;ul&gt;
        {members.map(m =&gt; (
          &lt;li key={m.memberNo}&gt;{m.name}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/section&gt;
  );
}</code></pre>
          <div class="note warn"><strong>Things interviewers listen for:</strong> cleanup / ignore flag to avoid stale responses, <code>res.ok</code> handling, loading + error + empty states, accessible label, <code>key</code> using a stable ID, and not setting state unconditionally in an effect that depends on that state (infinite loop). Also: in development, StrictMode runs effects twice — cleanup makes that harmless.</div>
        `
      },
      {
        title: '4. Hooks, performance and security',
        html: `
          <ul>
            <li><strong>Rules of hooks:</strong> call hooks only at the top level of a component or custom hook — never inside loops, conditions or nested functions. Custom hooks start with <code>use</code> and let you share stateful logic.</li>
            <li><strong><code>useRef</code></strong> holds a mutable value that does not trigger a re-render (for example a timer ID or a DOM reference). <strong><code>useContext</code></strong> reads shared values like theme or the signed-in user without prop drilling.</li>
            <li><strong><code>useMemo</code> / <code>useCallback</code></strong> are optimisations, not default tools. Use them when you have a measured expensive calculation or a callback passed to a memoised child; don't clutter every component.</li>
            <li><strong>Security:</strong> React escapes text by default, so <code>{userInput}</code> is safe from HTML injection. <code>dangerouslySetInnerHTML</code> bypasses that protection — avoid it, especially with user content. Hiding a button by role is not security: the API must enforce authorisation on every request.</li>
            <li><strong>Responsive UI:</strong> semantic HTML first, CSS Flexbox/Grid, fluid layouts with <code>clamp()</code>, relative units, mobile-first breakpoints and test at narrow widths.</li>
          </ul>
          <div class="note tip"><strong>Link to your work:</strong> Use a real project of yours — for example registration workflows, admin screens or integrations. Be ready to draw the component tree and explain how state and API data flowed.</div>
        `
      }
    ],
    interviewQs: [
      { q: 'What is the difference between props and state?', a: 'Props are read-only inputs from the parent; state is internal data owned by the component that triggers re-renders when updated. A child cannot change its props — it calls a callback from the parent instead.' },
      { q: 'Why are keys important in lists?', a: 'Keys give list items a stable identity across renders so React can match, reuse or remove the right DOM nodes/state. Use a stable unique ID; indexes cause bugs when items are reordered, inserted or deleted.' },
      { q: 'How do you fetch data in React and avoid bugs?', a: 'Use useEffect when the data depends on state like a search query; track loading/error/empty states; check res.ok; and clean up with AbortController or an ignore flag so a slow earlier response cannot overwrite newer results.' },
      { q: 'Tell me about a time you improved performance in a project.', a: 'Pick a real performance improvement from your own project. Explain how you measured it, what the bottleneck was, what you changed, how you tested it under load, and how you protected data integrity (for example, avoiding duplicate actions).' },
      { q: 'What would you check before letting a user render rich HTML from an API?', a: 'Prefer plain text; if HTML is required, sanitise it with a well-maintained sanitizer on a trusted layer, avoid dangerouslySetInnerHTML with untrusted data, and enforce server-side authorisation.' }
    ],
    teachBack: 'Sketch the component tree for a screen in one of your own projects, then explain where the state lives and why.'
  }
]);
