SPRINT_DATA.quizzes = Object.assign(SPRINT_DATA.quizzes || {}, {
  support: {
    id: 'support',
    moduleId: 'support',
    title: 'Quiz 6 · Production support, ITIL & RCA',
    pass: 70,
    questions: [
      {
        q: 'A batch job fails every Monday because of a certificate refresh bug. Restoring Monday\'s service is an example of ___, and finding/preventing the certificate bug is an example of ___.',
        opts: ['a problem / an incident', 'an incident / a problem', 'a change / a service request', 'an incident / a change'],
        a: 1,
        exp: 'An incident restores normal service as quickly as possible. A problem investigates the underlying cause and prevents recurrence. The certificate fix itself would go through change management.'
      },
      {
        q: 'Which statement best distinguishes severity from priority?',
        opts: [
          'They are the same number',
          'Severity is the impact on the business/service; priority is the order in which it should be handled based on impact and urgency',
          'Severity is how angry the user is; priority is how old the ticket is',
          'Priority is set only by the user; severity is never set'
        ],
        a: 1,
        exp: 'Severity describes impact; priority is the response order (impact × urgency) using the organisation\'s matrix. A single-user issue can be high priority if the impact/urgency demands it.'
      },
      {
        q: 'A user reports "the system is down", but colleagues beside them are working normally. What is the best first step?',
        opts: [
          'Restart the production database immediately',
          'Clarify the exact screen, error and time; confirm whether it is only that user/team; check browser/device/account and logs for that user',
          'Close the ticket as "not reproducible"',
          'Ask them to email a screenshot and wait until tomorrow'
        ],
        a: 1,
        exp: 'Scope first: one user vs many, exact symptom and URL, any recent error. Then check client environment (browser, cache, permissions, network) and server logs for that user/function.'
      },
      {
        q: 'It is 11 PM and a critical service is down. What should be your primary focus?',
        opts: [
          'Run a complete root-cause analysis before doing anything else',
          'Restore or mitigate the service quickly, communicate status, and escalate with clear evidence; investigate root cause after',
          'Wait for the business to call back',
          'Deploy a large fix you have not tested because it is urgent'
        ],
        a: 1,
        exp: 'For a major incident: restore service first (workaround, rollback, failover), communicate and escalate early, preserve evidence. RCA and permanent preventive actions follow.'
      },
      {
        q: 'A nightly batch job failed halfway through. What is the safest approach?',
        opts: [
          'Immediately rerun the whole job without checking — it failed, so nothing happened',
          'Check the failed step and logs, identify what was committed, follow the runbook, rerun only the failed/remaining part or a verified idempotent job, and reconcile totals',
          'Skip the job for today and do not tell anyone',
          'Delete all rows from the affected table and start fresh'
        ],
        a: 1,
        exp: 'Halfway failures mean partial data. Blind full reruns can double-post contributions/payments. Identify the boundary, check idempotency, rerun safely and reconcile.'
      },
      {
        q: 'What is the purpose of the "5 Whys" in a root-cause analysis?',
        opts: [
          'To find who caused the incident and report them',
          'To ask why repeatedly from the symptom until you reach an actionable underlying cause that can be fixed',
          'To count how many tickets were raised',
          'To measure how long the incident lasted'
        ],
        a: 1,
        exp: '5 Whys is a blameless technique to move beyond symptoms to process/technical causes. It should end with corrective/preventive actions that have owners and dates.'
      },
      {
        q: 'Which definition is correct?',
        opts: [
          'RTO = maximum acceptable data loss; RPO = maximum acceptable downtime',
          'RTO = maximum acceptable time to restore service; RPO = maximum acceptable amount of data loss (measured in time)',
          'RTO = recovery test owner; RPO = recovery procedure owner',
          'RTO and RPO are both only about backups'
        ],
        a: 1,
        exp: 'RTO is the recovery time objective (how long to restore). RPO is the recovery point objective (how far back we can lose data). Backups and DR testing help prove both.'
      },
      {
        q: 'You are on shift and face an incident that is outside your knowledge and risks breaching SLA. What should you do?',
        opts: [
          'Keep trying quietly until you figure it out',
          'Escalate early with impact, symptoms, what you checked, what you suspect and what you need',
          'Ask a colleague in the morning',
          'Mark the ticket as resolved to pause the SLA clock'
        ],
        a: 1,
        exp: 'Escalation is a normal part of support. Early escalation with a clear summary reduces downtime. Hiding a problem until SLA breach hurts users and the team.'
      },
      {
        q: 'A user demands an immediate direct database update to fix their report, skipping the change process. What do you do?',
        opts: [
          'Run the update — the user asked for it',
          'Explain that production data changes need approval and controls, assess urgency, follow the emergency/normal change process, and keep the user updated',
          'Give the user the database password so they can fix it',
          'Ignore the request'
        ],
        a: 1,
        exp: 'Audit trail, approval, backup, verification and segregation of duties exist to protect data integrity and compliance. Even urgent changes follow a defined emergency process.'
      },
      {
        q: 'A user\'s page is blank after an update, but colleagues can see it fine. Which is the best first set of checks?',
        opts: [
          'Assume the user is wrong and close the ticket',
          'Ask for a screenshot/error, check browser console/network, try a hard refresh and incognito or another browser, confirm permissions and whether others on the same role are affected',
          'Reinstall the production server',
          'Delete the user\'s account'
        ],
        a: 1,
        exp: 'Compare working vs non-working user. Check cache/cookies/extensions/browser, then permissions and client-side errors. Use DevTools and server logs before escalating.'
      }
    ]
  },

  legacy: {
    id: 'legacy',
    moduleId: 'legacy',
    title: 'Quiz 7 · .NET, VBScript & Java awareness',
    pass: 70,
    questions: [
      {
        q: 'Which statement about .NET Framework and modern .NET is correct?',
        opts: [
          'They are the same runtime; .NET 8 is just a version number',
          '.NET Framework is the older Windows-only platform; modern .NET (.NET Core/.NET 5+) is its cross-platform, open-source successor and is not a binary-compatible drop-in',
          '.NET Framework runs only on Linux',
          'Modern .NET replaced C# with JavaScript'
        ],
        a: 1,
        exp: '.NET Framework is tied to Windows and legacy libraries. Modern .NET is cross-platform and actively developed. Porting large Framework apps is a migration project.'
      },
      {
        q: 'What was VBScript used for?',
        opts: [
          'Building React components',
          'Legacy Microsoft scripting — classic ASP server pages and Windows automation/administration',
          'Managing Kubernetes clusters',
          'Writing SQL Server stored procedures'
        ],
        a: 1,
        exp: 'VBScript is a legacy, loosely typed scripting language used in classic ASP pages and Windows scripts. It is not a modern web development language.'
      },
      {
        q: 'Which is true about classic ASP and ASP.NET?',
        opts: [
          'They are the same framework with different names',
          'Classic ASP interprets inline VBScript/JScript on IIS; ASP.NET is the newer compiled framework (C# or VB.NET) — separate generations',
          'ASP.NET pages are always written in VBScript',
          'Classic ASP runs on the JVM'
        ],
        a: 1,
        exp: 'Classic ASP (.asp) embeds VBScript/JScript and runs on IIS. ASP.NET (.aspx/.cshtml) is compiled and uses .NET languages. You may find both in a long-lived enterprise estate.'
      },
      {
        q: 'You are assigned a bug in an unfamiliar 12-year-old .NET Framework module with no tests. What is the best first move?',
        opts: [
          'Rewrite the whole module in React and Node.js',
          'Reproduce the issue, trace the entry point and flow, check logs and recent changes, then make the smallest safe change and test it',
          'Disable the validation and deploy directly',
          'Tell the manager you cannot work on it'
        ],
        a: 1,
        exp: 'Legacy maintenance is careful, evidence-based work: reproduce → trace → minimal change → verify → review → document. Rewrites are risky and rarely appropriate for an urgent fix.'
      },
      {
        q: 'Which statement about C# async/await is most accurate?',
        opts: [
          'Every await creates a new OS thread',
          'async methods typically return Task/Task<T>, and await lets the method yield without blocking the thread while waiting — conceptually similar to JavaScript promises',
          'await blocks the whole server until I/O finishes',
          'C# does not support asynchronous I/O'
        ],
        a: 1,
        exp: 'C# async/await is built on Tasks and compiler-generated state machines. It frees the thread while awaiting I/O rather than blocking it. The mental model transfers from JavaScript promises.'
      },
      {
        q: 'What is Spring Boot?',
        opts: [
          'A JavaScript library for React state',
          'A Java framework widely used to build production REST APIs and microservices, running on the JVM',
          'A Microsoft web server',
          'A SQL Server query tool'
        ],
        a: 1,
        exp: 'Spring Boot is the common Java framework for microservices/APIs, with dependency injection, embedded servers and production features. It runs on the JVM.'
      },
      {
        q: 'Which Microsoft web server commonly hosts .NET Framework and classic ASP applications?',
        opts: ['Nginx', 'Apache Tomcat', 'IIS (Internet Information Services)', 'PostgreSQL'],
        a: 2,
        exp: 'IIS hosts ASP.NET and classic ASP on Windows. Tomcat hosts Java web apps; Nginx/Apache are common reverse proxies/web servers for many stacks.'
      },
      {
        q: 'The interviewer asks: "Do you have .NET experience?" Which answer is best?',
        opts: [
          '"Yes, I know .NET well" (even though you have not used it)',
          '"No, next question."',
          '"Not in production yet. My experience is JavaScript/TypeScript, Node.js, Laravel and React. I have studied the .NET Framework/VBScript landscape and would approach an unfamiliar legacy module by reproducing the issue, tracing logs and the data flow, making a minimal tested change and documenting it. I learn quickly and I am ready to be mentored on the stack."',
          '"I could learn it in one day."'
        ],
        a: 2,
        exp: 'Honest + transferable + concrete approach + learning attitude. Bluffing fails on the first follow-up; saying "I can learn in a day" sounds naive.'
      }
    ]
  },

  security: {
    id: 'security',
    moduleId: 'security',
    title: 'Quiz 8 · Security, cloud & observability',
    pass: 70,
    questions: [
      {
        q: 'In React, when is content rendered with <code>{userInput}</code> most vulnerable to XSS?',
        opts: [
          'Never — React escapes text by default; the risk rises when you bypass escaping with dangerouslySetInnerHTML or insert raw HTML',
          'Whenever you use JSX',
          'Whenever the input is longer than 100 characters',
          'Only when using TypeScript'
        ],
        a: 0,
        exp: 'React escapes interpolated text. dangerouslySetInnerHTML bypasses that; if rich HTML is unavoidable, sanitise it with a maintained library on a trusted layer.'
      },
      {
        q: 'A logged-in user edits <code>/api/members/123</code> to <code>/api/members/124</code> and receives another member\'s data. What is this and how do you fix it?',
        opts: [
          'An SQL injection; rewrite all queries',
          'Broken access control/IDOR; enforce server-side authorisation that the authenticated user may access that specific record, deny by default',
          'A caching problem; clear the browser cache',
          'A CSS bug; hide the URL'
        ],
        a: 1,
        exp: 'Insecure Direct Object Reference is a broken access control issue. Hiding IDs or menus is not security; the server must check object-level permission on every request.'
      },
      {
        q: 'What is CSRF?',
        opts: [
          'A database backup format',
          'A forged state-changing request sent from a browser that is already logged in to another site; mitigated with anti-CSRF tokens, SameSite cookies and avoiding GET for changes',
          'A type of Redis cache',
          'A JavaScript bundler'
        ],
        a: 1,
        exp: 'The browser automatically attaches cookies to cross-site requests. Anti-CSRF tokens plus SameSite cookies and proper HTTP methods make it much harder to forge state changes.'
      },
      {
        q: 'Where should application secrets (DB passwords, API keys) live?',
        opts: [
          'In the Git repository so every developer has them',
          'In front-end JavaScript variables',
          'In an approved secret manager or CI/CD secret store, injected at runtime, with rotation and least privilege',
          'In the shared team chat pinned message'
        ],
        a: 2,
        exp: 'Secrets belong in an approved secret store, never in source control, client bundles or screenshots. If leaked, rotate immediately.'
      },
      {
        q: 'Before trusting a JWT from a client, what should the server verify?',
        opts: [
          'Only that it can be decoded as JSON',
          'Signature with the trusted key, expiry (exp), issuer/audience as appropriate, then role/scope/permission checks',
          'That the payload contains a field called admin',
          'Nothing — JWTs are automatically trusted'
        ],
        a: 1,
        exp: 'Decoding is not verifying. Validate the signature and claims first, then enforce authorisation for the requested action. Never trust roles sent by the client.'
      },
      {
        q: 'What is the main difference between a container and a virtual machine?',
        opts: [
          'A container includes its own guest OS kernel; a VM shares the host kernel',
          'A container packages the app and dependencies and shares the host OS kernel; a VM virtualises hardware and runs its own guest OS',
          'Containers cannot be deployed to the cloud',
          'VMs start faster than containers'
        ],
        a: 1,
        exp: 'Containers are lighter and faster because they share the host kernel. VMs provide stronger isolation with a full OS but are heavier. Containers are not automatically a security boundary.'
      },
      {
        q: 'Which mapping of the three observability pillars is correct?',
        opts: [
          'Logs = numeric time series; Metrics = text events; Traces = database backups',
          'Logs = timestamped events; Metrics = numeric time series; Traces = the path of one request across services',
          'Logs = alerts only; Metrics = error messages; Traces = audit reports',
          'All three mean the same thing'
        ],
        a: 1,
        exp: 'Logs record discrete events, metrics aggregate numbers over time (latency, errors, CPU), and traces follow a request across components. Correlation IDs tie them together.'
      },
      {
        q: 'You want to use an AI coding assistant on confidential company code. What is the safest approach?',
        opts: [
          'Paste the code into any free public chatbot',
          'Use only approved tools, never paste confidential code/PII/credentials into unapproved tools, review and test output, and follow the organisation\'s AI policy',
          'Upload the whole repository to a public forum for review',
          'Disable code review because AI wrote it'
        ],
        a: 1,
        exp: 'Confidentiality, approval and human accountability. AI output is a draft; tests and review still apply.'
      },
      {
        q: 'What is an APM tool such as Dynatrace primarily used for?',
        opts: [
          'Writing unit tests automatically',
          'Monitoring application performance — transactions, traces, service dependencies, latency/error metrics, anomaly detection and root-cause analysis',
          'Replacing the database',
          'Storing user passwords'
        ],
        a: 1,
        exp: 'APM instruments apps and infrastructure to show how requests flow and where they slow or fail. It complements logs and runbooks; it does not replace them.'
      },
      {
        q: 'In the cloud shared responsibility model, what is the customer always responsible for?',
        opts: [
          'Physical security of the data centre',
          'Data, identities, access, configurations and application code',
          'Nothing — the provider secures everything',
          'Only the network cables'
        ],
        a: 1,
        exp: 'Providers secure the cloud infrastructure; customers are responsible for what they put in it and how it is configured — data, IAM, secrets, app code, network rules and backups.'
      }
    ]
  },

  behavioral: {
    id: 'behavioral',
    moduleId: 'behavioral',
    title: 'Quiz 9 · Behavioral judgement',
    pass: 70,
    questions: [
      {
        q: 'Which answer to "Why this organisation?" is strongest for this role?',
        opts: [
          '"It\'s a government-linked organisation, so I want job stability and fixed hours."',
          '"The organisation\'s systems hold sensitive customer and financial data, so availability and data integrity matter. I want to build and support mission-critical systems with a structured team, and this role matches my full-stack and production support experience."',
          '"I just need any IT job to pay the bills."',
          '"It is a well-known company, so it looks good on my CV."'
        ],
        a: 1,
        exp: 'Connect the organisation\'s mission (customer trust, data integrity, availability) to the role and your experience. "Stable job" is not wrong privately, but it is a weak answer for a mission-critical support role.'
      },
      {
        q: 'You have no production experience with .NET or VBScript. Which response is best?',
        opts: [
          '"I know .NET — it\'s basically the same as Node.js."',
          '"Not in production yet. My work is JavaScript/TypeScript, Node.js, Laravel and React. I\'ve studied what .NET Framework and VBScript are, and I\'d approach legacy code by reproducing the issue, tracing logs and data flow, making a minimal tested change and documenting it. I\'m ready to learn with the team."',
          '"I don\'t want to touch legacy code."',
          '"Give me two weeks and I\'ll master all of it."'
        ],
        a: 1,
        exp: 'Honest + transferable foundation + concrete method + learning attitude. It answers the concern directly without bluffing.'
      },
      {
        q: 'The role is entry-level ("up to 2 years"), and you have about 2 years 3 months of experience. What is the best framing?',
        opts: [
          '"I\'m overqualified for this role."',
          '"I\'m early in my career, and I\'m comfortable joining at Analyst level. I bring real production experience and a broad full-stack foundation, and I want to learn enterprise systems and support properly."',
          '"I should skip the assessment because of my experience."',
          '"I expect a senior title before joining."'
        ],
        a: 1,
        exp: 'You are at the upper edge of the window and still early-career. Show ambition without entitlement; emphasise learning and contribution.'
      },
      {
        q: 'What is the best way to answer "Why are you leaving your current role?"',
        opts: [
          '"My manager is incompetent and the agency is chaotic."',
          '"I\'ve learned a lot and had strong ownership, and now I\'m looking for enterprise-scale systems, a structured SDLC and support environment, and deeper backend/database work. This role offers that."',
          '"They pay too little."',
          '"I don\'t know."'
        ],
        a: 1,
        exp: 'Stay positive and future-focused. Never badmouth your current employer; the panel will picture how you would speak about this organisation.'
      },
      {
        q: 'When asked about after-hours, weekend deployments and standby, which answer is best?',
        opts: [
          '"No, I only work 9 to 5."',
          '"Yes, I understand production systems need support outside office hours. I\'ve supported live events and time-sensitive releases. I\'d follow runbooks, escalate early and hand over properly. How does the standby rotation work here?"',
          '"I can be available 24/7 for anything, always."',
          '"Only if it is paid extra."'
        ],
        a: 1,
        exp: 'A clear yes + relevant evidence + understanding of process, then a sensible question. Avoid unrealistic "always available" promises or resistance.'
      },
      {
        q: 'A frustrated user calls about a production outage. What is the best first response?',
        opts: [
          '"It\'s not my fault — the developer broke it."',
          '"I understand this is affecting your work. I\'m checking it now — here\'s what I know so far and I\'ll update you again by 3:15."',
          '"Please raise a ticket and wait."',
          '"It works on my machine."'
        ],
        a: 1,
        exp: 'Acknowledge impact, take ownership, explain in plain language without blame or jargon, give a realistic update time and follow through.'
      },
      {
        q: 'Which answer to "Tell me about a mistake you made" is strongest?',
        opts: [
          '"I never make mistakes."',
          '"My teammate pushed the wrong config."',
          '"I once released a change that broke a client\'s payment integration. I owned it, restored the previous version quickly, told the team and client honestly, then added a check to our release checklist. Since then I test integrations in staging and double-check rollback before releases."',
          '"I don\'t remember any mistake."'
        ],
        a: 2,
        exp: 'A real mistake, ownership, immediate remediation, communication, and a concrete prevention change. Use a real example of your own — adjust the text to your actual experience.'
      },
      {
        q: 'The interviewer asks for your expected salary. Which approach is best?',
        opts: [
          '"I won\'t tell you my expectation."',
          '"My expected salary is my current salary plus 300%."',
          '"I\'m open to a package aligned with the organisation\'s grade band and the market. Could you share the range? If pushed: based on my research for entry-level full-stack/analyst roles in my market, I\'m looking at a range of RM X–Y, and I\'m flexible depending on the total package."',
          '"Whatever you want to pay is fine."'
        ],
        a: 2,
        exp: 'Know your current salary and a researched range. Ask for their band first; if pushed, give a reasoned range and be flexible on overall package. Don\'t be evasive or throw out a random number.'
      },
      {
        q: 'When they ask "Do you have any questions for us?", what should you do?',
        opts: [
          '"No, I\'m good."',
          'Ask 3–4 thoughtful questions about the dev/support split, the applications, mentoring, tools, standby rotation or what success looks like in six months',
          '"When is the salary paid?"',
          '"Can I leave early every Friday?"'
        ],
        a: 1,
        exp: 'Always ask a few genuine, role-focused questions. It shows interest and lets you decide if the role is right for you.'
      }
    ]
  }
});
