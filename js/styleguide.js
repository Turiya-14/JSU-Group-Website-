/* ==========================================================================
   JSU — Styleguide page helpers (review page only)
   - live WCAG contrast ratios for the colour pairings
   - replay buttons for the fort-sign drop
   ========================================================================== */
(function (w, d) {
  'use strict';

  function parseRGB(str) { return (str.match(/[\d.]+/g) || []).slice(0, 3).map(Number); }
  function luminance(rgb) {
    var ch = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * ch(rgb[0]) + 0.7152 * ch(rgb[1]) + 0.0722 * ch(rgb[2]);
  }
  function ratio(a, b) {
    var l = [luminance(a), luminance(b)].sort(function (x, y) { return y - x; });
    return (l[0] + 0.05) / (l[1] + 0.05);
  }

  // year badge specimen: "Today" shows the current year, as on the journey
  d.querySelectorAll('[data-sg-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  d.querySelectorAll('[data-contrast]').forEach(function (el) {
    var cs = getComputedStyle(el);
    var r = ratio(parseRGB(cs.color), parseRGB(cs.backgroundColor));
    var large = el.classList.contains('sg-pair--large');
    var grade = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large' : 'fails';
    if (large && r >= 3 && r < 4.5) grade = 'AA (large text)';
    el.querySelector('.sg-pair__ratio').textContent = r.toFixed(1) + ':1, ' + grade;
  });

  d.querySelectorAll('[data-replay]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      d.querySelectorAll('[data-replay-target="' + btn.getAttribute('data-replay') + '"]').forEach(function (el) {
        el.classList.remove('is-in');
        void el.offsetWidth; // restart the animation
        w.requestAnimationFrame(function () { el.classList.add('is-in'); });
      });
    });
  });
})(window, document);
