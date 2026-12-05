/* ==========================================================================
   JSU — Major projects: drawing sheets
   Always: keeps the schematics' strokes and labels at a steady on-screen size.
   ≥1024px + motion: the table pins. Each scroll step drops the next sheet
     onto the pile (slight rotation and offset, sheets below darken a little);
     its drawing draws in, then the "Ongoing" stamp lands. After the fifth
     sheet the pile moves aside and the summary appears (₹508 Cr rolls once).
     Scroll snaps gently to each sheet (via Lenis), as in the Six Forts.
   <1024px + motion: sheets in a column; each draws in as it enters.
   Reduced motion: everything is simply there (CSS).
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});
  var N = 5;                                  // five sheets; the summary is a sixth stop
  var ROT = [-0.6, 1.1, -1.4, 0.7, -0.3];     // how each sheet lands on the pile (deg)
  var DX = [0, -7, 5, -4, 6];                 // and its offset (px)
  var DY = [0, 5, -4, 6, -3];
  var VB_W = 640, VB_H = 540;                 // drawing viewBox

  /* Strokes ~1.25px and labels ~11px on screen, whatever the sheet's size */
  function sizeDrawings(section) {
    var fig = section.querySelector('.sheet__fig');
    if (!fig || !fig.clientWidth || !fig.clientHeight) return;
    var k = Math.min(fig.clientWidth / VB_W, fig.clientHeight / VB_H);
    var label = fig.clientWidth < 480 ? 9.5 : 11;
    section.style.setProperty('--dw-sw', (1.25 / k).toFixed(3) + 'px');
    section.style.setProperty('--dw-lw', (0.8 / k).toFixed(3) + 'px');
    section.style.setProperty('--dw-fs', (label / k).toFixed(2) + 'px');
  }

  /* Hide a sheet's drawing and stamp, ready to draw in */
  function prepSheet(sheet, gsap) {
    var svg = sheet.querySelector('[data-dw]');
    var strokes = JSU.qsa('.dw-lines path', svg);
    var notes = JSU.qsa('.dw-notes path, .dw-notes text', svg);
    strokes.forEach(function (el) {
      var len = el.getTotalLength();
      el.style.strokeDasharray = len.toFixed(1) + ' ' + (len + 2).toFixed(1);
      el.style.strokeDashoffset = len.toFixed(1);
    });
    gsap.set(notes, { opacity: 0 });
    var stamp = sheet.querySelector('[data-stamp]');
    gsap.set(stamp, { opacity: 0, scale: 1.4 });
    return { strokes: strokes, notes: notes, stamp: stamp, drawn: false };
  }

  function stampIn(stamp, gsap) {
    return gsap.timeline()
      .to(stamp, { scale: 1, opacity: 0.9, duration: 0.18, ease: 'power3.in' })
      .to(stamp, { x: -2, duration: 0.04, ease: 'none' })
      .to(stamp, { x: 1.5, duration: 0.05, ease: 'none' })
      .to(stamp, { x: 0, duration: 0.07, ease: 'none' });
  }

  /* Draw once: geometry first, then annotations, then the stamp */
  function drawSheet(s, gsap, delay) {
    if (!s || s.drawn) return;
    s.drawn = true;
    gsap.timeline({ delay: delay || 0 })
      .to(s.strokes, { strokeDashoffset: 0, duration: 0.8, ease: 'power1.inOut', stagger: { amount: 0.4 } }, 0)
      .to(s.notes, { opacity: 1, duration: 0.35, ease: 'none', stagger: { amount: 0.3 } }, 0.75)
      .add(stampIn(s.stamp, gsap), 1.3)
      .add(function () { s.strokes.forEach(function (el) { el.style.strokeDasharray = ''; el.style.strokeDashoffset = ''; }); });
  }

  JSU.initProjects = function (ctx) {
    var gsap = ctx.gsap;
    var section = d.querySelector('[data-projects]');
    if (!section) return null;

    // the pinned sheets, plus the large drawings on projects.html (data-dw-scope)
    var scopes = [section].concat(JSU.qsa('[data-dw-scope]'));
    var onResize = function () { scopes.forEach(sizeDrawings); };
    onResize();
    w.addEventListener('resize', onResize);
    if (ctx.ScrollTrigger) ctx.ScrollTrigger.addEventListener('refresh', onResize);
    if (ctx.reduceMotion) return { section: section };

    var stage = section.querySelector('[data-projects-stage]');
    var sheets = JSU.qsa('.sheet', section);
    var states = sheets.map(function (sh) { return prepSheet(sh, gsap); });
    var psum = section.querySelector('[data-psum]');
    var odo = psum.querySelector('[data-odo]');
    var strips = JSU.buildOdometer ? JSU.buildOdometer(odo) : [];
    var rolled = false;
    strips.forEach(function (s) { gsap.set(s.strip, { yPercent: 0 }); });

    function rollValue(delay) {
      if (rolled) return;
      rolled = true;
      strips.forEach(function (s, i) {
        // two passes of 0–9, ending on the digit in the second pass
        gsap.to(s.strip, { yPercent: -(10 + s.digit) * 5, duration: 1.6, delay: (delay || 0) + i * 0.08, ease: 'power3.out' });
      });
    }

    var mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', function () { return pinned(); });
    mm.add('(max-width: 1023.98px)', function () { return column(); });

    /* ---- ≥1024px: the pile on the drafting table --------------------------- */
    function pinned() {
      section.classList.add('projects--pinned');
      var stack = section.querySelector('[data-stack]');
      var counterWrap = section.querySelector('.projects__counter');
      var counter = section.querySelector('[data-counter]');
      var shades = sheets.map(function (sh) { return sh.querySelector('.sheet__shade'); });
      var active = 0; // stop: 0–4 = top sheet, 5 = summary
      var aside = { x: 0, scale: 1 };

      function below() { return w.innerHeight * 1.08; }
      sheets.forEach(function (sh, i) {
        gsap.set(sh, i === 0
          ? { x: DX[0], y: DY[0], rotation: ROT[0] }
          : { x: DX[i] + 18, y: below(), rotation: ROT[i] + (i % 2 ? 2.5 : -2.5) });
      });
      gsap.set(psum, { autoAlpha: 0, x: 32 });

      // Where the pile goes for the summary: left edge on the content edge,
      // scaled so it clears the summary column
      function measureAside() {
        // the content edge: the first container's left plus its gutter (works on index and projects.html)
        var box = section.querySelector('.container');
        var contentLeft = box.getBoundingClientRect().left + parseFloat(w.getComputedStyle(box).paddingLeft);
        var room = psum.offsetLeft - 48 - contentLeft;
        aside.scale = Math.min(1, room / stack.offsetWidth);
        aside.x = contentLeft - stack.offsetLeft;
      }
      measureAside();

      function sheetIn(i, delay) {
        var sh = sheets[i];
        gsap.killTweensOf(sh);
        gsap.to(sh, { x: DX[i], y: DY[i], rotation: ROT[i], duration: 0.85, delay: delay, ease: 'power3.out' });
        drawSheet(states[i], gsap, delay + 0.45);
      }
      function sheetOut(i) {
        var sh = sheets[i];
        gsap.killTweensOf(sh);
        gsap.to(sh, { x: DX[i] + 18, y: below(), rotation: ROT[i] + (i % 2 ? 2.5 : -2.5), duration: 0.55, ease: 'power2.in' });
      }
      function shadeTo(top) {
        shades.forEach(function (sh, j) {
          var depth = top - j;
          gsap.to(sh, { opacity: depth > 0 ? Math.min(0.05 * depth, 0.16) : 0, duration: 0.6, ease: 'none', overwrite: true });
        });
      }
      function count(top, dir) {
        var label = '0' + (top + 1);
        if (counter.textContent === label) return;
        gsap.killTweensOf(counter);
        gsap.timeline()
          .to(counter, { yPercent: -100 * dir, opacity: 0, duration: 0.16, ease: 'power2.in' })
          .add(function () { counter.textContent = label; })
          .fromTo(counter, { yPercent: 100 * dir }, { yPercent: 0, opacity: 1, duration: 0.3, ease: 'power3.out' });
      }
      function summary(on) {
        gsap.to(stack, { x: on ? aside.x : 0, scale: on ? aside.scale : 1, transformOrigin: '0% 50%', duration: 0.9, ease: 'power3.inOut', overwrite: true });
        gsap.to(psum, { autoAlpha: on ? 1 : 0, x: on ? 0 : 32, duration: on ? 0.7 : 0.35, delay: on ? 0.35 : 0, ease: on ? 'power3.out' : 'power2.in', overwrite: true });
        gsap.to(counterWrap, { opacity: on ? 0 : 1, duration: 0.3, ease: 'none', overwrite: true });
        if (on) rollValue(0.55);
      }

      function setStop(n) {
        if (n === active) return;
        var topNow = Math.min(active, N - 1), topNext = Math.min(n, N - 1);
        var k = 0;
        for (var i = 1; i < N; i++) {
          if (i <= topNext && i > topNow) sheetIn(i, 0.12 * k++);
          else if (i > topNext && i <= topNow) sheetOut(i);
        }
        if (topNext !== topNow) { shadeTo(topNext); count(topNext, topNext > topNow ? 1 : -1); }
        if ((n === N) !== (active === N)) summary(n === N);
        active = n;
      }

      // The first sheet is on the table already: draw it as the table arrives
      var first = ctx.ScrollTrigger.create({
        trigger: stage,
        start: 'top 45%',
        once: true,
        onEnter: function () { drawSheet(states[0], gsap, 0); },
      });

      var st = ctx.ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: function () { return '+=' + Math.round(w.innerHeight * 0.8 * N); },
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (self) { setStop(Math.round(self.progress * N)); },
        onRefresh: function (self) {
          measureAside();
          if (active === N) gsap.set(stack, { x: aside.x, scale: aside.scale, transformOrigin: '0% 50%' });
          setStop(Math.round(self.progress * N));
          if (self.progress > 0) drawSheet(states[0], gsap, 0);
        },
      });

      function yFor(stop) { return st.start + (stop / N) * (st.end - st.start); }

      // Gentle snap to each sheet, done through Lenis so it never fights the smoothing
      var unsub = null, timer = 0;
      if (ctx.lenis) {
        unsub = ctx.lenis.on('scroll', function () {
          clearTimeout(timer);
          timer = setTimeout(function () {
            if (!st.isActive || ctx.lenis.isScrolling) return;
            var stop = Math.round(st.progress * N);
            if (Math.abs(stop / N - st.progress) < 0.004) return;
            ctx.lenis.scrollTo(yFor(stop), { duration: 0.55, easing: function (x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; } });
          }, 150);
        });
      }

      return function () {
        section.classList.remove('projects--pinned');
        clearTimeout(timer);
        if (unsub) unsub();
        first.kill();
        var all = sheets.concat(shades, [stack, psum, counterWrap, counter]);
        gsap.killTweensOf(all);
        gsap.set(all, { clearProps: 'all' });
        counter.textContent = '01';
      };
    }

    /* ---- <1024px: one column, each sheet draws in as it enters ------------- */
    function column() {
      sheets.forEach(function (sh, i) {
        ctx.ScrollTrigger.create({
          trigger: sh.querySelector('.sheet__fig'),
          start: 'top 78%',
          once: true,
          onEnter: function () { drawSheet(states[i], gsap, 0); },
        });
      });
      ctx.ScrollTrigger.create({
        trigger: psum,
        start: 'top 80%',
        once: true,
        onEnter: function () { rollValue(0.1); },
      });
    }

    return { section: section };
  };
})(window, document);
