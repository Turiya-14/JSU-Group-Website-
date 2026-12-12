/* ==========================================================================
   JSU — Page transitions: "the gates"
   On an internal page link: the gates close (0.45s), the mark shows at the
   seam, a flag goes into sessionStorage['jsu:gates'], then we navigate.
   On arrival the head script has seen the flag, removed it and set
   html.is-gated (and skipped the logo preloader on index.html), so the page
   paints closed; here the gates open (0.55s) and JSU.gatesOpened resolves,
   which is when main.js plays the hero or heading reveals.
   Skipped: modifier or middle clicks, target="_blank", downloads, same-page
   hash links, tel:/mailto:, other sites. Reduced motion: a 150ms fade (CSS).
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});
  var root = d.documentElement;
  var gates = d.querySelector('[data-gates]');
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CLOSE = reduce ? 150 : 450, OPEN = reduce ? 150 : 550;

  var resolveOpened;
  JSU.gatesOpened = new Promise(function (r) { resolveOpened = r; });
  JSU.isGated = root.classList.contains('is-gated');

  function open() {
    if (!gates || !root.classList.contains('is-gated')) { root.classList.remove('is-gated'); resolveOpened(); return; }
    w.requestAnimationFrame(function () {
      w.requestAnimationFrame(function () { gates.classList.add('is-opening'); });
    });
    w.setTimeout(function () {
      root.classList.remove('is-gated');
      gates.classList.remove('is-opening');
      resolveOpened();
    }, OPEN + 60);
  }
  // Open once the fonts are in (at most 600ms), so nothing reflows behind the seam.
  if (JSU.isGated) {
    var fontsIn = d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve();
    Promise.race([fontsIn, new Promise(function (r) { w.setTimeout(r, 600); })]).then(open);
  } else {
    resolveOpened();
  }

  function internal(a) {
    if (!a || !a.href || a.hasAttribute('download') || a.hasAttribute('data-no-gates')) return false;
    var t = a.getAttribute('target');
    if (t && t !== '_self') return false;
    var raw = a.getAttribute('href') || '';
    if (/^(mailto:|tel:|javascript:|#)/i.test(raw)) return false;
    var url;
    try { url = new URL(a.href, w.location.href); } catch (e) { return false; }
    if (url.protocol !== w.location.protocol) return false;
    if (/^https?:$/.test(url.protocol) && url.host !== w.location.host) return false;
    if (url.pathname === w.location.pathname && url.search === w.location.search) return false;   // same page (hash)
    return true;
  }

  var leaving = false;
  d.addEventListener('click', function (e) {
    if (leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!gates || !internal(a)) return;
    e.preventDefault();
    leaving = true;
    gates.classList.add('is-closing');
    try { w.sessionStorage.setItem('jsu:gates', '1'); } catch (err) { /* storage off: the next page just appears */ }
    w.setTimeout(function () { w.location.href = a.href; }, CLOSE + 30);
  });

  // Back/forward cache: a restored page must not stay closed
  w.addEventListener('pageshow', function (e) {
    if (!e.persisted || !gates) return;
    leaving = false;
    gates.classList.remove('is-closing', 'is-opening');
    root.classList.remove('is-gated');
  });

  /* Prefetch (http(s) only; file:// loads from disk anyway): the home page once
     this page is idle, and any internal page as soon as a pointer, finger or
     keyboard focus reaches its link, so the next page is already in the cache
     when the gates close. Skipped on Save-Data and 2G connections. */
  if (/^https?:$/.test(w.location.protocol)) {
    var conn = w.navigator.connection;
    var frugal = !!conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''));
    var fetched = {};
    var prefetch = function (href) {
      var url;
      try { url = new URL(href, w.location.href); } catch (err) { return; }
      url.hash = '';
      if (fetched[url.href] || url.href === w.location.href.split('#')[0]) return;
      fetched[url.href] = true;
      var l = d.createElement('link');
      l.rel = 'prefetch'; l.href = url.href; l.as = 'document';
      d.head.appendChild(l);
    };
    var onIntent = function (e) {
      var a = e.target.closest ? e.target.closest('a[href]') : null;
      if (internal(a)) prefetch(a.href);
    };
    if (!frugal) {
      d.addEventListener('pointerover', onIntent, { passive: true });
      d.addEventListener('touchstart', onIntent, { passive: true });
      d.addEventListener('focusin', onIntent);
      var home = new URL('index.html', w.location.href).href;
      if (!/\/(index\.html)?$/.test(w.location.pathname)) {
        var idle = function () { prefetch(home); };
        w.addEventListener('load', function () {
          if (w.requestIdleCallback) w.requestIdleCallback(idle, { timeout: 4000 }); else w.setTimeout(idle, 1500);
        });
      }
    }
  }
})(window, document);
