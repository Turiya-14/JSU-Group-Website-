/* ==========================================================================
   JSU — Type test: switch the pairing live by setting data-type on <html>.
   The same attribute switches the whole site (see css/tokens.css).
   ========================================================================== */
(function (w, d) {
  'use strict';
  var NAMES = {
    a: 'A, Made in Mumbai: Anek Latin SemiCondensed 700 (display) and 500 (UI); Source Serif 4 (body); Anek Devanagari (Marathi); Tiro Devanagari Marathi (heritage words)',
    b: 'B, Annual report: Gambetta 600 (display); Anek Latin 500 (UI); Source Serif 4 (body); Anek Devanagari and Tiro (Marathi)',
    c: 'C, Engineering: Hubot Sans Condensed 800 (display), Expanded for numbers; Anek Latin (UI); Source Serif 4 (body); Anek Devanagari and Tiro (Marathi)',
  };
  var root = d.documentElement;
  var buttons = Array.prototype.slice.call(d.querySelectorAll('[data-set-type]'));
  var label = d.querySelector('[data-fonts]');

  function apply(t) {
    root.setAttribute('data-type', t);
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-type') === t)); });
    if (label) label.textContent = NAMES[t];
    var url = new URL(w.location.href);
    url.searchParams.set('type', t);
    try { w.history.replaceState(null, '', url); } catch (e) { /* file:// may refuse; the switch still works */ }
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-set-type')); });
  });
  apply(root.getAttribute('data-type') || 'a');
})(window, document);
