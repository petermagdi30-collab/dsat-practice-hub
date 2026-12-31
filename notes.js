/* Notes for the practice hub: draw over the question, or open the full whiteboard beside it. */
(function () {
  'use strict';
  const WB_URL = '../Whiteboard/';
  const KEY = 'hub-notes-v2';
  const COLS = ['#1e293b', '#1e6fd9', '#e8436b', '#16a34a', '#f07c00'];
  const ICON = {
    pen: '<path d="M4.5 19.5 5.6 15 16 4.6a2.1 2.1 0 0 1 3 3L8.6 18z" fill="currentColor" fill-opacity=".18"/><path d="M14.3 6.3l3 3M5.6 15l3 3"/>',
    hl: '<path d="M9.5 15.5 7 13l8.5-8.5a2.2 2.2 0 0 1 3 0l.5.5a2.2 2.2 0 0 1 0 3z" fill="currentColor" fill-opacity=".18"/><path d="M7 13l-2.5 4 2 2 4-2.5"/><path d="M3 21.5h12" stroke-width="3" opacity=".45"/>',
    eraser: '<path d="M7.5 20 3.4 15.9a1.8 1.8 0 0 1 0-2.6l9.9-9.9a1.8 1.8 0 0 1 2.6 0l4.1 4.1a1.8 1.8 0 0 1 0 2.6L11 20z"/><path d="M3.4 15.9a1.8 1.8 0 0 1 0-2.6l4.4-4.4 6.7 6.7L10 20H7.5z" fill="currentColor" fill-opacity=".18"/><path d="M7.5 20H21"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    clear: '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3"/>',
    board: '<rect x="2.5" y="3.5" width="19" height="13" rx="1.5" fill="currentColor" fill-opacity=".14"/><path d="M8 21l4-4.5 4 4.5M6.5 8.5c2 3 4-2 6 1s3 0 5-1"/>',
    draw: '<path d="M3 21c3-1 4-4 7-4s2 3 5 3 4-4 6-5"/><path d="M14.5 4.5l3 3L9 16l-4 1 1-4z" fill="currentColor" fill-opacity=".18"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    open: '<path d="M14 4h6v6M20 4l-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  const css = `
  .hn-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:8px;border:1px solid #e2e8f0;background:#fff;color:#334155;font:500 14px Inter,system-ui,sans-serif;cursor:pointer;transition:background .15s,border-color .15s}
  .hn-btn:hover{background:#eff6ff;border-color:#93c5fd;color:#1d4ed8}
  .hn-btn[aria-pressed=true]{background:#1d4ed8;border-color:#1d4ed8;color:#fff}
  .hn-btn svg,.hn-bar svg,.hn-panel svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  @media(max-width:767px){.hn-btn .hn-l{display:none}}
  body.hn-wb .hn-btn .hn-l{display:none}
  #hn-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:60;touch-action:none;cursor:crosshair;display:none}
  body.hn-on #hn-canvas{display:block}
  body.hn-on #hn-canvas.hn-erase{cursor:cell}
  #hn-view{position:fixed;inset:0;width:100vw;height:100vh;z-index:59;pointer-events:none}
  .hn-bar{position:fixed;left:14px;top:50%;transform:translateY(-50%);z-index:61;display:none;flex-direction:column;align-items:center;gap:4px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:8px 6px;box-shadow:0 10px 30px rgba(15,23,42,.15);font:600 10.5px Inter,system-ui,sans-serif;color:#475569}
  body.hn-on .hn-bar{display:flex}
  .hn-bar button{width:52px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0;border:0;border-radius:10px;background:none;color:#334155;cursor:pointer;font:inherit}
  .hn-bar button svg{width:24px;height:24px}
  .hn-bar button:hover{background:#f1f5f9}
  .hn-bar button[aria-pressed=true]{background:#dbeafe;color:#1d4ed8}
  .hn-bar .hn-sw{width:26px;height:26px;padding:0;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #cbd5e1}
  .hn-bar .hn-sw[aria-pressed=true]{box-shadow:0 0 0 2.5px #1d4ed8;background:inherit}
  .hn-bar hr{width:36px;border:0;border-top:1px solid #e2e8f0;margin:3px 0}
  .hn-bar .hn-done{background:#1d4ed8;color:#fff}.hn-bar .hn-done:hover{background:#1e40af}
  .hn-panel{position:fixed;top:0;right:0;bottom:0;width:min(560px,50vw);z-index:63;background:#fff;border-left:1px solid #e2e8f0;box-shadow:-10px 0 30px rgba(15,23,42,.12);display:none;flex-direction:column}
  body.hn-wb .hn-panel{display:flex}
  body.hn-wb{padding-right:min(560px,50vw)}
  .hn-ph{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #e2e8f0;font:700 14px Inter,system-ui,sans-serif;color:#0f172a}
  .hn-ph span{flex:1}
  .hn-ph a,.hn-ph button{display:inline-flex;align-items:center;gap:4px;border:1px solid #e2e8f0;background:#fff;border-radius:8px;padding:5px 8px;color:#334155;font:500 12.5px Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer}
  .hn-panel iframe{flex:1;border:0;width:100%}
  @media(max-width:900px){body.hn-wb{padding-right:0}.hn-panel{width:100vw}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- storage: one drawing per question ---------- */
  let all = {};
  try { all = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { all = {} }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(all)) } catch (e) {} };
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) }
  function pageKey() {
    const badge = [...document.querySelectorAll('span,div')].find(e => /^Question \d+$/.test((e.textContent || '').trim()) && e.children.length === 0);
    if (!badge) return location.pathname + '#page';
    const row = badge.parentElement, stem = row && row.nextElementSibling ? row.nextElementSibling.textContent : '';
    return location.pathname + '#' + hash(badge.textContent + '|' + stem.slice(0, 300));
  }
  function card() {
    const badge = [...document.querySelectorAll('span,div')].find(e => /^Question \d+$/.test((e.textContent || '').trim()) && e.children.length === 0);
    return badge && badge.closest('div[class*="rounded"]');
  }
  function origin() { const c = card(); if (!c) return [-scrollX, -scrollY]; const r = c.getBoundingClientRect(); return [r.left, r.top] }
  let key = pageKey();
  const strokes = () => (all[key] = all[key] || []);

  /* ---------- canvas over the page ---------- */
  const view = document.createElement('canvas'); view.id = 'hn-view';
  const cv = document.createElement('canvas'); cv.id = 'hn-canvas';
  document.body.append(view, cv);
  const g = view.getContext('2d');
  let tool = 'pen', col = COLS[1], cur = null, undo = [];
  function size() { const d = devicePixelRatio || 1; for (const c of [view, cv]) { c.width = innerWidth * d; c.height = innerHeight * d } draw() }
  function draw() {
    const d = devicePixelRatio || 1; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
    const [ox0, oy0] = origin(), ox = -ox0, oy = -oy0;
    for (const s of [...strokes(), ...(cur ? [cur] : [])]) {
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = s.c; g.lineWidth = s.w;
      if (s.t === 'hl') { g.globalAlpha = .35 }
      g.beginPath(); s.p.forEach(([x, y], i) => i ? g.lineTo(x - ox, y - oy) : g.moveTo(x - ox, y - oy));
      if (s.p.length === 1) g.lineTo(s.p[0][0] - ox + .1, s.p[0][1] - oy);
      g.stroke(); g.restore();
    }
  }
  function near(s, x, y) { return s.p.some(([a, b]) => Math.hypot(a - x, b - y) < Math.max(10, s.w)) }
  cv.addEventListener('pointerdown', e => {
    cv.setPointerCapture(e.pointerId);
    const [ax, ay] = origin(), x = e.clientX - ax, y = e.clientY - ay;
    if (tool === 'eraser') { cur = { erase: true }; eraseAt(x, y); return }
    cur = { t: tool, c: tool === 'hl' ? '#facc15' : col, w: tool === 'hl' ? 18 : 3, p: [[x, y]] }; draw();
  });
  cv.addEventListener('pointermove', e => {
    if (!cur) return; const [ax, ay] = origin(), x = e.clientX - ax, y = e.clientY - ay;
    if (cur.erase) { eraseAt(x, y); return }
    cur.p.push([x, y]); draw();
  });
  const end = () => { if (!cur) return; if (!cur.erase) { strokes().push(cur); undo.push(['add']) } cur = null; persist(); draw() };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  function eraseAt(x, y) { const S = strokes(); for (let i = S.length - 1; i >= 0; i--) if (near(S[i], x, y)) { undo.push(['del', S[i], i]); S.splice(i, 1) } draw() }
  addEventListener('scroll', draw, { passive: true }); new ResizeObserver(() => draw()).observe(document.body); addEventListener('resize', size);

  /* follow question changes */
  new MutationObserver(() => { const k = pageKey(); if (k !== key) { key = k; undo = []; draw() } }).observe(document.body, { childList: true, subtree: true, characterData: true });

  /* ---------- drawing toolbar ---------- */
  const bar = document.createElement('div'); bar.className = 'hn-bar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Drawing tools');
  bar.innerHTML = `<button data-t="pen" aria-pressed="true">${svg('pen')}Pen</button><button data-t="hl" aria-pressed="false">${svg('hl')}Highlight</button><button data-t="eraser" aria-pressed="false">${svg('eraser')}Eraser</button><hr>`
    + COLS.map(c => `<button class="hn-sw" data-c="${c}" style="background:${c}" aria-label="Colour" aria-pressed="${c === col}"></button>`).join('')
    + `<hr><button data-a="undo">${svg('undo')}Undo</button><button data-a="clear">${svg('clear')}Clear</button><button data-a="done" class="hn-done">${svg('close')}Done</button>`;
  document.body.appendChild(bar);
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { tool = b.dataset.t; bar.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', x === b)); cv.classList.toggle('hn-erase', tool === 'eraser') }
    if (b.dataset.c) { col = b.dataset.c; if (tool !== 'pen') bar.querySelector('[data-t=pen]').click(); bar.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x === b)) }
    if (b.dataset.a === 'undo') { const u = undo.pop(); const S = strokes(); if (u) { if (u[0] === 'add') S.pop(); else S.splice(u[2], 0, u[1]) } persist(); draw() }
    if (b.dataset.a === 'clear') { if (strokes().length) { undo.push(...strokes().map((s, i) => ['del', s, i]).reverse()); all[key] = [] } persist(); draw() }
    if (b.dataset.a === 'done') setDraw(false);
  });

  /* ---------- whiteboard panel ---------- */
  const panel = document.createElement('aside'); panel.className = 'hn-panel'; panel.setAttribute('aria-label', 'Whiteboard');
  panel.innerHTML = `<div class="hn-ph">${svg('board')}<span>Whiteboard</span><a href="${WB_URL}" target="_blank" rel="noopener">${svg('open')}Full screen</a><button data-a="wbclose" aria-label="Close whiteboard">${svg('close')}</button></div>`;
  document.body.appendChild(panel);
  let frame = null;
  panel.addEventListener('click', e => { if (e.target.closest('[data-a=wbclose]')) setWB(false) });

  /* ---------- header buttons ---------- */
  const drawBtn = document.createElement('button'); drawBtn.className = 'hn-btn'; drawBtn.type = 'button'; drawBtn.setAttribute('aria-pressed', 'false');
  drawBtn.innerHTML = `${svg('draw')}<span class="hn-l">Draw</span>`; drawBtn.title = 'Write notes on the question';
  const wbBtn = document.createElement('button'); wbBtn.className = 'hn-btn'; wbBtn.type = 'button'; wbBtn.setAttribute('aria-pressed', 'false');
  wbBtn.innerHTML = `${svg('board')}<span class="hn-l">Whiteboard</span>`; wbBtn.title = 'Open the whiteboard beside the question';
  function place() {
    const desmos = [...document.querySelectorAll('button')].find(b => /toggleDesmos/.test(b.getAttribute('onclick') || '') && !b.closest('[id*=esmos i]'));
    if (desmos && desmos.parentNode) { desmos.parentNode.insertBefore(drawBtn, desmos); desmos.parentNode.insertBefore(wbBtn, desmos) }
    else { const f = document.createElement('div'); f.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:57;display:flex;gap:8px'; f.append(drawBtn, wbBtn); document.body.appendChild(f) }
  }
  place();
  function setDraw(on) { document.body.classList.toggle('hn-on', on); drawBtn.setAttribute('aria-pressed', on); if (on) { key = pageKey(); draw() } }
  function setWB(on) {
    if (on && !frame) { frame = document.createElement('iframe'); frame.src = WB_URL; frame.title = 'Whiteboard'; frame.allow = 'fullscreen'; panel.appendChild(frame) }
    document.body.classList.toggle('hn-wb', on); wbBtn.setAttribute('aria-pressed', on);
    setTimeout(size, 50);
  }
  drawBtn.addEventListener('click', () => setDraw(!document.body.classList.contains('hn-on')));
  wbBtn.addEventListener('click', () => setWB(!document.body.classList.contains('hn-wb')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('hn-on')) setDraw(false) });
  size();
  window.HubNotes = { setDraw, setWB };
})();
