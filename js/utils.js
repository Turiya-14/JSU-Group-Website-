/* ==========================================================================
   JSU — utils: shared namespace and helpers
   Classic script (no modules) so the site runs from file://.
   Load order: vendor → utils → preloader → nav → hero → sections → main
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  /* GSAP equivalents of the CSS easing tokens:
     --ease-out    cubic-bezier(.16,1,.3,1)  ≈ expo.out
     --ease-in-out cubic-bezier(.65,0,.35,1) ≈ power2.inOut (cubic)          */
  JSU.EASE = { out: 'expo.out', inOut: 'power2.inOut' };

  JSU.reduceMotion = w.matchMedia('(prefers-reduced-motion: reduce)').matches;

  JSU.qs = function (sel, root) { return (root || d).querySelector(sel); };
  JSU.qsa = function (sel, root) { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); };
  JSU.clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };

  /* Height of the fixed header (hero content must fade before reaching it) */
  JSU.navHeight = function () {
    var h = d.querySelector('[data-nav]');
    return h ? h.offsetHeight : 0;
  };

  /* Put an element's box on the device-pixel grid (logos: a box at a fractional
     position is resampled and looks soft). Uses left/top, never a transform. */
  JSU.snapToPixels = function (el, axes) {
    if (!el) return;
    var k = w.devicePixelRatio || 1;
    el.style.left = ''; el.style.top = '';
    var r = el.getBoundingClientRect();
    var dx = Math.round(r.left * k) / k - r.left, dy = Math.round(r.top * k) / k - r.top;
    if (Math.abs(dx) > 0.001) el.style.left = dx.toFixed(3) + 'px';
    if (axes !== 'x' && Math.abs(dy) > 0.001) el.style.top = dy.toFixed(3) + 'px';
  };

  /* Resolves when web fonts settle, or after `timeout` ms, whichever is first */
  JSU.fontsReady = function (timeout) {
    var ready = d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve();
    return Promise.race([ready, new Promise(function (r) { w.setTimeout(r, timeout || 2000); })]);
  };
})(window, document);
