/* ==========================================================================
   JSU — Hero
   Entrance (when the preloader mark lands): headline lines rise from
   SplitText masks; the Marathi line, supporting copy and CTAs fade in; the
   place line and scroll cue arrive last.
   Scroll (scrubbed over the first 100vh): media scales 1 → 1.08, the shade
   deepens, content drifts at ~0.6× and fades, the media clips inward into a
   framed panel. A guard fades every content block before it can reach the
   nav, so nothing from the hero ever renders over or behind the header.
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initHero = function (ctx) {
    var gsap = ctx.gsap, SplitText = ctx.SplitText, EASE = ctx.EASE, reduce = ctx.reduceMotion;
    var hero = d.querySelector('[data-hero]');
    if (!hero) return null;

    function $(sel) { return hero.querySelector(sel); }
    var title = $('[data-hero-title]');
    var media = $('[data-hero-media]');
    var mediaInner = $('[data-hero-media-inner]');
    var shade = $('[data-hero-shade]');
    var inner = $('[data-hero-inner]');
    var marathi = $('.hero__marathi');
    var lede = $('.hero__lede');
    var ctas = $('[data-hero-ctas]');
    var place = $('.hero__place');
    var cue = $('.scroll-cue');
    var reveals = hero.querySelectorAll('[data-hero-reveal]');
    var guards = hero.querySelectorAll('[data-hero-guard]');

    title.setAttribute('aria-label', 'Building infrastructure. Creating opportunities. Transforming tomorrow.');

    loadVideo(hero, mediaInner, media, reduce);
    pauseWhenOffscreen(hero, media);
    initGuard(guards);

    function showStatic() { gsap.set([title].concat(Array.prototype.slice.call(reveals)), { opacity: 1 }); }

    /* ---- Headline split ---------------------------------------------------- */
    var started = false, linesTween = null;
    if (!reduce) {
      SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'hero__line',
        aria: 'none',
        autoSplit: true,
        onSplit: function (self) {
          linesTween = gsap.fromTo(self.lines, { yPercent: 118 },
            { yPercent: 0, duration: 1.15, stagger: 0.12, ease: EASE.out, paused: !started });
          return linesTween; // SplitText carries progress across re-splits (resize, font swap)
        },
      });
    } else {
      gsap.set(title, { opacity: 0 });
    }

    /* ---- Scroll behaviour --------------------------------------------------- */
    if (!reduce) {
      gsap.timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        defaults: { ease: 'none' },
      })
        .to(mediaInner, { scale: 1.08, duration: 1 }, 0)
        .to(shade, { opacity: 0.4, duration: 1 }, 0)
        .to(inner, { y: function () { return hero.offsetHeight * 0.4; }, duration: 1 }, 0) // 1× native − 0.4× = 0.6×
        .to(inner, { opacity: 0, duration: 0.6, ease: 'power1.in' }, 0)
        .fromTo(media, { clipPath: 'inset(0% 0% 0% 0% round 0px)' },
          { clipPath: 'inset(0% 4% 0% 4% round 6px)', duration: 0.72, ease: 'power1.inOut' }, 0.28);
    }

    /* ---- Entrance ----------------------------------------------------------- */
    function play() {
      if (reduce) {
        gsap.to([title, marathi, lede, ctas, place, cue], { opacity: 1, duration: 0.6, stagger: 0.08, ease: 'none' });
        return;
      }
      gsap.timeline({ delay: 0.05 })
        .add(function () { started = true; if (linesTween) linesTween.play(); }, 0)
        .to(marathi, { opacity: 1, duration: 0.8, ease: 'none' }, 0.55)
        .to(lede, { opacity: 1, duration: 0.8, ease: 'none' }, 0.75)
        .to(ctas, { opacity: 1, duration: 0.8, ease: 'none' }, 0.95)
        .to([place, cue], { opacity: 1, duration: 0.9, stagger: 0.1, ease: 'none' }, 1.3);
    }

    return { play: play, showStatic: showStatic };
  };

  /* Nothing from the hero may render over or behind the nav: each content
     block fades to 0 before its top meets the header. The fade band is its
     resting gap below the nav (24–96px), so nothing is dimmed at rest. */
  function docTop(el) { var t = 0; while (el) { t += el.offsetTop; el = el.offsetParent; } return t; }
  function initGuard(guards) {
    if (!guards.length) return;
    var ticking = false;
    function run() {
      ticking = false;
      var limit = JSU.navHeight() + 8;
      var tops = Array.prototype.map.call(guards, function (g) { return g.getBoundingClientRect().top; });
      var bands = Array.prototype.map.call(guards, function (g) { return JSU.clamp(docTop(g) - limit, 24, 96); });
      guards.forEach(function (g, i) {
        var o = JSU.clamp((tops[i] - limit) / bands[i], 0, 1);
        g.style.opacity = o === 1 ? '' : String(o);
        g.style.visibility = o === 0 ? 'hidden' : '';
      });
    }
    w.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; w.requestAnimationFrame(run); }
    }, { passive: true });
    w.addEventListener('resize', run);
    run();
  }

  /* Hero video: only when data-video is set (see docs/media-needed.md).
     Skipped for reduced motion and Save-Data; the poster is used instead. */
  function loadVideo(hero, mount, media, reduce) {
    var src = hero.getAttribute('data-video');
    var poster = hero.getAttribute('data-poster');
    if (!src && !poster) return;
    var saveData = navigator.connection && navigator.connection.saveData;
    if (!src || reduce || saveData) {
      if (!poster) return;
      var img = new Image();
      img.className = 'hero__video';
      img.alt = '';
      img.decoding = 'async';
      img.onload = function () { media.classList.add('has-video'); };
      img.src = poster;
      mount.appendChild(img);
      return;
    }
    var v = d.createElement('video');
    v.className = 'hero__video';
    v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.preload = 'auto';
    v.setAttribute('aria-hidden', 'true');
    v.setAttribute('playsinline', '');
    if (poster) v.poster = poster;
    v.addEventListener('canplay', function () { media.classList.add('has-video'); }, { once: true });
    v.src = src;
    mount.appendChild(v);
    var p = v.play && v.play();
    if (p && p.catch) p.catch(function () { /* autoplay refused: placeholder stays */ });
  }

  /* Stop the contour drift (and video) when the hero is off screen. */
  function pauseWhenOffscreen(hero, media) {
    if (!('IntersectionObserver' in w)) return;
    new IntersectionObserver(function (entries) {
      var off = !entries[0].isIntersecting;
      media.classList.toggle('is-offscreen', off);
      var v = media.querySelector('video');
      if (v) { if (off) v.pause(); else { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
    }).observe(hero);
  }
})(window, document);
