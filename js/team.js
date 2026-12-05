/* ==========================================================================
   JSU — The Mavle of JSU: the team photograph (Prompt 09, C2)
   The mount and photo fade in and the photo settles from 1.04 to 1. The
   Marathi tagline uses the shared mask reveal (reveal.js). Nothing else.
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initTeam = function (ctx) {
    var gsap = ctx.gsap;
    var blocks = JSU.qsa('[data-mavle]');
    if (!blocks.length || ctx.reduceMotion) return null;
    blocks.forEach(function (b) {
      var board = b.querySelector('.mavle__board');
      var photo = b.querySelector('[data-mavle-photo], .mavle__img');
      gsap.set(board, { opacity: 0 });
      gsap.set(photo, { scale: 1.04 });
      gsap.timeline({ scrollTrigger: { trigger: board, start: 'top 82%', once: true } })
        .to(board, { opacity: 1, duration: 0.9, ease: 'none' }, 0)
        .to(photo, { scale: 1, duration: 1.4, ease: ctx.EASE.out, clearProps: 'transform' }, 0);
    });
    return { blocks: blocks };
  };
})(window, document);
