/* ==========================================================================
   JSU — Six Forts: the ridge route
   ≥1024px + motion: the stage pins for ~6 × 70vh. A bhagwa flag walks the
     Sahyadri ridge from Shivneri to Raigad; the route behind it turns saffron.
     The hanging sign is changed like a real sign (old one swings out, new one
     drops in and settles). Scroll snaps gently to each fort (via Lenis).
     After Raigad: the sign clears and one closing line holds, then release.
   <1024px + motion: a vertical route line draws with scroll, a small flag at
     its end; signs swing in as they enter (CSS, see components.css).
   Reduced motion: static list (CSS).
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});
  var STEPS = 6; // six forts; the closing line is a seventh stop at progress 1

  JSU.initForts = function (ctx) {
    var gsap = ctx.gsap;
    var section = d.querySelector('[data-forts]');
    if (!section || ctx.reduceMotion) return null;

    var stage = section.querySelector('[data-forts-stage]');
    var forts = JSU.qsa('.fort', section);
    var mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', function () { return pinned(); });
    mm.add('(max-width: 1023.98px)', function () { return vertical(); });

    /* ---- ≥1024px: the ridge route --------------------------------------- */
    function pinned() {
      section.classList.add('forts--pinned');
      var svg = section.querySelector('.forts__ridge svg');
      var ridge = section.querySelector('[data-ridge]');
      var flag = section.querySelector('[data-flag]');
      var arts = JSU.qsa('[data-fort-art]', section);
      var steps = JSU.qsa('[data-step]', section);
      var finale = section.querySelector('[data-finale]');
      var L = ridge.getTotalLength();

      // Path length at each summit (nearest sampled point to the summit)
      var summits = svg.getAttribute('data-summits').split(';').map(function (s) { return s.split(',').map(Number); });
      var peakLen = summits.map(function (sp) {
        var best = 0, bestD = Infinity;
        for (var l = 0; l <= L; l += 2) {
          var p = ridge.getPointAtLength(l);
          var dd = (p.x - sp[0]) * (p.x - sp[0]) + (p.y - sp[1]) * (p.y - sp[1]);
          if (dd < bestD) { bestD = dd; best = l; }
        }
        return best;
      });

      gsap.set(ridge, { strokeDasharray: L, strokeDashoffset: L });
      forts.forEach(function (f, i) {
        gsap.set([f.querySelector('.fort__sign'), f.querySelector('.fort__text'), f.querySelector('.fort__bigname')], { opacity: i === 0 ? 1 : 0 });
        f.classList.toggle('is-active', i === 0);
      });
      gsap.set(finale, { opacity: 0 });
      var active = 0;
      markStep(0);

      function markStep(n) {
        steps.forEach(function (s, i) { if (i === n) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });
      }

      function signOut(f) {
        var sign = f.querySelector('.fort__sign');
        gsap.killTweensOf(sign);
        gsap.to(sign, { rotation: 8, opacity: 0, y: 6, duration: 0.5, ease: 'power2.in', transformOrigin: '50% 0%' });
        gsap.to([f.querySelector('.fort__text'), f.querySelector('.fort__bigname')], { opacity: 0, duration: 0.35, ease: 'none', overwrite: true });
        f.classList.remove('is-active');
      }
      function signIn(f) {
        var sign = f.querySelector('.fort__sign');
        gsap.killTweensOf(sign);
        gsap.set(sign, { rotation: 0, y: -46, opacity: 0, transformOrigin: '50% 0%' });
        gsap.timeline({ delay: 0.18 })
          .to(sign, { opacity: 1, duration: 0.2, ease: 'none' }, 0)
          .to(sign, { y: 0, duration: 0.42, ease: 'power2.in' }, 0)
          .to(sign, { rotation: 1.5, duration: 0.3, ease: 'power1.out' }, 0.36)
          .to(sign, { rotation: -0.9, duration: 0.42, ease: 'sine.inOut' })
          .to(sign, { rotation: 0.35, duration: 0.36, ease: 'sine.inOut' })
          .to(sign, { rotation: 0, duration: 0.3, ease: 'sine.out' });
        gsap.to(f.querySelector('.fort__text'), { opacity: 1, duration: 0.6, delay: 0.3, ease: 'none', overwrite: true });
        gsap.to(f.querySelector('.fort__bigname'), { opacity: 1, duration: 0.8, delay: 0.15, ease: 'none', overwrite: true });
        f.classList.add('is-active');
      }
      function switchTo(n) {
        if (n === active) return;
        if (active < STEPS) signOut(forts[active]);
        if (n < STEPS) { signIn(forts[n]); markStep(n); }
        gsap.to(finale, { opacity: n === STEPS ? 1 : 0, duration: n === STEPS ? 0.8 : 0.3, delay: n === STEPS ? 0.35 : 0, ease: 'none', overwrite: true });
        section.classList.toggle('is-finale', n === STEPS);
        active = n;
      }

      function update(p) {
        // the flag reaches summit i at p = i/6; it rests on Raigad for the closing line
        var seg = Math.min(p * STEPS, STEPS - 1);
        var i = Math.floor(seg), t = seg - i;
        var len = i >= STEPS - 1 ? peakLen[STEPS - 1] : peakLen[i] + (peakLen[i + 1] - peakLen[i]) * t;
        var pt = ridge.getPointAtLength(len);
        flag.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
        ridge.style.strokeDashoffset = String(L - (p >= 1 - 1e-3 ? L : len));
        arts.forEach(function (a, k) { a.classList.toggle('is-reached', len >= peakLen[k] - 4); });
        switchTo(p >= 1 - 1 / (STEPS * 2) ? STEPS : Math.round(p * STEPS));
      }

      var st = ctx.ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: function () { return '+=' + Math.round(w.innerHeight * 0.7 * STEPS); },
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (self) { update(self.progress); },
        onRefresh: function (self) { update(self.progress); },
      });
      update(0);

      function yFor(stop) { return st.start + (stop / STEPS) * (st.end - st.start); }

      // Gentle snap to each fort, done through Lenis so it never fights the smoothing
      var unsub = null, timer = 0;
      if (ctx.lenis) {
        unsub = ctx.lenis.on('scroll', function () {
          clearTimeout(timer);
          timer = setTimeout(function () {
            if (!st.isActive || ctx.lenis.isScrolling) return;
            var stop = Math.round(st.progress * STEPS);
            if (Math.abs(stop / STEPS - st.progress) < 0.004) return;
            ctx.lenis.scrollTo(yFor(stop), { duration: 0.55, easing: function (x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; } });
          }, 150);
        });
      }

      function go(e) {
        var stop = +e.currentTarget.getAttribute('data-step');
        if (ctx.lenis) ctx.lenis.scrollTo(yFor(stop), { duration: 1 });
        else w.scrollTo(0, yFor(stop));
      }
      steps.forEach(function (s) { s.addEventListener('click', go); });
      JSU.goToFort = function (i) {   // footer links reuse the step indicator's scroll
        if (ctx.lenis) ctx.lenis.scrollTo(yFor(i), { duration: 1.4 });
        else w.scrollTo(0, yFor(i));
      };

      return function () {
        section.classList.remove('forts--pinned', 'is-finale');
        clearTimeout(timer);
        if (unsub) unsub();
        steps.forEach(function (s) { s.removeEventListener('click', go); });
        forts.forEach(function (f) {
          f.classList.remove('is-active');
          gsap.set([f.querySelector('.fort__sign'), f.querySelector('.fort__text'), f.querySelector('.fort__bigname')], { clearProps: 'all' });
        });
        gsap.set(finale, { clearProps: 'all' });
      };
    }

    /* ---- <1024px: vertical route --------------------------------------- */
    function vertical() {
      var list = section.querySelector('[data-forts-list]');
      var line = section.querySelector('[data-route-line]');
      var flagEl = section.querySelector('[data-route-flag]');
      var route = section.querySelector('[data-route]');
      gsap.fromTo(line, { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: list,
          start: 'top 65%',
          end: 'bottom 65%',
          scrub: true,
          onUpdate: function (self) { flagEl.style.transform = 'translateY(' + (self.progress * route.offsetHeight).toFixed(1) + 'px)'; },
        },
      });
      JSU.goToFort = function (i) {
        var target = forts[i];
        if (!target) return;
        if (ctx.lenis) ctx.lenis.scrollTo(target, { offset: -24, duration: 1.4 });
        else target.scrollIntoView();
      };
      return function () { flagEl.style.transform = ''; };
    }

    return { section: section };
  };
})(window, document);
