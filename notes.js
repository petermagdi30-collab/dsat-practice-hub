/* Notes for the practice hub: draw over each question and save the notes as a PDF. */
(function () {
  'use strict';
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
    open: '<path d="M14 4h6v6M20 4l-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    pdf: '<path d="M6 2.5h8.5L19 7v14.5H6z" fill="currentColor" fill-opacity=".14"/><path d="M14.5 2.5V7H19M9 12v5M9 12h1.5a1.5 1.5 0 0 1 0 3H9M14 12v5h1a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2z"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  const css = `
  .hn-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:8px;border:1px solid #e2e8f0;background:#fff;color:#334155;font:500 14px Inter,system-ui,sans-serif;cursor:pointer;transition:background .15s,border-color .15s}
  .hn-btn:hover{background:#eff6ff;border-color:#93c5fd;color:#1d4ed8}
  .hn-btn{background:linear-gradient(150deg,#fb923c,#f97316 55%,#ea580c);border-color:#ea580c;color:#fff;font-weight:600;box-shadow:0 2px 6px rgba(234,88,12,.3)}
  .hn-btn:hover{background:linear-gradient(150deg,#fdba74,#fb923c 55%,#f97316);border-color:#f97316;color:#fff}
  .hn-btn[aria-pressed=true]{background:#c2410c;border-color:#9a3412;color:#fff;box-shadow:inset 0 2px 4px rgba(0,0,0,.25)}
  .hn-btn svg,.hn-bar svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .hn-wrap{display:inline-flex;gap:6px;align-items:center;margin-left:2px}
  .hn-wrap.hn-float{position:fixed;right:14px;bottom:76px;z-index:57;margin:0;filter:drop-shadow(0 4px 12px rgba(15,23,42,.18))}
  @media(max-width:767px){.hn-btn .hn-l{display:none}}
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
  .hn-menu{position:fixed;z-index:64;background:#fff;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 12px 30px rgba(15,23,42,.18);padding:8px;display:flex;flex-direction:column;gap:4px;min-width:230px;font:500 13.5px Inter,system-ui,sans-serif}
  .hn-menu b{font-size:12px;color:#64748b;padding:2px 8px 4px}
  .hn-menu button{text-align:left;border:0;background:none;padding:9px 10px;border-radius:8px;cursor:pointer;color:#0f172a;font:inherit}
  .hn-menu button:hover{background:#eff6ff;color:#1d4ed8}
  .hn-menu .hn-wipe{color:#b91c1c;font-size:12.5px;border-top:1px solid #f1f5f9;border-radius:0 0 8px 8px;margin-top:2px}
  .hn-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);background:#0f172a;color:#fff;padding:10px 16px;border-radius:10px;font:500 13.5px Inter,system-ui,sans-serif;z-index:70;opacity:0;pointer-events:none;transition:.2s}
  .hn-toast.show{opacity:1;transform:translateX(-50%)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- storage: one drawing per question ---------- */
  let all = {};
  try { all = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { all = {} }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(all)) } catch (e) {} };
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) }
  const CFG = (document.currentScript && document.currentScript.dataset) || {};
  function hubBadge() { return [...document.querySelectorAll('span,div')].find(e => /^Question \d+$/.test((e.textContent || '').trim()) && e.children.length === 0) }
  function card() {
    if (CFG.card) { return [...document.querySelectorAll(CFG.card)].find(e => e.offsetParent) || null }
    const badge = hubBadge(); return badge && badge.closest('div[class*="rounded"]');
  }
  function label() {
    const c = card(); if (!c) return '';
    const m = (c.innerText || '').match(/Question\s*\d+(\s*of\s*\d+)?/) || (document.body.innerText || '').match(/Question\s*\d+\s*of\s*\d+/);
    return m ? m[0].replace(/\s+/g, ' ') : '';
  }
  function pageKey() {
    if (!CFG.card) {
      const badge = hubBadge();
      if (!badge) return location.pathname + '#page';
      const row = badge.parentElement, stem = row && row.nextElementSibling ? row.nextElementSibling.textContent : '';
      return location.pathname + '#' + hash(badge.textContent + '|' + stem.slice(0, 300));
    }
    const c = card(); if (!c) return location.pathname + '#page';
    return location.pathname + '#' + hash((c.innerText || '').replace(/\d{1,2}:\d{2}/g, '').slice(0, 400));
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
  const end = () => { if (!cur) return; if (!cur.erase) { strokes().push(cur); undo.push(['add']) } cur = null; persist(); draw(); snapSoon() };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  function eraseAt(x, y) { const S = strokes(); for (let i = S.length - 1; i >= 0; i--) if (near(S[i], x, y)) { undo.push(['del', S[i], i]); S.splice(i, 1) } draw() }
  addEventListener('scroll', draw, { passive: true }); new ResizeObserver(() => draw()).observe(document.body); addEventListener('resize', size);

  /* follow question changes */
  new MutationObserver(() => { const k = pageKey(); if (k !== key) { key = k; undo = []; draw() } placeSoon() }).observe(document.body, { childList: true, subtree: true, characterData: true });

  /* ---------- drawing toolbar ---------- */
  const bar = document.createElement('div'); bar.className = 'hn-bar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Drawing tools');
  bar.innerHTML = `<button data-t="pen" aria-pressed="true">${svg('pen')}Pen</button><button data-t="hl" aria-pressed="false">${svg('hl')}Highlight</button><button data-t="eraser" aria-pressed="false">${svg('eraser')}Eraser</button><hr>`
    + COLS.map(c => `<button class="hn-sw" data-c="${c}" style="background:${c}" aria-label="Colour" aria-pressed="${c === col}"></button>`).join('')
    + `<hr><button data-a="undo">${svg('undo')}Undo</button><button data-a="clear">${svg('clear')}Clear</button><button data-a="pdf">${svg('pdf')}PDF</button><button data-a="done" class="hn-done">${svg('close')}Done</button>`;
  document.body.appendChild(bar);
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { tool = b.dataset.t; bar.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', x === b)); cv.classList.toggle('hn-erase', tool === 'eraser') }
    if (b.dataset.c) { col = b.dataset.c; if (tool !== 'pen') bar.querySelector('[data-t=pen]').click(); bar.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x === b)) }
    if (b.dataset.a === 'undo') { const u = undo.pop(); const S = strokes(); if (u) { if (u[0] === 'add') S.pop(); else S.splice(u[2], 0, u[1]) } persist(); draw(); snapSoon() }
    if (b.dataset.a === 'clear') { if (strokes().length) { undo.push(...strokes().map((s, i) => ['del', s, i]).reverse()); all[key] = [] } persist(); draw(); snapSoon() }
    if (b.dataset.a === 'done') setDraw(false);
    if (b.dataset.a === 'pdf') pdfMenu(b);
  });


  /* ---------- PDF of the questions with notes ---------- */
  const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/';
  const libs = {};
  function load(src) { return libs[src] || (libs[src] = new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = src; sc.onload = ok; sc.onerror = () => { delete libs[src]; no(new Error('load')) }; document.head.appendChild(sc) })) }
  const needLibs = () => Promise.all([load(CDN + 'html2canvas/1.4.1/html2canvas.min.js'), load(CDN + 'jspdf/2.5.1/jspdf.umd.min.js')]);
  /* snapshots kept in IndexedDB, one per question */
  let dbp = null;
  function db() { return dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('hub-notes', 1); r.onupgradeneeded = () => r.result.createObjectStore('snaps', { keyPath: 'key' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) })) }
  async function dbDo(mode, fn) { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('snaps', mode), st = t.objectStore('snaps'), r = fn(st); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error) }) }
  let sn = 0; function snapSoon() { clearTimeout(sn); sn = setTimeout(() => snap().catch(() => {}), 700) }
  async function snap() {
    const k = key, S = strokes();
    if (!S.length) { await dbDo('readwrite', st => st.delete(k)); return null }
    await needLibs();
    const c = card(), [ox, oy] = origin(), pg = [ox + scrollX, oy + scrollY];
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    if (c) { const r = c.getBoundingClientRect(); x0 = r.left + scrollX; y0 = r.top + scrollY; x1 = r.right + scrollX; y1 = r.bottom + scrollY }
    for (const s of S) for (const [x, y] of s.p) { x0 = Math.min(x0, x + pg[0] - 12); y0 = Math.min(y0, y + pg[1] - 12); x1 = Math.max(x1, x + pg[0] + 12); y1 = Math.max(y1, y + pg[1] + 12) }
    x0 = Math.max(0, x0 - 8); y0 = Math.max(0, y0 - 8);
    const w = Math.ceil(x1 - x0 + 8), h = Math.ceil(y1 - y0 + 8), sc = 2;
    const shot = await html2canvas(document.body, { x: x0, y: y0, width: w, height: h, scale: sc, backgroundColor: '#ffffff', logging: false, useCORS: true, onclone: d => { const z = d.createElement('style'); z.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}'; d.head.appendChild(z) },
      ignoreElements: el => el.id === 'hn-view' || el.id === 'hn-canvas' || (el.classList && (el.classList.contains('hn-bar') || el.classList.contains('hn-wrap') || el.classList.contains('hn-menu'))) });
    const g2 = shot.getContext('2d'); g2.setTransform(sc, 0, 0, sc, (pg[0] - x0) * sc, (pg[1] - y0) * sc);
    for (const s of S) { g2.save(); g2.lineCap = 'round'; g2.lineJoin = 'round'; g2.strokeStyle = s.c; g2.lineWidth = s.w; if (s.t === 'hl') g2.globalAlpha = .35; g2.beginPath(); s.p.forEach(([x, y], i) => i ? g2.lineTo(x, y) : g2.moveTo(x, y)); if (s.p.length === 1) g2.lineTo(s.p[0][0] + .1, s.p[0][1]); g2.stroke(); g2.restore() }
    const rec = { key: k, page: location.pathname, title: label() || 'Question', head: (document.title || '').replace(/\s*-\s*Digital SAT Math$/, ''), t: Date.now(), img: shot.toDataURL('image/jpeg', .9), w: shot.width, h: shot.height };
    await dbDo('readwrite', st => st.put(rec)); return rec;
  }
  async function saved() { const list = await dbDo('readonly', st => st.getAll()); return (list || []).filter(r => r.page === location.pathname).sort((a, b) => a.t - b.t) }
  function toast(msg) { let t = document.querySelector('.hn-toast'); if (!t) { t = document.createElement('div'); t.className = 'hn-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t) } t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600) }
  async function exportPDF(which) {
    closeMenu(); toast('Making your PDF…');
    try {
      await needLibs();
      let pages;
      if (which === 'this') { const r = await snap(); pages = r ? [r] : [] }
      else { if (strokes().length) await snap(); pages = await saved() }
      if (!pages.length) { toast('Write some notes first, then save the PDF.'); return }
      const { jsPDF } = window.jspdf, doc = new jsPDF({ unit: 'mm', format: 'a4' }), W = 210, H = 297, M = 14;
      pages.forEach((r, i) => {
        if (i) doc.addPage();
        doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(15, 23, 42); doc.text(r.title, M, M + 2);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(100, 116, 139); doc.text(r.head + '  ·  ' + new Date(r.t).toLocaleDateString(), M, M + 7);
        const maxW = W - 2 * M, maxH = H - 2 * M - 12; let iw = maxW, ih = iw * r.h / r.w; if (ih > maxH) { ih = maxH; iw = ih * r.w / r.h }
        doc.addImage(r.img, 'JPEG', M + (maxW - iw) / 2, M + 12, iw, ih);
      });
      const d = new Date(), nm = `SAT notes ${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.pdf`;
      doc.save(nm); toast(pages.length === 1 ? 'PDF saved: 1 page' : `PDF saved: ${pages.length} pages`);
    } catch (e) { toast('Could not make the PDF. Check your internet connection and try again.') }
  }
  let menu = null;
  function closeMenu() { if (menu) { menu.remove(); menu = null } }
  async function pdfMenu(btn) {
    if (menu) { closeMenu(); return }
    const n = (await saved()).filter(r => r.key !== key).length + (strokes().length ? 1 : 0);
    menu = document.createElement('div'); menu.className = 'hn-menu'; menu.setAttribute('role', 'menu');
    menu.innerHTML = `<b>Save as PDF</b><button data-p="this" role="menuitem">This question</button><button data-p="all" role="menuitem">All questions with notes${n ? ` (${n})` : ''}</button><button data-p="wipe" role="menuitem" class="hn-wipe">Delete all saved notes</button>`;
    const r = btn.getBoundingClientRect(); menu.style.left = (r.right + 10) + 'px'; menu.style.top = Math.min(innerHeight - 180, r.top - 20) + 'px';
    document.body.appendChild(menu);
    menu.addEventListener('click', async e => {
      const b = e.target.closest('[data-p]'); if (!b) return;
      if (b.dataset.p === 'wipe') {
        if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Tap again to delete every note on this page'; return }
        for (const k of Object.keys(all)) if (k.startsWith(location.pathname + '#')) delete all[k];
        persist(); const list = await saved(); await dbDo('readwrite', st => { list.forEach(x => st.delete(x.key)) }); undo = []; draw(); closeMenu(); toast('All notes on this page deleted'); return;
      }
      exportPDF(b.dataset.p);
    });
  }
  document.addEventListener('pointerdown', e => { if (menu && !e.target.closest('.hn-menu') && !e.target.closest('[data-a=pdf]')) closeMenu() }, true);
  /* ---------- header buttons ---------- */
  const drawBtn = document.createElement('button'); drawBtn.className = 'hn-btn'; drawBtn.type = 'button'; drawBtn.setAttribute('aria-pressed', 'false');
  drawBtn.innerHTML = `${svg('draw')}<span class="hn-l">Draw</span>`; drawBtn.title = 'Write notes on the question';
  const wrap = document.createElement('span'); wrap.className = 'hn-wrap'; wrap.append(drawBtn);
  function anchor() {
    if (CFG.anchor === 'none') return null;
    if (CFG.anchor) return [...document.querySelectorAll(CFG.anchor)].find(e => e.offsetParent);
    return [...document.querySelectorAll('button')].find(b => b.offsetParent && (/toggleDesmos/.test(b.getAttribute('onclick') || '') || /^(Desmos|Calculator)$/.test(b.textContent.trim())) && true);
  }
  function place() {
    const has = !!card() || !CFG.card;
    wrap.style.display = has ? '' : 'none';
    if (!has) { if (document.body.classList.contains('hn-on')) setDraw(false); return }
    const a = anchor();
    if (a && a.parentNode) { if (wrap.parentNode !== a.parentNode || a.parentNode.lastElementChild !== wrap) a.parentNode.appendChild(wrap); wrap.classList.remove('hn-float') }
    else if (!wrap.classList.contains('hn-float') || !wrap.parentNode) { wrap.classList.add('hn-float'); document.body.appendChild(wrap) }
  }
  let pt = 0; function placeSoon() { clearTimeout(pt); pt = setTimeout(() => { if (typeof place === 'function') place() }, 120) }
  place();
  function setDraw(on) { document.body.classList.toggle('hn-on', on); drawBtn.setAttribute('aria-pressed', on); if (on) { key = pageKey(); draw() } }
  drawBtn.addEventListener('click', () => setDraw(!document.body.classList.contains('hn-on')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('hn-on')) setDraw(false) });
  size();
  window.HubNotes = { setDraw };
})();
