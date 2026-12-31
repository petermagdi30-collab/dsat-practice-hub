/* Floating Desmos calculator: drag it by its top bar, resize it from the corner handle, or tap the expand button.
   Works with mouse, pen and touch. Remembers its place and size on each page. */
(function () {
  'use strict';
  const DESMOS = 'https://www.desmos.com/testing/cb-sat-ap/graphing';
  const KEY = 'fc-pos:' + location.pathname;
  const css = `
  .fc-on{position:fixed!important;z-index:65!important;resize:none!important;max-width:none!important;max-height:none!important;min-width:0!important;min-height:0!important;box-sizing:border-box;flex-direction:column;overflow:hidden;border-radius:14px;box-shadow:0 22px 50px -12px rgba(15,23,42,.38)!important;background:#fff}
  .fc-on.hidden{display:none!important}
  .fc-on > iframe{flex:1 1 auto;min-height:0;height:auto!important;width:100%!important}
  .fc-handle{cursor:move;touch-action:none;user-select:none;-webkit-user-select:none}
  .fc-grip{position:absolute;right:0;bottom:0;width:30px;height:30px;cursor:nwse-resize;touch-action:none;z-index:3;display:grid;place-items:end;padding:5px;box-sizing:border-box}
  .fc-grip svg{width:16px;height:16px;stroke:#64748b;stroke-width:2;stroke-linecap:round;fill:none}
  .fc-grip:hover svg{stroke:#1d4ed8}
  .fc-gripl{left:0;right:auto;cursor:nesw-resize;place-items:end start;transform:scaleX(-1)}
  .fc-max{border:0;background:rgba(148,163,184,.25);color:inherit;border-radius:7px;width:30px;height:28px;display:inline-grid;place-items:center;cursor:pointer;margin-left:4px;flex:none}
  .fc-max:hover{background:rgba(148,163,184,.45)}
  .fc-max svg{width:16px;height:16px;stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}
  .fc-busy iframe{pointer-events:none!important}
  .fc-busy{user-select:none}
  .fc-own{display:none}
  .fc-own.fc-on{display:flex!important}
  .fc-own header{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#0f172a;color:#fff;font:600 13px Inter,system-ui,sans-serif}
  .fc-own header span{flex:1}
  .fc-own header a,.fc-own header button.fc-x{color:#e2e8f0;background:rgba(148,163,184,.25);border:0;border-radius:7px;padding:5px 9px;text-decoration:none;font:500 12px Inter,system-ui,sans-serif;cursor:pointer}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const ICON_GRIP = '<svg viewBox="0 0 16 16"><path d="M14 6 6 14M14 10l-4 4M14 2 2 14"/></svg>';
  const ICON_MAX = '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  const ICON_MIN = '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null') } catch (e) { return null } }
  function save(r) { try { localStorage.setItem(KEY, JSON.stringify(r)) } catch (e) {} }
  const MINW = 300, MINH = 300;
  function clamp(r) {
    const vw = innerWidth, vh = innerHeight;
    r.w = Math.max(Math.min(MINW, vw - 8), Math.min(r.w, vw - 8));
    r.h = Math.max(Math.min(MINH, vh - 8), Math.min(r.h, vh - 8));
    r.x = Math.max(4 - r.w + 120, Math.min(r.x, vw - 120));
    r.y = Math.max(4, Math.min(r.y, vh - 48));
    return r;
  }
  function apply(p, r) { p.style.left = r.x + 'px'; p.style.top = r.y + 'px'; p.style.width = r.w + 'px'; p.style.height = r.h + 'px'; p.style.right = 'auto'; p.style.bottom = 'auto' }
  function defaultRect() { const w = Math.min(460, innerWidth - 24), h = Math.min(560, innerHeight - 110); return { x: innerWidth - w - 16, y: 76, w, h } }

  /* Make a panel float. panel: the box; handle: its top bar (drag area). */
  function makeFloat(panel, handle) {
    if (panel._fc) { panel._fc.refresh(); return panel._fc }
    panel.classList.add('fc-on'); handle.classList.add('fc-handle');
    let r = clamp(load() || defaultRect()), big = null;
    apply(panel, r);
    if (getComputedStyle(panel).position === 'static') panel.style.position = 'fixed';
    const grip = document.createElement('div'); grip.className = 'fc-grip'; grip.innerHTML = ICON_GRIP; grip.title = 'Drag to resize';
    const gripL = document.createElement('div'); gripL.className = 'fc-grip fc-gripl'; gripL.innerHTML = ICON_GRIP; gripL.title = 'Drag to resize';
    panel.append(grip, gripL);
    const max = document.createElement('button'); max.type = 'button'; max.className = 'fc-max'; max.innerHTML = ICON_MAX; max.title = 'Make bigger'; max.setAttribute('aria-label', 'Make calculator bigger');
    const close = [...handle.querySelectorAll('button,a')].pop();
    if (close) close.parentNode.insertBefore(max, close); else handle.appendChild(max);
    max.addEventListener('click', e => {
      e.stopPropagation();
      if (big) { r = big; big = null; max.innerHTML = ICON_MAX; max.title = 'Make bigger' }
      else { big = { ...r }; r = { x: Math.round(innerWidth * .04), y: 64, w: Math.round(innerWidth * .92), h: innerHeight - 80 }; max.innerHTML = ICON_MIN; max.title = 'Make smaller' }
      r = clamp(r); apply(panel, r); save(r);
    });
    function track(el, onMove) {
      el.addEventListener('pointerdown', e => {
        if (e.button > 0 || e.target.closest('button,a,input,select')) return;
        e.preventDefault(); el.setPointerCapture(e.pointerId);
        const sx = e.clientX, sy = e.clientY, s = { ...r }; document.body.classList.add('fc-busy'); panel.classList.add('fc-busy');
        const mv = ev => { r = clamp(onMove(s, ev.clientX - sx, ev.clientY - sy)); apply(panel, r) };
        const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); document.body.classList.remove('fc-busy'); panel.classList.remove('fc-busy'); big = null; max.innerHTML = ICON_MAX; save(r) };
        el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      });
    }
    track(handle, (s, dx, dy) => ({ ...s, x: s.x + dx, y: s.y + dy }));
    track(grip, (s, dx, dy) => ({ ...s, w: s.w + dx, h: s.h + dy }));
    track(gripL, (s, dx, dy) => ({ ...s, x: s.x + Math.min(dx, s.w - MINW), w: Math.max(MINW, s.w - dx), h: s.h + dy }));
    addEventListener('resize', () => { r = clamp(r); apply(panel, r) });
    panel._fc = { refresh() { r = clamp(r); apply(panel, r) } };
    return panel._fc;
  }

  /* Each page's calculator */
  function hub() {
    const p = document.getElementById('desmos-panel'), h = document.getElementById('desmos-header');
    if (!p || !h) return false;
    makeFloat(p, h);
    const tip = p.querySelector('.pointer-events-none'); if (tip) tip.style.display = 'none';
    return true;
  }
  function tests() {
    const p = document.getElementById('calc'); if (!p || !document.getElementById('cframe')) return false;
    const h = p.querySelector('header'); if (!h) return false;
    const cs = getComputedStyle(p);
    if (cs.display !== 'none') makeFloat(p, h);
    new MutationObserver(() => { if (p.style.display === 'flex' && !p._fc) makeFloat(p, h) }).observe(p, { attributes: true, attributeFilter: ['style'] });
    return true;
  }
  function mock() {
    const fix = () => {
      const f = document.querySelector('.satx-panel iframe[title*="Desmos"]'); if (!f) return;
      const panel = f.closest('.satx-panel'), aside = f.closest('.satx-panels');
      if (!panel || panel._fcDone) return;
      panel._fcDone = true;
      aside.style.position = 'static'; panel.style.display = 'flex';
      const head = panel.firstElementChild && panel.firstElementChild !== f ? panel.firstElementChild : panel;
      makeFloat(panel, head);
      const exam = document.querySelector('.satx-exam'); if (exam) exam.classList.add('fc-nopanel');
    };
    new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });
    const s2 = document.createElement('style');
    s2.textContent = '.satx-panels:has(.satx-panel.fc-on:only-child){width:0!important;min-width:0!important;flex:0 0 0!important;border:0!important;padding:0!important;overflow:visible!important}';
    document.head.appendChild(s2);
    return true;
  }
  let own = null;
  function ownPanel() {
    if (own) return own;
    own = document.createElement('div'); own.className = 'fc-own';
    own.innerHTML = `<header><span>Desmos graphing calculator</span><a href="${DESMOS}" target="_blank" rel="noopener">Open tab ↗</a><button type="button" class="fc-x" aria-label="Close calculator">✕</button></header><iframe title="Desmos graphing calculator" style="border:0"></iframe>`;
    document.body.appendChild(own);
    own.querySelector('.fc-x').addEventListener('click', () => own.classList.remove('fc-on'));
    return own;
  }
  function papers() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href*="desmos.com"]'); if (!a || a.closest('.fc-own')) return;
      e.preventDefault();
      const p = ownPanel(), f = p.querySelector('iframe');
      if (p.classList.contains('fc-on')) { p.classList.remove('fc-on'); return }
      if (!f.src) f.src = DESMOS;
      p.classList.add('fc-on'); makeFloat(p, p.querySelector('header'));
    }, true);
    return true;
  }
  const mode = (document.currentScript && document.currentScript.dataset.mode) || '';
  const run = () => ({ hub, tests, mock, papers }[mode] || hub)();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
