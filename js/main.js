/* ==========================================================================
   JSU — main: Lenis + GSAP setup, ScrollTrigger sync, page wiring.
   Loaded last. Everything it calls hangs off window.JSU (classic scripts).
   ========================================================================== */
(function (w, d) {
  'use strict';
  w.__jsuReady = true;

  var JSU = (w.JSU = w.JSU || {});
  var root = d.documentElement;
  var gsap = w.gsap, ScrollTrigger = w.ScrollTrigger, SplitText = w.SplitText, Lenis = w.Lenis;

  function fallback() {
    root.classList.add('motion-fallback');
    root.classList.remove('is-intro');
    var pl = d.querySelector('[data-preloader]');
    if (pl) pl.remove();
    var brand = d.querySelector('[data-brand]');
    if (brand) brand.style.opacity = '1';
  }

  if (!gsap || !ScrollTrigger || !SplitText) { fallback(); return; }

  try {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    gsap.defaults({ ease: JSU.EASE.out });
    var reduce = JSU.reduceMotion;

    /* ---- Lenis, synced to GSAP's ticker (off under reduced motion) ------- */
    var lenis = null;
    if (!reduce && Lenis) {
      lenis = new Lenis({
        duration: 1.15,
        easing: function (t) { return 1 - Math.pow(1 - t, 4); },
        smoothWheel: true,
        anchors: true,
        autoRaf: false,
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    JSU.lenis = lenis;

    var ctx = { gsap: gsap, ScrollTrigger: ScrollTrigger, SplitText: SplitText, lenis: lenis, reduceMotion: reduce, EASE: JSU.EASE };

    if (JSU.initNav) JSU.nav = JSU.initNav(ctx);
    // The logo intro decides its start state first (draw-in, or outro only if
    // the finished logo is already showing) and waits, paused, until the page
    // setup below is done, so that work never lands mid-animation.
    var intro = JSU.initPreloader ? JSU.initPreloader(ctx) : null;
    var hero = JSU.initHero ? JSU.initHero(ctx) : null;
    // Arriving through the page gates: the first reveals wait until they open
    var gatesOpened = JSU.isGated && JSU.gatesOpened ? JSU.gatesOpened : null;
    function afterGates(fn) { if (gatesOpened) gatesOpened.then(fn); else fn(); }
    afterGates(function () {
      if (JSU.initReveals) JSU.initReveals(ctx);
      if (gatesOpened) ScrollTrigger.refresh();
    });
    if (JSU.initAbout) JSU.initAbout(ctx);
    if (JSU.initTeam) JSU.initTeam(ctx);
    if (JSU.initJourney) JSU.initJourney(ctx);
    if (JSU.initGlance) JSU.initGlance(ctx);
    if (JSU.initForts) JSU.initForts(ctx);
    if (JSU.initServices) JSU.initServices(ctx);
    if (JSU.initProjects) JSU.initProjects(ctx);
    if (JSU.initWhere) JSU.initWhere(ctx);
    if (JSU.initMessage) JSU.initMessage(ctx);
    if (JSU.initVision) JSU.initVision(ctx);
    if (JSU.initSocial) JSU.initSocial(ctx);
    if (JSU.initFilm) JSU.initFilm(ctx);
    if (JSU.initGalleryPage) JSU.initGalleryPage(ctx);
    if (JSU.initEnquiry) JSU.initEnquiry(ctx);
    if (JSU.initQuickContact) JSU.initQuickContact(ctx);
    if (JSU.initFooter) JSU.initFooter(ctx);
    afterGates(function () { if (JSU.initFortSigns) JSU.initFortSigns(); });
    if (JSU.initReview) JSU.initReview();

    /* ---- Deep links --------------------------------------------------------
       The intro always starts at the top (scroll restoration is manual), and
       the pins change the page's height after load. So a hash in the URL, or
       an in-page link used during the intro, is followed once the intro has
       gone, the fonts are in and every trigger has been re-measured.       */
    var pendingHash = w.location.hash.length > 1 ? w.location.hash : null;
    function onIntroClick(e) {
      if (!root.classList.contains('is-intro')) return;
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a || a.getAttribute('href').length < 2) return;
      e.preventDefault();
      e.stopPropagation();
      pendingHash = a.getAttribute('href');
    }
    d.addEventListener('click', onIntroClick, true);
    function whenIntroGone(cb) {
      (function check() { if (root.classList.contains('is-intro')) w.requestAnimationFrame(check); else cb(); })();
    }
    function followHash() {
      d.removeEventListener('click', onIntroClick, true);
      if (!pendingHash) return;
      var target = null;
      try { target = d.querySelector(pendingHash); } catch (e) { target = null; }
      pendingHash = null;
      if (!target) return;
      if (lenis) { lenis.resize(); lenis.scrollTo(target, { immediate: true, force: true }); }
      else target.scrollIntoView();
      ScrollTrigger.update();
    }
    JSU.goToHash = function (hash) { pendingHash = hash; followHash(); };

    var ready = JSU.fontsReady(3000);
    if (intro) {
      if (lenis) lenis.stop();
      intro.landed.then(function () {
        if (lenis) lenis.start();
        if (hero) hero.play();
      });
      intro.play(); // the page setup is done: the logo animation can run undisturbed
    } else if (hero) {
      afterGates(function () { hero.play(); });
    }

    // Line heights change after the font swap: recalculate pins and triggers.
    // During the intro this waits for the landing (the refresh below), because
    // a full refresh is heavy and would stall the logo animation.
    ready.then(function () { if (!intro) ScrollTrigger.refresh(); });
    Promise.all([ready, intro ? intro.landed : null, gatesOpened]).then(function () {
      whenIntroGone(function () {
        ScrollTrigger.refresh();
        w.requestAnimationFrame(followHash);
      });
    });
  } catch (err) {
    fallback();
    if (w.console && console.warn) console.warn('JSU: animation setup failed, showing the static page.', err);
  }
})(window, document);
