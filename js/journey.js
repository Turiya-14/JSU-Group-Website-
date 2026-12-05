/* ==========================================================================
   JSU — Journey, प्रवास / Our journey, the milestone road (Prompt 09, C6)
   ≥1024px + motion : the section pins; vertical scroll drives the horizontal
                      track. Each stone forms as it enters at the right edge
                      (0.4 s, transform + opacity only, cap fills in 0.3 s) and
                      is forced complete before it reaches the centre, even on
                      a fast flick. The centre line paints ahead of you and,
                      after "Today", the road is laid layer by layer (flat
                      covers that scale: no repaint of the moving track).
                      A mini milestone badge shows the chapter's year.
   <1024px + motion : the same, down a vertical road; the badge rides at the
                      top of the screen while the section is in view.
   Reduced motion   : everything shown complete (CSS); no badge.
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initJourney = function (ctx) {
    var gsap = ctx.gsap;
    var section = d.querySelector('[data-journey]');
    if (!section) return null;

    var pin = section.querySelector('[data-journey-pin]');
    var track = section.querySelector('[data-journey-track]');
    var course = section.querySelector('.journey__course');
    var asphalt = section.querySelector('[data-asphalt]');
    var works = section.querySelector('[data-works]');
    var centreCover = section.querySelector('[data-centre-cover]');
    var worksCover = section.querySelector('[data-works-cover]');
    var stops = JSU.qsa('[data-stop]', section);
    var today = section.querySelector('[data-stop-today]');
    var badgeEl = section.querySelector('[data-ybadge]');

    /* Vertical layout: the asphalt ends just past "Today"; the works follow */
    function setAsphaltEnd() {
      if (!today || !course) return;
      course.style.setProperty('--asphalt-end', (today.offsetTop + today.offsetHeight + 24) + 'px');
    }
    setAsphaltEnd();
    w.addEventListener('resize', setAsphaltEnd);
    ctx.ScrollTrigger.addEventListener('refreshInit', setAsphaltEnd);

    if (ctx.reduceMotion) return { section: section };

    section.classList.add('journey--anim', 'journey--yb');
    var badge = makeBadge(badgeEl, stops);

    var mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', function () { return pinned(); });
    mm.add('(max-width: 1023.98px)', function () { return vertical(); });

    /* ---- one stone: short reveal, complete before the centre --------------- */
    // Plays when its trigger enters; leaving the end point (also on a fast flick,
    // via fastScrollEnd) jumps it to the finished state.
    function reveal(tl, trigger) {
      var finish = function () { tl.progress(1); };
      return ctx.ScrollTrigger.create(Object.assign({
        animation: tl,
        toggleActions: 'play none none none',
        fastScrollEnd: true,
        preventOverlaps: 'journey',
        onLeave: finish,
        onRefresh: function (self) { if (self.progress >= 1) finish(); },
      }, trigger));
    }

    // spots: { enter, reach } trigger settings for this layout
    function stone(stop, spots) {
      var ms = stop.querySelector('[data-milestone]');
      var stoneEl = stop.querySelector('.milestone__stone');
      var ground = stop.querySelector('.milestone__ground');
      var cap = stop.querySelector('.ms-cap');
      var word = stop.querySelector('.milestone__cap-word');
      var text = stop.querySelector('.journey__text');

      if (stop.hasAttribute('data-stop-future')) {
        // The 2040 stone: a closed outline that is already there. The barricades
        // go up as it comes into view; it fills solid from the bottom when reached.
        var bars = stop.querySelectorAll('.barricade');
        ms.classList.add('is-hollow');
        var solid = stop.querySelector('.ms-solid'), solidIn = stop.querySelector('.ms-solid__in');
        gsap.set(solid, { yPercent: 100 });       // the solid stone rises inside a fixed window:
        gsap.set(solidIn, { yPercent: -100 });    // a fill from the bottom, with transforms only
        gsap.set(text, { opacity: 0 });
        gsap.set(bars, { opacity: 0, y: 8 });
        reveal(gsap.timeline({ paused: true })
          .to(bars, { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out' }), spots.build(stop.querySelector('[data-barricades]')));
        reveal(gsap.timeline({ paused: true })
          .to([solid, solidIn], { yPercent: 0, duration: 0.4, ease: 'power2.inOut' }, 0)
          .add(function () { ms.classList.remove('is-hollow'); }, 0.22)
          .to(text, { opacity: 1, duration: 0.5, ease: 'none' }, 0.3), spots.reach(stop));
        return;
      }

      gsap.set(ms, { opacity: 0 });
      gsap.set(stoneEl, { y: 40 });
      gsap.set(ground, { scaleX: 0.3, opacity: 0 });
      gsap.set(cap, { yPercent: 100 });
      gsap.set(word, { opacity: 0 });
      gsap.set(text, { opacity: 0 });
      reveal(gsap.timeline({ paused: true })
        .to(ms, { opacity: 1, duration: 0.2, ease: 'none' }, 0)
        .to(stoneEl, { y: 0, duration: 0.42, ease: 'power3.out' }, 0)
        .to(ground, { scaleX: 1, opacity: 1, duration: 0.42, ease: 'power3.out' }, 0)
        .to(cap, { yPercent: 0, duration: 0.3, ease: 'power2.out' }, 0.06)
        .to(word, { opacity: 1, duration: 0.2, ease: 'none' }, 0.22)
        .to(text, { opacity: 1, duration: 0.4, ease: 'none' }, 0.1), spots.enter(stop));
    }

    /* ---- ≥1024px: pinned horizontal road ------------------------------------ */
    function pinned() {
      section.classList.add('journey--pinned');
      var dims = {};
      function measure() {
        dims.dist = track.offsetWidth - w.innerWidth;
        dims.asph = asphalt.offsetWidth;
        dims.worksL = works.offsetLeft;
        dims.worksW = works.offsetWidth;
        dims.stops = stops.map(function (s) { return s.offsetLeft; });
      }
      measure();

      function paint(p) {
        var x = p * dims.dist;
        var front = x + 0.65 * w.innerWidth;   // where the road is being built
        var fa = JSU.clamp(front / dims.asph, 0, 1);
        var fw = JSU.clamp((front - dims.worksL) / dims.worksW, 0, 1);
        centreCover.style.transform = 'scaleX(' + (1 - fa).toFixed(4) + ')';
        worksCover.style.transform = 'scaleX(' + (1 - fw).toFixed(4) + ')';
        var ch = 0;
        dims.stops.forEach(function (l, i) { if (l <= x + 0.6 * w.innerWidth) ch = i; });
        badge.show(ch);
      }

      var move = gsap.to(track, {
        x: function () { return -dims.dist; },
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: function () { return '+=' + dims.dist; },
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
          onUpdate: function (self) { paint(self.progress); },
          onRefresh: function (self) { paint(self.progress); },
        },
      });
      paint(0);

      // enter at the right edge, complete by 55% (before the centre); the 2040 stone
      // fills as it reaches 62% and is solid by the time the road stops (≈45%)
      var spots = {
        enter: function (el) { return { trigger: el, containerAnimation: move, start: 'left right', end: 'left 55%' }; },
        reach: function (el) { return { trigger: el, containerAnimation: move, start: 'left 62%', end: 'left 46%' }; },
        build: function (el) { return { trigger: el, containerAnimation: move, start: 'left 66%', end: 'left 50%' }; },   // as the road reaches them
      };
      stops.forEach(function (stop) { stone(stop, spots); });

      return function () {
        section.classList.remove('journey--pinned');
        centreCover.style.transform = '';
        worksCover.style.transform = '';
        track.style.willChange = '';
      };
    }

    /* ---- <1024px: vertical road -------------------------------------------- */
    function vertical() {
      function paint() {
        var vh = w.innerHeight, front = vh * 0.7;
        var a = asphalt.getBoundingClientRect(), k = works.getBoundingClientRect();
        centreCover.style.transform = 'scaleY(' + (1 - JSU.clamp((front - a.top) / a.height, 0, 1)).toFixed(4) + ')';
        worksCover.style.transform = 'scaleY(' + (1 - JSU.clamp((front - k.top) / k.height, 0, 1)).toFixed(4) + ')';
        var ch = 0;
        stops.forEach(function (s, i) { if (s.getBoundingClientRect().top <= vh * 0.55) ch = i; });
        badge.show(ch);
      }
      var st = ctx.ScrollTrigger.create({ trigger: course, start: 'top bottom', end: 'bottom top', onUpdate: paint, onRefresh: paint });
      paint();
      var spots = {
        enter: function (el) { return { trigger: el, start: 'top 95%', end: 'top 55%' }; },
        reach: function (el) { return { trigger: el, start: 'top 72%', end: 'top 45%' }; },
        build: function (el) { return { trigger: el, start: 'top 72%', end: 'top 50%' }; },
      };
      stops.forEach(function (stop) { stone(stop, spots); });
      return function () { st.kill(); centreCover.style.transform = ''; worksCover.style.transform = ''; };
    }

    return { section: section };
  };

  /* Year badge: the chapter's year on a mini milestone; the digits roll like an
     odometer when the chapter changes. "Today" also shows the current year. */
  function makeBadge(el, stops) {
    var gsap = w.gsap;
    var val = el.querySelector('[data-ybadge-val]');
    var sub = el.querySelector('[data-ybadge-sub]');
    var thisYear = String(new Date().getFullYear());
    var chapters = stops.map(function (s) {
      var y = (s.querySelector('.milestone__year') || {}).textContent || '';
      y = y.trim();
      return /^today$/i.test(y) ? { text: 'Today', sub: thisYear } : { text: y, sub: '' };
    });
    var current = -1, row = null;

    function build(text) {
      var r = d.createElement('span');
      r.className = 'ybadge__row';
      text.split('').forEach(function (ch) {
        var c = d.createElement('span');
        c.className = 'ybadge__ch';
        c.textContent = ch;
        r.appendChild(c);
      });
      val.appendChild(r);
      return r;
    }
    function show(i) {
      if (i === current || !chapters[i]) return;
      var first = current < 0, down = i > current;
      current = i;
      var next = build(chapters[i].text);
      if (!first && row) {
        var old = row;
        gsap.killTweensOf(old.children);
        gsap.to(old.children, { yPercent: down ? -110 : 110, duration: 0.3, stagger: 0.03, ease: 'power2.in', onComplete: function () { old.remove(); } });
        gsap.fromTo(next.children, { yPercent: down ? 110 : -110 }, { yPercent: 0, duration: 0.42, stagger: 0.035, ease: 'power3.out' });
      }
      row = next;
      sub.textContent = chapters[i].sub;
    }
    return { show: show };
  }
})(window, document);
