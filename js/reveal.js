/* ==========================================================================
   JSU — Shared reveals and review mode
   - section heads: the Marathi word wipes in left → right; the English
     heading rises by lines (SplitText masks)
   - fort signs: opt-in drop + pendulum when they enter
   - ?review: count pending-verification items and show a badge
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initReveals = function (ctx) {
    var gsap = ctx.gsap, SplitText = ctx.SplitText, EASE = ctx.EASE, reduce = ctx.reduceMotion;

    JSU.qsa('[data-mr-reveal]').forEach(function (el) {
      var st = { trigger: el, start: 'top 85%', once: true };
      if (reduce) {
        gsap.set(el, { clipPath: 'none', opacity: 0 });
        gsap.to(el, { opacity: 1, duration: 0.8, ease: 'none', scrollTrigger: st });
        return;
      }
      gsap.to(el, { clipPath: 'inset(-25% -5% -35% -5%)', duration: 1.3, ease: EASE.out, scrollTrigger: st });
    });

    JSU.qsa('[data-lines-reveal]').forEach(function (el) {
      if (reduce) {
        gsap.set(el, { visibility: 'visible', opacity: 0 });
        gsap.to(el, { opacity: 1, duration: 0.8, delay: 0.15, ease: 'none', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        return;
      }
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'line',
        autoSplit: true,
        onSplit: function (self) {
          gsap.set(el, { visibility: 'visible' });
          return gsap.from(self.lines, {
            yPercent: 115, duration: 1.1, stagger: 0.1, delay: 0.18, ease: EASE.out,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    });
  };

  /* Fort sign: opt-in drop + pendulum (CSS animation) as it enters */
  JSU.initFortSigns = function () {
    var signs = JSU.qsa('.fort-sign--swing');
    if (!signs.length) return;
    if (!('IntersectionObserver' in w)) { signs.forEach(function (s) { s.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
    signs.forEach(function (s) { io.observe(s); });
  };

  /* ?review: outline pending items (CSS) and show how many there are */
  JSU.initReview = function () {
    if (!d.documentElement.classList.contains('is-review')) return;
    var n = d.querySelectorAll('[data-verify="pending"]').length;
    var badge = d.createElement('p');
    badge.className = 'review-badge';
    badge.setAttribute('role', 'status');
    badge.textContent = 'Review mode: ' + n + ' items pending verification. Hover an outlined item for details.';
    d.body.appendChild(badge);
  };
})(window, document);
