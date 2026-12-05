/* ==========================================================================
   JSU — Journey, प्रवास / Our journey, the milestone road
   ≥1024px + motion : section pins; vertical scroll drives the horizontal
                      track. The centre line paints ahead of you (to 65% of
                      the screen). Each stone rises from the ground as it
                      reaches 65%; the 2040 stone draws itself as line art.
                      A road marker counts km 0 → 2040.
   <1024px + motion : the road runs down the left; its centre line draws
                      with scroll and stones rise as they enter.
   Reduced motion   : static layout, everything visible (CSS).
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
    var centre = section.querySelector('[data-centre]');
    var km = section.querySelector('[data-km]');
    var stops = JSU.qsa('[data-stop]', section);
    var today = section.querySelector('[data-stop-today]');

    /* Vertical layout: asphalt ends just past "Today"; the survey line follows */
    function setAsphaltEnd() {
      if (!today || !course) return;
      course.style.setProperty('--asphalt-end', (today.offsetTop + today.offsetHeight + 24) + 'px');
    }
    setAsphaltEnd();
    w.addEventListener('resize', setAsphaltEnd);
    ctx.ScrollTrigger.addEventListener('refreshInit', setAsphaltEnd);

    if (ctx.reduceMotion) return { section: section };

    var mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', function () { return pinned(); });
    mm.add('(max-width: 1023.98px)', function () { return vertical(); });

    /* ---- stone animations (shared) ---------------------------------------- */
    function stoneTimeline(stop, trigger) {
      var ms = stop.querySelector('[data-milestone]');
      var stone = stop.querySelector('.milestone__stone');
      var ground = stop.querySelector('.milestone__ground');
      var fill = stop.querySelector('.ms-fill');
      var word = stop.querySelector('.milestone__cap-word');
      var year = stop.querySelector('.milestone__year');
      var text = stop.querySelector('.journey__text');
      var future = stop.hasAttribute('data-stop-future');

      if (future) {
        var lines = stop.querySelectorAll('.ms-outline, .ms-capline');
        gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set([word, year, text], { opacity: 0 });
        gsap.set(ground, { opacity: 0 });
        return gsap.timeline({ scrollTrigger: trigger })
          .to(lines, { strokeDashoffset: 0, duration: 1.3, stagger: 0.25, ease: 'power2.inOut' }, 0)
          .to(ground, { opacity: 0.35, duration: 0.8, ease: 'none' }, 0.4)
          .to([word, year], { opacity: 1, duration: 0.6, ease: 'none' }, 0.9)
          .to(text, { opacity: 1, duration: 0.8, ease: 'none' }, 1.0);
      }

      // The stone emerges from the ground line: clip at its base while it rises.
      gsap.set(ms, { clipPath: 'inset(-60% -60% 0% -60%)' });
      gsap.set(stone, { y: 40 });
      gsap.set(ground, { scaleX: 0.3, opacity: 0 });
      gsap.set(fill, { attr: { y: 66, height: 0 } });
      gsap.set(word, { opacity: 0 });
      gsap.set(text, { opacity: 0 });
      return gsap.timeline({ scrollTrigger: trigger })
        .to(stone, { y: 0, duration: 0.95, ease: 'power3.out' }, 0)
        .to(ground, { scaleX: 1, opacity: 1, duration: 0.95, ease: 'power3.out' }, 0)
        .to(fill, { attr: { y: 0, height: 66 }, duration: 0.7, ease: 'power2.inOut' }, 0.35)
        .to(word, { opacity: 1, duration: 0.4, ease: 'none' }, 0.75)
        .to(text, { opacity: 1, duration: 0.8, ease: 'none' }, 0.45)
        .set(ms, { clearProps: 'clipPath' });
    }

    /* ---- ≥1024px: pinned horizontal road ------------------------------------ */
    function pinned() {
      section.classList.add('journey--pinned');
      var distance = function () { return track.offsetWidth - w.innerWidth; };

      function paint(p) {
        if (km) km.textContent = String(Math.round(p * 2040));
        var drawnTo = p * distance() + 0.65 * w.innerWidth;
        var f = JSU.clamp(drawnTo / asphalt.offsetWidth, 0, 1);
        centre.style.clipPath = 'inset(0 ' + ((1 - f) * 100).toFixed(2) + '% 0 0)';
      }

      var move = gsap.to(track, {
        x: function () { return -distance(); },
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: function () { return '+=' + distance(); },
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: function (self) { paint(self.progress); },
          onRefresh: function (self) { paint(self.progress); },
        },
      });
      paint(0);

      stops.forEach(function (stop) {
        stoneTimeline(stop, { trigger: stop, containerAnimation: move, start: 'left 65%', once: true });
      });

      return function () {
        section.classList.remove('journey--pinned');
        centre.style.clipPath = '';
        if (km) km.textContent = '0';
      };
    }

    /* ---- <1024px: vertical road -------------------------------------------- */
    function vertical() {
      gsap.fromTo(centre, { clipPath: 'inset(0% 0% 100% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        scrollTrigger: {
          trigger: course,
          start: 'top 70%',
          end: function () { return 'top+=' + asphalt.offsetHeight + ' 70%'; },
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      stops.forEach(function (stop) {
        stoneTimeline(stop, { trigger: stop, start: 'top 80%', once: true });
      });
    }

    return { section: section };
  };
})(window, document);
