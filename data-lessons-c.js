SPRINT_DATA.modules = (SPRINT_DATA.modules || []).concat([
  {
    id: 'legacy',
    num: 7,
    title: '.NET, VBScript & Java legacy awareness',
    kicker: 'Enterprise stack · Be honest, be credible',
    minutes: 55,
    summary: 'What these technologies are, where you might meet them in an enterprise environment, and how to answer when you have not used them in production.',
    why: 'The JD says you will assist in enhancing and maintaining existing applications built on .NET Framework, VBScript and JavaScript, and it lists backend services in .NET, Java or Node.js. These are your biggest resume gaps — but gap questions test honesty and learning approach as much as knowledge.',
    objectives: [
      'Describe .NET Framework vs modern .NET without confusing them',
      'Explain what VBScript and classic ASP were used for',
      'Recognise the Java/Spring Boot stack at a conceptual level',
      'Use a credible, honest script for gap questions'
    ],
    sections: [
      {
        title: '1. The landscape: what is what',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Technology</th><th>What it is</th><th>Where you would meet it</th></tr></thead>
            <tbody>
              <tr><td><strong>.NET Framework</strong></td><td>Microsoft's original Windows-only development platform (up to 4.8.x). Languages: C#, VB.NET, F#. Libraries: ASP.NET Web Forms, MVC, Web API, WCF, Entity Framework.</td><td>Long-lived enterprise web apps and internal systems on Windows/IIS, usually with SQL Server.</td></tr>
              <tr><td><strong>Modern .NET</strong></td><td>Successor to .NET Framework: .NET Core, .NET 5/6/7/8+. Cross-platform, open source, faster. Not a binary-compatible drop-in for Framework apps.</td><td>New APIs, microservices, cross-platform services — often containerised.</td></tr>
              <tr><td><strong>C#</strong></td><td>Microsoft's modern object-oriented language used across both .NET generations, with <code>async/await</code>, LINQ, generics and strong typing.</td><td>Backend services, APIs, batch jobs and web apps.</td></tr>
              <tr><td><strong>VBScript</strong></td><td>Legacy Microsoft scripting language (Visual Basic family), loosely typed. Used for classic ASP server pages and Windows administration/automation scripts.</td><td>Older intranet/legacy web pages (.asp) and automation scripts. Not a modern web language.</td></tr>
              <tr><td><strong>Classic ASP</strong></td><td>Server-side pages mixing HTML with VBScript (or JScript) that run on IIS. Different generation from ASP.NET.</td><td>Legacy pages that may still sit beside newer systems.</td></tr>
              <tr><td><strong>Java</strong></td><td>Object-oriented language compiled to bytecode that runs on the Java Virtual Machine (JVM).</td><td>Enterprise APIs, microservices, integrations.</td></tr>
              <tr><td><strong>Spring Boot</strong></td><td>The most common Java framework for building production REST APIs and microservices. Handles dependency injection, configuration and embedded servers.</td><td>Modern Java backend services, often containerised.</td></tr>
            </tbody>
          </table></div>
          <div class="note warn"><strong>Do not say:</strong> “.NET and .NET Framework are the same”, “VBScript is used for modern websites”, or “I know Java” when you have only seen Java syntax. Precision here builds credibility.</div>
        `
      },
      {
        title: '2. A quick feel for the code',
        html: `
          <p><strong>C# / ASP.NET Core style</strong> — strongly typed, dependency-injected controllers, <code>async</code>/<code>await</code> resembles JavaScript promises:</p>
          <pre><code>[HttpGet("members/{memberNo}")]
public async Task&lt;IActionResult&gt; GetMember(string memberNo)
{
    var member = await _memberService.FindByNoAsync(memberNo);
    if (member == null) return NotFound();
    return Ok(member);
}</code></pre>
          <p><strong>Classic ASP with VBScript</strong> — inline server script, string concatenation, minimal structure:</p>
          <pre><code>&lt;%
Dim name
name = Request.QueryString("name")
Response.Write "Hello, " &amp; Server.HTMLEncode(name)
%&gt;</code></pre>
          <p><strong>Java / Spring Boot style</strong> — annotations declare routes and dependencies:</p>
          <pre><code>@RestController
@RequestMapping("/api/members")
public class MemberController {
    private final MemberService service;

    public MemberController(MemberService service) {
        this.service = service;
    }

    @GetMapping("/{memberNo}")
    public ResponseEntity&lt;Member&gt; get(@PathVariable String memberNo) {
        return service.findByNo(memberNo)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}</code></pre>
          <p>You are <em>not</em> expected to write these from memory for an entry-level role. You should recognise the patterns: controllers/routes, services, dependency injection, strongly typed models and async I/O. Your Node.js/Express, Laravel and React experience gives you the concepts; syntax is learnable on the job.</p>
        `
      },
      {
        title: '3. How you would approach unfamiliar legacy code',
        html: `
          <p>This is the answer that matters most. Interviewers know a fresh analyst will meet unfamiliar code. They want a safe, methodical approach:</p>
          <ol>
            <li><strong>Reproduce the issue</strong> in a test/lower environment and write down exact steps and inputs.</li>
            <li><strong>Find the entry point</strong> — page/route/controller, then trace to the service, database calls and external integrations. Draw a simple flow if needed.</li>
            <li><strong>Use logs and errors</strong> — IIS/application logs, Event Viewer, console output, stack traces, SQL queries — with timestamps.</li>
            <li><strong>Check recent changes</strong> — deployment, config, data, dependency versions.</li>
            <li><strong>Make the smallest safe change</strong>; don't rewrite the module. Match existing conventions, add tests or verification steps, test edge cases.</li>
            <li><strong>Ask for review</strong>, deploy via change control, run smoke checks and monitor.</li>
            <li><strong>Document</strong> the flow and fix for the next person — knowledge management is part of support.</li>
          </ol>
          <div class="note tip"><strong>Connecting to your experience:</strong> maintaining inherited WordPress sites means you already work with code you didn't write, diagnose plugin/theme/API issues, and change carefully without breaking live sites. That is directly relevant to legacy maintenance.</div>
        `
      },
      {
        title: '4. Honest scripts for gap questions',
        html: `
          <p><strong>“Do you have .NET or VBScript experience?”</strong></p>
          <blockquote>“Not in production yet. My professional work has been JavaScript, TypeScript, Node.js, PHP/Laravel and React. I've studied what .NET Framework and VBScript are used for and how I'd approach debugging them — reproduce, trace the flow through logs and SQL, make a minimal change and test it. I'm used to maintaining code I didn't write, and I'm willing to learn the stack on the job with senior guidance.”</blockquote>
          <p><strong>“What about Java?”</strong></p>
          <blockquote>“I've built backend services in Node.js and Laravel, so REST APIs, databases and OOP are familiar. I've read through Java/Spring Boot basics and can read the structure — controllers, services, dependency injection. I haven't shipped Java to production, so those first weeks would be about learning the codebase and tooling with my team.”</blockquote>
          <p><strong>“Why should we hire someone without our stack?”</strong></p>
          <blockquote>“Because I bring proven full-stack delivery, production troubleshooting and a track record of learning quickly — including using AI-assisted tools responsibly. The core of this role is SQL, web fundamentals, debugging, clear communication and willingness to learn. I can contribute quickly there, and I'll close the stack gap deliberately.”</blockquote>
          <p><strong>Internalisation tip:</strong> back up “learning quickly” with one concrete example from your projects (for example learning a new stack/API under a deadline). Never bluff hands-on experience — a follow-up question will expose it and cost you trust.</p>
        `
      }
    ],
    interviewQs: [
      { q: 'What is the difference between .NET Framework and .NET?', a: '.NET Framework is the older Windows-only platform; modern .NET (.NET Core and .NET 5+) is its cross-platform, open-source successor. Both use C# but are not binary-compatible — migrating is a project, not a simple upgrade.' },
      { q: 'What was VBScript used for?', a: 'Legacy Microsoft scripting — classic ASP server pages and Windows automation. It is loosely typed and not a modern web development language; in a legacy app it means reading inline scripts carefully and testing small changes.' },
      { q: 'You find an inherited 15-year-old app with no tests and no documentation. What do you do?', a: 'Reproduce the issue, trace entry points and logs, map the flow, identify the smallest safe change, test manually in a lower environment, add documentation/tests where practical, and get senior review before release.' },
      { q: 'Do you have production .NET or Java experience?', a: 'Be direct: no production experience; strong transferable fundamentals in JS/Node/PHP and databases; understanding of the stack and a concrete plan to ramp up; examples of learning unfamiliar technology quickly.' }
    ],
    teachBack: `Give me your 30-second honest answer to “You don't have .NET experience — why should we hire you?” without disparaging yourself or bluffing.`
  },
  {
    id: 'security',
    num: 8,
    title: 'Security, cloud, containers & observability',
    kicker: 'Openness and safety · Added advantages',
    minutes: 55,
    summary: 'The added-advantage topics in the JD: secure coding, SSO, containers/cloud, monitoring tools like Dynatrace and responsible AI use.',
    why: 'The JD lists API gateways, SSO/token security, containerisation/cloud, monitoring/observability and AI-assisted development as added advantages. You already use AI tools daily, so learn to explain them safely and learn the vocabulary for the rest.',
    objectives: [
      'Apply the OWASP Top 10 mindset to a real-world application',
      'Explain containers vs VMs and the cloud service models',
      'Use logs, metrics, traces and APM vocabulary accurately',
      'Explain how to use AI coding tools without leaking data'
    ],
    sections: [
      {
        title: '1. Security mindset and OWASP Top 10',
        html: `
          <p>Security protects the <strong>CIA triad</strong>: <em>confidentiality</em> (only the right people see data), <em>integrity</em> (data is accurate and tamper-evident) and <em>availability</em> (services are there when needed). In any system that holds money or personal records, all three are essential.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Risk</th><th>What it looks like</th><th>How you prevent it</th></tr></thead>
            <tbody>
              <tr><td>Broken access control / IDOR</td><td>Changing <code>/members/123</code> to <code>/members/124</code> and seeing another member's data</td><td>Check authorisation on every request server-side; least privilege; deny by default</td></tr>
              <tr><td>Injection (SQL, command)</td><td>User input changes the query or command</td><td>Parameterised queries, allow-list validation, never concatenate input into SQL</td></tr>
              <tr><td>XSS</td><td>Attacker script runs in another user's browser</td><td>Output encoding/escaping, avoid <code>dangerouslySetInnerHTML</code>, strong Content Security Policy</td></tr>
              <tr><td>CSRF</td><td>A logged-in user is tricked into submitting a state-changing request</td><td>Anti-CSRF tokens, <code>SameSite</code> cookies, avoid GET for state changes</td></tr>
              <tr><td>Broken authentication</td><td>Weak passwords, session fixation, tokens that never expire</td><td>MFA, secure session settings, short-lived tokens, rate limiting/lockout, secure reset flows</td></tr>
              <tr><td>Sensitive data exposure</td><td>Secrets in Git, PII in logs or URLs, unencrypted backups</td><td>Secret vaults, TLS in transit, encryption at rest, data minimisation and masking</td></tr>
              <tr><td>Security misconfiguration</td><td>Debug mode in production, default passwords, open storage buckets</td><td>Hardened baselines, environment separation, dependency/patch management</td></tr>
              <tr><td>Vulnerable components</td><td>Old library with known CVE</td><td>Lockfiles, dependency scanning, timely patch cycle</td></tr>
            </tbody>
          </table></div>
          <p><strong>Passwords:</strong> store only salted hashes with a slow algorithm such as bcrypt/Argon2; never plaintext or reversible encryption. <strong>Secrets</strong> belong in a secret manager or CI/CD secret variables, never in source code or screenshots. If a secret leaks, rotate it — deleting the commit is not enough.</p>
        `
      },
      {
        title: '2. AI-assisted development: your differentiator, explained responsibly',
        html: `
          <p>Many roles now mention AI-assisted tools (GitHub Copilot, Microsoft Copilot, IBM Bob and similar). If you have used AI assistants in real work, explain them with judgment, not hype:</p>
          <ul>
            <li><strong>Speed:</strong> scaffolding, boilerplate, test ideas, explaining unfamiliar code and drafting documentation.</li>
            <li><strong>Verification:</strong> you read and understand the generated code, run tests, check edge cases and never merge blindly. AI output can hallucinate APIs, miss security checks or be subtly wrong.</li>
            <li><strong>Confidentiality:</strong> use only approved tools; never paste confidential code, member data, PII, credentials or internal URLs into public tools without approval. Sanitise examples.</li>
            <li><strong>Accountability:</strong> the developer owns the code. Follow your organisation's AI usage policy and document changes normally — commit history, PR review and tests still apply.</li>
            <li><strong>Example from your work:</strong> describe one specific task where AI assistance helped you move faster and how you checked the result.</li>
          </ul>
          <div class="note info"><strong>Model answer:</strong> “I use AI tools to accelerate implementation, debugging and documentation, but I treat their output as a draft. I review it, test it against requirements and edge cases, and never put client data or confidential code into tools that aren't approved. In a regulated environment I'd follow the organisation's AI usage guidelines and keep the same review and testing discipline.”</div>
        `
      },
      {
        title: '3. Cloud and containers',
        html: `
          <ul>
            <li><strong>IaaS / PaaS / SaaS:</strong> you rent virtual infrastructure (IaaS), a managed platform (PaaS) or ready software (SaaS). With PaaS the provider manages the OS/runtime; you manage code and data. Shared responsibility means the cloud provider is not responsible for your misconfigured app.</li>
            <li><strong>Cloud basics:</strong> regions/zones for resilience, virtual networks/VPCs, load balancers, auto-scaling, managed databases, object storage, backups, IAM roles and least privilege. You don't need three cloud certifications — know the concepts and how you'd deploy a Node/React app.</li>
            <li><strong>Virtual machine vs container:</strong> a VM virtualises hardware and runs a full guest OS — heavier, slower to start. A container packages the app and its dependencies and shares the host OS kernel — lighter, faster, consistent across environments. Containers are not a security boundary by themselves.</li>
            <li><strong>Docker:</strong> image (built from a Dockerfile, immutable) → container (running instance) → registry (stores images, e.g. ACR/Docker Hub).</li>
            <li><strong>Kubernetes basics:</strong> a <em>pod</em> is the smallest deployable unit (one or more containers); a <em>deployment</em> maintains the desired replica count and rolling updates; a <em>service</em> gives stable networking; an <em>ingress</em> routes external HTTP; config/secrets configure workloads. Kubernetes adds power and operational complexity — use it when scale and team needs justify it.</li>
          </ul>
        `
      },
      {
        title: '4. Observability and application monitoring',
        html: `
          <p><strong>Observability</strong> is the ability to understand a system's internal state from its outputs. Three pillars:</p>
          <ul>
            <li><strong>Logs</strong> — timestamped event records with a correlation/request ID. Structured logs (JSON) are searchable; avoid PII/secrets in logs.</li>
            <li><strong>Metrics</strong> — numbers over time: request rate, error rate, latency percentiles, CPU/memory, queue depth. Good for dashboards and alerts.</li>
            <li><strong>Traces</strong> — follow one request across services, showing where time is spent and which call failed.</li>
          </ul>
          <p><strong>Golden signals:</strong> latency, traffic, errors and saturation. <strong>APM tools like Dynatrace</strong> instrument applications and infrastructure, visualise dependencies and transactions, detect anomalies and help pinpoint the root cause of slow or failing requests. They don't replace good logs or runbooks.</p>
          <p><strong>How you'd answer an alert:</strong> confirm impact, look at the dashboard and recent deploy/change, follow traces/logs for the failing request, correlate timing across services, check SQL query performance and dependencies, then restore/mitigate and document. Afterward, improve the alert or add a runbook if it was noisy/unclear.</p>
          <p><strong>Good alert design:</strong> alert on user-visible symptoms (error rate, latency SLO breach, availability) more than every CPU spike; include threshold, window and link to a runbook; avoid alert fatigue.</p>
        `
      }
    ],
    interviewQs: [
      { q: 'How do you prevent SQL injection?', a: 'Use parameterised queries/stored procedures with typed parameters; never concatenate user input into SQL. Also validate input at the boundary, use least-privilege database accounts, and avoid exposing raw DB errors.' },
      { q: 'What is broken access control, and how did you handle it in your work?', a: 'Users accessing data or actions they shouldn\'t. Fix server-side: check ownership/role on every request, deny by default, don\'t rely on UI hiding. In my projects I apply role checks in APIs and validate the authenticated user\'s access to the resource.' },
      { q: 'What is the difference between a container and a virtual machine?', a: 'A VM has its own guest OS and virtualised hardware; a container shares the host OS kernel and packages the app+dependencies, making it lighter and faster to start. Both isolate from other workloads but containers are not a full security boundary.' },
      { q: 'How would you use AI tools here safely?', a: 'Only approved tools, no confidential code/data/PII into public models, review every output, run tests, follow the organisation\'s AI policy and take ownership of the final code.' },
      { q: 'What does Dynatrace/APM help with?', a: 'End-to-end visibility: traces, service maps, performance metrics, anomaly detection and root-cause analysis across application and infrastructure. I haven\'t used Dynatrace specifically, but I understand logs/metrics/traces and would learn the tool quickly.' }
    ],
    teachBack: 'Explain to a non-technical user why hiding an admin button is not enough security, and what the server must check.'
  },
  {
    id: 'behavioral',
    num: 9,
    title: 'Behavioral, pitch & company context',
    kicker: 'Interview craft · All from your real experience',
    minutes: 60,
    summary: 'Your 90-second pitch, four STAR stories, why this organisation, handling gap questions, salary and smart questions to ask.',
    why: 'The interview is short. You need to build trust quickly, show ownership and honesty, and make the panel feel confident you can work in a mission-critical environment and stay calm under pressure.',
    objectives: [
      'Deliver a concise 90-second pitch',
      'Prepare four strong STAR stories from real work',
      'Answer “why this organisation”, “why leave” and gap questions convincingly',
      'Ask four thoughtful questions and handle salary and notice professionally'
    ],
    sections: [
      {
        title: '1. Know the organisation and the team',
        html: `
          <ul>
            <li><strong>Read the job description closely:</strong> what does the team build, who does it serve, and what would success look like in the first six months?</li>
            <li><strong>Understand the context:</strong> note the domain (finance, healthcare, e-commerce, public services), the scale, the regulatory or data-integrity expectations, and whether the role mixes building with supporting existing systems.</li>
            <li><strong>Do 20 minutes of research:</strong> the organisation's mission, main products or services, recent announcements, and where this team fits.</li>
            <li><strong>Your hook:</strong> connect one or two of your real projects or production-support experiences to the team's challenges — reliability, data integrity, user impact, careful change.</li>
          </ul>
          <div class="note info"><strong>Model “Why this organisation?” answer:</strong> “What stands out to me is [specific mission or system]. That matters to me because [personal reason connected to reliability or impact]. This role combines [building and/or support] in a way that matches what I've done and where I want to grow. I'd like to learn the team's stack and processes properly and contribute.”</div>
        `
      },
      {
        title: '2. Your 90-second pitch',
        html: `
          <p>Structure: <strong>Who I am → What I've built → Proof → Why this role.</strong> Keep it under 90 seconds, then stop. Use your own natural voice; a fill-in template is in <a href="#/notes">Pitch &amp; Stories</a>.</p>
          <blockquote>“Good afternoon. I'm [Your Name], a [role] with [X years] of experience building and supporting production web applications. I graduated from [University] with a degree in [Field]. Currently at [Company], I [what you do] covering [key technologies]. One project I'm proud of is [Project Name], where I [what you built] using [stack] — the result was [a measurable outcome]. What attracts me to this role is [reason tied to the team's mission and systems]. I'm strong in [your strengths], and I'm here to learn [their stack and processes] and contribute to the team.”</blockquote>
          <p><strong>Delivery notes:</strong> say it out loud at a calm pace; don't rush the numbers; smile; stop talking after the last line and let them ask the next question.</p>
        `
      },
      {
        title: '3. Four STAR stories you need (and the fifth backup)',
        html: `
          <p><strong>STAR</strong> = Situation, Task, Action, Result. Keep each to 60–90 seconds. Use “I” for your actions, “we” for the team context. End with a Result that has a number or a clear outcome, and one sentence of lesson.</p>
          <ol>
            <li><strong>Production incident or tough bug:</strong> a real failure you diagnosed; how you found it, fixed it, communicated and prevented a repeat.</li>
            <li><strong>Performance or impact:</strong> something you made faster or more reliable. What was the bottleneck, how did you measure it, what changed, how did you validate it, and what was the effect?</li>
            <li><strong>Pressure or live operations:</strong> a deadline, live event or outage where priorities competed. How did you stay calm, prioritise and communicate?</li>
            <li><strong>Learning fast and responsible AI use:</strong> a time you learned a new stack or delivered quickly; what you verified and tested, and how you protected data.</li>
            <li><strong>Backup — mistake, conflict or missed expectation:</strong> a real mistake or disagreement; what you owned, repaired and changed afterwards.</li>
          </ol>
          <div class="note warn"><strong>Be precise about ownership.</strong> Describe your actual contribution — what you personally built, what the team did, and what your role was. Interviewers respect accuracy and may probe with follow-up questions.</div>
        `
      },
      {
        title: '4. Hard questions and how to handle them',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Question</th><th>Answer strategy</th></tr></thead>
            <tbody>
              <tr><td><strong>Why are you leaving your current role?</strong></td><td>Keep it positive and forward-looking: what you have learned, then what you want next — enterprise-scale systems, a structured SDLC and support environment, deeper backend or database work. Never badmouth your employer.</td></tr>
              <tr><td><strong>You have [X] years; this is an entry-level role.</strong></td><td>Show self-awareness and ambition without entitlement: early in your career, bringing real production experience, comfortable with the level, and looking for a place to grow long-term.</td></tr>
              <tr><td><strong>You don't have production experience with a listed technology.</strong></td><td>Acknowledge it honestly; state the transferable foundation; describe how you would get up to speed and give evidence that you learn fast.</td></tr>
              <tr><td><strong>Are you willing to work weekends, after-hours and standby?</strong></td><td>Give a clear yes if you are, connect it to real experience where you can, explain how you would follow runbooks, escalate early and hand over properly, then ask how the rotation works. Only say what is true for you.</td></tr>
              <tr><td><strong>Tell me about a mistake you made.</strong></td><td>Pick a real, non-catastrophic mistake; say what happened, your part, how you fixed it, and the process you now follow. Never “I never make mistakes” and never blame someone else.</td></tr>
              <tr><td><strong>Describe a conflict or disagreement.</strong></td><td>Focus on understanding the other perspective, data and constraints, and the outcome. Avoid painting the other person as irrational.</td></tr>
              <tr><td><strong>A user is angry and escalates to you.</strong></td><td>Acknowledge impact, take ownership, explain what you know and what you'll do in plain language, give a realistic next update time, follow through. Don't argue or use jargon.</td></tr>
              <tr><td><strong>Expected salary?</strong></td><td>Know your current salary and a researched range for the role in your market. Prefer: “I'm open to a package aligned with the grade and the market; could you share the band?” If pushed, give a researched range and say you're flexible on the total package.</td></tr>
              <tr><td><strong>Notice period / availability?</strong></td><td>Know your exact notice period and any leave plans. Answer clearly. Don't say “immediate” if you need to serve notice.</td></tr>
              <tr><td><strong>Do you have any questions for us?</strong></td><td>Always yes. Ask 2–4 from the list below. Never say “no”.</td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        title: '5. Smart questions to ask',
        html: `
          <ul>
            <li>Is the role a fixed split between development and support, or do analysts rotate across both?</li>
            <li>Which applications would I work on first, and how does the team balance maintaining legacy systems with building new features?</li>
            <li>How does mentoring and code review work for entry-level analysts?</li>
            <li>What does the after-hours, standby and deployment rotation look like?</li>
            <li>What tools do you use for monitoring, deployment and incident management?</li>
            <li>What would success look like in the first six months?</li>
            <li>Does the organisation support learning or certifications such as ITIL 4 Foundation or cloud fundamentals?</li>
          </ul>
          <div class="note tip"><strong>Pick 3–4 based on what comes up in the interview.</strong> If they already answered one, ask a different one — it shows you listened.</div>
        `
      }
    ],
    interviewQs: [
      { q: 'Tell me about yourself.', a: 'Use the 90-second pitch: who you are → what you have built → proof → why this role. End with why you are here. Do not recite your full CV.' },
      { q: 'Why this organisation, and why this role?', a: 'Connect the organisation\'s mission and systems to the role and to your experience. Mention the mix of building and support, and show genuine curiosity about the team.' },
      { q: 'Why should we hire you?', a: 'Three points: relevant full-stack delivery and production troubleshooting experience; strong fundamentals and learning speed; honest, accountable and willing to support systems after hours when required. Connect each point to the role requirements.' },
      { q: 'Where do you see yourself in 2–3 years?', a: 'Growing into a dependable engineer who can both build new features and support mission-critical systems — taking on more ownership and mentoring newer team members.' },
      { q: 'What do you know about this team or role?', a: 'Share what you learned from the job description and your research: what the team builds, who it serves and why reliability matters. If your knowledge is limited, say so honestly and ask a thoughtful question.' }
    ],
    teachBack: 'Answer “Tell me about yourself” in 90 seconds and record yourself on your phone. Watch it once: cut filler words, keep the numbers, keep the ending.'
  }
]);
