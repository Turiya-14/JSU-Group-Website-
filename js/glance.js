/* ==========================================================================
   JSU — At a glance, the information board
   - the board drops onto its posts and settles (bounce ≤ 6px)
   - each value is painted on: a mask wipes left → right, 0.08 s apart
   - numbers roll up once like an odometer
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  /* Turn "508" into digit columns. Screen readers get the plain number. */
  function buildOdometer(el) {
    var value = el.textContent.trim();
    var sr = d.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = value;
    el.parentNode.insertBefore(sr, el.nextSibling);
    el.setAttribute('aria-hidden', 'true');
    el.textContent = '';
    var strips = [];
    value.split('').forEach(function (ch) {
      if (!/\d/.test(ch)) { var s = d.createElement('span'); s.textContent = ch; el.appendChild(s); return; }
      var col = d.createElement('span');
      col.className = 'odo__col';
      var strip = d.createElement('span');
      strip.className = 'odo__strip';
      for (var i = 0; i < 20; i++) { var n = d.createElement('span'); n.textContent = String(i % 10); strip.appendChild(n); }
      col.appendChild(strip);
      el.appendChild(col);
      strips.push({ strip: strip, digit: +ch });
    });
    return strips;
  }
  JSU.buildOdometer = buildOdometer; // shared with the Major projects summary

  JSU.initGlance = function (ctx) {
    var gsap = ctx.gsap, reduce = ctx.reduceMotion;
    var stand = d.querySelector('[data-board-stand]');
    var board = d.querySelector('[data-board]');
    if (!stand || !board || reduce) return null; // reduced motion: the board is simply there

    var strips = [];
    JSU.qsa('[data-odo]', board).forEach(function (el) { strips = strips.concat(buildOdometer(el)); });
    var vals = JSU.qsa('.board__val', board);

    gsap.set(board, { y: -48, opacity: 0 });
    gsap.set(vals, { clipPath: 'inset(-12% 100% -12% 0%)' });

    var tl = gsap.timeline({ scrollTrigger: { trigger: stand, start: 'top 72%', once: true } });
    tl.to(board, { opacity: 1, duration: 0.22, ease: 'none' }, 0)
      .to(board, { y: 6, duration: 0.5, ease: 'power2.in' }, 0)        // lands, a little past the posts' seat
      .to(board, { y: -2, duration: 0.16, ease: 'power1.out' })
      .to(board, { y: 0, duration: 0.2, ease: 'power1.inOut' })
      .to(vals, { clipPath: 'inset(-12% 0% -12% 0%)', duration: 0.6, stagger: 0.08, ease: 'power2.out' }, 0.78);

    strips.forEach(function (s, i) {
      // two passes of 0–9, ending on the digit in the second pass
      tl.to(s.strip, { yPercent: -(10 + s.digit) * 5, duration: 1.5, ease: 'power3.out' }, 0.9 + (i % 4) * 0.06);
    });
    return { board: board };
  };
})(window, document);
