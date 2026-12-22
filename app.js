(function () {
  'use strict';

  const DATA = window.SPRINT_DATA;
  if (!DATA) {
    document.getElementById('app').innerHTML = '<div class="boot"><p>Study data failed to load. Make sure all data-*.js files are next to index.html.</p></div>';
    return;
  }

  const META = DATA.meta;
  const STORAGE_KEY = 'interview-sprint-public-v1';
  const PASS = 70;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------------------------------------------------------------------------
  // Icons
  // ---------------------------------------------------------------------------
  const ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    layers: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 11h6M9 15h4"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    'check-square': '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    play: '<path d="m8 5 11 7-11 7V5z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    spark: '<path d="m12 3-1.9 5.8L4 10.7l6.1 1.9L12 18.4l1.9-5.8 6.1-1.9-6.1-1.9L12 3z"/>'
  };

  function icon(name, size = 18) {
    return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function round(n) { return Math.round(n); }
  function pct(part, total) { return total ? Math.round((part / total) * 100) : 0; }
  function formatClock(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${pad(m)}:${pad(s)}`;
  }
  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec));
    if (s < 60) return `${s}s`;
    const m = Math.floor(s / 60);
    const r = s % 60;
    return r ? `${m}m ${r}s` : `${m}m`;
  }
  function shortDate(ts) {
    try {
      return new Date(ts).toLocaleDateString('en-MY', { day: 'numeric', month: 'short' });
    } catch (e) { return ''; }
  }
  function dateTimeLabel(ts) {
    try {
      return new Date(ts).toLocaleString('en-MY', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
    } catch (e) { return ''; }
  }
  function todayMY() {
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kuala_Lumpur', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function ringSvg(value, opts) {
    opts = opts || {};
    const size = opts.size || 148;
    const stroke = opts.stroke || 10;
    const id = opts.id || 'ringGrad';
    const label = opts.label || 'READY';
    const colors = opts.colors || ['#f4d58d', '#9de2c8'];
    const track = opts.track || 'rgba(255,255,255,.14)';
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, Number(value) || 0));
    const offset = c * (1 - clamped / 100);
    const mid = size / 2;
    return `<div class="ring" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${colors[0]}"/><stop offset="100%" stop-color="${colors[1]}"/></linearGradient></defs>
        <circle cx="${mid}" cy="${mid}" r="${r}" stroke="${track}" stroke-width="${stroke}" fill="none"/>
        <circle class="ring-progress" cx="${mid}" cy="${mid}" r="${r}" stroke="url(#${id})" stroke-width="${stroke}" stroke-linecap="round" fill="none" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"/>
      </svg>
      <div class="ring-value"><strong>${round(clamped)}%</strong><span>${label}</span></div>
    </div>`;
  }

  // ---------------------------------------------------------------------------
  // Story builder definitions
  // ---------------------------------------------------------------------------
  const STORY_FIELDS = [
    ['situation', 'Situation'],
    ['task', 'Task'],
    ['action', 'Action'],
    ['result', 'Result'],
    ['lesson', 'Lesson']
  ];

  const STORY_DEFS = [
    {
      id: 'incident',
      title: 'Production incident / tough bug',
      hint: 'Pick one REAL incident — a site down, DNS/SSL issue, failing API integration or a live-event bug.',
      prompts: {
        situation: 'What was broken, for whom, and how did you find out?',
        task: 'What was your responsibility and the pressure/deadline?',
        action: 'What did you check, in what order? What did you fix or roll back?',
        result: 'How quickly was it restored? Any numbers? What prevented a repeat?',
        lesson: 'One sentence you learned.'
      }
    },
    {
      id: 'performance',
      title: 'Performance impact',
      hint: 'A time you made something measurably faster or more reliable.',
      prompts: {
        situation: 'What was slow and who felt it? (event attendees, staff, queues)',
        task: 'What was your goal and how did you measure it?',
        action: 'What was the bottleneck and what exactly did you change?',
        result: 'Before/after numbers and how you validated under pressure.',
        lesson: 'What you would measure or design differently next time.'
      }
    },
    {
      id: 'pressure',
      title: 'Pressure / live operations',
      hint: 'A live event, tight deadline, production incident or competing priorities.',
      prompts: {
        situation: 'What was happening and what went wrong or was at stake?',
        task: 'What did you need to protect or deliver?',
        action: 'How did you prioritise, stay calm and communicate?',
        result: 'What happened in the end? Any measurable outcome?',
        lesson: 'How you now handle pressure or competing priorities.'
      }
    },
    {
      id: 'learning',
      title: 'Learning fast + AI responsibly',
      hint: 'Learning a new stack or API under a deadline — and using AI tools responsibly.',
      prompts: {
        situation: 'What did you need to learn or deliver quickly?',
        task: 'What was the deadline and constraint?',
        action: 'How did you learn, use AI tools, verify output and test?',
        result: 'What shipped and what was the outcome?',
        lesson: 'How you balance speed with accuracy and confidentiality.'
      }
    },
    {
      id: 'backup',
      title: 'Backup — mistake, conflict or missed expectation',
      hint: 'A real, non-catastrophic mistake or disagreement. Own it, fix it, prevent it.',
      prompts: {
        situation: 'What happened and who was involved?',
        task: 'What was expected of you?',
        action: 'How did you own it, communicate and resolve it?',
        result: 'What was the outcome and relationship like afterwards?',
        lesson: 'What process or habit changed because of it?'
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------
  function defaultStories() {
    const stories = {};
    STORY_DEFS.forEach((def) => {
      stories[def.id] = {};
      STORY_FIELDS.forEach(([field]) => { stories[def.id][field] = ''; });
    });
    return stories;
  }

  function defaultState() {
    return {
      version: 1,
      theme: 'light',
      lessons: {},
      quizzes: {},
      mock: { attempts: [] },
      drills: {},
      flashcards: {},
      fundamentals: {},
      tasks: {},
      checklist: {},
      notes: {
        pitch: DATA.defaultPitch || '',
        whyOrg: '',
        questions: '',
        salary: '',
        stories: defaultStories()
      },
      errors: []
    };
  }

  function normalizeState(obj) {
    const base = defaultState();
    if (!obj || typeof obj !== 'object') return base;
    const s = Object.assign(base, obj);
    s.version = 1;
    s.theme = obj.theme === 'dark' ? 'dark' : 'light';
    s.lessons = Object.assign({}, obj.lessons || {});
    s.quizzes = Object.assign({}, obj.quizzes || {});
    s.mock = { attempts: Array.isArray(obj.mock && obj.mock.attempts) ? obj.mock.attempts.slice(0, 10) : [] };
    s.drills = Object.assign({}, obj.drills || {});
    s.flashcards = Object.assign({}, obj.flashcards || {});
    s.fundamentals = Object.assign({}, obj.fundamentals || {});
    s.tasks = Object.assign({}, base.tasks, obj.tasks || {});
    s.checklist = Object.assign({}, obj.checklist || {});
    s.errors = Array.isArray(obj.errors) ? obj.errors : [];
    s.notes = Object.assign({}, base.notes, obj.notes || {});
    const stories = Object.assign({}, base.notes.stories, (obj.notes && obj.notes.stories) || {});
    STORY_DEFS.forEach((def) => {
      stories[def.id] = stories[def.id] && typeof stories[def.id] === 'object' ? stories[def.id] : {};
      STORY_FIELDS.forEach(([field]) => {
        if (typeof stories[def.id][field] !== 'string') stories[def.id][field] = '';
      });
    });
    s.notes.stories = stories;
    if (typeof s.notes.pitch !== 'string') s.notes.pitch = base.notes.pitch;
    ['whyOrg', 'questions', 'salary'].forEach((k) => { if (typeof s.notes[k] !== 'string') s.notes[k] = ''; });
    return s;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 1) return defaultState();
      return normalizeState(parsed);
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let saveTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* storage might be unavailable; app still works in memory */ }
  }
  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { saveTimer = null; saveState(); }, 250);
  }

  // Ephemeral UI state
  let countdownTimer = null;
  let mockTimer = null;
  let quizSession = null;
  let mockSession = null;
  let drillSession = null;
  let flashSession = null;
  let planDay = null;
  let reviewFilter = 'open';
  let sqlEnginePromise = null;
  let jsWorkerUrl = null;

  // ---------------------------------------------------------------------------
  // Data helpers
  // ---------------------------------------------------------------------------
  function moduleById(id) { return DATA.modules.find((m) => m.id === id) || null; }
  function fundamentalById(id) { return (DATA.fundamentals || []).find((f) => f.id === id) || null; }
  function fundamentalPassed(id) { return !!(state.fundamentals && state.fundamentals[id] && state.fundamentals[id].passed); }
  function fundamentalStatus(id) {
    const entry = state.fundamentals && state.fundamentals[id];
    if (entry && entry.passed) return { key: 'passed', label: 'Passed', badge: 'badge-ok' };
    if (entry && (entry.attempted || entry.attempts)) return { key: 'attempted', label: 'In progress', badge: 'badge-warn' };
    return { key: 'new', label: 'Not started', badge: 'badge-neutral' };
  }
  function quizById(id) { return DATA.quizzes[id] || null; }
  function lessonDone(id) { return !!state.lessons[id]; }
  function quizPassed(id) { return !!(state.quizzes[id] && state.quizzes[id].passed); }
  function bestQuizScore(id) { return state.quizzes[id] ? Number(state.quizzes[id].best) || 0 : 0; }
  function moduleStatus(m) {
    const done = lessonDone(m.id);
    const q = state.quizzes[m.id];
    if (done && q && q.passed) return { key: 'mastered', label: 'Mastered', badge: 'badge-ok' };
    if (q && q.passed) return { key: 'quizpassed', label: 'Quiz passed', badge: 'badge-info' };
    if (done) return { key: 'lesson', label: 'Quiz pending', badge: 'badge-info' };
    if (q && q.attempts) return { key: 'retry', label: `Best ${q.best}% · retry`, badge: 'badge-warn' };
    return { key: 'new', label: 'Not started', badge: 'badge-neutral' };
  }
  function getDay(id) { return DATA.days.find((d) => d.id === id) || null; }
  function getFocusDayId() {
    const fs = DATA.fundamentals || [];
    const fundDone = fs.filter((f) => fundamentalPassed(f.id)).length;
    if (fundDone < fs.length) return 'pre';
    const classesDone = DATA.modules.filter((m) => lessonDone(m.id) && quizPassed(m.id)).length;
    if (classesDone < DATA.modules.length) return 'day1';
    if (!state.mock.attempts.length) return 'day2';
    return 'monday';
  }
  function focusDay() {
    const id = getFocusDayId();
    return getDay(id) || DATA.days[0];
  }
  function getTask(id) {
    for (const d of DATA.days) {
      for (const t of d.tasks) if (t.id === id) return { day: d, task: t };
    }
    return null;
  }
  function taskDone(id) { return !!state.tasks[id]; }
  function syncFundamentalTask() {
    const allPassed = (DATA.fundamentals || []).every((f) => fundamentalPassed(f.id));
    if (allPassed) state.tasks['d1-fundamentals'] = true;
  }
  function syncModuleTask(moduleId) {
    const done = lessonDone(moduleId) && quizPassed(moduleId);
    DATA.days.forEach((d) => d.tasks.forEach((t) => {
      if (t.moduleId === moduleId) state.tasks[t.id] = done;
    }));
    syncFundamentalTask();
    saveState();
  }
  function getDrillStats() {
    let got = 0, hard = 0, again = 0;
    DATA.drills.forEach((d) => {
      const r = state.drills[d.id];
      if (r === 'got') got++;
      else if (r === 'hard') hard++;
      else if (r === 'again') again++;
    });
    return { got, hard, again, answered: got + hard + again, total: DATA.drills.length };
  }
  function checklistItems() {
    const items = [];
    DATA.checklistSections.forEach((sec) => sec.items.forEach((item) => items.push({ section: sec, item })));
    return items;
  }
  function isChecklistDone(item) {
    if (Object.prototype.hasOwnProperty.call(state.checklist, item.id)) return !!state.checklist[item.id];
    return !!item.defaultDone;
  }
  function checklistStats() {
    const items = checklistItems();
    const done = items.filter(({ item }) => isChecklistDone(item)).length;
    return { done, total: items.length };
  }
  function getBestMock() {
    if (!state.mock.attempts || !state.mock.attempts.length) return null;
    return Math.max.apply(null, state.mock.attempts.map((a) => Number(a.pct) || 0));
  }
  function computeReadiness() {
    const lessonCount = DATA.modules.length;
    const lessonsDone = DATA.modules.filter((m) => lessonDone(m.id)).length;
    const lessonPct = pct(lessonsDone, lessonCount);
    const quizSum = DATA.modules.reduce((sum, m) => sum + bestQuizScore(m.id), 0);
    const quizPct = lessonCount ? quizSum / lessonCount : 0;
    const mockPct = getBestMock() == null ? 0 : getBestMock();
    const ds = getDrillStats();
    const drillScore = ds.got + ds.hard * 0.5;
    const drillPct = ds.total ? (drillScore / ds.total) * 100 : 0;
    const cs = checklistStats();
    const checkPct = pct(cs.done, cs.total);
    const fundTotal = (DATA.fundamentals || []).length;
    const fundDone = (DATA.fundamentals || []).filter((f) => fundamentalPassed(f.id)).length;
    const fundPct = pct(fundDone, fundTotal);
    const total = round(fundPct * 0.20 + lessonPct * 0.20 + quizPct * 0.25 + mockPct * 0.15 + drillPct * 0.10 + checkPct * 0.10);
    let label = 'Starting out';
    if (total >= 85) label = 'Strong';
    else if (total >= 65) label = 'On track';
    else if (total >= 40) label = 'Building';
    return {
      total, label,
      fundamentals: { done: fundDone, total: fundTotal, pct: fundPct },
      lessonsDone, lessonCount, lessonPct,
      quizAvg: round(quizPct), quizPct,
      quizzesPassed: DATA.modules.filter((m) => quizPassed(m.id)).length,
      mockBest: getBestMock(), mockPct,
      drill: ds, drillPct,
      checkDone: cs.done, checkTotal: cs.total, checkPct
    };
  }
  function readinessMessage(total) {
    if (total >= 85) return 'You have done the work. Keep it warm and walk in calm.';
    if (total >= 65) return 'A solid base. Close the gaps in your Review Queue.';
    if (total >= 40) return 'Momentum is building. Follow the next action and keep going.';
    return 'Start with the Fundamentals labs — each one takes 5–8 minutes.';
  }
  function getNextAction() {
    for (const f of (DATA.fundamentals || [])) {
      if (!fundamentalPassed(f.id)) {
        const entry = state.fundamentals && state.fundamentals[f.id];
        return {
          eyebrow: `Fundamental ${f.num}`,
          title: f.title,
          desc: esc(f.summary) + ' One tiny idea, then a lab you actually run.',
          link: `#/fundamental/${f.id}`,
          cta: entry && (entry.attempted || entry.attempts) ? 'Continue lab' : 'Open first lab',
          short: `Fundamental ${f.num} · ${f.title}`
        };
      }
    }
    for (const m of DATA.modules) {
      if (!lessonDone(m.id)) {
        return { eyebrow: `Class ${m.num}`, title: `Study Class ${m.num}: ${m.title}`, desc: esc(m.summary), link: `#/lesson/${m.id}`, cta: `Open Class ${m.num}`, short: `Class ${m.num} · ${m.title}` };
      }
      if (!quizPassed(m.id)) {
        const q = state.quizzes[m.id];
        const best = q ? ` Your best so far is ${q.best}%.` : '';
        return { eyebrow: `Quiz ${m.num}`, title: `Pass Quiz ${m.num}: ${m.title}`, desc: `Prove the class with ${(quizById(m.id) || { questions: [] }).questions.length} questions. Pass mark: 70%.${best}`, link: `#/quiz/${m.id}`, cta: 'Take the quiz', short: `Quiz ${m.num} · ${m.title}` };
      }
    }
    if (!state.mock.attempts.length) {
      return { eyebrow: 'Simulation', title: 'Take the 60-minute mock assessment', desc: '25 mixed questions, closed book, timer running. Aim for 70%+. Your result feeds your Readiness score and Review Queue.', link: '#/mock', cta: 'Start mock assessment', short: 'Full mock assessment' };
    }
    const ds = getDrillStats();
    if (ds.got < Math.min(10, ds.total)) {
      return { eyebrow: 'Interview drill', title: 'Practise your answers out loud', desc: `You have rated ${ds.got} of ${ds.total} questions as “Got it”. Reveal the answer plan, say your answer, then rate yourself honestly.`, link: '#/drill', cta: 'Open interview drill', short: 'Interview Drill · answer aloud' };
    }
    if ((state.notes.whyOrg || '').trim().length < 20) {
      return { eyebrow: 'Your story', title: 'Write your “Why this organisation?” and STAR stories', desc: 'Interviews are short. Fill your pitch, motivation and real stories in your own words so they sound natural.', link: '#/notes', cta: 'Open Pitch & Stories', short: 'Pitch, Why this organisation & STAR stories' };
    }
    const cs = checklistStats();
    if (cs.done < cs.total) {
      return { eyebrow: 'Logistics', title: 'Finish your interview-day checklist', desc: 'Pack your documents, plan your route, confirm your outfit and make sure you can arrive early.', link: '#/checklist', cta: 'Open checklist', short: 'Interview-day checklist' };
    }
    if (state.errors.some((e) => !e.reviewed)) {
      return { eyebrow: 'Review', title: 'Clear your Review Queue', desc: 'Go through the questions you missed and mark them reviewed. Re-test the weak spots with a quiz retake.', link: '#/review', cta: 'Open Review Queue', short: 'Clear Review Queue' };
    }
    return { eyebrow: 'Final polish', title: 'Keep recall sharp', desc: 'You have covered the core. Run “Needs review” flashcards, say your stories once, then rest before interview day.', link: '#/flashcards', cta: 'Open flashcards', short: 'Flashcards · keep warm' };
  }

  // ---------------------------------------------------------------------------
  // Errors
  // ---------------------------------------------------------------------------
  function addError(entry) {
    const key = entry.source + '||' + entry.question;
    state.errors = (state.errors || []).filter((e) => (e.source + '||' + e.question) !== key);
    state.errors.unshift(Object.assign({
      id: 'err-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      reviewed: false,
      at: Date.now()
    }, entry));
    if (state.errors.length > 150) state.errors.length = 150;
  }

  // ---------------------------------------------------------------------------
  // Toasts
  // ---------------------------------------------------------------------------
  function showToast(message, tone) {
    let wrap = document.getElementById('toast-root');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toast-root';
      wrap.className = 'toast-root';
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div');
    t.className = 'toast ' + (tone || 'ok');
    t.textContent = message;
    wrap.appendChild(t);
    setTimeout(() => { t.classList.add('is-out'); }, 2300);
    setTimeout(() => { if (t.parentNode) t.parentNode.removeChild(t); }, 2700);
  }

  // ---------------------------------------------------------------------------
  // Shell: sidebar, topbar
  // ---------------------------------------------------------------------------
  const NAV_GROUPS = [
    { label: 'Start here', items: [
      { route: 'fundamentals', label: 'Fundamentals', icon: 'compass', match: ['fundamentals', 'fundamental'], badge: 'fundamentals' }
    ] },
    { label: 'Overview', items: [
      { route: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
      { route: 'plan', label: 'Plan & Schedule', icon: 'calendar' }
    ] },
    { label: 'Train', items: [
      { route: 'classes', label: 'Classes', icon: 'book', match: ['classes', 'lesson', 'quiz'] },
      { route: 'flashcards', label: 'Flashcards', icon: 'layers' }
    ] },
    { label: 'Practice', items: [
      { route: 'mock', label: 'Mock Assessment', icon: 'clipboard' },
      { route: 'drill', label: 'Interview Drill', icon: 'message' },
      { route: 'review', label: 'Review Queue', icon: 'refresh', badge: 'errors' }
    ] },
    { label: 'Toolkit', items: [
      { route: 'notes', label: 'Pitch & Stories', icon: 'edit' },
      { route: 'checklist', label: 'Checklist', icon: 'check-square' }
    ] }
  ];

  function activeNav(item, route) {
    if (item.route === route) return true;
    return !!(item.match && item.match.includes(route));
  }

  const MODULE_LOGOS = {
    sql: { kind: 'img', src: 'assets/class-logos/sql.svg', alt: 'Microsoft SQL Server logo' },
    js: { kind: 'cluster', items: [
      { src: 'assets/class-logos/js.svg', alt: 'JavaScript logo' },
      { src: 'assets/class-logos/ts.svg', alt: 'TypeScript logo' }
    ] },
    react: { kind: 'img', src: 'assets/class-logos/react.svg', alt: 'React logo' },
    api: { kind: 'img', src: 'assets/class-logos/node.svg', alt: 'Node.js logo' },
    devops: { kind: 'img', src: 'assets/class-logos/git.svg', alt: 'Git logo' },
    support: { kind: 'img', src: 'assets/class-logos/support.svg', alt: 'IT service management emblem' },
    legacy: { kind: 'cluster', items: [
      { src: 'assets/class-logos/dotnet.svg', alt: '.NET logo' },
      { src: 'assets/class-logos/java.svg', alt: 'Java logo' }
    ] },
    security: { kind: 'img', src: 'assets/class-logos/security.svg', alt: 'Security and cloud emblem' },
    behavioral: { kind: 'img', src: 'assets/class-logos/behavioral.svg', alt: 'Interview skills emblem' }
  };

  function moduleLogoHtml(m, extraClass) {
    const cfg = MODULE_LOGOS[m.id] || MODULE_LOGOS.sql;
    const cls = `class-logo logo-${m.id} ${extraClass || ''}`.trim();
    if (cfg.kind === 'cluster') {
      const label = cfg.items.map((i) => i.alt).join(' and ');
      return `<span class="${cls} logo-cluster" role="img" aria-label="${esc(label)}">${cfg.items.map((i) => `<img src="${i.src}" alt="">`).join('')}</span>`;
    }
    return `<span class="${cls}"><img src="${cfg.src}" alt="${esc(cfg.alt)}"></span>`;
  }

  const FUND_LOGOS = {
    sql: { src: 'assets/class-logos/sql.svg', alt: 'SQL' },
    js: { src: 'assets/class-logos/js.svg', alt: 'JavaScript' },
    api: { src: 'assets/class-logos/node.svg', alt: 'Node.js API' },
    react: { src: 'assets/class-logos/react.svg', alt: 'React' }
  };
  function fundLogoHtml(kind, extraClass) {
    const cfg = FUND_LOGOS[kind] || FUND_LOGOS.sql;
    const cls = `class-logo logo-${kind} ${extraClass || ''}`.trim();
    return `<span class="${cls}"><img src="${cfg.src}" alt="${esc(cfg.alt)} logo"></span>`;
  }

  function sidebarHtml(route) {
    const r = computeReadiness();
    const openErrors = (state.errors || []).filter((e) => !e.reviewed).length;
    const groups = NAV_GROUPS.map((g) => `
      <div class="nav-group">
        <div class="nav-label">${esc(g.label)}</div>
        ${g.items.map((item) => {
          const active = activeNav(item, route);
          let badge = '';
          if (item.badge === 'errors' && openErrors) badge = `<span class="nav-count">${openErrors}</span>`;
          else if (item.badge === 'fundamentals') {
            const fundDone = (DATA.fundamentals || []).filter((f) => fundamentalPassed(f.id)).length;
            badge = `<span class="nav-tag">${fundDone}/${(DATA.fundamentals || []).length}</span>`;
          }
          return `<a class="nav-link ${active ? 'active' : ''}" href="#/${item.route}" ${active ? 'aria-current="page"' : ''}>${icon(item.icon, 17)}<span>${esc(item.label)}</span>${badge}</a>`;
        }).join('')}
      </div>`).join('');
    return `<aside class="sidebar" id="sidebar" aria-label="Main navigation">
      <div class="sidebar-head">
        <a class="brand" href="#/dashboard" aria-label="Interview Sprint dashboard">
          <span class="brand-logo-plate"><img src="assets/brand-logo.svg" alt="Interview Sprint logo"></span>
          <span class="brand-text"><strong>Interview Sprint</strong><small>Hands-on interview prep</small></span>
        </a>
        <button type="button" class="icon-btn side-close" data-action="close-nav" aria-label="Close navigation">${icon('x', 18)}</button>
      </div>
      <nav class="nav">${groups}</nav>
      <div class="side-footer">
        <div class="side-progress">
          <div class="side-progress-top"><span>Readiness</span><strong>${r.total}%</strong></div>
          <div class="bar-track side-bar"><span class="bar-fill" style="width:${r.total}%"></span></div>
          <p>${esc(r.label)} · progress saves as you go</p>
        </div>
        <a class="nav-link side-settings ${route === 'settings' ? 'active' : ''}" href="#/settings">${icon('settings', 16)}<span>Progress &amp; data</span></a>
      </div>
    </aside>`;
  }

  function topbarHtml(label) {
    return `<header class="topbar">
      <div class="topbar-left">
        <button type="button" class="icon-btn menu-btn" data-action="open-nav" aria-label="Open navigation">${icon('menu', 20)}</button>
        <div class="crumb">
          <span class="topbar-logo" aria-hidden="true"><img src="assets/brand-logo.svg" alt=""></span>
          <span class="crumb-root">Interview Sprint</span><span class="crumb-sep">/</span><span class="crumb-current">${esc(label)}</span>
        </div>
      </div>
      <div class="topbar-right">
        <div class="top-chip">${icon('target', 14)}<span>Self-paced prep</span></div>
        <button type="button" class="icon-btn" data-action="toggle-theme" aria-label="Toggle light or dark theme" title="Toggle light / dark">${icon(state.theme === 'dark' ? 'sun' : 'moon', 18)}</button>
      </div>
    </header>`;
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === 'dark' ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#0f1714' : '#0d3d32');
  }
  function refreshSidebar() {
    const el = document.getElementById('sidebar');
    if (el) el.outerHTML = sidebarHtml(parseHash().route);
  }
  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    $$('[data-action="toggle-theme"]').forEach((b) => { b.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', 18); });
  }

  // ---------------------------------------------------------------------------
  // Page: Dashboard
  // ---------------------------------------------------------------------------
  function countdownHtml() {
    return `<div class="hero-when">${icon('target', 14)}<span>Fundamentals → assessment classes → mock → interview drill</span></div>`;
  }

  function startCountdown() { /* static edition: no fixed interview date */ }

  function taskItemHtml(task, opts) {
    opts = opts || {};
    const done = taskDone(task.id);
    const link = task.link ? `<a class="task-link" href="${task.link}">Open ${icon('arrow-right', 12)}</a>` : '';
    return `<div class="task ${done ? 'done' : ''}">
      <input type="checkbox" class="task-check" id="task-${esc(task.id)}" data-task-id="${esc(task.id)}" ${done ? 'checked' : ''}>
      <div class="task-body">
        <div class="task-top">
          <label class="task-title" for="task-${esc(task.id)}">${esc(task.title)}</label>
          ${link}
        </div>
        ${task.meta ? `<div class="task-meta">${esc(task.meta)}</div>` : ''}
      </div>
    </div>`;
  }

  function moduleRowHtml(m) {
    const st = moduleStatus(m);
    return `<a class="module-row ${st.key === 'mastered' ? 'is-done' : ''}" href="#/lesson/${m.id}">
      ${moduleLogoHtml(m, 'logo-sm')}
      <span class="mod-name">${esc(m.title)}<small>${esc(m.kicker.split('·')[0].trim())} · ${m.minutes} min</small></span>
      <span class="badge ${st.badge}">${esc(st.label)}</span>
    </a>`;
  }

  function readinessRowsHtml(r) {
    const rows = [
      { label: 'Fundamentals labs', detail: `${r.fundamentals.done}/${r.fundamentals.total} passed`, pctv: r.fundamentals.pct, weight: '20%' },
      { label: 'Classes completed', detail: `${r.lessonsDone}/${r.lessonCount}`, pctv: r.lessonPct, weight: '20%' },
      { label: 'Quiz average', detail: `${r.quizAvg}% avg · ${r.quizzesPassed} passed`, pctv: r.quizPct, weight: '25%' },
      { label: 'Mock assessment', detail: r.mockBest == null ? 'Not attempted yet' : `Best ${r.mockBest}%`, pctv: r.mockPct, weight: '15%' },
      { label: 'Interview drill', detail: `${r.drill.got} got it · ${r.drill.hard} hard · ${r.drill.total} total`, pctv: r.drillPct, weight: '10%' },
      { label: 'Logistics & checklist', detail: `${r.checkDone}/${r.checkTotal} packed`, pctv: r.checkPct, weight: '10%' }
    ];
    return rows.map((row) => `
      <div class="bar-row">
        <div class="bar-head"><span>${esc(row.label)} <em>${row.weight}</em></span><span>${esc(row.detail)}</span></div>
        <div class="bar-track"><span class="bar-fill" style="width:${Math.max(0, Math.min(100, row.pctv)).toFixed(1)}%"></span></div>
      </div>`).join('');
  }

  function pageDashboard() {
    const r = computeReadiness();
    const next = getNextAction();
    const day = focusDay();
    const dayTasks = day.tasks;
    const dayDone = dayTasks.filter((t) => taskDone(t.id)).length;
    const openErrors = (state.errors || []).filter((e) => !e.reviewed).length;
    const allDone = dayDone === dayTasks.length;

    const stats = `
      <div class="stats-grid">
        <div class="card stat">
          <div class="stat-icon">${icon('compass', 18)}</div>
          <div class="stat-value">${r.fundamentals.done}<small>/ ${r.fundamentals.total}</small></div>
          <div class="stat-label">Fundamentals labs</div>
          <div class="stat-foot">${r.fundamentals.pct}% of the basics · run in browser</div>
        </div>
        <div class="card stat">
          <div class="stat-icon">${icon('book', 18)}</div>
          <div class="stat-value">${r.lessonsDone}<small>/ ${r.lessonCount}</small></div>
          <div class="stat-label">Classes completed</div>
          <div class="stat-foot">${r.lessonPct}% of the assessment classes</div>
        </div>
        <div class="card stat">
          <div class="stat-icon">${icon('target', 18)}</div>
          <div class="stat-value">${r.quizAvg}<small>%</small></div>
          <div class="stat-label">Quiz average</div>
          <div class="stat-foot">${r.quizzesPassed} of ${r.lessonCount} passed · 70% bar</div>
        </div>
        <div class="card stat">
          <div class="stat-icon">${icon('clipboard', 18)}</div>
          <div class="stat-value">${r.mockBest == null ? '—' : `${r.mockBest}<small>%</small>`}</div>
          <div class="stat-label">Best mock score</div>
          <div class="stat-foot">${r.mockBest == null ? 'Not attempted yet' : (r.mockBest >= PASS ? 'Above the pass mark' : 'Below 70% — review & retake')}</div>
        </div>
        <div class="card stat">
          <div class="stat-icon">${icon('message', 18)}</div>
          <div class="stat-value">${r.drill.got}<small>/ ${r.drill.total}</small></div>
          <div class="stat-label">Answers comfortable</div>
          <div class="stat-foot">${r.drill.answered ? `${r.drill.answered} practised` : 'Start with the Interview Drill'}</div>
        </div>
      </div>`;

    const hero = `
      <section class="hero">
        <div class="hero-content">
          <div class="hero-badge">${icon('target', 14)} Full-Stack Developer / Application Support</div>
          <h1>Your next technical interview,<br><em>structured.</em></h1>
          <p class="hero-sub">8 short hands-on Fundamentals labs, nine assessment-style classes, quizzes, a full mock assessment and an interview drill — built around the skills a full-stack developer and support analyst is tested on. Start with the basics, apply them in the classes, then walk in calm.</p>
          <div class="hero-meta">
            <span>${icon('target', 14)} Full-Stack Developer / Application Support</span>
            <span>${icon('book', 14)} Fundamentals → Classes → Mock</span>
            <span>${icon('play', 14)} Hands-on SQL + JavaScript labs</span>
          </div>
          ${countdownHtml()}
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg" href="${next.link}">${esc(next.cta)} ${icon('arrow-right', 16)}</a>
            <a class="btn btn-ghost btn-lg" href="#/plan">Open study plan</a>
          </div>
          <div class="hero-next-text">Up next: <strong>${esc(next.short)}</strong></div>
        </div>
        <div class="hero-side">
          <div class="readiness-card">
            ${ringSvg(r.total, { size: 148, stroke: 10, id: 'ringGrad', label: 'READY' })}
            <h3>${esc(r.label)}</h3>
            <p>${readinessMessage(r.total)}</p>
          </div>
          <div class="hero-side-note">${icon('check', 14)} Learn → practise → simulate</div>
        </div>
      </section>`;

    const focusCard = `
      <div class="card focus-card">
        <div class="card-head">
          <div>
            <div class="eyebrow">${esc(day.label)} · ${esc(day.dateLabel)}</div>
            <h2 class="card-title">Today's focus</h2>
          </div>
          <span class="badge ${allDone ? 'badge-ok' : 'badge-info'}" id="today-focus-count">${dayDone}/${dayTasks.length} done</span>
        </div>
        <p class="card-sub">${esc(day.note)}</p>
        <div class="task-list">
          ${dayTasks.map((t) => taskItemHtml(t)).join('')}
        </div>
        ${getFocusDayId() === 'pre' ? `<div class="inline-note">${icon('spark', 15)} New here? Start with <a href="#/fundamental/sql-select">Fundamental 1 · Tables, rows &amp; SELECT</a> — 6 minutes, runs in the browser.</div>` : ''}

      </div>`;

    const sideCards = `
      <div class="stack">
        <div class="card next-card">
          <div class="next-card-top"><span class="eyebrow">Next best action</span><span class="next-step-pill">${esc(next.eyebrow)}</span></div>
          <h2 class="next-title">${esc(next.title)}</h2>
          <p class="next-desc">${next.desc}</p>
          <a class="btn btn-primary btn-block" href="${next.link}">${esc(next.cta)} ${icon('arrow-right', 16)}</a>
        </div>
        <a class="card review-mini" href="#/review">
          <span class="review-mini-icon">${openErrors ? icon('alert', 18) : icon('check', 18)}</span>
          <span class="review-mini-body">
            <strong>${openErrors ? `${openErrors} missed question${openErrors === 1 ? '' : 's'} to review` : 'Review Queue is clear'}</strong>
            <small>${openErrors ? 'Fix the gap before it appears in the assessment.' : 'Your missed questions will collect here automatically.'}</small>
          </span>
          ${icon('arrow-right', 16)}
        </a>
      </div>`;

    const modulesCard = `
      <div class="card">
        <div class="card-head">
          <div><div class="eyebrow">Curriculum</div><h2 class="card-title">Class status</h2></div>
          <a class="text-link" href="#/classes">All classes ${icon('arrow-right', 13)}</a>
        </div>
        <div class="module-list">${DATA.modules.map(moduleRowHtml).join('')}</div>
      </div>`;

    const readinessCard = `
      <div class="card">
        <div class="card-head">
          <div><div class="eyebrow">Readiness</div><h2 class="card-title">How the score is built</h2></div>
          <span class="badge badge-ok">${r.total}%</span>
        </div>
        <p class="card-sub">Fundamentals 20% · classes 20% · quiz average 25% · mock best 15% · interview drill 10% · checklist 10%.</p>
        <div class="readiness-list">${readinessRowsHtml(r)}</div>
      </div>`;

    const html = `
      <div class="page-head">
        <div>
          <div class="eyebrow">${icon('spark', 14)} Interview preparation</div>
          <h1 class="page-title">Good to have you.</h1>
          <p class="page-sub">Start with the Fundamentals labs, apply them in the nine assessment-style classes, pass the quizzes, run the mock, and rehearse your stories out loud.</p>
        </div>
        <div class="head-actions"><a class="btn btn-secondary" href="#/checklist">${icon('check-square', 16)} Checklist</a></div>
      </div>
      ${hero}
      ${stats}
      <div class="dash-grid">
        ${focusCard}
        ${sideCards}
      </div>
      <div class="dash-grid">
        ${modulesCard}
        ${readinessCard}
      </div>`;

    return {
      label: 'Dashboard', docTitle: 'Dashboard', html,
      init: () => {
        startCountdown();
        const main = document.getElementById('main-content');
        if (!main) return;
        main.addEventListener('change', (e) => {
          const cb = e.target.closest('.task-check[data-task-id]');
          if (!cb) return;
          state.tasks[cb.dataset.taskId] = cb.checked;
          saveState();
          rerenderPreserveScroll();
        });
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Page: Plan & Schedule
  // ---------------------------------------------------------------------------
  function pagePlan() {
    const validIds = DATA.days.map((d) => d.id);
    if (!planDay || !validIds.includes(planDay)) planDay = getFocusDayId();
    const day = getDay(planDay) || DATA.days[0];
    const done = day.tasks.filter((t) => taskDone(t.id)).length;
    const total = day.tasks.length;
    const p = pct(done, total);

    const tabs = DATA.days.map((d) => {
      const dn = d.tasks.filter((t) => taskDone(t.id)).length;
      const dp = pct(dn, d.tasks.length);
      return `<button type="button" class="day-tab ${d.id === day.id ? 'active' : ''}" data-plan-day="${d.id}" role="tab" aria-selected="${d.id === day.id}">
        <span class="day-tab-label">${esc(d.label)}</span>
        <span class="day-tab-date">${esc(d.dateLabel)}</span>
        <span class="day-tab-bar"><i style="width:${dp}%"></i></span>
      </button>`;
    }).join('');

    const html = `
      <div class="page-head">
        <div>
          <div class="eyebrow">${icon('calendar', 14)} Two-day sprint</div>
          <h1 class="page-title">The plan, <em>hour by hour.</em></h1>
          <p class="page-sub">A flexible two-day sprint with a light review day and an interview-day checklist. Miss a block? Shift it — keep the order.</p>
        </div>
        <div class="head-actions"><a class="btn btn-secondary" href="#/dashboard">${icon('dashboard', 16)} Dashboard</a></div>
      </div>
      <div class="day-tabs" role="tablist" aria-label="Training days">${tabs}</div>
      <div class="card plan-card">
        <div class="plan-head">
          <div>
            <div class="eyebrow">${esc(day.range)}</div>
            <h2 class="card-title">${esc(day.label)} · ${esc(day.dateLabel)}</h2>
            <p class="card-sub">${esc(day.note)}</p>
          </div>
          <div class="plan-count"><strong id="plan-done">${done}</strong><span>/ ${total} done</span></div>
        </div>
        <div class="bar-track plan-track"><span class="bar-fill" id="plan-bar" style="width:${p}%"></span></div>
        <div class="task-list plan-list">${day.tasks.map((t) => taskItemHtml(t)).join('')}</div>
      </div>
      <div class="plan-footnote">
        ${icon('spark', 16)}
        <p><strong>Class tasks auto-tick</strong> when you mark the lesson complete and pass its quiz (70%+). <strong>Quiz below 70%?</strong> Read the explanations, revisit the class and retake — the quiz is there to find gaps, not to judge you.</p>
      </div>`;

    return {
      label: 'Plan & Schedule', docTitle: 'Plan & Schedule', html,
      init: () => {
        const main = document.getElementById('main-content');
        if (!main) return;
        main.addEventListener('click', (e) => {
          const tab = e.target.closest('[data-plan-day]');
          if (!tab) return;
          planDay = tab.dataset.planDay;
          render();
        });
        main.addEventListener('change', (e) => {
          const cb = e.target.closest('.task-check[data-task-id]');
          if (!cb) return;
          state.tasks[cb.dataset.taskId] = cb.checked;
          saveState();
          rerenderPreserveScroll();
        });
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Page: Classes
  // ---------------------------------------------------------------------------
  function pageClasses() {
    const next = getNextAction();
    const r = computeReadiness();
    const cards = DATA.modules.map((m) => {
      const st = moduleStatus(m);
      const q = state.quizzes[m.id];
      let scoreText = 'Not attempted';
      if (q && q.attempts) scoreText = `Quiz best: ${q.best}%${q.passed ? '' : ' · retry'}`;
      return `<a class="class-card ${st.key === 'mastered' ? 'is-mastered' : ''}" href="#/lesson/${m.id}">
        <div class="class-top">
          ${moduleLogoHtml(m)}
          <div class="class-top-right">
            <span class="badge ${st.badge}">${esc(st.label)}</span>
            <span class="class-index">Class ${pad(m.num)}</span>
          </div>
        </div>
        <div class="class-kicker">${esc(m.kicker)}</div>
        <h3 class="class-title">${esc(m.title)}</h3>
        <p class="class-summary">${esc(m.summary)}</p>
        <div class="class-foot">
          <span>${icon('clock', 14)} ${m.minutes} min</span>
          <span>${esc(scoreText)}</span>
          <span class="class-go">Open ${icon('arrow-right', 14)}</span>
        </div>
      </a>`;
    }).join('');

    const html = `
      <div class="page-head">
        <div>
          <div class="eyebrow">${icon('book', 14)} Training · ${DATA.modules.length} classes</div>
          <h1 class="page-title">Nine classes, <em>one sequence.</em></h1>
          <p class="page-sub">Each class takes 45–65 minutes including its quiz. Pass mark: 70%. Work down the list — every class maps to something in the JD or your resume.</p>
        </div>
        <div class="head-actions">
          <a class="btn btn-secondary" href="#/plan">View schedule</a>
          <a class="btn btn-primary" href="${next.link}">${esc(next.cta)} ${icon('arrow-right', 16)}</a>
        </div>
      </div>
      <div class="roadmap-strip">
        <span class="roadmap-icon">${icon('compass', 18)}</span>
        <p><strong>First time here?</strong> Complete the <a href="#/fundamentals">8 Fundamentals labs</a> first — they teach the SQL and JavaScript pieces these assessment-style classes assume. Each lab takes 5–8 minutes.</p>
        <a class="btn btn-secondary btn-sm" href="#/fundamentals">Open Fundamentals ${icon('arrow-right', 14)}</a>
      </div>
      <div class="classes-summary card">
        <div class="classes-summary-item"><strong>${r.lessonsDone}/${r.lessonCount}</strong><span>classes completed</span></div>
        <div class="classes-summary-item"><strong>${r.quizzesPassed}/${r.lessonCount}</strong><span>quizzes passed</span></div>
        <div class="classes-summary-item"><strong>${r.quizAvg}%</strong><span>quiz average</span></div>
        <div class="classes-summary-item classes-summary-note">${icon('spark', 16)} <span>Every quiz pass auto-ticks the matching plan task.</span></div>
      </div>
      <div class="classes-grid">${cards}</div>`;

    return { label: 'Classes', docTitle: 'Classes', html };
  }

  // ---------------------------------------------------------------------------
  // Pages: Fundamentals (runnable basics)
  // ---------------------------------------------------------------------------
  function schemaRefHtml(f) {
    const schema = DATA.fundamentalSchema || [];
    const tables = schema.map((t) => `<div class="schema-table">
      <div class="schema-table-name">${esc(t.name)}</div>
      <div class="table-wrap"><table>
        <thead><tr>${t.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${t.rows.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>
    </div>`).join('');
    const names = schema.map((t) => t.name).join(', ');
    return `<details class="schema-box" ${f.lab.schemaOpen ? 'open' : ''}>
      <summary>${icon('clipboard', 14)}<span>Mini database</span><span class="schema-meta">${esc(names)} · tap to ${f.lab.schemaOpen ? 'hide' : 'show'}</span></summary>
      <div class="schema-body">${tables}</div>
    </details>`;
  }

  function helperRefHtml(f) {
    if (!f.lab.prelude) return '';
    return `<details class="schema-box">
      <summary>${icon('clipboard', 14)}<span>Provided helper</span><span class="schema-meta">fakeGetMember(id)</span></summary>
      <div class="schema-body"><pre class="quiz-code"><code>${esc(f.lab.prelude.trim())}</code></pre></div>
    </details>`;
  }

  function fundCardHtml(f) {
    const st = fundamentalStatus(f.id);
    return `<a class="fund-card ${st.key === 'passed' ? 'is-passed' : ''}" href="#/fundamental/${f.id}">
      <div class="fund-card-top">
        ${fundLogoHtml(f.logo)}
        <span class="badge ${st.badge}">${esc(st.label)}</span>
      </div>
      <div class="fund-card-kicker">${esc(f.kicker)}</div>
      <h3 class="fund-card-title">${esc(f.title)}</h3>
      <p class="fund-card-summary">${esc(f.summary)}</p>
      <div class="fund-card-foot">
        <span>${icon('clock', 14)} ${f.minutes} min</span>
        <span class="fund-lab-tag">${icon('play', 12)} ${f.kind === 'sql' ? 'SQL lab' : 'JS lab'}</span>
        <span class="class-go">Open ${icon('arrow-right', 14)}</span>
      </div>
    </a>`;
  }

  function pageFundamentals() {
    const list = DATA.fundamentals || [];
    const done = list.filter((f) => fundamentalPassed(f.id)).length;
    const total = list.length;
    const p = pct(done, total);
    const tracks = (DATA.fundamentalTracks || []).map((track, ti) => {
      const items = list.filter((f) => f.track === track.id);
      if (!items.length) return '';
      return `<section class="fund-track">
        <div class="fund-track-head">
          <span class="fund-track-num">${pad(ti + 1)}</span>
          <div><h2 class="fund-track-title">${esc(track.title)}</h2><p class="fund-track-sub">${esc(track.blurb)}</p></div>
          <span class="fund-track-meta">${esc(track.subtitle)}</span>
        </div>
        <div class="fund-grid">${items.map(fundCardHtml).join('')}</div>
      </section>`;
    }).join('');

    const html = `
      <div class="page-head">
        <div>
          <div class="eyebrow">${icon('compass', 14)} Start here · ${total} runnable basics</div>
          <h1 class="page-title">Fundamentals first, <em>then the real thing.</em></h1>
          <p class="page-sub">Short 5–8 minute basics for people who want to <strong>do</strong> it, not memorise it. Each one has one plain-English idea and a lab that actually runs in your browser — real SQL against a mini database, real JavaScript in an isolated Web Worker. Finish these, then the 9 assessment-style classes make a lot more sense.</p>
        </div>
        <div class="head-actions"><a class="btn btn-secondary" href="#/classes">View the 9 classes ${icon('arrow-right', 15)}</a></div>
      </div>

      <div class="fund-intro card">
        <div class="fund-intro-copy">
          <div class="eyebrow">How this works</div>
          <h2 class="fund-intro-title">Tiny idea → type it → see it work.</h2>
          <p class="card-sub">No walls of theory. Read the piece, look at the mini database (for SQL), write the answer in the editor, then press <strong>Run &amp; check</strong>. If it's wrong, compare your result with the expected one. Still stuck? Open the hint; peek at the answer only as a last resort, then hide it and run once from memory.</p>
          <div class="fund-steps">
            <span>1 · Read one idea</span><span>2 · Write a little code</span><span>3 · Run &amp; check</span><span>4 · Apply it in a class</span>
          </div>
        </div>
        <div class="fund-intro-progress">
          ${ringSvg(p, { size: 104, stroke: 9, id: 'fundGrad', label: 'LABS', colors: ['#0f5c4b', '#62bfa0'], track: 'var(--line)' })}
          <div class="fund-intro-progress-copy">
            <strong>${done} of ${total} labs passed</strong>
            <span>${done === total ? 'All basics done — your next action moves to Class 1.' : 'Start with lab 1. You can do this in ~50 minutes total.'}</span>
          </div>
        </div>
      </div>

      ${tracks}

      <div class="fund-footnote">
        ${icon('spark', 16)}
        <p><strong>Why this order?</strong> The 9 classes and the mock assessment assume these small pieces. Each Fundamentals lab maps to a class where you use it in assessment-style questions. You can open any class early, but doing the labs first makes them click faster.</p>
      </div>`;

    return { label: 'Fundamentals', docTitle: 'Fundamentals', html };
  }

  function pageFundamental(param) {
    const f = fundamentalById(param);
    if (!f) return notFoundPage('Fundamental lab not found');
    const st = fundamentalStatus(f.id);
    const applyM = moduleById(f.applyModule);
    const applyLabel = applyM ? `Class ${applyM.num} · ${applyM.title}` : 'the classes';
    const sections = f.sections.map((s) => `<section class="lesson-section"><h2>${esc(s.h)}</h2>${s.html}</section>`).join('');
    const kindLabel = f.kind === 'sql' ? 'SQL · SQLite' : 'JavaScript';

    const html = `
      <div class="lesson-page fund-page">
        <a class="back-link" href="#/fundamentals">${icon('arrow-left', 15)} All fundamentals</a>
        <div class="lesson-head card">
          <div class="lesson-head-row">
            ${fundLogoHtml(f.logo, 'logo-lg')}
            <div class="lesson-head-copy">
              <div class="lesson-head-top">
                <div class="eyebrow">${icon('compass', 14)} Fundamental ${f.num} · ${esc(f.kicker)}</div>
                <span class="badge ${st.badge}" data-f-status>${esc(st.label)}</span>
              </div>
              <h1 class="page-title">${esc(f.title)}</h1>
              <p class="page-sub">${esc(f.summary)}</p>
              <div class="meta-row">
                <span>${icon('clock', 14)} ${f.minutes} min</span>
                <span>${icon('play', 14)} ${f.kind === 'sql' ? 'Real SQL · resets each run' : 'JavaScript · runs in a Web Worker'}</span>
                <span>${icon('book', 14)} Apply in ${esc(applyLabel)}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="fund-layout">
          <div class="fund-main">
            <article class="card lesson-body prose fund-explain">
              ${sections}
              <div class="teachback fund-teachback">
                <div class="teachback-icon">${icon('message', 20)}</div>
                <div><h3>Say it in one sentence</h3><p>Before you run the lab, say out loud what the code needs to do and why. Clear words → clear code.</p></div>
              </div>
            </article>
          </div>

          <aside class="fund-lab-col">
            <div class="card lab-card">
              <div class="lab-head">
                <div><div class="eyebrow">${icon('play', 13)} Hands-on lab</div><h2 class="card-title">${esc(f.lab.title)}</h2></div>
                <span class="badge badge-neutral">${esc(kindLabel)}</span>
              </div>
              <div class="lab-task">${f.lab.prompt}</div>
              ${f.kind === 'sql' ? schemaRefHtml(f) : ''}
              ${f.kind === 'js' ? helperRefHtml(f) : ''}
              <textarea id="lab-code" class="code-editor" rows="9" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Your ${f.kind === 'sql' ? 'SQL' : 'JavaScript'} code"></textarea>
              <div class="lab-buttons">
                <button type="button" class="btn btn-primary" id="lab-run">${icon('play', 15)} Run &amp; check</button>
                <button type="button" class="btn btn-secondary btn-sm" id="lab-hint-btn">${icon('spark', 14)} Hint</button>
                <button type="button" class="btn btn-ghost btn-sm" id="lab-solution-btn">Show answer</button>
                <button type="button" class="btn btn-ghost btn-sm" id="lab-reset-btn">Reset</button>
              </div>
              <div class="lab-hint" id="lab-hint" hidden>${icon('spark', 15)}<div><strong>Hint:</strong> ${f.lab.hint}</div></div>
              <div class="lab-solution" id="lab-solution" hidden>
                <div class="eyebrow">One correct answer</div>
                <pre class="quiz-code"><code>${esc(f.lab.solution)}</code></pre>
                <p class="side-hint">Many answers can be right. Use this only to unblock yourself, then hide it and run the lab once from memory.</p>
              </div>
              <div id="lab-feedback" class="lab-feedback" aria-live="polite"></div>
              <p class="lab-footnote">${f.kind === 'sql'
                ? 'Runs a real SQLite database in your browser and resets it before every check. Standard SQL is used here; SQL Server (T-SQL) specifics are covered in Class 1.'
                : 'Runs in a dedicated Web Worker with a 3-second timeout. Ctrl/⌘ + Enter also runs the code. Nothing leaves this page.'}</p>
            </div>
            <div class="card fund-apply">
              <div>
                <div class="eyebrow">Apply it</div>
                <h3>${esc(applyLabel)}</h3>
                <p>See the assessment-style version of this idea and test it in the quiz.</p>
              </div>
              <a class="btn btn-secondary btn-sm" href="#/lesson/${f.applyModule}">Open class ${icon('arrow-right', 14)}</a>
            </div>
          </aside>
        </div>
      </div>`;

    return {
      label: `Fundamental ${f.num}`, docTitle: `Fundamental ${f.num} · ${f.title}`, html,
      init: () => initFundamental(f)
    };
  }

  // ---------------------------------------------------------------------------
  // Fundamentals lab engines: SQL.js (WASM) + sandboxed JS worker
  // ---------------------------------------------------------------------------
  function normSqlCell(v) {
    if (v === null || v === undefined) return null;
    if (typeof v === 'number') return Number(v);
    return String(v);
  }
  function sqlRowsEqual(actual, expected) {
    if (!Array.isArray(actual) || !Array.isArray(expected)) return false;
    if (actual.length !== expected.length) return false;
    for (let i = 0; i < actual.length; i++) {
      if (!Array.isArray(actual[i]) || !Array.isArray(expected[i])) return false;
      if (actual[i].length !== expected[i].length) return false;
      for (let j = 0; j < actual[i].length; j++) {
        if (normSqlCell(actual[i][j]) !== normSqlCell(expected[i][j])) return false;
      }
    }
    return true;
  }
  function ensureSqlEngine() {
    if (sqlEnginePromise) return sqlEnginePromise;
    if (typeof window.initSqlJs !== 'function') {
      return Promise.reject(new Error('SQL engine script is missing. Restart the local server (npm start) and hard-refresh the page.'));
    }
    sqlEnginePromise = window.initSqlJs({ locateFile: (file) => 'assets/vendor/' + file }).catch((err) => {
      sqlEnginePromise = null;
      throw new Error('Could not load the SQL engine. If you opened index.html directly, run npm start and use http://localhost:4173 instead. (' + (err && err.message ? err.message : err) + ')');
    });
    return sqlEnginePromise;
  }

  async function runSqlAttempt(lab, code) {
    function base() {
      return {
        mode: lab.afterSql ? 'after' : 'query',
        actual: null,
        expected: { columns: lab.expectedColumns || [], rows: lab.expectedRows || [] },
        tests: null, error: null, logs: []
      };
    }
    try {
      if (location.protocol === 'file:') {
        return Object.assign(base(), { ok: false, error: 'SQL labs need the local server. Run "npm start" in the project folder, then open http://localhost:4173.' });
      }
      const SQL = await ensureSqlEngine();
      const db = new SQL.Database();
      try {
        db.exec(DATA.fundamentalSeed);
        let rs = null;
        if (lab.afterSql) {
          db.exec(code);
          const after = db.exec(lab.afterSql);
          rs = after[0] || { columns: [], values: [] };
        } else {
          if (!/^\s*(select|with)\b/i.test(code)) {
            return Object.assign(base(), { ok: false, error: 'This lab expects a SELECT query (or one starting with WITH).' });
          }
          const res = db.exec(code);
          if (!res.length) {
            return Object.assign(base(), { ok: false, error: 'Your statement ran, but it did not return any rows. This lab expects a SELECT query.' });
          }
          rs = res[res.length - 1];
        }
        const actual = { columns: rs.columns || [], rows: rs.values || [] };
        const out = base();
        out.actual = actual;
        out.ok = sqlRowsEqual(actual.rows, lab.expectedRows);
        return out;
      } finally {
        try { db.close(); } catch (e) { /* ignore */ }
      }
    } catch (err) {
      return Object.assign(base(), { ok: false, error: (err && err.message) ? err.message : String(err) });
    }
  }

  function getJsWorkerUrl() {
    if (jsWorkerUrl) return jsWorkerUrl;
    const src = [
      "self.onmessage = async function (event) {",
      "  var data = event.data || {};",
      "  var logs = [];",
      "  var fakeConsole = {};",
      "  ['log', 'info', 'warn', 'error'].forEach(function (level) {",
      "    fakeConsole[level] = function () {",
      "      var args = Array.prototype.slice.call(arguments);",
      "      logs.push(level + ': ' + args.map(function (a) { try { return typeof a === 'string' ? a : JSON.stringify(a); } catch (e) { return String(a); } }).join(' '));",
      "    };",
      "  });",
      "  try {",
      "    var AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;",
      "    var lines = (data.tests || []).map(function (t) { return '__out.push(await (' + t.expr + '));'; });",
      "    var body = (data.userCode || '') + '\\n; const __out = [];\\n' + lines.join('\\n') + '\\nreturn __out;';",
      "    var fn = new AsyncFunction('console', body);",
      "    var out = await fn(fakeConsole);",
      "    self.postMessage({ ok: true, results: out, logs: logs });",
      "  } catch (err) {",
      "    self.postMessage({ ok: false, error: (err && err.message) ? err.message : String(err), logs: logs });",
      "  }",
      "};"
    ].join('\n');
    jsWorkerUrl = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    return jsWorkerUrl;
  }

  function jsValuesEqual(a, b) {
    try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return false; }
  }

  function runJsAttempt(lab, code) {
    return new Promise((resolve) => {
      let worker = null;
      let finished = false;
      let timer = null;
      const finish = (res) => {
        if (finished) return;
        finished = true;
        if (timer) clearTimeout(timer);
        try { if (worker) worker.terminate(); } catch (e) { /* ignore */ }
        resolve(res);
      };
      try {
        timer = setTimeout(() => {
          finish({ ok: false, error: 'Your code took longer than 3 seconds. Check for an infinite loop.', tests: null, logs: [] });
        }, 3000);
        worker = new Worker(getJsWorkerUrl());
        worker.onmessage = (event) => {
          const d = event.data || {};
          const rawResults = Array.isArray(d.results) ? d.results : [];
          const tests = (lab.tests || []).map((t, i) => ({
            label: t.label || t.expr,
            expected: t.expect,
            actual: rawResults[i],
            pass: !!d.ok && jsValuesEqual(rawResults[i], t.expect)
          }));
          finish({ ok: !!d.ok && tests.every((t) => t.pass), error: d.ok ? null : (d.error || 'Your code threw an error.'), tests, logs: d.logs || [] });
        };
        worker.onerror = (err) => {
          finish({ ok: false, error: 'Code runner error: ' + ((err && err.message) || 'could not start the worker'), tests: null, logs: [] });
        };
        const payloadCode = (lab.prelude || '') + '\n' + code;
        worker.postMessage({ userCode: payloadCode, tests: (lab.tests || []).map((t) => ({ expr: t.expr })) });
      } catch (err) {
        finish({ ok: false, error: 'Could not start the code runner: ' + ((err && err.message) ? err.message : String(err)), tests: null, logs: [] });
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Fundamentals feedback UI
  // ---------------------------------------------------------------------------
  function fmtJsVal(v) {
    if (typeof v === 'undefined') return 'undefined';
    if (typeof v === 'string') return JSON.stringify(v);
    try {
      const j = JSON.stringify(v);
      return j === undefined ? String(v) : j;
    } catch (e) { return String(v); }
  }

  function resultTableHtml(columns, rows) {
    const cols = columns || [];
    const data = rows || [];
    if (!cols.length) return '<p class="side-hint">No result columns.</p>';
    const head = cols.map((c) => `<th>${esc(c)}</th>`).join('');
    const body = data.length
      ? data.map((r) => `<tr>${r.map((v) => `<td>${v === null || v === undefined ? '<span class="null">NULL</span>' : esc(v)}</td>`).join('')}</tr>`).join('')
      : `<tr><td colspan="${cols.length}" class="empty-cell">No rows</td></tr>`;
    return `<div class="table-wrap result-table"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }

  function jsTestsHtml(tests) {
    if (!tests || !tests.length) return '';
    return `<div class="test-list">${tests.map((t) => `<div class="test-row ${t.pass ? 'is-pass' : 'is-fail'}">
      <span class="test-mark">${t.pass ? icon('check', 13) : icon('x', 13)}</span>
      <span class="test-expr"><code>${esc(t.label)}</code></span>
      <span class="test-vals">${t.pass
        ? `<span class="test-label">returned</span>${esc(fmtJsVal(t.actual))}`
        : `<span class="test-label">expected</span>${esc(fmtJsVal(t.expected))} &nbsp; <span class="test-label">got</span>${esc(fmtJsVal(t.actual))}`}</span>
    </div>`).join('')}</div>`;
  }

  function nextFundAfter(id) {
    const idx = (DATA.fundamentals || []).findIndex((x) => x.id === id);
    return idx >= 0 ? (DATA.fundamentals[idx + 1] || null) : null;
  }

  function fundNextLinksHtml(f) {
    const next = nextFundAfter(f.id);
    const m = moduleById(f.applyModule);
    const primary = next
      ? `<a class="btn btn-primary btn-sm" href="#/fundamental/${next.id}">Next lab: ${esc(next.title)} ${icon('arrow-right', 14)}</a>`
      : `<a class="btn btn-primary btn-sm" href="#/classes">Go to assessment classes ${icon('arrow-right', 14)}</a>`;
    return `${primary}<a class="btn btn-secondary btn-sm" href="#/lesson/${f.applyModule}">Apply in Class ${m ? m.num : ''}</a>`;
  }

  function priorPassedHtml(f) {
    return `<div class="lab-result is-pass">
      <div class="lab-result-head">${icon('check', 16)} Already passed</div>
      <p>You completed this lab earlier. Change the code and run it again to practise, or move on to the next one.</p>
      <div class="lab-result-actions">${fundNextLinksHtml(f)}</div>
    </div>`;
  }

  function renderLabFeedback(f, res) {
    if (res.ok) {
      let detail = '';
      if (f.kind === 'sql') {
        detail = `<p>${f.lab.afterSql ? 'After your statement, the database reports exactly what we expected:' : 'Your query returned exactly the expected result:'}</p>${resultTableHtml(res.actual.columns, res.actual.rows)}`;
      } else {
        detail = `<p>All ${res.tests.length} test${res.tests.length === 1 ? '' : 's'} passed.</p>${jsTestsHtml(res.tests)}`;
      }
      const logs = res.logs && res.logs.length ? `<details class="console-log"><summary>console output (${res.logs.length})</summary><pre>${esc(res.logs.join('\n'))}</pre></details>` : '';
      return `<div class="lab-result is-pass">
        <div class="lab-result-head">${icon('check', 16)} Passed — ${esc(f.lab.title)}</div>
        ${detail}${logs}
        <p class="side-hint">This is the same skill the assessment checks — just smaller. Now see it inside ${esc(moduleById(f.applyModule) ? 'Class ' + moduleById(f.applyModule).num : 'the classes')}.</p>
        <div class="lab-result-actions">${fundNextLinksHtml(f)}</div>
      </div>`;
    }
    let body = `<div class="lab-result is-fail"><div class="lab-result-head">${icon('x', 16)} Not yet — check this</div>`;
    if (res.error) body += `<div class="lab-error">${esc(res.error)}</div>`;
    if (f.kind === 'js' && res.tests && res.tests.length) body += jsTestsHtml(res.tests);
    if (f.kind === 'sql' && res.actual) {
      body += `<div class="result-compare">
        <div><div class="result-label">Your result</div>${resultTableHtml(res.actual.columns, res.actual.rows)}</div>
        <div><div class="result-label">Expected</div>${resultTableHtml(f.lab.expectedColumns, f.lab.expectedRows)}</div>
      </div>`;
      if (f.lab.afterSql) body += `<p class="side-hint">The checker looks at the <code>payments</code> table <em>after</em> your statement runs.</p>`;
    }
    if (res.logs && res.logs.length) body += `<details class="console-log"><summary>console output (${res.logs.length})</summary><pre>${esc(res.logs.join('\n'))}</pre></details>`;
    body += `<p class="side-hint">Still stuck? Open <strong>Hint</strong> or peek at <strong>Show answer</strong>, then hide it and run once more from memory.</p></div>`;
    return body;
  }

  function updateFundStatusUI(id) {
    const st = fundamentalStatus(id);
    $$('[data-f-status]').forEach((el) => { el.className = 'badge ' + st.badge; el.textContent = st.label; });
  }

  function initFundamental(f) {
    const page = document.getElementById('main-content');
    if (!page) return;
    const codeEl = document.getElementById('lab-code');
    const runBtn = document.getElementById('lab-run');
    const hintBtn = document.getElementById('lab-hint-btn');
    const solutionBtn = document.getElementById('lab-solution-btn');
    const resetBtn = document.getElementById('lab-reset-btn');
    const hintBox = document.getElementById('lab-hint');
    const solutionBox = document.getElementById('lab-solution');
    const feedback = document.getElementById('lab-feedback');
    if (!codeEl || !runBtn || !feedback) return;

    if (!state.fundamentals) state.fundamentals = {};
    const saved = state.fundamentals[f.id] || {};
    codeEl.value = typeof saved.code === 'string' && saved.code.trim() ? saved.code : (f.lab.starter || '');
    if (saved.passed) feedback.innerHTML = priorPassedHtml(f);

    let running = false;
    function entryFor() {
      if (!state.fundamentals[f.id]) {
        state.fundamentals[f.id] = { passed: false, attempted: false, attempts: 0, code: codeEl.value };
      }
      return state.fundamentals[f.id];
    }
    async function handleRun() {
      if (running) return;
      const code = codeEl.value;
      if (!code.trim()) {
        feedback.innerHTML = `<div class="lab-result is-fail"><div class="lab-result-head">${icon('x', 16)} Nothing to run yet</div><p>Write your ${f.kind === 'sql' ? 'query' : 'code'} in the editor first.</p></div>`;
        return;
      }
      running = true;
      const oldLabel = runBtn.innerHTML;
      runBtn.disabled = true;
      runBtn.innerHTML = f.kind === 'sql' ? 'Running SQL…' : 'Running JS…';
      const entry = entryFor();
      entry.attempts = (Number(entry.attempts) || 0) + 1;
      entry.attempted = true;
      entry.code = code;
      let res;
      try {
        res = f.kind === 'sql' ? await runSqlAttempt(f.lab, code) : await runJsAttempt(f.lab, code);
      } catch (err) {
        res = { ok: false, error: (err && err.message) ? err.message : String(err), tests: null, actual: null, logs: [] };
      }
      entry.lastOk = !!res.ok;
      entry.lastAt = Date.now();
      if (res.ok) { entry.passed = true; entry.at = Date.now(); syncFundamentalTask(); }
      saveState();
      refreshSidebar();
      updateFundStatusUI(f.id);
      feedback.innerHTML = renderLabFeedback(f, res);
      runBtn.disabled = false;
      runBtn.innerHTML = oldLabel;
      running = false;
      try { feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { /* ignore */ }
      showToast(res.ok ? 'Lab passed — well done.' : 'Not yet — compare the results and try again.', res.ok ? 'ok' : 'warn');
    }

    runBtn.addEventListener('click', handleRun);
    codeEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); handleRun(); }
    });
    codeEl.addEventListener('input', () => {
      const entry = entryFor();
      entry.code = codeEl.value;
      scheduleSave();
    });
    hintBtn.addEventListener('click', () => {
      const willShow = hintBox.hasAttribute('hidden');
      if (willShow) hintBox.removeAttribute('hidden'); else hintBox.setAttribute('hidden', '');
      hintBtn.innerHTML = willShow ? `${icon('spark', 14)} Hide hint` : `${icon('spark', 14)} Hint`;
    });
    solutionBtn.addEventListener('click', () => {
      const willShow = solutionBox.hasAttribute('hidden');
      if (willShow) solutionBox.removeAttribute('hidden'); else solutionBox.setAttribute('hidden', '');
      solutionBtn.textContent = willShow ? 'Hide answer' : 'Show answer';
    });
    resetBtn.addEventListener('click', () => {
      codeEl.value = f.lab.starter || '';
      const entry = entryFor();
      entry.code = codeEl.value;
      scheduleSave();
      feedback.innerHTML = '';
      hintBox.setAttribute('hidden', '');
      solutionBox.setAttribute('hidden', '');
      hintBtn.innerHTML = `${icon('spark', 14)} Hint`;
      solutionBtn.textContent = 'Show answer';
      codeEl.focus();
      showToast('Editor reset to the starter code.');
    });
  }

  // ---------------------------------------------------------------------------
  // Page: Lesson
  // ---------------------------------------------------------------------------
  function pageLesson(param) {
    const m = moduleById(param);
    if (!m) return notFoundPage('Class not found');
    const quiz = quizById(m.id);
    const st = moduleStatus(m);
    const done = lessonDone(m.id);
    const q = state.quizzes[m.id];
    const qInfo = q && q.attempts
      ? `Best score: <strong>${q.best}%</strong>${q.passed ? ' · Passed' : ' · Need 70% to pass'}`
      : 'Not attempted yet. 70% to pass.';
    const quizLabel = quizPassed(m.id) ? `Retake Quiz ${m.num}` : `Take Quiz ${m.num}`;

    const sections = m.sections.map((s, i) => `<section class="lesson-section" id="sec-${i + 1}"><h2>${esc(s.title)}</h2>${s.html}</section>`).join('');
    const qas = m.interviewQs.map((qa) => `<details class="qa"><summary>${qa.q}</summary><div class="qa-a">${qa.a}</div></details>`).join('');
    const toc = m.sections.map((s, i) => `<button type="button" class="toc-link" data-scroll-to="sec-${i + 1}">${esc(s.title.replace(/^\d+\.\s*/, ''))}</button>`).join('');

    const html = `
      <div class="lesson-page">
        <a class="back-link" href="#/classes">${icon('arrow-left', 15)} All classes</a>
        <div class="lesson-head card">
          <div class="lesson-head-row">
            ${moduleLogoHtml(m, 'logo-lg')}
            <div class="lesson-head-copy">
              <div class="lesson-head-top">
                <div class="eyebrow">${icon('book', 14)} Class ${m.num} · ${esc(m.kicker)}</div>
                <span class="badge ${st.badge}">${esc(st.label)}</span>
              </div>
              <h1 class="page-title">${esc(m.title)}</h1>
              <p class="page-sub">${esc(m.summary)}</p>
              <div class="meta-row">
                <span>${icon('clock', 14)} ${m.minutes} min</span>
                <span>${icon('target', 14)} Quiz pass 70%</span>
                <span>${icon('message', 14)} ${m.interviewQs.length} interview questions</span>
              </div>
              <div class="objectives">
                <strong>By the end of this class you can:</strong>
                <ul>${m.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
              </div>
            </div>
          </div>
        </div>

        <div class="lesson-layout">
          <div class="lesson-main">
            <article class="card lesson-body prose">
              <div class="why-box"><span class="why-label">Why it matters</span><p>${esc(m.why)}</p></div>
              ${sections}
              <section class="lesson-section">
                <h2>Interview questions to rehearse</h2>
                <div class="qa-list">${qas}</div>
              </section>
              <section class="lesson-section">
                <div class="teachback">
                  <div class="teachback-icon">${icon('message', 20)}</div>
                  <div><h3>Teach it back</h3><p>${esc(m.teachBack)}</p><span class="teach-hint">Say it out loud in plain language. If you cannot explain it simply, revisit this class.</span></div>
                </div>
              </section>
            </article>
            <div class="lesson-finish">
              <div><strong>Finished the class?</strong><p>Mark it complete, then prove it with Quiz ${m.num}.</p></div>
              <div class="btn-row">
                <button type="button" class="btn ${done ? 'btn-secondary' : 'btn-secondary'}" data-mark-lesson="${m.id}">${done ? 'Lesson completed ✓' : 'Mark lesson complete'}</button>
                <a class="btn btn-primary" href="#/quiz/${m.id}">${esc(quizLabel)} ${icon('arrow-right', 15)}</a>
              </div>
            </div>
          </div>

          <aside class="lesson-aside">
            <div class="card side-card">
              <div class="side-card-top"><span class="eyebrow">Your progress</span><span class="badge ${st.badge}">${esc(st.label)}</span></div>
              <button type="button" class="btn ${done ? 'btn-secondary' : 'btn-primary'} btn-block" data-mark-lesson="${m.id}">${done ? 'Lesson completed ✓' : 'Mark lesson complete'}</button>
              <a class="btn btn-primary btn-block" href="#/quiz/${m.id}">${esc(quizLabel)} ${icon('arrow-right', 15)}</a>
              <p class="side-hint">${qInfo}</p>
            </div>
            <div class="card side-card">
              <span class="eyebrow">In this class</span>
              <nav class="toc" aria-label="Class sections">${toc}</nav>
            </div>
            <div class="side-quote">${icon('target', 18)}<p><strong>Goal:</strong> finish this class, score 70%+ on the quiz, then tick it off in your plan. Progress is saved automatically.</p></div>
          </aside>
        </div>
      </div>`;

    return {
      label: `Class ${m.num}`, docTitle: `Class ${m.num} · ${m.title}`, html,
      init: () => {
        const main = document.getElementById('main-content');
        if (!main) return;
        main.addEventListener('click', (e) => {
          const mark = e.target.closest('[data-mark-lesson]');
          if (mark) {
            const id = mark.dataset.markLesson;
            if (state.lessons[id]) delete state.lessons[id];
            else state.lessons[id] = Date.now();
            saveState();
            syncModuleTask(id);
            rerenderPreserveScroll();
            showToast(state.lessons[id] ? 'Lesson marked complete.' : 'Lesson marked as not complete.');
            return;
          }
          const tocBtn = e.target.closest('[data-scroll-to]');
          if (tocBtn) {
            const el = document.getElementById(tocBtn.dataset.scrollTo);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Quiz (class quiz)
  // ---------------------------------------------------------------------------
  function newQuizSession(quiz) {
    return {
      quizId: quiz.id,
      idx: 0,
      answers: Array(quiz.questions.length).fill(null),
      checked: Array(quiz.questions.length).fill(false),
      done: false,
      results: null
    };
  }

  function pageQuiz(param) {
    const m = moduleById(param);
    const quiz = quizById(param);
    if (!m || !quiz) return notFoundPage('Quiz not found');
    const best = state.quizzes[param];
    const html = `
      <div class="quiz-wrap">
        <a class="back-link" href="#/lesson/${m.id}">${icon('arrow-left', 15)} Back to Class ${m.num}</a>
        <div class="page-head">
          <div>
            <div class="eyebrow">${icon('target', 14)} Quiz ${m.num} · ${esc(m.kicker)}</div>
            <h1 class="page-title">${esc(m.title)} <em>check.</em></h1>
            <p class="page-sub">Closed book. ${quiz.questions.length} questions, one at a time. Pass mark: ${quiz.pass}%. Missed questions are added to your Review Queue automatically.</p>
          </div>
          <div class="head-actions">${best ? `<span class="best-chip">${best.passed ? 'Best' : 'Best so far'}: ${best.best}%</span>` : ''}</div>
        </div>
        <div id="quiz-root"></div>
      </div>`;
    return {
      label: `Quiz ${m.num}`, docTitle: `Quiz ${m.num} · ${m.title}`, html,
      init: () => {
        if (!quizSession || quizSession.quizId !== quiz.id) quizSession = newQuizSession(quiz);
        const root = document.getElementById('quiz-root');
        if (!root) return;
        root.addEventListener('click', (e) => {
          const opt = e.target.closest('[data-opt]');
          if (opt && !opt.disabled) {
            const i = Number(opt.dataset.opt);
            if (!quizSession.checked[quizSession.idx]) {
              quizSession.answers[quizSession.idx] = i;
              paintQuiz(quiz, m);
            }
            return;
          }
          const act = e.target.closest('[data-quiz-action]');
          if (!act) return;
          const action = act.dataset.quizAction;
          if (action === 'check') {
            const idx = quizSession.idx;
            if (quizSession.answers[idx] === null) return;
            quizSession.checked[idx] = true;
            paintQuiz(quiz, m);
          } else if (action === 'next') {
            const idx = quizSession.idx;
            if (quizSession.checked[idx]) {
              if (idx === quiz.questions.length - 1) finishQuiz(quiz, m);
              else { quizSession.idx = idx + 1; paintQuiz(quiz, m); }
            }
          } else if (action === 'retake') {
            quizSession = newQuizSession(quiz);
            paintQuiz(quiz, m);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (action === 'exit') {
            location.hash = '#/lesson/' + m.id;
          }
        });
        paintQuiz(quiz, m);
      }
    };
  }

  function paintQuiz(quiz, m) {
    const root = document.getElementById('quiz-root');
    if (!root || !quizSession) return;
    const n = quiz.questions.length;

    if (quizSession.done && quizSession.results) {
      const r = quizSession.results;
      const idx = DATA.modules.findIndex((x) => x.id === m.id);
      const nextM = DATA.modules[idx + 1];
      const wrongHtml = r.wrong.length
        ? `<div class="review-block">
            <div class="card-head"><div><div class="eyebrow">Review</div><h2 class="card-title">What to fix</h2></div><span class="badge badge-warn">${r.wrong.length} missed</span></div>
            ${r.wrong.map((w, i) => `<details class="review-item" ${i === 0 ? 'open' : ''}>
              <summary><span class="review-num">Q${w.num}</span>${w.q}</summary>
              <div class="review-body">
                ${w.code ? `<pre class="quiz-code"><code>${esc(w.code)}</code></pre>` : ''}
                <div class="review-answers">
                  <p><span class="ans-label bad">Your answer</span>${w.your}</p>
                  <p><span class="ans-label good">Correct</span>${w.correct}</p>
                </div>
                <div class="review-exp"><strong>Why:</strong> ${w.exp}</div>
              </div>
            </details>`).join('')}
          </div>`
        : `<div class="card all-correct">${icon('trophy', 20)} <div><strong>All ${r.total} correct.</strong><p>Nothing to review here — move on to the next class while it's fresh.</p></div></div>`;
      root.innerHTML = `
        <div class="card result-card">
          <div class="result-hero">
            ${ringSvg(r.pct, { size: 132, stroke: 10, id: 'resultGrad', label: 'SCORE', colors: r.passed ? ['#0f5c4b', '#62bfa0'] : ['#b4453a', '#e3a097'], track: 'var(--line)' })}
            <div class="result-copy">
              <span class="badge ${r.passed ? 'badge-ok' : 'badge-danger'}">${r.passed ? 'Passed' : 'Below 70%'}</span>
              <h2>${r.passed ? 'Quiz passed.' : 'Not quite yet.'}</h2>
              <p>${r.correct} of ${r.total} correct (${r.pct}%). ${r.passed ? 'Nice work — the next class is ready when you are.' : 'Read the explanations below, revisit the class, then retake. You need 70%+.'}</p>
            </div>
          </div>
          <div class="btn-row result-actions">
            <button type="button" class="btn btn-secondary" data-quiz-action="retake">${icon('refresh', 15)} Retake quiz</button>
            <a class="btn btn-secondary" href="#/lesson/${m.id}">Revisit class</a>
            ${nextM ? `<a class="btn btn-primary" href="#/lesson/${nextM.id}">Next: Class ${nextM.num} ${icon('arrow-right', 15)}</a>` : `<a class="btn btn-primary" href="#/mock">Go to mock assessment ${icon('arrow-right', 15)}</a>`}
          </div>
        </div>
        ${wrongHtml}`;
      return;
    }

    const i = quizSession.idx;
    const q = quiz.questions[i];
    const checked = quizSession.checked[i];
    const pick = quizSession.answers[i];
    const isCorrect = pick === q.a;
    const isLast = i === n - 1;
    const progress = ((i + (checked ? 1 : 0)) / n) * 100;

    const options = q.opts.map((o, oi) => {
      let cls = 'option';
      if (checked) {
        if (oi === q.a) cls += ' is-correct';
        else if (oi === pick) cls += ' is-wrong';
        else cls += ' is-dim';
      } else if (oi === pick) {
        cls += ' is-selected';
      }
      return `<button type="button" class="${cls}" data-opt="${oi}" ${checked ? 'disabled' : ''}>
        <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
        <span class="option-text">${o}</span>
      </button>`;
    }).join('');

    root.innerHTML = `
      <div class="quiz-top">
        <div class="quiz-meta"><span class="badge badge-neutral">Question ${i + 1} of ${n}</span><span class="quiz-module">${esc(m.title)}</span></div>
        <div class="bar-track"><span class="bar-fill" style="width:${progress.toFixed(1)}%"></span></div>
      </div>
      <div class="card quiz-card">
        <div class="quiz-q">${q.q}</div>
        ${q.code ? `<pre class="quiz-code"><code>${esc(q.code)}</code></pre>` : ''}
        <div class="options">${options}</div>
        ${checked ? `<div class="explain ${isCorrect ? 'is-ok' : 'is-bad'}">
          <div class="explain-title">${isCorrect ? 'Correct' : `Not quite — the correct answer is <strong>${String.fromCharCode(65 + q.a)}</strong>`}</div>
          <p>${q.exp}</p>
        </div>` : ''}
        <div class="quiz-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-quiz-action="exit">${icon('arrow-left', 14)} Back to class</button>
          <button type="button" class="btn btn-primary" data-quiz-action="${checked ? 'next' : 'check'}" ${!checked && pick === null ? 'disabled' : ''}>${checked ? (isLast ? 'See results' : 'Next question') : 'Check answer'} ${icon('arrow-right', 15)}</button>
        </div>
      </div>`;
  }

  function finishQuiz(quiz, m) {
    const wrong = [];
    let correct = 0;
    quiz.questions.forEach((q, i) => {
      const pick = quizSession.answers[i];
      if (pick === q.a) {
        correct++;
      } else {
        const your = pick == null ? 'Not answered' : q.opts[pick];
        const right = q.opts[q.a];
        wrong.push({ num: i + 1, q: q.q, code: q.code || '', your, correct: right, exp: q.exp });
        addError({
          source: `Quiz ${m.num} · ${m.title}`,
          question: q.q,
          code: q.code || '',
          your,
          correct: right,
          exp: q.exp,
          link: `#/quiz/${m.id}`
        });
      }
    });
    const total = quiz.questions.length;
    const score = Math.round((correct / total) * 100);
    const passed = score >= quiz.pass;
    const prev = state.quizzes[quiz.id] || { best: 0, attempts: 0 };
    const best = Math.max(Number(prev.best) || 0, score);
    state.quizzes[quiz.id] = {
      best,
      last: score,
      attempts: (Number(prev.attempts) || 0) + 1,
      passed: best >= quiz.pass,
      total,
      lastAt: Date.now()
    };
    syncModuleTask(m.id);
    saveState();
    quizSession.done = true;
    quizSession.results = { correct, total, pct: score, passed, wrong, pass: quiz.pass };
    paintQuiz(quiz, m);
    refreshSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(passed ? `Quiz passed — ${score}%` : `Score ${score}% — review and retake`, passed ? 'ok' : 'warn');
  }

  // ---------------------------------------------------------------------------
  // Mock assessment
  // ---------------------------------------------------------------------------
  const TOPIC_LESSON = {
    'SQL': 'sql',
    'JavaScript': 'js',
    'React': 'react',
    'APIs & Security': 'api',
    'DevOps': 'devops',
    'Support & ITIL': 'support',
    'Legacy & AI': 'legacy',
    'Judgement': 'behavioral'
  };

  function makeMockQuestions() {
    return DATA.mock.questions.map((q) => {
      const order = shuffle(q.opts.map((_, i) => i));
      return Object.assign({}, q, { opts: order.map((i) => q.opts[i]), a: order.indexOf(q.a) });
    });
  }

  function pageMock() {
    const html = `
      <div class="quiz-wrap">
        <div class="page-head">
          <div>
            <div class="eyebrow">${icon('clipboard', 14)} Practice · ${DATA.mock.minutes} minutes</div>
            <h1 class="page-title">Mock <em>assessment.</em></h1>
            <p class="page-sub">${DATA.mock.questions.length} questions across SQL, JavaScript, React, APIs, DevOps, support, legacy and judgement. Closed book. The timer starts when you do and auto-submits at 0:00.</p>
          </div>
        </div>
        <div id="mock-root"></div>
      </div>`;
    return {
      label: 'Mock Assessment', docTitle: 'Mock Assessment', html,
      init: () => {
        const root = document.getElementById('mock-root');
        if (!root) return;
        root.addEventListener('click', handleMockClick);
        paintMock();
        if (mockSession && !mockSession.submitted) startMockTimer();
      }
    };
  }

  function handleMockClick(e) {
    if (!mockSession || mockSession.submitted) {
      const a = e.target.closest('[data-mock-action]');
      if (!a) return;
      if (a.dataset.mockAction === 'start') { startMock(); return; }
      if (a.dataset.mockAction === 'retake') {
        stopMockTimer();
        mockSession = null;
        paintMock();
        window.scrollTo({ top: 0 });
      }
      return;
    }
    const opt = e.target.closest('[data-mock-opt]');
    if (opt) {
      mockSession.answers[mockSession.idx] = Number(opt.dataset.mockOpt);
      paintMock();
      return;
    }
    const act = e.target.closest('[data-mock-action]');
    if (!act) return;
    const action = act.dataset.mockAction;
    if (action === 'goto') {
      mockSession.idx = Number(act.dataset.index);
      paintMock();
    } else if (action === 'prev') {
      mockSession.idx = Math.max(0, mockSession.idx - 1);
      paintMock();
    } else if (action === 'next') {
      mockSession.idx = Math.min(mockSession.questions.length - 1, mockSession.idx + 1);
      paintMock();
    } else if (action === 'submit') {
      const unanswered = mockSession.answers.filter((a) => a === null).length;
      if (unanswered > 0 && !window.confirm(`${unanswered} question${unanswered === 1 ? '' : 's'} still unanswered. They will be marked wrong. Submit anyway?`)) return;
      finishMock('manual');
    }
  }

  function startMock() {
    stopMockTimer();
    const questions = makeMockQuestions();
    mockSession = {
      questions,
      answers: Array(questions.length).fill(null),
      idx: 0,
      startedAt: Date.now(),
      endsAt: Date.now() + DATA.mock.minutes * 60 * 1000,
      submitted: false,
      result: null
    };
    startMockTimer();
    paintMock();
    window.scrollTo({ top: 0 });
  }

  function stopMockTimer() {
    if (mockTimer) { clearInterval(mockTimer); mockTimer = null; }
  }

  function updateMockTimer() {
    const el = document.getElementById('mock-timer');
    if (!el || !mockSession || mockSession.submitted) return;
    const remain = Math.max(0, mockSession.endsAt - Date.now());
    el.textContent = formatClock(remain);
    el.classList.toggle('is-low', remain <= 5 * 60 * 1000);
  }

  function startMockTimer() {
    stopMockTimer();
    mockTimer = setInterval(() => {
      if (!mockSession || mockSession.submitted) { stopMockTimer(); return; }
      const remain = mockSession.endsAt - Date.now();
      if (remain <= 0) { finishMock('time'); return; }
      updateMockTimer();
    }, 250);
    updateMockTimer();
  }

  function finishMock(mode) {
    if (!mockSession || mockSession.submitted) return;
    stopMockTimer();
    const s = mockSession;
    const qs = s.questions;
    const byTopic = {};
    const wrong = [];
    let correct = 0;
    qs.forEach((q, i) => {
      const topic = q.topic || 'Other';
      if (!byTopic[topic]) byTopic[topic] = { correct: 0, total: 0 };
      byTopic[topic].total++;
      const pick = s.answers[i];
      if (pick === q.a) {
        correct++;
        byTopic[topic].correct++;
      } else {
        const your = pick == null ? 'Not answered' : q.opts[pick];
        const right = q.opts[q.a];
        wrong.push({ num: i + 1, topic, q: q.q, code: q.code || '', your, correct: right, exp: q.exp });
        addError({
          source: 'Full Mock Assessment',
          question: q.q,
          code: q.code || '',
          your,
          correct: right,
          exp: q.exp,
          link: '#/mock'
        });
      }
    });
    const total = qs.length;
    const score = Math.round((correct / total) * 100);
    const passed = score >= DATA.mock.pass;
    const durationSec = Math.min(DATA.mock.minutes * 60, Math.round((Date.now() - s.startedAt) / 1000));
    const result = { correct, total, pct: score, passed, byTopic, wrong, durationSec, mode };
    state.mock.attempts = state.mock.attempts || [];
    state.mock.attempts.unshift({ at: Date.now(), pct: score, correct, total, passed, durationSec, byTopic });
    if (state.mock.attempts.length > 10) state.mock.attempts.length = 10;
    saveState();
    s.submitted = true;
    s.result = result;
    paintMock();
    refreshSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(passed ? `Mock cleared — ${score}%` : `Mock score ${score}% — review your gaps`, passed ? 'ok' : 'warn');
  }

  function paintMock() {
    const root = document.getElementById('mock-root');
    if (!root) return;
    if (mockSession && !mockSession.submitted) {
      const s = mockSession;
      const n = s.questions.length;
      const i = s.idx;
      const q = s.questions[i];
      const answered = s.answers.filter((a) => a !== null).length;
      const options = q.opts.map((o, oi) => `<button type="button" class="option ${s.answers[i] === oi ? 'is-selected' : ''}" data-mock-opt="${oi}">
        <span class="option-letter">${String.fromCharCode(65 + oi)}</span><span class="option-text">${o}</span>
      </button>`).join('');
      const nav = s.questions.map((_, qi) => `<button type="button" class="qnav-btn ${qi === i ? 'is-current' : ''} ${s.answers[qi] !== null ? 'is-answered' : ''}" data-mock-action="goto" data-index="${qi}" aria-label="Question ${qi + 1}${s.answers[qi] !== null ? ', answered' : ''}">${qi + 1}</button>`).join('');
      root.innerHTML = `
        <div class="mock-topbar card">
          <div><div class="eyebrow">In progress</div><div class="mock-progress-title">Question <strong>${i + 1}</strong> of ${n}</div></div>
          <div class="mock-timer-wrap"><span class="mock-timer-label">Time left</span><div class="mock-timer" id="mock-timer">${formatClock(s.endsAt - Date.now())}</div></div>
          <button type="button" class="btn btn-primary btn-sm" data-mock-action="submit">Submit attempt</button>
        </div>
        <div class="bar-track mock-track"><span class="bar-fill" style="width:${((answered / n) * 100).toFixed(1)}%"></span></div>
        <div class="mock-layout">
          <div class="card quiz-card mock-card">
            <div class="quiz-meta"><span class="badge badge-neutral">Question ${i + 1} of ${n}</span><span class="quiz-module">${esc(q.topic || '')}</span></div>
            <div class="quiz-q">${q.q}</div>
            ${q.code ? `<pre class="quiz-code"><code>${esc(q.code)}</code></pre>` : ''}
            <div class="options">${options}</div>
            <div class="quiz-actions">
              <button type="button" class="btn btn-ghost btn-sm" data-mock-action="prev" ${i === 0 ? 'disabled' : ''}>${icon('arrow-left', 14)} Previous</button>
              <span class="muted mock-answered-count">${answered} of ${n} answered</span>
              <button type="button" class="btn btn-primary" data-mock-action="next" ${i === n - 1 ? 'disabled' : ''}>Next ${icon('arrow-right', 15)}</button>
            </div>
          </div>
          <aside class="card qnav-card">
            <div class="eyebrow">Question map</div>
            <div class="qnav-grid">${nav}</div>
            <div class="qnav-legend"><span><i class="dot is-answered"></i> Answered</span><span><i class="dot"></i> Not yet</span></div>
            <p class="side-hint">Click any number to jump. Unanswered questions are marked wrong when you submit. Don't refresh or leave the page mid-attempt.</p>
            <button type="button" class="btn btn-secondary btn-block btn-sm" data-mock-action="submit">Submit attempt</button>
          </aside>
        </div>`;
      updateMockTimer();
      return;
    }

    if (mockSession && mockSession.submitted && mockSession.result) {
      const r = mockSession.result;
      const topicRows = Object.keys(r.byTopic).map((topic) => {
        const v = r.byTopic[topic];
        const p = pct(v.correct, v.total);
        return `<div class="bar-row">
          <div class="bar-head"><span>${esc(topic)}</span><span>${v.correct}/${v.total} · ${p}%</span></div>
          <div class="bar-track"><span class="bar-fill ${p >= 70 ? '' : 'is-low'}" style="width:${p}%"></span></div>
        </div>`;
      }).join('');

      const weakest = Object.keys(r.byTopic).filter((topic) => {
        const v = r.byTopic[topic];
        return v.total && (v.correct / v.total) < 0.7;
      });
      const weakHtml = weakest.length
        ? `<p class="card-sub">These topics were below 70% in this attempt. Revisit the class and retake the quiz for each.</p>
          <div class="weak-list">${weakest.map((topic) => {
            const mid = TOPIC_LESSON[topic];
            const m = mid ? moduleById(mid) : null;
            if (!m) return `<span class="topic-chip">${esc(topic)}</span>`;
            return `<a class="weak-link" href="#/lesson/${m.id}"><span>${esc(topic)}</span><span>${icon('book', 14)} Class ${m.num} ${icon('arrow-right', 13)}</span></a>`;
          }).join('')}</div>`
        : `<p class="card-sub">Every topic is at 70%+ in this attempt. Keep it warm with flashcards and the Interview Drill.</p><div class="all-correct-inline">${icon('trophy', 18)} Solid across the board.</div>`;

      const wrongHtml = r.wrong.length
        ? `<div class="card review-block">
            <div class="card-head"><div><div class="eyebrow">Review</div><h2 class="card-title">Missed questions</h2></div><span class="badge badge-warn">${r.wrong.length} missed</span></div>
            ${r.wrong.map((w, i) => `<details class="review-item" ${i === 0 ? 'open' : ''}>
              <summary><span class="review-num">Q${w.num}</span>${w.q}</summary>
              <div class="review-body">
                ${w.code ? `<pre class="quiz-code"><code>${esc(w.code)}</code></pre>` : ''}
                <div class="review-answers">
                  <p><span class="ans-label bad">Your answer</span>${w.your}</p>
                  <p><span class="ans-label good">Correct</span>${w.correct}</p>
                </div>
                <div class="review-exp"><strong>Why:</strong> ${w.exp}</div>
              </div>
            </details>`).join('')}
          </div>`
        : `<div class="card all-correct">${icon('trophy', 22)}<div><strong>Perfect score — every question correct.</strong><p>Move to the Interview Drill while it's fresh, then keep recall warm with flashcards.</p></div></div>`;

      root.innerHTML = `
        <div class="card result-card">
          <div class="result-hero">
            ${ringSvg(r.pct, { size: 132, stroke: 10, id: 'resultGrad', label: 'SCORE', colors: r.passed ? ['#0f5c4b', '#62bfa0'] : ['#b4453a', '#e3a097'], track: 'var(--line)' })}
            <div class="result-copy">
              <span class="badge ${r.passed ? 'badge-ok' : 'badge-danger'}">${r.passed ? 'Passed · 70%+' : 'Below pass mark'}</span>
              <h2>${r.passed ? 'You cleared the mock.' : 'Use this as your map.'}</h2>
              <p>${r.correct} of ${r.total} correct (${r.pct}%). Time used: ${formatDuration(r.durationSec)}${r.mode === 'time' ? ' · auto-submitted at 0:00' : ''}. ${r.passed ? 'Review the misses, then rehearse your answers in the Interview Drill.' : 'Focus on the topics below, revisit the classes, then retake.'}</p>
            </div>
          </div>
          <div class="btn-row result-actions">
            <button type="button" class="btn btn-secondary" data-mock-action="retake">${icon('refresh', 15)} Retake mock</button>
            <a class="btn btn-secondary" href="#/review">Review Queue</a>
            <a class="btn btn-primary" href="#/drill">Interview Drill ${icon('arrow-right', 15)}</a>
          </div>
        </div>
        <div class="mock-summary-grid">
          <div class="card"><div class="card-head"><div><div class="eyebrow">Breakdown</div><h2 class="card-title">By topic</h2></div></div><div class="readiness-list">${topicRows}</div></div>
          <div class="card"><div class="card-head"><div><div class="eyebrow">Focus next</div><h2 class="card-title">${weakest.length ? 'Weak spots' : 'Solid across the board'}</h2></div></div>${weakHtml}</div>
        </div>
        ${wrongHtml}`;
      return;
    }

    // Intro
    const attempts = state.mock.attempts || [];
    const best = getBestMock();
    const counts = {};
    DATA.mock.questions.forEach((q) => { counts[q.topic] = (counts[q.topic] || 0) + 1; });
    const topicChips = Object.keys(counts).map((t) => `<span class="topic-chip">${esc(t)} <strong>${counts[t]}</strong></span>`).join('');
    const history = attempts.length
      ? `<div class="attempts"><div class="eyebrow">Your attempts</div>${attempts.slice(0, 5).map((a) => `<div class="attempt-row"><span>${esc(dateTimeLabel(a.at))}</span><span class="badge ${a.passed ? 'badge-ok' : 'badge-warn'}">${a.pct}% · ${a.correct}/${a.total}</span></div>`).join('')}</div>`
      : `<div class="attempts-empty">${icon('clipboard', 20)}<p>No attempts yet. Your score, topic breakdown and missed questions will appear here.</p></div>`;
    root.innerHTML = `
      <div class="mock-intro-grid">
        <div class="card mock-brief">
          <div class="mock-brief-icon">${icon('clipboard', 26)}</div>
          <h2 class="card-title">Ready for a timed run?</h2>
          <p class="card-sub">This simulates the pressure of the real assessment: mixed topics, no notes, a clock, and no going back to change an answer after you submit a question — you can move freely before submitting.</p>
          <ul class="rules-list">
            <li>${icon('check', 15)} <span><strong>${DATA.mock.questions.length} questions</strong> across 8 topics</span></li>
            <li>${icon('clock', 15)} <span><strong>${DATA.mock.minutes} minutes</strong> — auto-submits at 0:00</span></li>
            <li>${icon('target', 15)} <span><strong>${DATA.mock.pass}% pass mark</strong> · options are shuffled each attempt</span></li>
            <li>${icon('refresh', 15)} <span>Missed questions flow into your <strong>Review Queue</strong> automatically</span></li>
          </ul>
          <button type="button" class="btn btn-primary btn-lg" data-mock-action="start">${attempts.length ? 'Start new attempt' : 'Start mock assessment'} ${icon('arrow-right', 16)}</button>
          <p class="side-hint">You can jump between questions using the map. Don't refresh or leave the page mid-attempt — the attempt will be discarded.</p>
          ${best != null ? `<div class="mock-best">${icon('trophy', 16)} Best so far: <strong>${best}%</strong>${best >= DATA.mock.pass ? ' · passed' : ' · keep going'}</div>` : ''}
        </div>
        <div class="card">
          <div class="card-head"><div><div class="eyebrow">Coverage</div><h2 class="card-title">What's inside</h2></div></div>
          <div class="topic-chip-list">${topicChips}</div>
          ${history}
        </div>
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Review Queue
  // ---------------------------------------------------------------------------
  function pageReview() {
    const all = state.errors || [];
    const open = all.filter((e) => !e.reviewed);
    const reviewed = all.filter((e) => e.reviewed);
    const list = reviewFilter === 'open' ? open : all;

    const cards = list.length
      ? list.map((e) => `<div class="card review-card">
          <div class="review-top">
            <span class="badge badge-info">${esc(e.source)}</span>
            <span class="review-date">${esc(shortDate(e.at))}</span>
            <span class="badge ${e.reviewed ? 'badge-ok' : 'badge-warn'}">${e.reviewed ? 'Reviewed' : 'To review'}</span>
          </div>
          <div class="review-q">${e.question}</div>
          ${e.code ? `<pre class="quiz-code"><code>${esc(e.code)}</code></pre>` : ''}
          <div class="review-answers">
            <p><span class="ans-label bad">Your answer</span>${e.your}</p>
            <p><span class="ans-label good">Correct</span>${e.correct}</p>
          </div>
          <div class="review-exp"><strong>Why:</strong> ${e.exp}</div>
          <div class="review-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-error-toggle="${esc(e.id)}">${e.reviewed ? 'Mark as not reviewed' : 'Mark reviewed'}</button>
            ${e.link ? `<a class="btn btn-ghost btn-sm" href="${e.link}">Revisit ${icon('arrow-right', 13)}</a>` : ''}
          </div>
        </div>`).join('')
      : `<div class="card empty-state">
          <div class="empty-icon">${icon('check', 26)}</div>
          <h3>${all.length ? 'Nothing here in this view.' : 'Review Queue is clear.'}</h3>
          <p>${all.length ? 'Try the All tab to see reviewed items.' : 'Every question you miss in a class quiz or the mock assessment lands here automatically, with the correct answer and explanation.'}</p>
          ${all.length ? `<button type="button" class="btn btn-secondary" data-review-filter="all">Show all (${all.length})</button>` : `<a class="btn btn-primary" href="#/classes">Open Classes ${icon('arrow-right', 15)}</a>`}
        </div>`;

    const html = `
      <div class="page-head">
        <div>
          <div class="eyebrow">${icon('refresh', 14)} Review Queue</div>
          <h1 class="page-title">Turn misses into <em>points.</em></h1>
          <p class="page-sub">Every wrong answer from your class quizzes and mock assessments is collected here. Read the explanation, understand why, then mark it reviewed. Clear the queue before Tuesday.</p>
        </div>
        <div class="head-actions">
          ${open.length ? `<button type="button" class="btn btn-secondary" data-errors-mark-all>Mark all reviewed</button>` : ''}
          ${reviewed.length ? `<button type="button" class="btn btn-ghost" data-errors-clear>Clear reviewed (${reviewed.length})</button>` : ''}
        </div>
      </div>
      <div class="review-toolbar">
        <div class="segmented" role="tablist" aria-label="Filter review queue">
          <button type="button" class="seg-btn ${reviewFilter === 'open' ? 'is-active' : ''}" data-review-filter="open">To review <span>${open.length}</span></button>
          <button type="button" class="seg-btn ${reviewFilter === 'all' ? 'is-active' : ''}" data-review-filter="all">All <span>${all.length}</span></button>
        </div>
        ${all.length ? `<span class="muted">${reviewed.length} reviewed · ${open.length} open</span>` : ''}
      </div>
      <div class="review-list">${cards}</div>`;

    return {
      label: 'Review Queue', docTitle: 'Review Queue', html,
      init: () => {
        const main = document.getElementById('main-content');
        if (!main) return;
        main.addEventListener('click', (e) => {
          const filter = e.target.closest('[data-review-filter]');
          if (filter) { reviewFilter = filter.dataset.reviewFilter; render(); return; }
          const toggle = e.target.closest('[data-error-toggle]');
          if (toggle) {
            const id = toggle.dataset.errorToggle;
            const item = state.errors.find((x) => x.id === id);
            if (item) { item.reviewed = !item.reviewed; saveState(); rerenderPreserveScroll(); }
            return;
          }
          if (e.target.closest('[data-errors-mark-all]')) {
            state.errors.forEach((x) => { if (!x.reviewed) x.reviewed = true; });
            saveState(); rerenderPreserveScroll(); showToast('All errors marked reviewed.');
            return;
          }
          if (e.target.closest('[data-errors-clear]')) {
            state.errors = state.errors.filter((x) => !x.reviewed);
            saveState(); rerenderPreserveScroll(); showToast('Reviewed errors cleared.');
          }
        });
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Interview Drill
  // ---------------------------------------------------------------------------
  function drillCats() {
    const cats = [];
    DATA.drills.forEach((d) => { if (!cats.includes(d.cat)) cats.push(d.cat); });
    return cats;
  }
  function drillList() {
    if (!drillSession || drillSession.cat === 'all') return DATA.drills;
    return DATA.drills.filter((d) => d.cat === drillSession.cat);
  }

  function pageDrill() {
    const html = `
      <div class="quiz-wrap">
        <div class="page-head">
          <div>
            <div class="eyebrow">${icon('message', 14)} Interview Drill · ${DATA.drills.length} questions</div>
            <h1 class="page-title">Say it out loud, <em>then check.</em></h1>
            <p class="page-sub">Reveal the hint, answer aloud as if you are in the room, then open the answer plan and rate yourself honestly. "Got it" means you can deliver it in 60–90 seconds without notes.</p>
          </div>
        </div>
        <div id="drill-root"></div>
      </div>`;
    return {
      label: 'Interview Drill', docTitle: 'Interview Drill', html,
      init: () => {
        if (!drillSession) drillSession = { idx: 0, cat: 'all', revealed: false, notes: {} };
        const root = document.getElementById('drill-root');
        if (!root) return;
        root.addEventListener('click', (e) => {
          const list = drillList();
          if (!list.length) return;
          const q = list[drillSession.idx] || list[0];
          if (e.target.closest('[data-drill-reveal]')) {
            drillSession.revealed = true; paintDrill(); return;
          }
          const rate = e.target.closest('[data-rating]');
          if (rate) {
            state.drills[q.id] = rate.dataset.rating;
            saveState();
            drillSession.revealed = false;
            drillSession.idx = (drillSession.idx + 1) % list.length;
            paintDrill();
            refreshSidebar();
            const labels = { got: 'Got it', hard: 'Hard', again: 'Again' };
            showToast(`Marked “${labels[rate.dataset.rating]}” — next question.`);
            return;
          }
          if (e.target.closest('[data-drill-nav]')) {
            const dir = e.target.closest('[data-drill-nav]').dataset.drillNav;
            drillSession.idx = (drillSession.idx + (dir === 'next' ? 1 : -1) + list.length) % list.length;
            drillSession.revealed = false;
            paintDrill();
          }
        });
        root.addEventListener('change', (e) => {
          if (e.target.id !== 'drill-cat') return;
          drillSession.cat = e.target.value;
          drillSession.idx = 0;
          drillSession.revealed = false;
          paintDrill();
        });
        root.addEventListener('input', (e) => {
          if (e.target.id !== 'drill-note') return;
          const list = drillList();
          const q = list[drillSession.idx];
          if (q) drillSession.notes[q.id] = e.target.value;
        });
        paintDrill();
      }
    };
  }

  function paintDrill() {
    const root = document.getElementById('drill-root');
    if (!root || !drillSession) return;
    const list = drillList();
    const ds = getDrillStats();
    if (!list.length) { root.innerHTML = `<div class="card empty-state"><h3>No questions in this category.</h3></div>`; return; }
    if (drillSession.idx >= list.length) drillSession.idx = 0;
    if (drillSession.idx < 0) drillSession.idx = list.length - 1;
    const q = list[drillSession.idx];
    const current = state.drills[q.id];
    const rated = current ? { got: 'Got it', hard: 'Hard', again: 'Again' }[current] : '';
    const cats = drillCats();
    const catOptions = [`<option value="all" ${drillSession.cat === 'all' ? 'selected' : ''}>All categories (${DATA.drills.length})</option>`].concat(cats.map((c) => {
      const count = DATA.drills.filter((d) => d.cat === c).length;
      return `<option value="${esc(c)}" ${drillSession.cat === c ? 'selected' : ''}>${esc(c)} (${count})</option>`;
    })).join('');

    root.innerHTML = `
      <div class="drill-top card">
        <div class="drill-stats">
          <div><strong>${ds.got}</strong><span>Got it</span></div>
          <div><strong>${ds.hard}</strong><span>Hard</span></div>
          <div><strong>${ds.again}</strong><span>Again</span></div>
          <div><strong>${ds.total - ds.answered}</strong><span>Not yet</span></div>
        </div>
        <div class="drill-progress"><div class="bar-head"><span>Comfortable</span><span>${ds.got}/${ds.total}</span></div><div class="bar-track"><span class="bar-fill" style="width:${pct(ds.got, ds.total)}%"></span></div></div>
      </div>
      <div class="drill-controls">
        <label class="select-label" for="drill-cat">Filter</label>
        <select id="drill-cat" class="select">${catOptions}</select>
        <span class="muted">Question ${drillSession.idx + 1} of ${list.length}${drillSession.cat === 'all' ? '' : ` · ${esc(drillSession.cat)}`}</span>
      </div>
      <div class="card drill-card">
        <div class="drill-card-top">
          <span class="badge badge-info">${esc(q.cat)}</span>
          ${rated ? `<span class="badge ${current === 'got' ? 'badge-ok' : current === 'hard' ? 'badge-warn' : 'badge-danger'}">Last rated: ${rated}</span>` : '<span class="badge badge-neutral">Not rated yet</span>'}
        </div>
        <h2 class="drill-q">${esc(q.q)}</h2>
        <div class="hint-box">${icon('spark', 15)}<p><strong>Hint:</strong> ${esc(q.hint)}</p></div>
        <label class="field" for="drill-note"><span>Jot your key points (optional)</span></label>
        <textarea id="drill-note" class="textarea" rows="2" placeholder="Say it aloud first — then jot only the points you might forget."></textarea>
        ${drillSession.revealed
          ? `<div class="plan-box"><div class="eyebrow">Answer plan</div>${q.plan}</div>
             <div class="rate-block"><span class="rate-label">How did that feel? Be honest.</span>
               <div class="rating-row">
                 <button type="button" class="rate-btn again ${current === 'again' ? 'is-active' : ''}" data-rating="again">Again <small>couldn't answer</small></button>
                 <button type="button" class="rate-btn hard ${current === 'hard' ? 'is-active' : ''}" data-rating="hard">Hard <small>needed help</small></button>
                 <button type="button" class="rate-btn got ${current === 'got' ? 'is-active' : ''}" data-rating="got">Got it <small>confident</small></button>
               </div>
             </div>`
          : `<div class="drill-actions"><button type="button" class="btn btn-primary btn-lg" data-drill-reveal>Reveal answer plan ${icon('arrow-right', 16)}</button></div>`}
        <div class="drill-nav">
          <button type="button" class="btn btn-ghost btn-sm" data-drill-nav="prev">${icon('arrow-left', 14)} Previous</button>
          <span class="muted">${ds.answered} of ${ds.total} practised</span>
          <button type="button" class="btn btn-secondary btn-sm" data-drill-nav="next">Skip / next ${icon('arrow-right', 14)}</button>
        </div>
      </div>`;
    const noteEl = document.getElementById('drill-note');
    if (noteEl) noteEl.value = (drillSession.notes && drillSession.notes[q.id]) || '';
  }

  // ---------------------------------------------------------------------------
  // Flashcards
  // ---------------------------------------------------------------------------
  function flashList() {
    const all = DATA.flashcards;
    if (!flashSession) return all;
    if (flashSession.filter === 'mastered') return all.filter((c) => state.flashcards[c.id] === true);
    if (flashSession.filter === 'review') return all.filter((c) => state.flashcards[c.id] !== true);
    return all;
  }

  function pageFlashcards() {
    const html = `
      <div class="quiz-wrap">
        <div class="page-head">
          <div>
            <div class="eyebrow">${icon('layers', 14)} Flashcards · ${DATA.flashcards.length} terms</div>
            <h1 class="page-title">Recall, not <em>recognition.</em></h1>
            <p class="page-sub">Read the term, say the definition out loud, then flip to check. Mark "Got it" only when you can explain it in plain language without notes.</p>
          </div>
        </div>
        <div id="flash-root"></div>
      </div>`;
    return {
      label: 'Flashcards', docTitle: 'Flashcards', html,
      init: () => {
        if (!flashSession) flashSession = { filter: 'all', idx: 0, revealed: false };
        const root = document.getElementById('flash-root');
        if (!root) return;
        root.addEventListener('click', (e) => {
          const filt = e.target.closest('[data-flash-filter]');
          if (filt) { flashSession.filter = filt.dataset.flashFilter; flashSession.idx = 0; flashSession.revealed = false; paintFlash(); return; }
          if (e.target.closest('[data-flash-flip]')) { flashSession.revealed = !flashSession.revealed; paintFlash(); return; }
          const rate = e.target.closest('[data-flash-rate]');
          if (rate) {
            const list = flashList();
            if (!list.length) return;
            const card = list[Math.min(flashSession.idx, list.length - 1)];
            const mastered = rate.dataset.flashRate === 'got';
            state.flashcards[card.id] = mastered;
            saveState();
            const before = flashSession.filter;
            const after = flashList();
            flashSession.revealed = false;
            if (!after.length) {
              flashSession.idx = 0;
            } else if (before === 'all') {
              flashSession.idx = (flashSession.idx + 1) % after.length;
            } else {
              flashSession.idx = Math.min(flashSession.idx, after.length - 1);
            }
            paintFlash();
            refreshSidebar();
            if (mastered) showToast('Marked as mastered.');
          }
        });
        paintFlash();
      }
    };
  }

  function paintFlash() {
    const root = document.getElementById('flash-root');
    if (!root || !flashSession) return;
    const all = DATA.flashcards;
    const mastered = all.filter((c) => state.flashcards[c.id] === true).length;
    const list = flashList();
    if (flashSession.idx >= list.length) flashSession.idx = 0;
    const filterBtn = (key, label, count) => `<button type="button" class="seg-btn ${flashSession.filter === key ? 'is-active' : ''}" data-flash-filter="${key}">${label} <span>${count}</span></button>`;
    let body = '';
    if (!list.length) {
      body = `<div class="card empty-state"><div class="empty-icon">${icon('trophy', 26)}</div><h3>${flashSession.filter === 'mastered' ? 'No cards mastered yet.' : 'Nothing left in this deck.'}</h3><p>${flashSession.filter === 'mastered' ? 'Mark cards as "Got it" during review and they will collect here.' : 'Every card in this deck is marked mastered. Switch to “Needs review” to keep recall warm.'}</p><button type="button" class="btn btn-primary" data-flash-filter="all">Back to all cards</button></div>`;
    } else {
      const c = list[flashSession.idx];
      body = `<div class="flash-stage">
        <button type="button" class="flash-card ${flashSession.revealed ? 'is-revealed' : ''}" data-flash-flip aria-label="Flip flashcard">
          <span class="flash-tag">${esc(c.tag)}</span>
          <span class="flash-term">${esc(c.term)}</span>
          ${flashSession.revealed ? `<span class="flash-def">${c.def}</span><span class="flash-hint">Tap to hide</span>` : `<span class="flash-hint">Tap to reveal definition</span>`}
        </button>
        <div class="flash-controls">
          <span class="muted">Card ${flashSession.idx + 1} of ${list.length}</span>
          ${flashSession.revealed
            ? `<div class="flash-actions">
                <button type="button" class="btn btn-secondary" data-flash-rate="review">${icon('refresh', 15)} Need review</button>
                <button type="button" class="btn btn-primary" data-flash-rate="got">${icon('check', 15)} Got it</button>
              </div>`
            : `<button type="button" class="btn btn-primary" data-flash-flip>Show definition ${icon('arrow-right', 15)}</button>`}
        </div>
      </div>`;
    }
    root.innerHTML = `
      <div class="flash-top card">
        <div class="segmented" role="tablist" aria-label="Flashcard deck filter">
          ${filterBtn('all', 'All', all.length)}
          ${filterBtn('review', 'Needs review', all.filter((c) => state.flashcards[c.id] !== true).length)}
          ${filterBtn('mastered', 'Mastered', mastered)}
        </div>
        <div class="flash-progress"><div class="bar-head"><span>Mastered</span><span>${mastered}/${all.length}</span></div><div class="bar-track"><span class="bar-fill" style="width:${pct(mastered, all.length)}%"></span></div></div>
      </div>
      ${body}`;
  }

  // ---------------------------------------------------------------------------
  // Notes: Pitch, stories, cheat sheet
  // ---------------------------------------------------------------------------
  function pageNotes() {
    const stories = STORY_DEFS.map((def) => `
      <div class="card story-card">
        <div class="story-head">
          <span class="story-num">${STORY_DEFS.indexOf(def) + 1}</span>
          <div><h3>${esc(def.title)}</h3><p>${esc(def.hint)}</p></div>
        </div>
        ${STORY_FIELDS.map(([field, label]) => `<label class="field"><span>${label}</span><textarea class="textarea textarea-sm" data-story="${def.id}" data-field="${field}" rows="2" placeholder="${esc(def.prompts[field])}"></textarea></label>`).join('')}
      </div>`).join('');

    const html = `
      <div class="page-head">
        <div>
          <div class="eyebrow">${icon('edit', 14)} Your interview toolkit</div>
          <h1 class="page-title">Pitch, stories &amp; <em>cheat sheet.</em></h1>
          <p class="page-sub">Everything here auto-saves in this browser. Write in your own voice — the goal is to sound natural, not memorised. Print or save it as a PDF for Monday's review.</p>
        </div>
        <div class="head-actions"><button type="button" class="btn btn-secondary" id="print-notes">${icon('printer', 16)} Print / save PDF</button></div>
      </div>
      <div class="notes-top-grid">
        <div class="card pitch-card">
          <div class="card-head">
            <div><div class="eyebrow">90-second pitch</div><h2 class="card-title">Your introduction</h2><p class="card-sub">Who → what you've built → proof → why this organisation. Stop after the last sentence.</p></div>
            <span class="words-pill" id="pitch-words">0 words</span>
          </div>
          <textarea id="pitch-input" class="textarea" rows="14" spellcheck="true" aria-label="Your 90-second pitch"></textarea>
          <div class="pitch-tips">${icon('spark', 15)} <span><strong>Target ~150–170 words.</strong> Say it out loud at a calm pace. Don't rush the numbers, and don't tack on a biography after the last line.</span></div>
        </div>
        <div class="notes-side">
          <div class="card">
            <div class="card-head"><div><div class="eyebrow">Motivation</div><h2 class="card-title">Why this organisation?</h2></div></div>
            <textarea id="why-org" class="textarea" rows="6" aria-label="Why this organisation?" placeholder="What does the organisation do, and why does this role interest you? Connect its mission and systems to your experience — for example reliability, data integrity, and building plus supporting real systems..."></textarea>
          </div>
          <div class="card">
            <div class="card-head"><div><div class="eyebrow">Closing</div><h2 class="card-title">Questions to ask the interviewers</h2></div></div>
            <textarea id="notes-questions" class="textarea" rows="5" aria-label="Questions to ask the interviewers" placeholder="1. Is the role a fixed split between development and support, or do analysts rotate?&#10;2. Which applications would I work on first?&#10;3. How does mentoring and code review work for entry-level analysts?&#10;4. What do the after-hours, standby and weekend rotations look like?"></textarea>
          </div>
          <div class="card">
            <div class="card-head"><div><div class="eyebrow">Numbers</div><h2 class="card-title">Salary &amp; notice prep</h2></div></div>
            <textarea id="notes-salary" class="textarea" rows="4" aria-label="Salary and notice period preparation" placeholder="Current salary: RM ___&#10;Expected range (researched): RM ___ – RM ___&#10;Notice period: ___&#10;Total package (bonus, retirement contributions, allowances, learning): notes..."></textarea>
          </div>
        </div>
      </div>
      <div class="section-head">
        <div>
          <div class="eyebrow">STAR stories</div>
          <h2 class="section-title">Four stories + one backup</h2>
          <p class="section-sub">Situation → Task → Action → Result → Lesson. Use “I” for your actions. Be precise about your actual part — what you personally did and where you “contributed to” a team effort.</p>
        </div>
      </div>
      <div class="story-grid">${stories}</div>`;

    return {
      label: 'Pitch & Stories', docTitle: 'Pitch & Stories', html,
      init: () => {
        const page = document.getElementById('main-content');
        if (!page) return;
        const pitch = document.getElementById('pitch-input');
        const why = document.getElementById('why-org');
        const questions = document.getElementById('notes-questions');
        const salary = document.getElementById('notes-salary');
        pitch.value = state.notes.pitch || '';
        why.value = state.notes.whyOrg || '';
        questions.value = state.notes.questions || '';
        salary.value = state.notes.salary || '';
        $$('textarea[data-story]', page).forEach((el) => {
          const story = el.dataset.story;
          const field = el.dataset.field;
          if (state.notes.stories[story]) el.value = state.notes.stories[story][field] || '';
        });
        const updateWords = () => {
          const words = pitch.value.trim() ? pitch.value.trim().split(/\s+/).length : 0;
          const chip = document.getElementById('pitch-words');
          if (chip) chip.textContent = `${words} word${words === 1 ? '' : 's'}`;
        };
        updateWords();
        page.addEventListener('input', (e) => {
          const t = e.target;
          if (t.id === 'pitch-input') { state.notes.pitch = t.value; updateWords(); scheduleSave(); }
          else if (t.id === 'why-org') { state.notes.whyOrg = t.value; scheduleSave(); }
          else if (t.id === 'notes-questions') { state.notes.questions = t.value; scheduleSave(); }
          else if (t.id === 'notes-salary') { state.notes.salary = t.value; scheduleSave(); }
          else if (t.dataset && t.dataset.story) {
            const story = t.dataset.story;
            if (!state.notes.stories[story]) state.notes.stories[story] = {};
            state.notes.stories[story][t.dataset.field] = t.value;
            scheduleSave();
          }
        });
        const printBtn = document.getElementById('print-notes');
        if (printBtn) printBtn.addEventListener('click', printNotes);
      }
    };
  }

  function printNotes() {
    const w = window.open('', '_blank', 'width=900,height=1000');
    if (!w) { showToast('Allow pop-ups to print the cheat sheet.', 'warn'); return; }
    const logoUrl = new URL('assets/brand-logo.svg', location.href).href;
    const pre = (v) => `<div class="pre">${esc(v || '-')}</div>`;
    const storyHtml = STORY_DEFS.map((def, i) => {
      const s = (state.notes.stories && state.notes.stories[def.id]) || {};
      const filled = STORY_FIELDS.map(([field, label]) => {
        const val = (s[field] || '').trim();
        if (!val) return '';
        return `<p><strong>${label}:</strong> ${esc(val)}</p>`;
      }).join('');
      if (!filled) return '';
      return `<section><h3>${i + 1}. ${esc(def.title)}</h3>${filled}</section>`;
    }).join('');
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Interview Cheat Sheet — ${esc(META.candidate)}</title>
      <style>
        @page { margin: 18mm 16mm; }
        * { box-sizing: border-box; }
        body { font-family: -apple-system, "Segoe UI", Arial, sans-serif; color: #18241f; line-height: 1.5; font-size: 11.5pt; margin: 0; }
        h1, h2, h3 { font-family: Georgia, "Times New Roman", serif; color: #0f3d33; margin: 0 0 6px; }
        h1 { font-size: 22pt; } h2 { font-size: 14pt; margin-top: 20px; border-bottom: 1px solid #d8d4ca; padding-bottom: 4px; } h3 { font-size: 12pt; margin-top: 12px; }
        .meta { background: #f2f7f4; border: 1px solid #d5e5de; border-radius: 10px; padding: 10px 14px; margin: 10px 0 18px; font-size: 10pt; }
        .print-logo { display: block; width: 190px; height: auto; margin: 0 0 12px; }
        .pre { white-space: pre-wrap; }
        .muted { color: #66736d; font-size: 9.5pt; }
        section { margin-bottom: 12px; break-inside: avoid; }
        p { margin: 3px 0; }
      </style></head><body>
      <img class="print-logo" src="${esc(logoUrl)}" alt="Interview Sprint logo">
      <h1>Interview Cheat Sheet</h1>
      <div class="meta"><strong>${esc(META.candidate)}</strong> · ${esc(META.role)} · Interview preparation<br>
      Rehearse out loud · Keep answers honest and specific · Arrive early</div>
      <h2>90-second pitch</h2>${pre(state.notes.pitch)}
      <h2>Why this organisation?</h2>${pre(state.notes.whyOrg)}
      <h2>STAR stories</h2>${storyHtml || '<p class="muted">No stories filled in yet. Go back to Pitch &amp; Stories and add your real examples.</p>'}
      <h2>Questions to ask the interviewers</h2>${pre(state.notes.questions)}
      <h2>Salary &amp; notice prep</h2>${pre(state.notes.salary)}
      <p class="muted" style="margin-top:24px;">Printed from Interview Sprint · ${esc(new Date().toLocaleString('en-MY'))}</p>
      <script>window.addEventListener('load', function(){ setTimeout(function(){ window.print(); }, 350); });<\/script>
      </body></html>`;
    w.document.open();
    w.document.write(html);
    w.document.close();
  }

  // ---------------------------------------------------------------------------
  // Checklist
  // ---------------------------------------------------------------------------
  function pageChecklist() {
    const cs = checklistStats();
    const p = pct(cs.done, cs.total);
    const sections = DATA.checklistSections.map((sec) => {
      const doneCount = sec.items.filter((item) => isChecklistDone(item)).length;
      const all = doneCount === sec.items.length;
      return `<section class="card checklist-section">
        <div class="card-head">
          <div><div class="eyebrow">${sec.id === 'before' ? 'Before you go' : sec.id === 'pack' ? 'Pack the bag' : 'Logistics'}</div><h2 class="card-title">${esc(sec.title)}</h2><p class="card-sub">${esc(sec.note)}</p></div>
          <span class="badge ${all ? 'badge-ok' : 'badge-neutral'}">${doneCount}/${sec.items.length}</span>
        </div>
        <div class="check-list">
          ${sec.items.map((item) => {
            const done = isChecklistDone(item);
            return `<label class="check-row ${done ? 'is-done' : ''}">
              <input type="checkbox" class="task-check" data-check-id="${esc(item.id)}" ${done ? 'checked' : ''}>
              <span class="check-body"><span class="check-title">${esc(item.title)}</span>${item.meta ? `<span class="check-meta">${esc(item.meta)}</span>` : ''}</span>
            </label>`;
          }).join('')}
        </div>
      </section>`;
    }).join('');
    const html = `
      <div class="page-head">
        <div>
          <div class="eyebrow">${icon('check-square', 14)} Interview-day readiness</div>
          <h1 class="page-title">Nothing left to <em>forget.</em></h1>
          <p class="page-sub">Before-interview prep, what to pack, and logistics. Tick items off as you go — the checklist is saved in this browser.</p>
        </div>
        <div class="head-actions"><a class="btn btn-secondary" href="#/plan">${icon('calendar', 16)} Plan &amp; Schedule</a></div>
      </div>
      <div class="card checklist-overview">
        <div class="checklist-overview-copy"><div class="eyebrow">Packed &amp; ready</div><div class="checklist-big">${cs.done}<small>&nbsp;/ ${cs.total}</small></div></div>
        <div class="checklist-overview-bar"><div class="bar-head"><span>${p}% complete</span><span>${cs.total - cs.done} left</span></div><div class="bar-track"><span class="bar-fill" style="width:${p}%"></span></div><div class="checklist-overview-note">${icon('pin', 14)} Plan your route, check the format, and arrive 15–20 minutes early</div></div>
      </div>
      <div class="checklist-sections">${sections}</div>
      <div class="plan-footnote">${icon('alert', 16)}<p><strong>Never claim a certification you don't hold.</strong> If asked about added advantages (ITIL 4 Foundation, cloud fundamentals), say you are interested in pursuing them — only list what you have actually earned.</p></div>`;
    return {
      label: 'Checklist', docTitle: 'Checklist', html,
      init: () => {
        const main = document.getElementById('main-content');
        if (!main) return;
        main.addEventListener('change', (e) => {
          const cb = e.target.closest('.task-check[data-check-id]');
          if (!cb) return;
          state.checklist[cb.dataset.checkId] = cb.checked;
          saveState();
          rerenderPreserveScroll();
        });
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Settings
  // ---------------------------------------------------------------------------
  function pageSettings() {
    const r = computeReadiness();
    const html = `
      <div class="page-head">
        <div>
          <div class="eyebrow">${icon('settings', 14)} Progress &amp; data</div>
          <h1 class="page-title">Your progress, <em>portable.</em></h1>
          <p class="page-sub">All progress is saved in this browser's localStorage — nothing leaves your device. Export a JSON backup before switching browser or device, or reset to start clean.</p>
        </div>
      </div>
      <div class="settings-grid">
        <div class="card">
          <div class="card-head"><div><div class="eyebrow">Snapshot</div><h2 class="card-title">Current progress</h2></div><span class="badge badge-ok">${r.total}% ready</span></div>
          <div class="settings-stats">
            <div><strong>${r.fundamentals.done}/${r.fundamentals.total}</strong><span>Fundamentals labs</span></div>
            <div><strong>${r.lessonsDone}/${r.lessonCount}</strong><span>Classes complete</span></div>
            <div><strong>${r.quizzesPassed}/${r.lessonCount}</strong><span>Quizzes passed</span></div>
            <div><strong>${r.mockBest == null ? '—' : r.mockBest + '%'}</strong><span>Best mock</span></div>
            <div><strong>${r.drill.got}/${r.drill.total}</strong><span>Interview answers</span></div>
            <div><strong>${r.checkDone}/${r.checkTotal}</strong><span>Checklist packed</span></div>
            <div><strong>${(state.errors || []).filter((e) => !e.reviewed).length}</strong><span>Errors to review</span></div>
            <div><strong>${r.total}%</strong><span>Overall readiness</span></div>
          </div>
        </div>
        <div class="card">
          <div class="card-head"><div><div class="eyebrow">Backup</div><h2 class="card-title">Export / import</h2></div></div>
          <p class="card-sub">Download a backup of everything: fundamentals lab progress, lessons, quiz scores, mock attempts, drill ratings, flashcards, notes, checklist and review queue.</p>
          <div class="btn-row settings-actions">
            <button type="button" class="btn btn-primary" id="export-progress">${icon('printer', 15)} Export progress (.json)</button>
            <label class="btn btn-secondary file-btn">Import backup<input type="file" id="import-progress" accept="application/json,.json"></label>
          </div>
          <p class="side-hint">Importing replaces the current progress in this browser. Only import a file you exported from this app.</p>
        </div>
        <div class="card danger-zone">
          <div class="card-head"><div><div class="eyebrow">Danger zone</div><h2 class="card-title">Reset everything</h2></div></div>
          <p class="card-sub">Clears all Fundamentals lab progress, lessons, quiz scores, mock attempts, notes, checklist and review items in this browser. You will start from a clean slate. This cannot be undone unless you exported a backup.</p>
          <button type="button" class="btn btn-danger" id="reset-progress">Reset all progress</button>
        </div>
      </div>`;
    return {
      label: 'Progress & data', docTitle: 'Progress & data', html,
      init: () => {
        const exportBtn = document.getElementById('export-progress');
        if (exportBtn) exportBtn.addEventListener('click', () => {
          try {
            const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'interview-sprint-progress.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            showToast('Backup downloaded.');
          } catch (err) { showToast('Could not export progress.', 'warn'); }
        });
        const importInput = document.getElementById('import-progress');
        if (importInput) importInput.addEventListener('change', () => {
          const file = importInput.files && importInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(String(reader.result));
              if (!parsed || parsed.version !== 1) throw new Error('Unsupported backup');
              state = normalizeState(parsed);
              saveState();
              applyTheme();
              resetSessions();
              render();
              showToast('Backup imported.');
            } catch (err) { showToast('That file is not a valid Interview Sprint backup.', 'warn'); }
          };
          reader.readAsText(file);
        });
        const resetBtn = document.getElementById('reset-progress');
        if (resetBtn) resetBtn.addEventListener('click', () => {
          if (!window.confirm('Reset ALL progress in this browser? This cannot be undone.')) return;
          state = defaultState();
          saveState();
          applyTheme();
          resetSessions();
          render();
          showToast('All progress reset.');
        });
      }
    };
  }

  function resetSessions() {
    stopMockTimer();
    mockSession = null;
    quizSession = null;
    drillSession = null;
    flashSession = null;
    planDay = null;
    reviewFilter = 'open';
  }

  // ---------------------------------------------------------------------------
  // Not found
  // ---------------------------------------------------------------------------
  function notFoundPage(message) {
    return {
      label: 'Not found', docTitle: 'Not found',
      html: `<div class="card empty-state"><div class="empty-icon">${icon('alert', 26)}</div><h2>${esc(message || 'Page not found')}</h2><p>The page or class you are looking for does not exist.</p><a class="btn btn-primary" href="#/dashboard">Back to dashboard ${icon('arrow-right', 15)}</a></div>`
    };
  }

  // ---------------------------------------------------------------------------
  // Router / render
  // ---------------------------------------------------------------------------
  function parseHash() {
    const raw = (location.hash || '').replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean);
    const route = parts[0] || 'dashboard';
    let param = parts[1] ? decodeURIComponent(parts[1]) : null;
    return { route, param };
  }

  function buildPage(route, param) {
    switch (route) {
      case 'dashboard': return pageDashboard();
      case 'plan': return pagePlan();
      case 'fundamentals': return pageFundamentals();
      case 'fundamental': return pageFundamental(param);
      case 'classes': return pageClasses();
      case 'lesson': return pageLesson(param);
      case 'quiz': return pageQuiz(param);
      case 'mock': return pageMock();
      case 'drill': return pageDrill();
      case 'flashcards': return pageFlashcards();
      case 'review': return pageReview();
      case 'notes': return pageNotes();
      case 'checklist': return pageChecklist();
      case 'settings': return pageSettings();
      default: return notFoundPage('Page not found');
    }
  }

  function render() {
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
    const { route, param } = parseHash();
    if (route !== 'mock') { stopMockTimer(); mockSession = null; }
    const page = buildPage(route, param);
    document.title = `${page.docTitle} · Interview Sprint`;
    const app = document.getElementById('app');
    app.innerHTML = `<div class="app-shell">
      ${sidebarHtml(route)}
      <div class="sidebar-overlay" data-action="close-nav"></div>
      <div class="main">
        ${topbarHtml(page.label)}
        <main class="page" id="main-content" tabindex="-1">${page.html}</main>
      </div>
    </div>`;
    if (typeof page.init === 'function') page.init();
  }

  function rerenderPreserveScroll() {
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }

  // ---------------------------------------------------------------------------
  // Global events
  // ---------------------------------------------------------------------------
  document.addEventListener('click', (e) => {
    const skip = e.target.closest('.skip-link');
    if (skip) {
      e.preventDefault();
      const main = document.getElementById('main-content');
      if (main) { main.focus(); main.scrollIntoView(); }
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'open-nav') { document.body.classList.add('nav-open'); return; }
      if (action === 'close-nav') { document.body.classList.remove('nav-open'); return; }
      if (action === 'toggle-theme') { toggleTheme(); return; }
    }

    const link = e.target.closest('a[href^="#/"]');
    if (link && mockSession && !mockSession.submitted) {
      const targetHash = link.getAttribute('href');
      if (targetHash === location.hash || (location.hash === '' && targetHash === '#/dashboard')) {
        e.preventDefault();
        return;
      }
      if (!window.confirm('Leave the mock assessment? Your current attempt will be discarded.')) {
        e.preventDefault();
        return;
      }
    }

    if (e.target.closest('.nav-link, .brand')) document.body.classList.remove('nav-open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.body.classList.remove('nav-open');
  });

  window.addEventListener('hashchange', () => {
    const { route } = parseHash();
    if (route !== 'quiz') quizSession = null;
    if (route !== 'mock') { stopMockTimer(); mockSession = null; }
    document.body.classList.remove('nav-open');
    render();
    window.scrollTo(0, 0);
  });

  window.addEventListener('beforeunload', (e) => {
    if (mockSession && !mockSession.submitted) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
  window.addEventListener('pagehide', () => { saveState(); });

  // ---------------------------------------------------------------------------
  // Start
  // ---------------------------------------------------------------------------
  applyTheme();
  render();
})();
