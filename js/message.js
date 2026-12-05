/* ==========================================================================
   JSU — Chairman's message
   Restraint: the letter slides up onto the table and settles, once. Its
   paragraphs do not animate. The pull quote rises by lines (data-lines-reveal,
   handled in reveal.js).
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initMessage = function (ctx) {
    var letter = d.querySelector('[data-letter]');
    if (!letter || ctx.reduceMotion) return null;
    var gsap = ctx.gsap;
    gsap.set(letter, { y: 90, rotation: 1.1, opacity: 0, transformOrigin: '50% 100%' });
    gsap.timeline({ scrollTrigger: { trigger: letter, start: 'top 85%', once: true } })
      .to(letter, { opacity: 1, duration: 0.35, ease: 'none' }, 0)
      .to(letter, { y: 0, duration: 1.1, ease: 'power3.out' }, 0)
      .to(letter, { rotation: 0, duration: 1.3, ease: 'power2.out' }, 0.1);
    return { letter: letter };
  };
})(window, document);
