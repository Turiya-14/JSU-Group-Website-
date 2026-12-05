/* ==========================================================================
   JSU — Social responsibility: the three thin-line drawings (bed, oxygen
   cylinder, ambulance) draw in once as the row enters. Nothing else moves.
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initSocial = function (ctx) {
    var section = d.querySelector('[data-social]');
    if (!section || ctx.reduceMotion) return null;
    var gsap = ctx.gsap;
    var paths = JSU.qsa('[data-draw] path', section);
    if (!paths.length) return null;
    paths.forEach(function (p) {
      var len = p.getTotalLength();
      p.style.strokeDasharray = len.toFixed(1) + ' ' + (len + 2).toFixed(1);
      p.style.strokeDashoffset = len.toFixed(1);
    });
    gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 1.4,
      stagger: 0.25,
      ease: 'power1.inOut',
      scrollTrigger: { trigger: section.querySelector('.relief'), start: 'top 82%', once: true },
      onComplete: function () { paths.forEach(function (p) { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; }); },
    });
    return { section: section };
  };
})(window, document);
