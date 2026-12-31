/* Student sign-in and online progress for Mr. Peter Magdy's SAT practice hub.
   Students sign in with the username and password their teacher gave them.
   Their progress on every page is saved online and follows them to any device. */
(function () {
  'use strict';
  const CONFIG = {
    apiKey: 'AIzaSyAnRDExU8A0M-5pJHYeYKPeKQp4h8YI-38',
    authDomain: 'petermagdy-sat.firebaseapp.com',
    projectId: 'petermagdy-sat',
    storageBucket: 'petermagdy-sat.firebasestorage.app',
    messagingSenderId: '217728244283',
    appId: '1:217728244283:web:4908b3d3a6ab20c6cc5a1e'
  };
  const TEACHER = 'petermagdi30@gmail.com';
  const DOMAIN = 'students.petermagdy-sat.app';
  const SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
  const KEYS = ['sat_math_hub_state_v1', 'dsat_tests_v1', 'dsat-math-mock.v1', 'dsat_official_v1', 'hub-notes-v2'];
  const PAGE = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  const IS_TEACHER_PAGE = PAGE === 'teacher';
  const html = document.documentElement;
  html.classList.add('auth-wait');

  const css = `
  html.auth-wait body>*:not(#auth-gate){visibility:hidden!important}
  #auth-gate{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:20px;background:linear-gradient(135deg,#0F172A 0%,#172554 55%,#1E3A8A 100%);font-family:Inter,system-ui,-apple-system,sans-serif;color:#0f172a;overflow:auto}
  #auth-gate .ag-card{width:min(400px,100%);background:#fff;border-radius:22px;padding:28px 24px 24px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)}
  #auth-gate .ag-top{display:flex;align-items:center;gap:12px;margin-bottom:20px}
  #auth-gate .ag-top img{width:54px;height:54px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #facc15}
  #auth-gate .ag-top b{display:block;font-size:18px}
  #auth-gate .ag-top span{font-size:13px;color:#1d4ed8;font-weight:600}
  #auth-gate h1{font-size:21px;margin:0 0 4px;letter-spacing:-.01em}
  #auth-gate p{margin:0 0 16px;color:#475569;font-size:14px;line-height:1.45}
  #auth-gate label{display:block;font-size:13px;font-weight:600;margin:12px 0 6px;color:#334155}
  #auth-gate input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:12px;outline:none;background:#f8fafc}
  #auth-gate input:focus{border-color:#1d4ed8;background:#fff;box-shadow:0 0 0 4px rgba(29,78,216,.12)}
  #auth-gate .ag-pw{position:relative}#auth-gate .ag-pw input{padding-right:62px}
  #auth-gate .ag-show{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:none;color:#1d4ed8;font:600 13px Inter,system-ui,sans-serif;cursor:pointer;padding:6px}
  #auth-gate button.ag-go{width:100%;margin-top:18px;padding:13px;border:0;border-radius:12px;background:#1d4ed8;color:#fff;font:700 16px Inter,system-ui,sans-serif;cursor:pointer}
  #auth-gate button.ag-go:hover{background:#1e40af}#auth-gate button.ag-go:disabled{opacity:.6;cursor:wait}
  #auth-gate .ag-err{margin-top:12px;color:#b91c1c;font-size:13.5px;min-height:18px}
  #auth-gate .ag-small{margin-top:14px;font-size:12.5px;color:#64748b;text-align:center}
  #auth-gate .ag-link{border:0;background:none;color:#1d4ed8;font:600 13px Inter,system-ui,sans-serif;cursor:pointer;padding:0;text-decoration:underline}
  #auth-gate .ag-busy{display:flex;align-items:center;justify-content:center;gap:10px;color:#fff;font-size:15px}
  #auth-gate .ag-spin{width:22px;height:22px;border:3px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:agspin 1s linear infinite}
  @keyframes agspin{to{transform:rotate(360deg)}}
  #auth-chip{position:fixed;left:12px;bottom:12px;z-index:2147482000;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #e2e8f0;border-radius:999px;padding:5px 6px 5px 12px;box-shadow:0 6px 18px rgba(15,23,42,.14);font:600 12.5px Inter,system-ui,sans-serif;color:#0f172a}
  #auth-chip .ac-dot{width:8px;height:8px;border-radius:50%;background:#22c55e}
  #auth-chip .ac-dot.off{background:#f59e0b}
  #auth-chip a,#auth-chip button{border:0;background:#f1f5f9;color:#1e293b;border-radius:999px;padding:5px 10px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none}
  #auth-chip a:hover,#auth-chip button:hover{background:#e2e8f0}
  #auth-chip .ac-av{width:26px;height:26px;border-radius:50%;background:#1d4ed8;color:#fff;display:flex;align-items:center;justify-content:center;font:700 12px Inter,system-ui,sans-serif;flex:none;margin-left:-6px}
  #auth-chip .ac-nm{font-size:13.5px;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #auth-welcome{position:fixed;left:50%;top:84px;transform:translate(-50%,-16px);opacity:0;z-index:2147482001;background:#fff;border:1px solid #e2e8f0;border-left:5px solid #facc15;border-radius:14px;padding:14px 22px;box-shadow:0 18px 40px -10px rgba(15,23,42,.35);font:600 15px Inter,system-ui,sans-serif;color:#0f172a;text-align:center;transition:opacity .35s ease,transform .35s ease;pointer-events:none;max-width:calc(100vw - 32px)}
  #auth-welcome b{display:block;font-size:21px;margin-bottom:2px}
  #auth-welcome span{color:#475569;font-weight:500;font-size:13.5px}
  #auth-welcome.show{opacity:1;transform:translate(-50%,0)}
  .auth-hello{display:block;margin-top:6px;font-weight:700}
  @media print{#auth-chip,#auth-welcome{display:none}}
  `;
  const st = document.createElement('style'); st.textContent = css; (document.head || html).appendChild(st);

  // Put the account name into the hub's own saved state, so its banner,
  // "Student" button and Score Report use the student's real name.
  function setHubName(name) {
    if (!name) return;
    try {
      const k = 'sat_math_hub_state_v1', st = JSON.parse(localStorage.getItem(k) || '{}');
      if (st.studentName !== name) { st.studentName = name; localStorage.setItem(k, JSON.stringify(st)) }
    } catch (e) {}
  }
  if (localStorage.getItem('__sync_user') && localStorage.getItem('__sync_name')) setHubName(localStorage.getItem('__sync_name'));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ready = new Promise(r => { if (document.readyState !== 'loading') r(); else document.addEventListener('DOMContentLoaded', r) });
  function load(src) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('load ' + src)); document.head.appendChild(s) }) }
  let gate = null;
  async function showGate(inner) {
    await ready;
    if (!gate) { gate = document.createElement('div'); gate.id = 'auth-gate'; gate.setAttribute('role', 'dialog'); gate.setAttribute('aria-modal', 'true'); document.body.appendChild(gate) }
    gate.innerHTML = inner; return gate;
  }
  function hideGate() { if (gate) { gate.remove(); gate = null } html.classList.remove('auth-wait') }
  const brand = `<div class="ag-top"><img src="avatar.jpg" alt=""><div><b>Mr. Peter Magdy</b><span>Digital SAT Math</span></div></div>`;
  const busy = msg => showGate(`<div class="ag-busy"><div class="ag-spin"></div>${esc(msg)}</div>`);

  /* ---------- Firebase ---------- */
  let fb = null;
  async function firebaseReady() {
    if (fb) return fb;
    await load(SDK + 'firebase-app-compat.js');
    await Promise.all([load(SDK + 'firebase-auth-compat.js'), load(SDK + 'firebase-firestore-compat.js')]);
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(CONFIG);
    fb = { app, auth: firebase.auth(), db: firebase.firestore() };
    return fb;
  }
  const toEmail = u => u.trim().toLowerCase() + '@' + DOMAIN;
  const toUser = email => (email || '').split('@')[0];
  window.SATAuth = { firebaseReady, toEmail, toUser, TEACHER, DOMAIN, CONFIG, KEYS };

  /* ---------- sign-in screen ---------- */
  function loginForm(err) {
    const teacherBits = IS_TEACHER_PAGE;
    showGate(`<form class="ag-card" id="ag-form" autocomplete="on">${brand}
      <h1>${teacherBits ? 'Teacher sign in' : 'Sign in'}</h1>
      <p>${teacherBits ? 'Use your teacher email and password.' : 'Enter the username and password Mr. Peter gave you.'}</p>
      <label for="ag-u">${teacherBits ? 'Email' : 'Username'}</label>
      <input id="ag-u" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required ${teacherBits ? `type="email" value="${TEACHER}"` : 'type="text"'}>
      <label for="ag-p">Password</label>
      <div class="ag-pw"><input id="ag-p" name="password" type="password" autocomplete="current-password" required><button type="button" class="ag-show" aria-label="Show password">Show</button></div>
      <button class="ag-go" type="submit">Sign in</button>
      <div class="ag-err" role="alert">${esc(err || '')}</div>
      ${teacherBits ? `<div class="ag-small"><button type="button" class="ag-link" id="ag-reset">Forgot password? Email me a reset link</button></div><div class="ag-small">First time? <button type="button" class="ag-link" id="ag-create">Create your teacher account</button></div>` : `<div class="ag-small">Forgot your password? Ask Mr. Peter to reset it.</div>`}
    </form>`).then(g => {
      const f = g.querySelector('#ag-form'), u = g.querySelector('#ag-u'), p = g.querySelector('#ag-p'), e = g.querySelector('.ag-err'), go = g.querySelector('.ag-go');
      (teacherBits ? p : u).focus();
      g.querySelector('.ag-show').onclick = ev => { const s = p.type === 'password'; p.type = s ? 'text' : 'password'; ev.target.textContent = s ? 'Hide' : 'Show' };
      const rs = g.querySelector('#ag-reset');
      if (rs) rs.onclick = async () => {
        e.textContent = '';
        try { const { auth } = await firebaseReady(); await auth.sendPasswordResetEmail(TEACHER); e.style.color = '#15803d'; e.textContent = 'Reset link sent to ' + TEACHER + '. Check your inbox (and spam).' }
        catch (x) { e.style.color = ''; e.textContent = 'Could not send the email. ' + (x.message || '') }
      };
      p.setAttribute('autocomplete', teacherBits ? 'current-password' : 'current-password');
      const c = g.querySelector('#ag-create');
      if (c) c.onclick = async () => {
        if (!c.dataset.armed) { c.dataset.armed = '1'; p.value = ''; p.setAttribute('autocomplete', 'new-password'); p.type = 'text'; p.focus(); e.style.color = '#334155'; e.textContent = 'Type the password you want in the Password box, then tap "Create your teacher account" again.'; return }
        e.textContent = '';
        if (p.value.length < 8) { e.textContent = 'Choose a password of at least 8 characters, then tap "Create your teacher account" again.'; p.focus(); return }
        go.disabled = true;
        try { const { auth } = await firebaseReady(); await auth.createUserWithEmailAndPassword(TEACHER, p.value) }
        catch (x) { go.disabled = false; e.textContent = x.code === 'auth/email-already-in-use' ? 'Your teacher account already exists. Sign in instead.' : 'Could not create the account. ' + (x.message || '') }
      };
      f.onsubmit = async ev => {
        ev.preventDefault(); e.textContent = '';
        let name = u.value.trim();
        if (!name || !p.value) return;
        const email = name.includes('@') ? name.toLowerCase() : toEmail(name);
        go.disabled = true; go.textContent = 'Signing in…';
        try { const { auth } = await firebaseReady(); await auth.signInWithEmailAndPassword(email, p.value) }
        catch (x) {
          go.disabled = false; go.textContent = 'Sign in';
          const bad = /wrong-password|user-not-found|invalid-credential|invalid-login|invalid-email/.test(x.code || '');
          e.textContent = bad ? 'That username or password is not right. Check it and try again.' : x.code === 'auth/too-many-requests' ? 'Too many tries. Wait a minute, then try again.' : x.code === 'auth/network-request-failed' ? 'No internet connection. Check it and try again.' : 'Could not sign in. ' + (x.message || '');
        }
      };
    });
  }

  /* ---------- progress sync ---------- */
  let me = null, lastSent = '', pushTimer = null;
  function snapshot() {
    const data = {};
    for (const k of KEYS) { const v = localStorage.getItem(k); if (v != null && !(k === 'hub-notes-v2' && v.length > 300000)) data[k] = v }
    return data;
  }
  function summary() {
    const s = {};
    try {
      const h = JSON.parse(localStorage.getItem('sat_math_hub_state_v1') || 'null');
      if (h && h.answers) {
        const by = {}; let n = 0, c = 0;
        for (const [id, a] of Object.entries(h.answers)) { const d = id.split('-')[0]; by[d] = by[d] || [0, 0]; by[d][0]++; n++; if (a && a.isCorrect) { by[d][1]++; c++ } }
        s.hub = { answered: n, correct: c, byDomain: by };
      }
    } catch (e) {}
    try {
      if (PAGE === 'tests' && window.S && S.tests && typeof score === 'function') {
        const out = {};
        for (const [k, t] of Object.entries(S.tests)) {
          if (!t) continue;
          const m1 = t.m1 || [], m2 = t.m2 || [];
          out[k] = { phase: t.phase, m1: [score(m1, t), m1.length], m2: m2.length ? [score(m2, t), m2.length] : null, answered: Object.keys(t.ans || {}).length };
        }
        s.tests = out;
      } else {
        const t = JSON.parse(localStorage.getItem('dsat_tests_v1') || 'null');
        if (t && t.tests) { const out = {}; for (const [k, x] of Object.entries(t.tests)) if (x) out[k] = { phase: x.phase, answered: Object.keys(x.ans || {}).length }; s.testsLite = out }
      }
    } catch (e) {}
    try {
      const o = JSON.parse(localStorage.getItem('dsat_official_v1') || 'null');
      if (o) {
        const out = {};
        for (const [k, v] of Object.entries(o)) {
          if (!v || typeof v !== 'object') continue;
          const m = /^(\d+)-(m[12])$/.exec(k); const ans = v.a || v.ans || v;
          let answered = 0, right = null;
          for (const x of Object.values(ans)) if (x !== '' && x != null && typeof x !== 'object') answered++;
          if (m && PAGE === 'papers' && window.OFF && OFF['t' + m[1]] && typeof correct === 'function') {
            right = 0; const md = OFF['t' + m[1]][m[2]];
            if (md && md.q) for (const q of md.q) { const a = ans[q.n]; if (a !== undefined && a !== '' && correct(q, a)) right++ }
          }
          out[k] = { answered, right };
        }
        s.papers = out;
      }
    } catch (e) {}
    try {
      const mk = JSON.parse(localStorage.getItem('dsat-math-mock.v1') || 'null');
      if (mk && mk.phase) s.mock = { phase: mk.phase, answered: Object.keys(mk.ans || {}).length, m1Done: mk.m1Done || '', m2Done: mk.m2Done || '' };
    } catch (e) {}
    return s;
  }
  let lastSummary = {};
  async function push(force) {
    if (!me || me.teacher) return;
    const data = snapshot(), sig = JSON.stringify(data);
    if (!force && sig === lastSent) return;
    try {
      const { db } = await firebaseReady();
      const sm = summary();
      const merged = { ...lastSummary, ...sm }; lastSummary = merged;
      const t = Date.now();
      await db.collection('progress').doc(me.user).set({ data, summary: merged, t, page: PAGE, name: me.name, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: false });
      lastSent = sig; localStorage.setItem('__sync_t', String(t)); setDot(true);
    } catch (e) { setDot(false) }
  }
  async function pull(doc) {
    const d = (doc && doc.data && doc.data()) || null;
    for (const k of KEYS) localStorage.removeItem(k);
    if (d && d.data) for (const [k, v] of Object.entries(d.data)) if (KEYS.includes(k)) localStorage.setItem(k, v);
    localStorage.setItem('__sync_t', String((d && d.t) || 0));
    lastSummary = (d && d.summary) || {};
  }
  function startSync() {
    lastSent = JSON.stringify(snapshot());
    clearInterval(pushTimer); pushTimer = setInterval(() => push(false), 15000);
    // save about 1.5 s after any answer, not just every 15 s
    let soon = null;
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      orig.call(this, k, v);
      if (this === localStorage && KEYS.includes(k)) { clearTimeout(soon); soon = setTimeout(() => push(false), 1500) }
    };
    addEventListener('pagehide', () => push(false));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push(false) });
  }

  /* ---------- signed-in chip ---------- */
  let chip = null;
  function setDot(ok) { const d = chip && chip.querySelector('.ac-dot'); if (d) { d.classList.toggle('off', !ok); d.title = ok ? 'Progress saved online' : 'Not saved yet: will retry' } }
  async function showChip() {
    await ready;
    if (IS_TEACHER_PAGE) return;
    chip = document.createElement('div'); chip.id = 'auth-chip';
    const ini = String(me.name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    chip.innerHTML = `<span class="ac-av">${esc(ini)}</span><span class="ac-nm" title="${esc(me.name)}">${esc(me.name)}</span><span class="ac-dot" title="Progress saved online"></span>${me.teacher ? '<a href="teacher.html">Teacher page</a>' : ''}<button type="button">Sign out</button>`;
    chip.querySelector('button').onclick = signOut;
    document.body.appendChild(chip);
    if (!me.teacher) greet();
  }
  function greet() {
    const first = String(me.name || '').trim().split(/\s+/)[0] || me.name;
    setHubName(me.name);
    const lbl = document.getElementById('student-name-label');
    if (lbl) lbl.textContent = me.name;
    document.querySelectorAll('h1').forEach(h => { if (/^Welcome back,/.test(h.textContent.trim())) h.textContent = `Welcome back, ${me.name}` });
    // landing page line, e.g. "Choose where to start."
    const sub = document.querySelector('.hero p.sub');
    if (sub && !document.querySelector('.auth-hello')) { const h = document.createElement('span'); h.className = 'auth-hello'; h.textContent = `Welcome, ${first}!`; sub.prepend(h) }
    // one welcome pop-up per sign-in
    if (sessionStorage.getItem('__welcomed') === me.user) return;
    sessionStorage.setItem('__welcomed', me.user);
    const w = document.createElement('div'); w.id = 'auth-welcome';
    w.innerHTML = `<b>Welcome, ${esc(first)}! 👋</b><span>Your progress is saved to your account.</span>`;
    document.body.appendChild(w);
    requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('show')));
    setTimeout(() => { w.classList.remove('show'); setTimeout(() => w.remove(), 400) }, 3500);
  }
  async function signOut() {
    try { await push(true) } catch (e) {}
    const { auth } = await firebaseReady();
    if (me && !me.teacher) { for (const k of KEYS) localStorage.removeItem(k); localStorage.removeItem('__sync_user'); localStorage.removeItem('__sync_t') }
    sessionStorage.removeItem('__welcomed');
    await auth.signOut(); location.reload();
  }
  window.SATAuth.signOut = signOut;

  /* ---------- main ---------- */
  (async () => {
    await busy('Loading…');
    let f;
    try { f = await firebaseReady() } catch (e) {
      showGate(`<div class="ag-card">${brand}<h1>Can't connect</h1><p>The practice hub needs the internet to check your sign-in. Check your connection, then try again.</p><button class="ag-go" onclick="location.reload()">Try again</button></div>`);
      return;
    }
    f.auth.onAuthStateChanged(async user => {
      if (!user) { me = null; loginForm(); return }
      const email = (user.email || '').toLowerCase();
      if (email === TEACHER) {
        me = { teacher: true, user: 'teacher', name: 'Mr. Peter (teacher)' };
        if (IS_TEACHER_PAGE) { await ready; hideGate(); if (window.TeacherApp) window.TeacherApp.start(f); return }
        hideGate(); showChip(); return;
      }
      if (IS_TEACHER_PAGE) { loginForm('This page is for the teacher only.'); return }
      if (!email.endsWith('@' + DOMAIN)) { await f.auth.signOut(); return }
      const u = toUser(email);
      await busy('Getting your progress…');
      let ros, prog;
      try {
        ros = await f.db.collection('roster').doc(u).get();
        if (!ros.exists || ros.data().uid !== user.uid) { await f.auth.signOut(); loginForm('This account is not active. Ask Mr. Peter.'); return }
        prog = await f.db.collection('progress').doc(u).get();
      } catch (e) {
        if (localStorage.getItem('__sync_user') === u) { me = { user: u, name: localStorage.getItem('__sync_name') || u }; hideGate(); await showChip(); setDot(false); startSync(); return }
        showGate(`<div class="ag-card">${brand}<h1>Can't load your progress</h1><p>Check your internet connection, then try again.</p><button class="ag-go" onclick="location.reload()">Try again</button></div>`); return;
      }
      me = { user: u, name: (ros.data().name || u) }; localStorage.setItem('__sync_name', me.name);
      const cloudT = (prog.exists && prog.data().t) || 0, localT = +(localStorage.getItem('__sync_t') || 0);
      const switched = localStorage.getItem('__sync_user') !== u;
      if (switched || cloudT > localT) {
        const tries = +(sessionStorage.getItem('__sync_reload') || 0);
        if (tries < 2) {
          await pull(prog); localStorage.setItem('__sync_user', u);
          sessionStorage.setItem('__sync_reload', String(tries + 1)); location.reload(); return;
        }
      }
      sessionStorage.removeItem('__sync_reload');
      lastSummary = (prog.exists && prog.data().summary) || {};
      hideGate(); showChip(); startSync();
      if (!prog.exists) push(true);
    });
  })();
})();
