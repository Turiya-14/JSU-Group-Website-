/* ==========================================================================
   JSU — Preloader: logo intro and outro (≤ 2.6 s). Plays on the first load of
   a visit (see the head script in index.html: not after page links, Back or
   a reload in the same tab session).
   Intro  1 stone + grain is already painted (CSS)
          2 outer orange octagon draws as a stroke, then turns solid
          3 white ring and navy body grow from the centre (clip circle)
          4 the J's bands: red → yellow → green → sky
          5 "SU" appears behind a mask wipe set at the letters' slant
          6 wordmark: name wipes left → right, "The Jagtap Group" fades up
          7 hold
   Outro  8 wordmark fades; the mark flies to the nav logo (FLIP)
          9 the stone splits like doors, left and right
         10 on landing the real nav logo takes over; the hero begins
   Click or any key skips to the end. Reduced motion: still logo 0.5 s, fade.

   Robustness (Dec 2026 fix: the intro could freeze on an empty orange
   outline, then jump past the outro):
   - The markup is the COMPLETE logo. CSS fades it in after 0.6 s if no
     script has taken over, so a slow page shows the finished logo.
   - initPreloader() only decides and sets the start state; the timeline is
     paused until main.js calls play() after the page setup, so the setup
     work never runs in the middle of the animation.
   - If the finished logo is already showing when initPreloader() runs, the
     draw-in is skipped and only the outro plays (from the finished logo).
   - During the intro GSAP's lag smoothing is on, so a slow frame pauses the
     animation instead of skipping it; main.js's lagSmoothing(0) (needed by
     Lenis) is restored on landing.
   - A watchdog always finishes the intro.
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initPreloader = function (ctx) {
    var gsap = ctx.gsap;
    var root = d.documentElement;
    var el = d.querySelector('[data-preloader]');
    if (!el || !root.classList.contains('is-intro')) {
      if (el) el.remove();
      root.classList.remove('is-intro');
      return null;
    }

    if ('scrollRestoration' in w.history) w.history.scrollRestoration = 'manual';
    w.scrollTo(0, 0);

    var q = function (sel) { return el.querySelectorAll(sel); };
    var stage = el.querySelector('.preloader__stage');
    var mark = el.querySelector('[data-pl-mark]');
    var word = el.querySelector('[data-pl-wordmark]');
    var gateL = el.querySelector('.preloader__gate--left');
    var gateR = el.querySelector('.preloader__gate--right');
    var brand = d.querySelector('[data-brand]');

    var resolveLanded;
    var landed = new Promise(function (r) { resolveLanded = r; });
    var done = false;
    var tl = null;
    var watchdog = 0;

    function land() {
      if (done) return;
      done = true;
      w.clearTimeout(watchdog);
      if (ctx.lenis) gsap.ticker.lagSmoothing(0); // back to main.js's setting for Lenis
      resolveLanded();
      // The flown mark now sits exactly over the nav mark: bring the real
      // lockup in underneath, then take the preloader away.
      if (brand) gsap.to(brand, { opacity: 1, duration: 0.25, ease: 'none', onComplete: cleanup });
      else cleanup();
    }
    function cleanup() {
      root.classList.remove('is-intro');
      // nothing may stay on the real logo after the swap: no inline opacity,
      // transform or will-change (a leftover layer renders it soft)
      if (brand) gsap.set(brand, { clearProps: 'opacity,transform,willChange' });
      if (brand && JSU.snapToPixels) JSU.snapToPixels(brand);
      if (el.parentNode) el.remove();
      w.removeEventListener('keydown', skip);
    }
    function skip() { if (tl && tl.progress() < 1) tl.progress(1); }
    el.addEventListener('pointerdown', skip);
    w.addEventListener('keydown', skip);

    if (ctx.reduceMotion) {
      // The markup already is the finished logo: show it, hold, fade.
      el.classList.add('is-playing');
      tl = gsap.timeline({ paused: true })
        .to(el, { opacity: 0, duration: 0.45, delay: 0.5, ease: 'none' })
        .add(function () { resolveLanded(); done = true; if (brand) gsap.set(brand, { opacity: 1 }); cleanup(); });
      return { landed: landed, play: function () { tl.play(0); }, drawIn: false };
    }

    /* Decide now (before the page setup runs): has the CSS already started
       to show the finished logo? Then skip the draw-in. Otherwise put every
       part in its start state and show the (still empty) stage. */
    var drawIn = parseFloat(w.getComputedStyle(stage).opacity) < 0.02;
    var draws = q('.pl-draw');
    if (drawIn) {
      el.classList.add('is-playing');
      gsap.set(q('.pl-grow'), { attr: { r: 0 } });
      gsap.set(q('.pl-band'), { attr: { height: 0 } });
      gsap.set(q('.pl-su'), { attr: { x: -10 } });
      gsap.set(q('.pl-ring'), { opacity: 0 });
      gsap.set(q('.pl-name-wipe'), { attr: { width: 0 } });
      gsap.set(q('.pl-tag'), { opacity: 0, y: 3 });
      draws.forEach(function (p) {
        var len = p.getTotalLength();
        gsap.set(p, { opacity: 1, strokeDasharray: len, strokeDashoffset: len });
      });
    }

    /* FLIP: from the centred preloader mark to the mark inside the nav lockup
       (the lockup's mark is the square at its left edge, as tall as the image).
       Measured once when play() starts (after the page setup, before any
       frame of the animation), not at the start of the flight: a layout read
       there forced a full-page layout in the middle of the outro. */
    var flight = null;
    function measure() {
      if (flight) return flight;
      var m = mark.getBoundingClientRect();
      var b = brand ? brand.getBoundingClientRect() : { left: m.left, top: m.top, height: m.height };
      flight = { x: b.left - m.left, y: b.top - m.top, s: b.height / m.height };
      return flight;
    }

    tl = gsap.timeline({ paused: true });
    var outroAt = 0.45; // finished logo already showing: short hold, then the outro
    if (drawIn) {
      tl
        // 2. octagon outline draws, then turns solid
        .to(draws, { strokeDashoffset: 0, duration: 0.46, ease: 'power2.inOut' }, 0)
        .to(q('.pl-ring'), { opacity: 1, duration: 0.16, ease: 'none' }, 0.36)
        .to(draws, { opacity: 0, duration: 0.14, ease: 'none' }, 0.48)
        // 3. white ring and navy body grow from the centre
        .to(q('.pl-grow'), { attr: { r: 104 }, duration: 0.36, ease: 'power2.out' }, 0.42)
        // 4. the J's bands, top to bottom
        .to(q('.pl-band[data-band="red"]'), { attr: { height: 18 }, duration: 0.16, ease: 'power2.out' }, 0.7)
        .to(q('.pl-band[data-band="yellow"]'), { attr: { height: 15 }, duration: 0.16, ease: 'power2.out' }, 0.78)
        .to(q('.pl-band[data-band="green"]'), { attr: { height: 25 }, duration: 0.18, ease: 'power2.out' }, 0.86)
        .to(q('.pl-band[data-band="sky"]'), { attr: { height: 19 }, duration: 0.16, ease: 'power2.out' }, 0.94)
        // 5. SU: the navy plate over the counters slides off along the letters' slant
        .to(q('.pl-su'), { attr: { x: 180 }, duration: 0.3, ease: 'power1.inOut' }, 1.0)
        // 6. wordmark
        .to(q('.pl-name-wipe'), { attr: { width: 126 }, duration: 0.42, ease: 'power2.out' }, 1.08)
        .to(q('.pl-tag'), { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 1.32);
      // 7. hold (1.62 → 1.88)
      outroAt = 1.88;
    }
    tl
      // 8–9. outro
      .to(word, { opacity: 0, duration: 0.16, ease: 'none' }, outroAt)
      .to(mark, {
        x: function () { return measure().x; },
        y: function () { return measure().y; },
        scale: function () { return measure().s; },
        transformOrigin: '0 0',
        duration: 0.66,
        ease: 'power3.inOut',
      }, outroAt + 0.04)
      .to(gateL, { xPercent: -100, duration: 0.6, ease: 'power3.inOut' }, outroAt + 0.04)
      .to(gateR, { xPercent: 100, duration: 0.6, ease: 'power3.inOut' }, outroAt + 0.04)
      // 10. landing
      .add(land, outroAt + 0.7);

    function play() {
      if (done || tl.progress() > 0) return;
      gsap.ticker.lagSmoothing(250, 33); // a slow frame pauses the intro, never skips it
      measure();
      tl.play(0);
      // Watchdog: whatever happens to the ticker, the visitor gets the page.
      watchdog = w.setTimeout(function () {
        if (!done) { tl.progress(1); land(); }
      }, (tl.duration() + 3) * 1000);
    }

    JSU.preloaderTimeline = tl; // exposed for QA (seek to inspect frames)
    return { landed: landed, play: play, drawIn: drawIn };
  };
})(window, document);
