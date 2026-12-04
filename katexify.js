/* Converts the hub's HTML maths (span.math, .frac, .sqrt, sup/sub) into KaTeX on the fly. */
(function () {
  var CSS = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css';
  var JS = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js';
  var MAP = { '\u2212': '-', '\u00D7': '\\times ', '\u00F7': '\\div ', '\u03C0': '\\pi ', '\u2264': '\\le ', '\u2265': '\\ge ', '\u2260': '\\ne ', '\u2248': '\\approx ',
    '\u00B0': '^{\\circ}', '\u2220': '\\angle ', '\u221A': '\\sqrt{}', '\u03B8': '\\theta ', '\u221E': '\\infty ', '\u25B3': '\\triangle ', '\u00B7': '\\cdot ', '\u2245': '\\cong ',
    '\u2225': '\\parallel ', '\u22A5': '\\perp ', '\u2192': '\\to ', '\u00B1': '\\pm ', '\u03B1': '\\alpha ', '\u03B2': '\\beta ', '\u03C3': '\\sigma ', '\u03BC': '\\mu ', '\u0394': '\\Delta ',
    '\u2113': '\\ell ', '\u00B2': '^{2}', '\u00B3': '^{3}', '\u2009': '\\,', '\u00A0': '~', '\u2022': '\\cdot ', '\u2013': '-', '\u2014': '-', '\u2032': "'", '\u2034': "'''", '\u00BD': '\\frac{1}{2}' };
  function esc(s) { return s.replace(/([#$%&_{}])/g, '\\$1'); }
  function text(t) {
    var out = '', parts = t.split(/([A-Za-z][A-Za-z]+(?:[ ,.'\u2019-]+[A-Za-z][A-Za-z]+)*)/);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (i % 2 === 1) { out += '\\text{' + esc(p).replace(/\u2019/g, "'") + '}'; continue; }
      for (var j = 0; j < p.length; j++) {
        var c = p[j];
        if (MAP[c] !== undefined) out += MAP[c];
        else if (c === '\\') out += '\\backslash ';
        else if (c === '^') out += '\\^{}';
        else if (c === '~') out += '\\sim ';
        else if (c === '<') out += '<';
        else if (/[#$%&_{}]/.test(c)) out += '\\' + c;
        else out += c;
      }
    }
    return out;
  }
  function kids(n) {
    var s = '', prev = '';
    for (var c = n.firstChild; c; c = c.nextSibling) {
      var k = c.nodeType === 1 ? (c.tagName === 'SUP' ? 'sup' : c.tagName === 'SUB' ? 'sub' : '') : '';
      if (k && k === prev) s += '{}';
      prev = k;
      s += node(c);
    }
    return s;
  }
  function node(n) {
    if (n.nodeType === 3) return text(n.nodeValue);
    if (n.nodeType !== 1) return '';
    var tag = n.tagName.toLowerCase(), cl = n.className || '';
    if (tag === 'sup') return '^{' + kids(n) + '}';
    if (tag === 'sub') return '_{' + kids(n) + '}';
    if (tag === 'br') return '\\quad ';
    if (typeof cl === 'string' && /(^|\s)frac(\s|$)/.test(cl)) {
      var sp = [].filter.call(n.children, function (x) { return x.tagName === 'SPAN'; });
      if (sp.length >= 2) return '\\dfrac{' + node2(sp[0]) + '}{' + node2(sp[1]) + '}';
    }
    if (typeof cl === 'string' && /(^|\s)sqrt(\s|$)/.test(cl)) {
      var idx = n.querySelector(':scope > .sup-root'), body = n.querySelector(':scope > .sqrt-body');
      var b = body ? kids(body) : '';
      return (idx ? '\\sqrt[' + kids(idx) + ']{' + b + '}' : '\\sqrt{' + b + '}');
    }
    if (typeof cl === 'string' && /sup-root/.test(cl)) return '';
    return kids(n);
  }
  function node2(n) { return kids(n); }
  var ready = false, waiting = [];
  function load() {
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; document.head.appendChild(l);
    var s = document.createElement('script'); s.src = JS; s.onload = function () { ready = true; run(document.body); };
    document.head.appendChild(s);
  }
  function convertEl(el) {
    if (el.getAttribute('data-kx')) return;
    el.setAttribute('data-kx', '1');
    var tex = kids(el).replace(/\s+/g, ' ').trim();
    if (!tex) return;
    try { var h = window.katex.renderToString(tex, { throwOnError: true, strict: 'ignore', output: 'html' }); el.innerHTML = h; el.classList.add('kx'); }
    catch (e) { el.setAttribute('data-kx', 'err'); }
  }
  function run(root) {
    if (!ready || !root || !root.querySelectorAll) return;
    var all = root.querySelectorAll('.math, .frac, .sqrt');
    [].forEach.call(all, function (el) {
      if (el.closest('.kx') || el.closest('[data-kx]') && el.closest('[data-kx]') !== el) return;
      var p = el.parentElement;
      if (p && p.closest('.math') && p.closest('.math') !== el) return;
      if (el.classList.contains('frac') || el.classList.contains('sqrt')) { if (el.closest('.math')) return; }
      convertEl(el);
    });
  }
  var pend = false;
  function sched() { if (pend) return; pend = true; (window.requestAnimationFrame || setTimeout)(function () { pend = false; run(document.body); }); }
  document.addEventListener('DOMContentLoaded', function () { load(); new MutationObserver(sched).observe(document.body, { childList: true, subtree: true }); });
  if (document.readyState !== 'loading') { load(); new MutationObserver(sched).observe(document.body, { childList: true, subtree: true }); }
  window.katexify = run;
})();
