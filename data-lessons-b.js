SPRINT_DATA.modules = (SPRINT_DATA.modules || []).concat([
  {
    id: 'api',
    num: 4,
    title: 'Backend, REST APIs, auth & API gateway',
    kicker: 'Technical core · Integration focus',
    minutes: 60,
    summary: 'How backend services talk to each other securely — and how to answer API questions with confidence.',
    why: 'The JD covers RESTful APIs, backend services, integrating cloud solutions through APIs, API gateways, SSO and token-based security. You have already integrated Node.js and Laravel APIs, so this is mostly about precise vocabulary.',
    objectives: [
      'Design REST endpoints and choose correct HTTP status codes',
      'Explain sessions vs tokens, OAuth2/OIDC/SSO and JWT validation',
      'Explain idempotency and why retries can corrupt data without it',
      'Describe an API gateway and microservice trade-offs'
    ],
    sections: [
      {
        title: '1. HTTP and REST in one page',
        html: `
          <p><strong>REST</strong> is an architectural style for APIs: resources are nouns addressed by URIs, interactions use standard HTTP methods, communication is stateless, and representations are usually JSON.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Method</th><th>Typical use</th><th>Safe?</th><th>Idempotent?</th></tr></thead>
            <tbody>
              <tr><td><code>GET</code></td><td>Read a resource or list</td><td>Yes</td><td>Yes</td></tr>
              <tr><td><code>POST</code></td><td>Create a resource / trigger an action</td><td>No</td><td>No (usually)</td></tr>
              <tr><td><code>PUT</code></td><td>Replace a resource (full update)</td><td>No</td><td>Yes</td></tr>
              <tr><td><code>PATCH</code></td><td>Partial update</td><td>No</td><td>Not guaranteed</td></tr>
              <tr><td><code>DELETE</code></td><td>Remove a resource</td><td>No</td><td>Yes</td></tr>
            </tbody>
          </table></div>
          <p><strong>Idempotent</strong> means repeating the same request has the same <em>effect</em> as sending it once — not necessarily the same response code every time. A retried <code>PUT</code> does not create a second record.</p>
          <p><strong>Status codes worth knowing cold:</strong></p>
          <ul>
            <li><code>200 OK</code>, <code>201 Created</code>, <code>204 No Content</code></li>
            <li><code>400 Bad Request</code> — malformed input; <code>422 Unprocessable Entity</code> — valid shape but business-rule failure (common in APIs)</li>
            <li><code>401 Unauthorized</code> — not authenticated / invalid or expired credentials; <code>403 Forbidden</code> — authenticated but not allowed</li>
            <li><code>404 Not Found</code>, <code>409 Conflict</code> (duplicate or state conflict), <code>429 Too Many Requests</code></li>
            <li><code>500 Internal Server Error</code> — unexpected server failure; <code>503 Service Unavailable</code> — dependency down / maintenance / overload</li>
          </ul>
          <p><strong>Good API habits:</strong> plural resource names (<code>/api/members/{memberNo}/contributions</code>), consistent JSON error shape, validation with clear messages, pagination on lists (<code>page</code>/<code>pageSize</code> or cursor), filtering/sorting, API versioning (<code>/v1/</code>), never expose stack traces.</p>
        `
      },
      {
        title: '2. How a backend request flows (Node.js / Express mental model)',
        html: `
          <p>Whether it is Node.js, Laravel, Java Spring Boot or .NET, the same layering applies: <strong>route → middleware → controller → service/business logic → data access → database</strong>, then a response back out.</p>
          <pre><code>// Routes stay thin; business logic lives in services
app.get('/api/members/:memberNo', requireAuth, async (req, res, next) =&gt; {
  try {
    const member = await memberService.findByNo(req.params.memberNo);
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    return res.json(member);
  } catch (err) {
    return next(err);
  }
});

// Central error handler — never leak stack traces to clients
app.use((err, req, res, next) =&gt; {
  logger.error({ err, requestId: req.id }, 'Unhandled request error');
  res.status(500).json({ error: 'Internal server error', requestId: req.id });
});</code></pre>
          <p><strong>Middleware</strong> handles cross-cutting concerns: logging/correlation IDs, authentication, request validation, rate limiting. Use parameterised queries in the data layer:</p>
          <pre><code>// Safe: value is passed as a parameter, not concatenated into SQL
const result = await pool.request()
  .input('memberNo', sql.NVarChar(20), memberNo)
  .query('SELECT member_no, name, status FROM dbo.members WHERE member_no = @memberNo');</code></pre>
          <div class="note info"><strong>What interviewers want to hear:</strong> validate input at the boundary; keep routes thin; separate business logic; use parameterised SQL; return the right status codes; log with a correlation/request ID; handle errors centrally.</div>
        `
      },
      {
        title: '3. Authentication, authorisation, SSO and tokens',
        html: `
          <ul>
            <li><strong>Authentication (AuthN)</strong> answers “who are you?” — passwords, MFA, passkeys, certificates. <strong>Authorisation (AuthZ)</strong> answers “what are you allowed to do?” — roles, scopes, permissions, ownership checks.</li>
            <li><strong>Session-based auth:</strong> after login the server stores a session and sets an <code>HttpOnly</code>, <code>Secure</code>, <code>SameSite</code> cookie. The browser sends it automatically, so CSRF protection matters.</li>
            <li><strong>Token-based auth:</strong> the client sends <code>Authorization: Bearer &lt;token&gt;</code>. Good for APIs and mobile. Tokens are usually short-lived; refresh tokens obtain new ones.</li>
          </ul>
          <p><strong>JWT (JSON Web Token)</strong> has three Base64URL parts: header, payload, signature. The payload is only <em>encoded</em>, not encrypted — anyone can read it, so never put secrets or sensitive personal data in a JWT.</p>
          <ul>
            <li>Server-side validation must check the <strong>signature</strong> with the trusted key, <strong>expiry</strong>, issuer/audience, and then apply role/scope/permission checks.</li>
            <li>Never trust a role sent by the client, and don't build security by hiding UI buttons.</li>
          </ul>
          <p><strong>OAuth 2.0</strong> is an authorisation framework: an application gets limited access to resources on behalf of a user, using an identity provider. <strong>OpenID Connect (OIDC)</strong> adds an identity layer on top (the ID token) so the app can verify who the user is. <strong>Single Sign-On (SSO)</strong> lets one identity provider login give a user access to many applications — commonly implemented with OIDC or SAML.</p>
          <div class="note tip"><strong>Simple story for the interview:</strong> “The user logs in once at the identity provider. The app receives a token, validates it on every request and checks whether the user's role allows that action. The API gateway can enforce token validation and rate limiting before requests reach the service, but the service must still enforce business authorisation.”</div>
        `
      },
      {
        title: '4. API gateway, idempotency and microservices',
        html: `
          <p><strong>API gateway:</strong> a front door for APIs. Typical responsibilities: routing, TLS termination, authentication/token validation, rate limiting/throttling, request/response logging, metrics, API keys, simple transforms and sometimes caching. It should not hold business logic.</p>
          <p><strong>Idempotency in practice:</strong> a payment/contribution POST is retried by a client or a queue. Without protection, you create duplicate transactions. Solutions:</p>
          <ul>
            <li>Client sends a unique <code>Idempotency-Key</code>; the server stores it with the result and returns the original result on retry.</li>
            <li>A unique database constraint on a natural key (for example member number + period + reference number) rejects duplicates safely.</li>
            <li>Updates use <code>PUT</code> or conditional updates rather than blind increments; retries use backoff and timeouts.</li>
          </ul>
          <div class="table-wrap"><table>
            <thead><tr><th>Microservices — pros</th><th>Microservices — costs</th></tr></thead>
            <tbody>
              <tr><td>Independent deployment and scaling</td><td>Distributed failures, network latency, retries and partial failures</td></tr>
              <tr><td>Clear ownership per service</td><td>Harder testing, tracing and data consistency across services</td></tr>
              <tr><td>Technology flexibility</td><td>More operational complexity: containers, orchestration, gateways, monitoring</td></tr>
            </tbody>
          </table></div>
          <p><strong>Balanced answer:</strong> microservices are not automatically better. A modular monolith is often the right starting point; split services where there is a clear business boundary and a real scaling/deployment need. For integration between cloud and in-house systems, prefer well-defined, versioned APIs with clear contracts, authentication, retries and monitoring over tight database coupling.</p>
        `
      }
    ],
    interviewQs: [
      { q: 'What is a REST API and why RESTful?', a: 'It models resources addressed by URLs, uses standard HTTP methods and status codes, is stateless, and exchanges representations such as JSON. Statelessness makes services easier to scale and test.' },
      { q: 'Difference between 401 and 403?', a: '401 means the request is not authenticated (missing/invalid/expired credentials). 403 means the server knows who you are but you are not authorised for that resource or action.' },
      { q: 'How would you design an endpoint to submit a contribution payment safely under retries?', a: 'POST /api/contributions with validation, an Idempotency-Key or unique reference constraint, transactional insert, a clear 201/409 response, audit fields and a GET endpoint to check status. Never rely on the client not retrying.' },
      { q: 'Explain SSO and token-based security in plain language.', a: 'Users sign in once with a central identity provider; applications receive and validate short-lived tokens, check roles/scopes and enforce permissions server-side. The API gateway can validate tokens centrally, but services still enforce business authorisation.' },
      { q: 'How does an API gateway help?', a: 'It centralises routing, TLS, token validation, rate limiting and logging/metrics before requests reach backend services. It is not a replacement for service-level authorisation or business logic.' }
    ],
    teachBack: 'Explain how a user logs into a company portal through SSO and calls an API — what happens at each hop, and where the token is validated.'
  },
  {
    id: 'devops',
    num: 5,
    title: 'Git, CI/CD, testing & deployment',
    kicker: 'Delivery discipline · Weekends and releases',
    minutes: 55,
    summary: 'How code moves safely from your machine to production — and how you would handle a release that goes wrong.',
    why: 'The JD asks for code reviews, testing, CI/CD releases, weekend deployments and versions control tools such as Git, Azure DevOps, IBM RTC and UCD. You use Git, so build on that and learn the workflow vocabulary.',
    objectives: [
      'Explain a clean Git branch, pull request and review workflow',
      'Describe CI vs CD and the stages of a pipeline',
      'Choose the right test level and explain rollback strategies',
      'Talk about Azure DevOps / RTC / UCD honestly and accurately'
    ],
    sections: [
      {
        title: '1. Git workflow and merge conflicts',
        html: `
          <ol>
            <li>Pull the latest main branch; create a feature branch (<code>feat/member-search</code>).</li>
            <li>Commit small, focused changes with clear messages. Never commit secrets, tokens, <code>.env</code> files or large binaries.</li>
            <li>Push the branch and open a <strong>pull request</strong> (merge request) describing what changed and how it was tested.</li>
            <li>A reviewer checks logic, security, tests, readability and impact. CI runs automatically on the PR.</li>
            <li>Merge after approval and green checks. Delete the branch.</li>
          </ol>
          <p><strong>Merge vs rebase:</strong> merge preserves history and creates a merge commit; rebase rewrites commits onto a new base for a linear history. Do not rebase or force-push a shared branch other people are working on.</p>
          <p><strong>Resolving a conflict:</strong> run the merge/rebase, Git marks conflicting files; open them, choose/combine the correct code, test it, then <code>git add</code> the resolved files and finish the merge/rebase commit. Don't just blindly choose “ours” or “theirs”.</p>
          <p><strong>Revert vs reset:</strong> <code>git revert</code> creates a new commit that undoes a previous commit — safe for shared branches. <code>git reset --hard</code> moves the branch and discards work — dangerous on shared history.</p>
        `
      },
      {
        title: '2. CI/CD and a safe deployment pipeline',
        html: `
          <p><strong>Continuous Integration (CI):</strong> every push is built and tested automatically, catching integration problems early. <strong>Continuous Delivery:</strong> every change that passes is releasable to production, usually with a manual approval. <strong>Continuous Deployment:</strong> it releases automatically when checks pass.</p>
          <p>A typical pipeline:</p>
          <ol>
            <li>Checkout source; install dependencies from a lockfile</li>
            <li>Lint / static analysis / secret scanning</li>
            <li>Unit + integration tests; build artifact once</li>
            <li>Security/dependency scan; publish artifact</li>
            <li>Deploy to staging/test environment; run automated API/UI/smoke tests</li>
            <li>Approval → deploy the same artifact to production</li>
            <li>Post-deploy smoke test, monitoring, release notes/audit trail</li>
          </ol>
          <div class="table-wrap"><table>
            <thead><tr><th>Strategy</th><th>How it works</th><th>Why teams use it</th></tr></thead>
            <tbody>
              <tr><td>Blue–green</td><td>Two identical environments; switch traffic from blue to green</td><td>Instant rollback by switching traffic back</td></tr>
              <tr><td>Canary</td><td>Release to a small percentage of users first</td><td>Limit blast radius; compare metrics before full rollout</td></tr>
              <tr><td>Rolling</td><td>Update instances gradually</td><td>No full outage; zero-downtime with load balancer</td></tr>
              <tr><td>Feature flag</td><td>Deploy code dark; enable for selected users</td><td>Decouple deployment from release; quick off-switch</td></tr>
            </tbody>
          </table></div>
          <p><strong>Rollback:</strong> know the rollback criteria and method before deploying. For databases, apply backward-compatible migrations: expand (add nullable column), deploy code, backfill, then contract later. Always keep the previous artifact and a rollback plan for weekend releases.</p>
          <div class="note info"><strong>Tools in the JD:</strong> Azure DevOps = repos + build/release pipelines + boards; IBM RTC = work items, source control and builds in the Jazz suite; IBM UCD = deployment automation across environments. You have used Git; talk about the same branch → build → test → deploy loop and say you can pick up the UI quickly.</div>
        `
      },
      {
        title: '3. Testing: levels, smoke and regression',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Type</th><th>What it checks</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td>Unit test</td><td>One function/module in isolation</td><td>Contribution calculation returns the right total for a given input</td></tr>
              <tr><td>Integration test</td><td>Parts working together, often with a real test database</td><td>API endpoint saves to SQL Server and returns 201</td></tr>
              <tr><td>Regression test</td><td>Existing behaviour still works after a change</td><td>Re-run login, search and payment checks after a fix</td></tr>
              <tr><td>UAT</td><td>Business users confirm it meets requirements</td><td>Finance verifies a new reporting screen against expected numbers</td></tr>
              <tr><td>Smoke test</td><td>Quick critical-path check right after deployment</td><td>Login, open member, submit a claim, health endpoint</td></tr>
            </tbody>
          </table></div>
          <p><strong>Good tests:</strong> arrange–act–assert, one reason to fail, deterministic data, test the edge cases (empty, null, duplicate, unauthorised, large input, timeout). During code review, ask: is there a test that would fail before this fix and pass after?</p>
        `
      },
      {
        title: '4. Weekend / after-hours deployment discipline',
        html: `
          <p>The JD explicitly mentions weekend deployments, after-hours standby and incident recovery. Answer with a process, not bravado:</p>
          <ul>
            <li><strong>Before:</strong> approved change, tested code, database migration/rollback plan, backup/PITR confirmed, deployment runbook, stakeholder communication, on-call contact list, go/no-go check.</li>
            <li><strong>During:</strong> deploy in steps, log start/end, run smoke tests, watch dashboards and error rates, check batch jobs/dependencies.</li>
            <li><strong>If it goes wrong:</strong> protect service first — consider rollback or feature-flag off, escalate early, communicate impact and ETA, capture evidence before deleting anything.</li>
            <li><strong>After:</strong> post-deploy verification, release notes, handover, and a blameless post-incident review if anything failed.</li>
          </ul>
          <p><strong>On-call mindset:</strong> acknowledge alerts, triage by real user impact, follow runbooks, escalate when outside your knowledge or before SLA breach. You are not expected to know everything — you are expected to respond calmly and keep the right people informed.</p>
        `
      }
    ],
    interviewQs: [
      { q: 'Walk me through your Git workflow.', a: 'Pull latest main, create a feature branch, make small commits, push and open a PR with description and tests, request review, ensure CI is green, merge after approval, delete branch. Handle conflicts by understanding both sides rather than blindly accepting one.' },
      { q: 'What is CI and what is CD?', a: 'CI automatically builds and tests every change so integration problems are caught early. Continuous delivery keeps every passing change releasable, usually with manual production approval; continuous deployment releases automatically.' },
      { q: 'How would you roll back a bad deployment?', a: 'Decide based on impact: switch traffic back/blue-green, redeploy the previous artifact, or disable the feature flag; if a DB migration was involved, use backward-compatible migrations so rollback doesn\'t break data. Communicate and then investigate with logs.' },
      { q: 'How do you test a fix properly?', a: 'Reproduce the bug with a failing test or documented steps first; fix it; add/update an automated test that fails before and passes after; run regression checks and verify in staging; after deploy, smoke-test in production and confirm with monitoring.' },
      { q: 'Have you used Azure DevOps, RTC or UCD?', a: 'Be honest: if not, say you have used Git and understand the concepts — repositories, branches, pull requests, build/test pipelines, deployment stages and approvals. These tools formalise the same loop; you are ready to learn the organisation\'s exact toolchain.' }
    ],
    teachBack: 'Explain to a non-technical manager why a weekend release needs a rollback plan and how feature flags reduce risk.'
  },
  {
    id: 'support',
    num: 6,
    title: 'Production support, ITIL, SLA, RCA & DR',
    kicker: 'Support track · Mission-critical mindset',
    minutes: 65,
    summary: 'How to talk and act like a safe, calm support analyst when a production system is in trouble.',
    why: 'This role is a hybrid: you will fix application defects and production incidents within SLA, write SQL to investigate data issues, join standby and incident recovery, and support DR testing and audit activities. The JD values stability, data integrity and service continuity.',
    objectives: [
      'Distinguish incident, problem, change and service request',
      'Triage an outage by scope, impact and recent changes',
      'Describe a safe batch-failure recovery and browser troubleshooting',
      'Explain RCA, SLA, RTO/RPO, audit trails and escalation'
    ],
    sections: [
      {
        title: '1. ITIL concepts: incident, problem, change, service request',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Term</th><th>Purpose</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td><strong>Incident</strong></td><td>Restore normal service as quickly as possible; minimise impact</td><td>Members cannot log in; a batch job fails</td></tr>
              <tr><td><strong>Problem</strong></td><td>Find the underlying root cause and prevent recurrence</td><td>Login failures recur every Monday due to a certificate expiry/refresh bug</td></tr>
              <tr><td><strong>Change</strong></td><td>Deploy or modify something with risk control and approval</td><td>Database patch, configuration update, weekend release</td></tr>
              <tr><td><strong>Service request</strong></td><td>Routine, pre-approved request from a user</td><td>Access request, report request, account unlock</td></tr>
              <tr><td><strong>Known error</strong></td><td>A problem with a documented root cause and workaround (KEDB)</td><td>Known defect with a temporary fix documented for the service desk</td></tr>
            </tbody>
          </table></div>
          <p><strong>Severity vs priority:</strong> severity is the impact on the business/service (how many users, which function, data/security implications). Priority is the order in which teams should act (impact + urgency). A single-user issue can be high priority if it is an executive unable to approve payroll; a cosmetic issue affecting many users can still be low priority. Follow the organisation's severity matrix and escalate if unsure.</p>
          <p><strong>SLA</strong> is the agreed service target (response and resolution times). Escalate <em>early</em> — when impact is high, the issue is outside your knowledge, or you risk breaching SLA. Escalation is not failure; silence is.</p>
        `
      },
      {
        title: '2. Triage: what to do when something breaks',
        html: `
          <ol>
            <li><strong>Acknowledge and own the ticket.</strong> Log time, read the alert/ticket, check monitoring and dashboards.</li>
            <li><strong>Confirm scope and impact.</strong> One user, one branch, everyone, one function? Is data at risk or only display? Any security/audit implication?</li>
            <li><strong>Restore first, investigate second.</strong> Look for a safe workaround, retry, rollback, failover or feature off. For a P1, communication is part of the job — say what you know, what you're doing and when you'll update next.</li>
            <li><strong>Check recent changes.</strong> Deployments, config changes, certificate expiry, data patches, batch schedules, upstream/downstream dependencies.</li>
            <li><strong>Gather evidence.</strong> Timestamps, error messages, correlation/request IDs, logs, SQL results, screenshots. Don't delete logs or alter data to “see what happens”.</li>
            <li><strong>Escalate with a clear summary:</strong> impact, symptoms, what you've checked, what you suspect, what you need.</li>
            <li><strong>Document and hand over.</strong> Keep the ticket updated; after recovery do the RCA, link the problem record and add prevention steps/runbook updates.</li>
          </ol>
          <div class="note info"><strong>At 11 PM:</strong> “I'd first assess impact and confirm the alert, check monitoring/logs and recent changes, and use the runbook to restore service or roll back. I'd communicate early to stakeholders and escalate to the on-call engineer if it's outside my scope or risks breaching SLA. Once service is restored, I'd capture the timeline and do an RCA.”</div>
        `
      },
      {
        title: '3. Browser and client-side troubleshooting',
        html: `
          <p>The JD mentions browser-based and client-side issues, browser settings and device integration. Ask first, then reproduce:</p>
          <ul>
            <li><strong>Clarify:</strong> What exactly do you see? Screenshot/error text? Since when? One user or others too? Which URL, branch/location, device?</li>
            <li><strong>Basic client checks:</strong> browser and version, cache/cookies, incognito/private window, another browser, extensions/pop-up blockers, JavaScript enabled, time/date/timezone, VPN/proxy, network.</li>
            <li><strong>DevTools:</strong> Console for JS errors; Network tab for failed requests (402/403/404/500/CORS), slow calls, blocked resources; Application tab for cookies/storage.</li>
            <li><strong>Compare:</strong> does it work for another user on the same role? Same user on another device/browser? Same browser on another network? This separates account/permission, device and server issues.</li>
            <li><strong>Device integration</strong> (printers, scanners, card readers, QR devices): check drivers, permissions, the connector service, cable/USB, device selection, and whether the device works outside the app.</li>
            <li><strong>Security:</strong> never ask users to share passwords; verify identity before changing access.</li>
          </ul>
        `
      },
      {
        title: '4. Batches, data integrity, audit and DR',
        html: `
          <p><strong>Batch job failed halfway:</strong> check the job log and the exact step that failed; find which records were committed and which were not; look for the cause (timeout, lock, bad data, dependency, disk); consult the runbook. Rerun only the failed/remaining portion or use an idempotent full rerun. Reconcile totals before closing. Never blindly rerun a non-idempotent job that could double-post payments or contributions.</p>
          <p><strong>Data integrity discipline:</strong> preview, backup, transaction, row-count check, verification, audit trail, approval, peer review. For financial/contribution data, reconciliation counts and totals matter; an update that “runs successfully” can still be wrong.</p>
          <p><strong>Audit and compliance:</strong> every production change is traceable — ticket/change ID, approver, script, who ran it, when, before/after values. Segregation of duties, least privilege and no shared accounts matter. Do not disable audit logs or cry “urgent” to skip approvals; follow the emergency change process.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Term</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td><strong>RTO</strong></td><td>Recovery Time Objective — maximum acceptable time to restore service after a disruption</td></tr>
              <tr><td><strong>RPO</strong></td><td>Recovery Point Objective — maximum acceptable amount of data (time) we can lose</td></tr>
              <tr><td><strong>Backup vs DR</strong></td><td>Backups are copies of data; DR is the plan/technology to recover services (failover site, restored systems, people, runbooks)</td></tr>
              <tr><td><strong>DR test</strong></td><td>Prove recovery works: restore backups, simulate failover, measure against RTO/RPO, record gaps and fix them</td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        title: '5. Root-cause analysis and knowledge management',
        html: `
          <p><strong>Root-cause analysis (RCA)</strong> is finding and fixing the underlying cause so the incident does not recur — not just finding who to blame.</p>
          <ul>
            <li><strong>Timeline:</strong> when did it start, what changed, when was it detected, what actions were taken, when was service restored?</li>
            <li><strong>5 Whys:</strong> ask “why” repeatedly from the symptom: Service down → app crashed → memory leak → unhandled batch size → unbounded query/load → missing pagination and load test. Stop when you reach an actionable cause.</li>
            <li><strong>Fishbone categories:</strong> people, process, technology, data, environment, monitoring.</li>
            <li><strong>Corrective and preventive actions (CAPA):</strong> each with an owner and due date; update monitoring, tests, runbooks and training.</li>
            <li><strong>Blameless:</strong> focus on system conditions and process gaps. People own mistakes, but the aim is learning and preventing repeat incidents.</li>
          </ul>
          <p><strong>Knowledge management:</strong> write clear ticket notes and resolution steps, update runbooks/FAQ/KEDB, hand over open issues with context. This is especially important for shift/after-hours work.</p>
        `
      }
    ],
    interviewQs: [
      { q: 'A production system goes down at 11 PM on a Saturday. What do you do?', a: 'Acknowledge the alert/ticket, confirm scope and impact, check monitoring/logs/recent changes, follow the runbook to restore service (workaround, rollback, failover), communicate early, escalate to on-call/engineers when outside scope or SLA risk. After recovery, document timeline and RCA.' },
      { q: 'How do you prioritise two incidents at once?', a: 'Prioritise by impact and urgency: how many users/services, is money/data/security affected, is there a workaround, what are the SLAs. For a P1, focus on restoration and communication; keep the other ticket updated with a clear expectation. Escalate if I cannot cover both.' },
      { q: 'A user says the system is “down” but other users are working fine. What are your first steps?', a: 'Clarify the exact symptom, screen and error; confirm since when; check if it is only one user/team; check browser/device/network/access; check server logs for that user or function; confirm whether it is an application defect, data issue, permissions or client environment.' },
      { q: 'How do you handle a batch job that failed halfway?', a: 'Check logs for the failed step and cause; identify what was committed; consult the runbook; rerun only the failed/remaining part or an idempotent job; reconcile totals; communicate and document. Avoid blind full rerun.' },
      { q: 'What is the difference between an incident and a problem?', a: 'An incident restores service quickly; a problem investigates the underlying root cause and prevents recurrence. Incidents can have temporary workarounds; problems may lead to a known error and permanent fix.' },
      { q: 'What does data integrity mean in this role?', a: 'Data is accurate, complete and consistent. For support fixes that means change control, backup, preview, transaction, row-count checks, verification, reconciliation and an audit trail — not just “the update ran”.' }
    ],
    teachBack: 'Talk through a live outage as if you are on the phone with a worried user and, at the same time, updating the incident ticket. What do you say?'
  }
]);
