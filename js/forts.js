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
      var finale = section.querySelector('[data-finale]');
      var L = ridge.getTotalLength();

      // Path length at each summit. The old full scan (every 2 units, per
      // summit: ~7,000 getPointAtLength calls) blocked the page for seconds on
      // load (Dec 2026 fix). The lengths are cached on the SVG in
      // data-summit-len and checked with one call each; if the ridge path is
      // ever redrawn and the cache no longer matches, they are found again by
      // a binary search on x (the ridge runs left to right) plus a short local
      // refine: ~130 calls instead of ~7,000.
      var summits = svg.getAttribute('data-summits').split(';').map(function (s) { return s.split(',').map(Number); });
      var dist2 = function (l, sp) { var p = ridge.getPointAtLength(l); return (p.x - sp[0]) * (p.x - sp[0]) + (p.y - sp[1]) * (p.y - sp[1]); };
      var cached = (svg.getAttribute('data-summit-len') || '').split(',').map(Number);
      var cacheOk = cached.length === summits.length && cached.every(function (l, k) { return l >= 0 && l <= L && dist2(l, summits[k]) < 36; });
      var peakLen = cacheOk ? cached : summits.map(function (sp) {
        var lo = 0, hi = L;
        while (hi - lo > 1) { var mid = (lo + hi) / 2; if (ridge.getPointAtLength(mid).x < sp[0]) lo = mid; else hi = mid; }
        var best = Math.round(lo), bestD = Infinity;
        for (var l = Math.max(0, Math.round(lo) - 10); l <= Math.min(L, Math.round(lo) + 10); l += 2) {
          var dd = dist2(l, sp);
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
        if (n < STEPS) signIn(forts[n]);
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


      /* Collision check (Prompt 09, C7): at every desktop size the text block's
         bottom stays ≥ 48px above the top of the tallest fort outline, and it
         never sits under the hanging sign. If it cannot fit, the ridge is
         lowered (up to 40px), then gently squashed (to 82%, lowering Raigad's
         peak most). The closing line is centred in the clear band above. */
      var GAP = 48;
      function fit() {
        var texts = forts.map(function (f) { return f.querySelector('.fort__text'); });
        var sign = forts[0].querySelector('.fort__sign');
        var ridgeBox = section.querySelector('.forts__ridge');
        section.style.removeProperty('--text-top');
        ridgeBox.style.setProperty('--ridge-drop', '0px');
        ridgeBox.style.setProperty('--ridge-squash', '1');
        var top0 = stage.getBoundingClientRect().top;
        var rel = function (r) { return { top: r.top - top0, bottom: r.bottom - top0, left: r.left, right: r.right }; };
        // the sign's resting box (offset sizes ignore its swing)
        var sw = sign.offsetWidth, sl = (stage.clientWidth - sw) / 2, sb = sign.offsetTop + sign.offsetHeight;
        var t0 = rel(texts[0].getBoundingClientRect());
        if (t0.left < sl + sw + 24 && t0.right > sl - 24) section.style.setProperty('--text-top', (sb + 24) + 'px');
        var textBottom = Math.max.apply(null, texts.map(function (t) { return rel(t.getBoundingClientRect()).bottom; }));
        var fortTop = function () { return Math.min.apply(null, arts.map(function (a) { return rel(a.getBoundingClientRect()).top; })); };
        var room = fortTop() - textBottom;
        var drop = 0, squash = 1;
        if (room < GAP) {
          drop = Math.min(GAP - room, 40);
          ridgeBox.style.setProperty('--ridge-drop', drop + 'px');
          room = fortTop() - textBottom;
          for (squash = 0.97; room < GAP && squash > 0.815; squash = Math.round((squash - 0.03) * 100) / 100) {
            ridgeBox.style.setProperty('--ridge-squash', squash.toFixed(2));
            room = fortTop() - textBottom;
          }
        }
        var clearTop = JSU.navHeight(), clearBottom = fortTop() - GAP;
        section.style.setProperty('--finale-y', Math.round((clearTop + clearBottom) / 2) + 'px');
        section.setAttribute('data-fit', JSON.stringify({ room: Math.round(room), drop: drop, squash: ridgeBox.style.getPropertyValue('--ridge-squash'), textBottom: Math.round(textBottom), fortTop: Math.round(fortTop()) }));
      }

      var st = ctx.ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: function () { return '+=' + Math.round(w.innerHeight * 0.7 * STEPS); },
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (self) { update(self.progress); },
        onRefresh: function (self) { fit(); update(self.progress); },
      });
      fit();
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

      JSU.goToFort = function (i) {   // footer and hash links jump to one fort
        if (ctx.lenis) ctx.lenis.scrollTo(yFor(i), { duration: 1.4 });
        else w.scrollTo(0, yFor(i));
      };

      return function () {
        section.classList.remove('forts--pinned', 'is-finale');
        section.style.removeProperty('--text-top');
        section.style.removeProperty('--finale-y');
        clearTimeout(timer);
        if (unsub) unsub();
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
