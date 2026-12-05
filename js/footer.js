/* ==========================================================================
   JSU — Footer
   - Back to top: the bhagwa rises up its pole while the page scrolls home.
   - The six forts: on the homepage each link scrolls to its fort, reusing
     the Six Forts step logic (JSU.goToFort); otherwise it is a plain #forts link.
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initFooter = function (ctx) {
    var footer = d.querySelector('[data-footer]');
    if (!footer) return null;
    var gsap = ctx && ctx.gsap;

    // the logo on whole device pixels across the page width (Prompt 09, C9)
    var logo = footer.querySelector('[data-snap]');
    var snapLogo = function () { JSU.snapToPixels(logo, 'x'); };
    snapLogo();
    w.addEventListener('resize', snapLogo);

    // Every bhagwa "Back to top" on the page: the footer's and the next-page band's (Prompt 09, C3)
    JSU.qsa('[data-totop]').forEach(function (btn) {
      var flag = btn.querySelector('[data-totop-flag]');
      btn.addEventListener('click', function () {
        var dur = 1.6;
        if (gsap && flag && !ctx.reduceMotion) {
          gsap.timeline()
            .to(flag, { y: -4, duration: 0.15, ease: 'power1.out' })        // the flag lifts off the pole's top…
            .set(flag, { y: 30 })                                              // …and is hoisted again from the bottom
            .to(flag, { y: 0, duration: dur - 0.2, ease: 'power2.inOut' });
        }
        if (ctx && ctx.lenis) ctx.lenis.scrollTo(0, { duration: dur });
        else w.scrollTo({ top: 0, behavior: ctx && ctx.reduceMotion ? 'auto' : 'smooth' });
        var top = d.getElementById('main');
        if (top) { top.setAttribute('tabindex', '-1'); top.focus({ preventScroll: true }); }
      });
    });

    JSU.qsa('[data-fort-go]', footer).forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!JSU.goToFort) return;   // reduced motion / no JS: the #forts anchor does the job
        e.preventDefault();
        e.stopPropagation();
        JSU.goToFort(+a.getAttribute('data-fort-go'));
      });
    });
    return { footer: footer };
  };
})(window, document);
