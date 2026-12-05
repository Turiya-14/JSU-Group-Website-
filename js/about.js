/* ==========================================================================
   JSU — About, ओळख / Who we are
   - statement: lines settle from 25% to full opacity, one line at a time, as
     the paragraph crosses the middle of the viewport (scrubbed, subtle)
   - image: slow inner parallax, about 8% of the frame
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initAbout = function (ctx) {
    var gsap = ctx.gsap, SplitText = ctx.SplitText;
    var section = d.querySelector('#about');
    if (!section || ctx.reduceMotion) return;

    var statement = section.querySelector('[data-statement]');
    if (statement) {
      SplitText.create(statement, {
        type: 'lines',
        linesClass: 'about__line',
        autoSplit: true,
        onSplit: function (self) {
          return gsap.fromTo(self.lines, { opacity: 0.25 }, {
            opacity: 1,
            ease: 'none',
            stagger: 0.6,
            scrollTrigger: { trigger: statement, start: 'top 68%', end: 'bottom 42%', scrub: true },
          });
        },
      });
    }

    JSU.qsa('[data-parallax]', section).forEach(function (frame) {
      var inner = frame.querySelector('[data-parallax-inner]');
      if (!inner) return;
      gsap.fromTo(inner,
        { y: function () { return -frame.offsetHeight * 0.04; } },
        {
          y: function () { return frame.offsetHeight * 0.04; },
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        });
    });
  };
})(window, document);
