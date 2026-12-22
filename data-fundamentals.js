SPRINT_DATA.fundamentalSeed = `
CREATE TABLE members (
  member_no TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  status TEXT NOT NULL
);
INSERT INTO members (member_no, name, status) VALUES
  ('M001', 'Aina', 'active'),
  ('M002', 'Bala', 'active'),
  ('M003', 'Chen', 'closed'),
  ('M004', 'Devi', 'active');

CREATE TABLE contributions (
  id INTEGER PRIMARY KEY,
  member_no TEXT NOT NULL,
  period_date TEXT NOT NULL,
  amount INTEGER NOT NULL
);
INSERT INTO contributions (id, member_no, period_date, amount) VALUES
  (1, 'M001', '2026-01-15', 120),
  (2, 'M001', '2026-02-15', 180),
  (3, 'M002', '2026-01-15', 200),
  (4, 'M002', '2026-02-15', 150),
  (5, 'M003', '2026-01-15', 90);

CREATE TABLE payments (
  id INTEGER PRIMARY KEY,
  member_no TEXT NOT NULL,
  amount INTEGER NOT NULL,
  status TEXT NOT NULL
);
INSERT INTO payments (id, member_no, amount, status) VALUES
  (1, 'M001', 120, 'FAILED'),
  (2, 'M002', 200, 'PAID'),
  (3, 'M003', 90, 'FAILED'),
  (4, 'M004', 60, 'PAID'),
  (5, 'M002', 150, 'FAILED');
`;

SPRINT_DATA.fundamentalSchema = [
  {
    name: 'members',
    columns: ['member_no', 'name', 'status'],
    rows: [
      ['M001', 'Aina', 'active'],
      ['M002', 'Bala', 'active'],
      ['M003', 'Chen', 'closed'],
      ['M004', 'Devi', 'active']
    ]
  },
  {
    name: 'contributions',
    columns: ['id', 'member_no', 'period_date', 'amount'],
    rows: [
      [1, 'M001', '2026-01-15', 120],
      [2, 'M001', '2026-02-15', 180],
      [3, 'M002', '2026-01-15', 200],
      [4, 'M002', '2026-02-15', 150],
      [5, 'M003', '2026-01-15', 90]
    ]
  },
  {
    name: 'payments',
    columns: ['id', 'member_no', 'amount', 'status'],
    rows: [
      [1, 'M001', 120, 'FAILED'],
      [2, 'M002', 200, 'PAID'],
      [3, 'M003', 90, 'FAILED'],
      [4, 'M004', 60, 'PAID'],
      [5, 'M002', 150, 'FAILED']
    ]
  }
];

SPRINT_DATA.fundamentalTracks = [
  {
    id: 'sql',
    title: 'SQL basics',
    subtitle: '4 runnable labs · about 24 minutes',
    blurb: 'Read a table, filter it, group it, join it and change it safely. This is the core of the analyst assessment.'
  },
  {
    id: 'js',
    title: 'JavaScript basics',
    subtitle: '3 runnable labs · about 21 minutes',
    blurb: 'Functions, arrays and objects, and waiting for API data. No prior coding needed.'
  },
  {
    id: 'react',
    title: 'React basics',
    subtitle: '1 runnable lab · about 7 minutes',
    blurb: 'What a component and its props are — the mental model behind the modern front end.'
  }
];

SPRINT_DATA.fundamentals = [
  {
    id: 'sql-select',
    num: 1,
    track: 'sql',
    kind: 'sql',
    logo: 'sql',
    title: 'Tables, rows & SELECT',
    kicker: 'SQL basics · lab 1 of 4',
    minutes: 6,
    summary: 'A table is a spreadsheet. Use SELECT and WHERE to ask it a simple question.',
    applyModule: 'sql',
    sections: [
      {
        h: 'The idea',
        html: `
          <p>A <strong>table</strong> is one sheet in a spreadsheet. <strong>Columns</strong> are the fields; <strong>rows</strong> are the records. Our <code>members</code> table has one row per member:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>member_no</th><th>name</th><th>status</th></tr></thead>
            <tbody>
              <tr><td>M001</td><td>Aina</td><td>active</td></tr>
              <tr><td>M002</td><td>Bala</td><td>active</td></tr>
              <tr><td>M003</td><td>Chen</td><td>closed</td></tr>
              <tr><td>M004</td><td>Devi</td><td>active</td></tr>
            </tbody>
          </table></div>
          <p>SQL is how we ask questions about that table. The four words you need first are <code>SELECT</code>, <code>FROM</code>, <code>WHERE</code> and <code>ORDER BY</code>.</p>
        `
      },
      {
        h: 'The pattern',
        html: `
          <pre><code>SELECT column1, column2
FROM table_name
WHERE condition
ORDER BY column1;</code></pre>
          <ul>
            <li><code>SELECT</code> — which columns do you want to see? <code>*</code> means all columns.</li>
            <li><code>FROM</code> — which table are you asking?</li>
            <li><code>WHERE</code> — which rows should be kept? Text values go in single quotes: <code>'active'</code>.</li>
            <li><code>ORDER BY</code> — how should the result be sorted? <code>ASC</code> is A→Z (default), <code>DESC</code> is Z→A.</li>
          </ul>
        `
      },
      {
        h: 'Read one out loud',
        html: `
          <pre><code>SELECT name, status
FROM members
WHERE status = 'active'
ORDER BY name;</code></pre>
          <p>“From <code>members</code>, keep rows where <code>status</code> is <code>'active'</code>; then show only <code>name</code> and <code>status</code>, sorted by <code>name</code>.”</p>
          <p>The result is three rows: <strong>Aina</strong>, <strong>Bala</strong> and <strong>Devi</strong>.</p>
        `
      }
    ],
    lab: {
      title: 'Your first query',
      prompt: `Return the <code>name</code> and <code>status</code> of every member whose status is <code>'active'</code>. Sort the result by <code>name</code> A → Z.`,
      hint: `Use <code>SELECT name, status</code>, <code>FROM members</code>, <code>WHERE status = 'active'</code> and <code>ORDER BY name</code>.`,
      schemaOpen: false,
      starter: `SELECT ...\nFROM ...\nWHERE ...\nORDER BY ...;`,
      solution: `SELECT name, status\nFROM members\nWHERE status = 'active'\nORDER BY name;`,
      expectedColumns: ['name', 'status'],
      expectedRows: [
        ['Aina', 'active'],
        ['Bala', 'active'],
        ['Devi', 'active']
      ]
    }
  },
  {
    id: 'sql-group',
    num: 2,
    track: 'sql',
    kind: 'sql',
    logo: 'sql',
    title: 'COUNT, SUM & GROUP BY',
    kicker: 'SQL basics · lab 2 of 4',
    minutes: 6,
    summary: 'Turn many rows into one answer per group, then filter the groups with HAVING.',
    applyModule: 'sql',
    sections: [
      {
        h: 'The idea',
        html: `
          <p>Sometimes you do not want every row — you want <em>one answer per group</em>, such as “total contribution per member”.</p>
          <ul>
            <li><strong>Aggregate functions</strong> collapse many values into one: <code>COUNT(*)</code> counts rows, <code>SUM(amount)</code> adds values, <code>AVG(amount)</code> averages them.</li>
            <li><code>GROUP BY member_no</code> creates one group for each distinct member.</li>
            <li><code>HAVING</code> filters those groups after the sum or count is calculated.</li>
          </ul>
          <p>Our <code>contributions</code> table has five rows; the totals per member are easy to see in the mini database reference below.</p>
        `
      },
      {
        h: 'The pattern',
        html: `
          <pre><code>SELECT member_no, SUM(amount) AS total
FROM contributions
GROUP BY member_no
HAVING SUM(amount) &gt;= 300
ORDER BY member_no;</code></pre>
          <p>Read the logical order: <code>FROM</code> → <code>WHERE</code> (rows) → <code>GROUP BY</code> → <code>HAVING</code> (groups) → <code>SELECT</code> → <code>ORDER BY</code>.</p>
          <div class="note info"><strong>The classic trap:</strong> <code>WHERE</code> cannot filter a <code>SUM</code>; use <code>HAVING</code> after grouping. <code>WHERE amount &gt;= 100</code> would filter individual rows, not member totals.</div>
        `
      },
      {
        h: 'Why the assessment asks it',
        html: `
          <p>“How many employees per department?”, “Total contribution per member?”, “Which departments have more than five staff?” — all the same three-part idea: aggregate, group, filter the groups with <code>HAVING</code>.</p>
          <p>You can give a result column a friendly name with <code>AS total</code>. The query checker compares values, so the alias name is up to you.</p>
        `
      }
    ],
    lab: {
      title: 'Total per member',
      prompt: `For each member, return <code>member_no</code> and their total contribution amount for 2026 (use <code>SUM(amount)</code>). Keep only members whose total is <strong>300 or more</strong>. Sort by <code>member_no</code>.`,
      hint: `Start with <code>SELECT member_no, SUM(amount) AS total FROM contributions</code>. Add <code>WHERE period_date &gt;= '2026-01-01'</code>, <code>GROUP BY member_no</code> and <code>HAVING SUM(amount) &gt;= 300</code>.`,
      schemaOpen: false,
      starter: `SELECT ...\nFROM contributions\nWHERE ...\nGROUP BY ...\nHAVING ...\nORDER BY ...;`,
      solution: `SELECT member_no, SUM(amount) AS total\nFROM contributions\nWHERE period_date >= '2026-01-01'\nGROUP BY member_no\nHAVING SUM(amount) >= 300\nORDER BY member_no;`,
      expectedColumns: ['member_no', 'total'],
      expectedRows: [
        ['M001', 300],
        ['M002', 350]
      ]
    }
  },
  {
    id: 'sql-join',
    num: 3,
    track: 'sql',
    kind: 'sql',
    logo: 'sql',
    title: 'Joins & missing rows',
    kicker: 'SQL basics · lab 3 of 4',
    minutes: 6,
    summary: 'Combine two tables that share a key — and find records that have no match.',
    applyModule: 'sql',
    sections: [
      {
        h: 'The idea',
        html: `
          <p>Our data is split across tables. <code>members</code> knows names and statuses; <code>contributions</code> knows payments. Both have <code>member_no</code> — that shared column is the link.</p>
          <ul>
            <li><code>INNER JOIN</code> returns only rows that match in <strong>both</strong> tables.</li>
            <li><code>LEFT JOIN</code> keeps every row from the left table. If a member has no contribution, the contribution columns come back as <code>NULL</code>.</li>
          </ul>
          <p>That makes <code>LEFT JOIN</code> perfect for finding a member with no contributions.</p>
        `
      },
      {
        h: 'The pattern',
        html: `
          <pre><code>SELECT m.member_no, m.name
FROM members AS m
LEFT JOIN contributions AS c
  ON c.member_no = m.member_no
WHERE c.id IS NULL
ORDER BY m.member_no;</code></pre>
          <p>Read it as: “Keep every member. Attach their contribution rows on <code>member_no</code>. Then keep only the members where no contribution row was attached.”</p>
          <div class="note warn"><strong>Careful:</strong> test for missing values with <code>IS NULL</code>, never <code>= NULL</code>. And adding <code>WHERE c.period_date &gt;= '2026-01-01'</code> would throw away the unmatched members — a <code>LEFT JOIN</code> can silently turn into an <code>INNER JOIN</code>.</div>
        `
      },
      {
        h: 'Use aliases',
        html: `
          <p><code>members AS m</code> gives the table a short nickname, so <code>m.member_no</code> means “the <code>member_no</code> column from <code>members</code>”. Use them whenever two tables share a column name. Our checker only compares the values you return — it needs <code>member_no</code> and <code>name</code>.</p>
        `
      }
    ],
    lab: {
      title: 'Who has not contributed?',
      prompt: `Return <code>member_no</code> and <code>name</code> for every member who has <strong>no</strong> rows in <code>contributions</code>. Sort by <code>member_no</code>.`,
      hint: `Use <code>FROM members AS m LEFT JOIN contributions AS c ON c.member_no = m.member_no</code>, then <code>WHERE c.id IS NULL</code>.`,
      schemaOpen: false,
      starter: `SELECT m.member_no, m.name\nFROM members AS m\nLEFT JOIN ...\n  ON ...\nWHERE ...\nORDER BY m.member_no;`,
      solution: `SELECT m.member_no, m.name\nFROM members AS m\nLEFT JOIN contributions AS c\n  ON c.member_no = m.member_no\nWHERE c.id IS NULL\nORDER BY m.member_no;`,
      expectedColumns: ['member_no', 'name'],
      expectedRows: [
        ['M004', 'Devi']
      ]
    }
  },
  {
    id: 'sql-update',
    num: 4,
    track: 'sql',
    kind: 'sql',
    logo: 'sql',
    title: 'Change data safely with UPDATE',
    kicker: 'SQL basics · lab 4 of 4',
    minutes: 7,
    summary: 'Use SET + WHERE to fix only the rows you mean to change — and confirm the result.',
    applyModule: 'sql',
    sections: [
      {
        h: 'The idea',
        html: `
          <p><code>UPDATE</code> changes existing rows. You choose new values with <code>SET</code> and choose <strong>which rows</strong> with <code>WHERE</code>.</p>
          <pre><code>UPDATE payments
SET status = 'PENDING'
WHERE status = 'FAILED';</code></pre>
          <p>This finds only rows where <code>status</code> is <code>'FAILED'</code> and changes their status to <code>'PENDING'</code>. The two <code>'PAID'</code> rows are untouched.</p>
        `
      },
      {
        h: 'The safe habit',
        html: `
          <p>Before running an <code>UPDATE</code>, run the <code>WHERE</code> as a <code>SELECT</code> first:</p>
          <pre><code>-- 1. Preview the exact rows you mean to change
SELECT id, member_no, amount, status
FROM payments
WHERE status = 'FAILED';

-- 2. Only when the count is right, update
UPDATE payments
SET status = 'PENDING'
WHERE status = 'FAILED';</code></pre>
          <div class="note danger"><strong>Never skip WHERE.</strong> <code>UPDATE payments SET status = 'PENDING'</code> would overwrite every payment, including the PAID ones. In SQL Server you would wrap the change in a transaction, check <code>@@ROWCOUNT</code>, verify the affected rows, then <code>COMMIT</code> or <code>ROLLBACK</code> — that is covered in Class 1.</div>
        `
      },
      {
        h: 'Your safety net in this lab',
        html: `
          <p>The practice database is rebuilt before every check, so a wrong update cannot hurt anything. The checker looks at the <code>payments</code> table after your statement and counts rows by status. You need <strong>2 PAID</strong> and <strong>3 PENDING</strong>, with no FAILED rows left.</p>
        `
      }
    ],
    lab: {
      title: 'Fix the failed payments',
      prompt: `The three <code>FAILED</code> payments should become <code>PENDING</code>. Write <strong>one <code>UPDATE</code> statement</strong> that changes only the FAILED rows. The two PAID rows must stay PAID.`,
      hint: `Use <code>UPDATE payments SET status = 'PENDING' WHERE status = 'FAILED';</code>`,
      schemaOpen: false,
      starter: `UPDATE payments\nSET ...\nWHERE ...;`,
      solution: `UPDATE payments\nSET status = 'PENDING'\nWHERE status = 'FAILED';`,
      afterSql: `SELECT status, COUNT(*) AS total FROM payments GROUP BY status ORDER BY status;`,
      expectedColumns: ['status', 'total'],
      expectedRows: [
        ['PAID', 2],
        ['PENDING', 3]
      ]
    }
  },
  {
    id: 'js-functions',
    num: 5,
    track: 'js',
    kind: 'js',
    logo: 'js',
    title: 'Functions & return values',
    kicker: 'JavaScript basics · lab 1 of 3',
    minutes: 7,
    summary: 'A function takes inputs, does one job, and returns the answer. Build a tiny money formatter.',
    applyModule: 'js',
    sections: [
      {
        h: 'The idea',
        html: `
          <p>A JS value can be a <strong>number</strong> (<code>1250</code>), a <strong>string</strong> (<code>'Aina'</code>), a <strong>boolean</strong> (<code>true</code>), or more complex things like arrays and objects.</p>
          <p>A <strong>function</strong> is a reusable machine: it takes inputs, does steps, and sends back a result with <code>return</code>.</p>
          <pre><code>function double(n) {
  return n * 2;
}

double(5);  // 10</code></pre>
          <p>Use <code>return</code> when the caller needs the answer. <code>console.log()</code> only prints to the console — it does not send a value back.</p>
        `
      },
      {
        h: 'The pattern',
        html: `
          <p><code>cents / 100</code> turns 1250 cents into 12.5 ringgit. <code>.toFixed(2)</code> turns a number into a string with exactly two decimal places. <code>+</code> joins strings together.</p>
          <pre><code>function formatAmount(cents) {
  const ringgit = cents / 100;
  return 'RM ' + ringgit.toFixed(2);
}</code></pre>
          <p>Try it in your head: <code>formatAmount(1250)</code> → <code>'RM 12.50'</code>; <code>formatAmount(5)</code> → <code>'RM 0.05'</code>.</p>
        `
      },
      {
        h: 'Why it matters',
        html: `
          <p>Assessment functions are usually small: one job, a few lines. The checker calls your function with several inputs (including small edge cases like <code>5</code> cents). If you forget <code>return</code>, the result is <code>undefined</code>.</p>
          <p>This is the same skill behind API formatting, React helpers and SQL result clean-up later.</p>
        `
      }
    ],
    lab: {
      title: 'Format ringgit',
      prompt: `Write a function <code>formatAmount(cents)</code> that returns a string like <code>'RM 12.50'</code>. It must always show two decimal places.`,
      hint: `Divide by 100, call <code>.toFixed(2)</code> on that number, then join <code>'RM '</code> in front with <code>+</code>.`,
      starter: `function formatAmount(cents) {\n  // divide by 100, format to 2 decimals, add "RM " in front\n}`,
      solution: `function formatAmount(cents) {\n  return 'RM ' + (cents / 100).toFixed(2);\n}`,
      tests: [
        { expr: 'formatAmount(1250)', expect: 'RM 12.50', label: 'formatAmount(1250)' },
        { expr: 'formatAmount(5)', expect: 'RM 0.05', label: 'formatAmount(5)' },
        { expr: 'formatAmount(10000)', expect: 'RM 100.00', label: 'formatAmount(10000)' }
      ]
    }
  },
  {
    id: 'js-arrays',
    num: 6,
    track: 'js',
    kind: 'js',
    logo: 'js',
    title: 'Arrays, objects & filter/map',
    kicker: 'JavaScript basics · lab 2 of 3',
    minutes: 7,
    summary: 'Transform a list of records into the exact list you need — without writing a loop.',
    applyModule: 'js',
    sections: [
      {
        h: 'The idea',
        html: `
          <p>An <strong>array</strong> is an ordered list: <code>[1, 2, 3]</code>. An <strong>object</strong> stores named fields: <code>{ name: 'Aina', status: 'active' }</code>.</p>
          <p>Real app data is usually an array of objects:</p>
          <pre><code>const members = [
  { name: 'Aina', status: 'active' },
  { name: 'Bala', status: 'active' },
  { name: 'Chen', status: 'closed' }
];</code></pre>
          <p>Three array methods do most of the work:</p>
          <ul>
            <li><code>filter()</code> keeps items that pass a test → returns a new, possibly shorter array.</li>
            <li><code>map()</code> transforms every item → returns a new array of the same length.</li>
            <li><code>reduce()</code> folds the list into one value, like a total.</li>
          </ul>
        `
      },
      {
        h: 'The pattern',
        html: `
          <pre><code>const activeNames = members
  .filter(m =&gt; m.status === 'active')
  .map(m =&gt; m.name);

// ['Aina', 'Bala']</code></pre>
          <p><code>filter</code> receives each member and keeps it only when <code>m.status === 'active'</code>. Then <code>map</code> receives each kept member and returns just <code>m.name</code>. The original array is not changed.</p>
          <p>To count instead of list names: <code>members.filter(m =&gt; m.status === 'active').length</code>.</p>
        `
      },
      {
        h: 'Why it matters',
        html: `
          <p>React lists use <code>map()</code>; API data is filtered and reduced before charts and reports; assessment questions give you an array and ask for the output of these methods. Write them by hand until they feel automatic.</p>
        `
      }
    ],
    lab: {
      title: 'Active names and count',
      prompt: `Using the <code>members</code> array in the editor, set <code>activeNames</code> to an array of the names of active members (in order), and set <code>activeCount</code> to how many there are. Use <code>filter()</code>.`,
      hint: `<code>const activeNames = members.filter(m =&gt; m.status === 'active').map(m =&gt; m.name);</code> and for the count add <code>.length</code> to the filtered array.`,
      starter: `const members = [\n  { name: 'Aina', status: 'active' },\n  { name: 'Bala', status: 'active' },\n  { name: 'Chen', status: 'closed' }\n];\n\nconst activeNames = []; // replace with filter(...) then map(...)\nconst activeCount = 0;  // replace with filter(...).length`,
      solution: `const members = [\n  { name: 'Aina', status: 'active' },\n  { name: 'Bala', status: 'active' },\n  { name: 'Chen', status: 'closed' }\n];\n\nconst activeNames = members\n  .filter(m => m.status === 'active')\n  .map(m => m.name);\nconst activeCount = members.filter(m => m.status === 'active').length;`,
      tests: [
        { expr: 'activeNames', expect: ['Aina', 'Bala'], label: 'activeNames' },
        { expr: 'activeCount', expect: 2, label: 'activeCount' }
      ]
    }
  },
  {
    id: 'js-async',
    num: 7,
    track: 'js',
    kind: 'js',
    logo: 'api',
    title: 'Async, await & API responses',
    kicker: 'JavaScript basics · lab 3 of 3',
    minutes: 7,
    summary: 'Ask an API for data, wait for the answer, and handle “not found” without crashing.',
    applyModule: 'api',
    sections: [
      {
        h: 'The idea',
        html: `
          <p>When a webpage needs data, it sends a request to an API; the API may read a database, then sends back JSON and a <strong>status code</strong>. It takes time, so JavaScript uses a <strong>Promise</strong> to represent “the answer will arrive later”.</p>
          <p><code>async</code> + <code>await</code> let us write that as steps: an <code>async</code> function always returns a Promise, and <code>await</code> waits for another Promise to settle. If the Promise rejects, the error jumps to <code>catch</code>.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Status</th><th>Plain meaning</th></tr></thead>
            <tbody>
              <tr><td><code>200</code> / <code>201</code></td><td>OK / created</td></tr>
              <tr><td><code>400</code> / <code>422</code></td><td>Bad request / business rule failed</td></tr>
              <tr><td><code>401</code> / <code>403</code></td><td>Not logged in / not allowed</td></tr>
              <tr><td><code>404</code></td><td>Not found</td></tr>
              <tr><td><code>500</code></td><td>Server error</td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        h: 'The pattern',
        html: `
          <pre><code>async function getMemberName(id) {
  try {
    const member = await fakeGetMember(id);
    return member.name;
  } catch (err) {
    return 'Not found';
  }
}</code></pre>
          <p>In this lab, <code>fakeGetMember(id)</code> is already provided for you (it behaves like an API call): <code>'M001'</code> resolves to <code>{ memberNo: 'M001', name: 'Aina' }</code>; any other id rejects with an error. In real code you would use <code>fetch()</code>, check <code>res.ok</code>, then <code>await res.json()</code>.</p>
        `
      },
      {
        h: 'Why it matters',
        html: `
          <p>API questions test two things: can you wait correctly (<code>await</code>) and can you fail gracefully (<code>try/catch</code>)? Never leave a rejected API call unhandled — return a safe fallback, show an error state, or retry as appropriate.</p>
        `
      }
    ],
    lab: {
      title: 'Read the member name',
      prelude: `async function fakeGetMember(id) {\n  if (id === 'M001') {\n    return { memberNo: 'M001', name: 'Aina' };\n  }\n  throw new Error('404 Not found');\n}\n`,
      prompt: `Complete <code>async function getMemberName(id)</code>. It should <code>await fakeGetMember(id)</code> and return <code>member.name</code>. If the call throws an error, return the string <code>'Not found'</code>.`,
      hint: `Put the <code>await fakeGetMember(id)</code> and <code>return member.name</code> inside <code>try { ... } catch (err) { return 'Not found'; }</code>.`,
      starter: `async function getMemberName(id) {\n  // await fakeGetMember(id) inside try/catch\n}`,
      solution: `async function getMemberName(id) {\n  try {\n    const member = await fakeGetMember(id);\n    return member.name;\n  } catch (err) {\n    return 'Not found';\n  }\n}`,
      tests: [
        { expr: "getMemberName('M001')", expect: 'Aina', label: "getMemberName('M001')" },
        { expr: "getMemberName('M999')", expect: 'Not found', label: "getMemberName('M999')" }
      ]
    }
  },
  {
    id: 'react-component',
    num: 8,
    track: 'react',
    kind: 'js',
    logo: 'react',
    title: 'Components, props & JSX',
    kicker: 'React basics · 1 lab',
    minutes: 7,
    summary: 'A React component is a function that receives props and returns UI. See the shape first without the compiler.',
    applyModule: 'react',
    sections: [
      {
        h: 'The idea',
        html: `
          <p>A <strong>component</strong> is just a function. It receives an input object called <strong>props</strong> and returns what should appear on screen.</p>
          <pre><code>function MemberBadge({ member }) {
  return &lt;span className="badge"&gt;{member.name}&lt;/span&gt;;
}</code></pre>
          <p>That HTML-looking syntax is <strong>JSX</strong>. React turns it into real elements. Three rules:</p>
          <ul>
            <li>Component names start with a capital letter: <code>MemberBadge</code>, not <code>memberBadge</code>.</li>
            <li><code>member</code> comes from the props object — <code>{ member }</code> is destructuring, a shortcut for <code>props.member</code>.</li>
            <li>Use <code>className</code> instead of <code>class</code>, and close every tag.</li>
          </ul>
        `
      },
      {
        h: 'Same idea as a string',
        html: `
          <p>This lab runs plain JavaScript, not a JSX compiler. So we will return the <strong>same HTML as a string</strong> to prove you understand the function and props:</p>
          <pre><code>function MemberBadge({ member }) {
  return '&lt;span class="badge"&gt;' + member.name + '&lt;/span&gt;';
}</code></pre>
          <p>Calling <code>MemberBadge({ member: { name: 'Aina' } })</code> gives <code>&lt;span class="badge"&gt;Aina&lt;/span&gt;</code>. In real React you would return the JSX version from the first example.</p>
          <p>React escapes text like <code>{member.name}</code> automatically, which protects against HTML injection. Lists, keys, state and <code>useEffect</code> come later in Class 3.</p>
        `
      }
    ],
    lab: {
      title: 'Your first component',
      prompt: `Write <code>function MemberBadge({ member })</code> that returns the string <code>&lt;span class="badge"&gt;NAME&lt;/span&gt;</code>, where <code>NAME</code> is <code>member.name</code>. The checker calls it with two different members.`,
      hint: `Return <code>'&lt;span class="badge"&gt;' + member.name + '&lt;/span&gt;'</code>.`,
      starter: `function MemberBadge({ member }) {\n  // return the badge HTML as a string\n}`,
      solution: `function MemberBadge({ member }) {\n  return '<span class="badge">' + member.name + '</span>';\n}`,
      tests: [
        { expr: "MemberBadge({ member: { name: 'Aina' } })", expect: '<span class="badge">Aina</span>', label: "member = Aina" },
        { expr: "MemberBadge({ member: { name: 'Bala' } })", expect: '<span class="badge">Bala</span>', label: "member = Bala" }
      ]
    }
  }
];
