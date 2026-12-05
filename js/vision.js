/* ==========================================================================
   JSU — Vision 2040: the pour
   The outlined numerals fill with saffron from the bottom up, like concrete
   rising in formwork. The fill's top edge is a gently drifting wave (a 2–3px
   movement, only while the section is on screen).
   ≥1024px: the stage pins for 150vh; the four commitments appear as the fill
     passes 25 / 50 / 75 / 100%, then the mission.
   <1024px: no pin; the fill follows the numerals through the viewport and the
     commitments are a plain list underneath.
   Reduced motion: numerals filled, everything visible (CSS).
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initVision = function (ctx) {
    var section = d.querySelector('[data-vision]');
    if (!section || ctx.reduceMotion) return null;
    var gsap = ctx.gsap;
    var fill = section.querySelector('[data-pour-fill]');
    var stage = section.querySelector('[data-vision-stage]');
    var fig = section.querySelector('.vision__fig');
    var marks = JSU.qsa('[data-mark]', section);
    var mission = section.querySelector('[data-mission]');

    section.classList.add('is-pouring');
    var level = 0, drift = 0, phase = 0;

    function paint() {
      var H = fill.offsetHeight;
      var top = H * (1 - level);
      var waveY = level < 0.003 ? H + 24 : top - 14 + Math.sin(phase) * 1.4;
      fill.style.backgroundSize = '180px 16px, 100% ' + Math.max(0, H - top).toFixed(1) + 'px';
      fill.style.backgroundPosition = drift.toFixed(1) + 'px ' + waveY.toFixed(1) + 'px, 0 100%';
    }
    function tick() { drift = (drift + 0.22) % 180; phase += 0.025; paint(); }
    var ticking = false;
    function setTicking(on) {
      if (on === ticking) return;
      ticking = on;
      if (on) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
    }
    ctx.ScrollTrigger.create({ trigger: section, start: 'top bottom', end: 'bottom top', onToggle: function (self) { setTicking(self.isActive); } });
    paint();

    var mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', function () {
      section.classList.add('vision--pinned');
      var shown = marks.map(function () { return false; });
      var missionShown = false;
      marks.forEach(function (m) { gsap.set(m, { opacity: 0, x: m.classList.contains('vision__mark--l') ? 14 : -14 }); });
      gsap.set(mission, { opacity: 0, y: 12 });

      function update(p) {
        level = Math.min(1, p / 0.86);          // full by 86%; the rest holds the end beat
        paint();
        marks.forEach(function (m, i) {
          var on = level >= (i + 1) / 4 - 0.015;
          if (on === shown[i]) return;
          shown[i] = on;
          gsap.to(m, { opacity: on ? 1 : 0, x: on ? 0 : (m.classList.contains('vision__mark--l') ? 14 : -14), duration: on ? 0.6 : 0.3, ease: on ? 'power3.out' : 'power2.in', overwrite: true });
        });
        var mOn = p >= 0.9;
        if (mOn !== missionShown) {
          missionShown = mOn;
          gsap.to(mission, { opacity: mOn ? 1 : 0, y: mOn ? 0 : 12, duration: mOn ? 0.8 : 0.3, ease: mOn ? 'power3.out' : 'power2.in', overwrite: true });
        }
      }
      var st = ctx.ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: '+=150%',
        pin: true,
        anticipatePin: 1,
        onUpdate: function (self) { update(self.progress); },
        onRefresh: function (self) { update(self.progress); },
      });
      update(st.progress);
      return function () {
        section.classList.remove('vision--pinned');
        gsap.killTweensOf(marks.concat([mission]));
        gsap.set(marks.concat([mission]), { clearProps: 'all' });
      };
    });
    mm.add('(max-width: 1023.98px)', function () {
      ctx.ScrollTrigger.create({
        trigger: fig,
        start: 'top 85%',
        end: 'bottom 45%',
        onUpdate: function (self) { level = self.progress; paint(); },
        onRefresh: function (self) { level = self.progress; paint(); },
      });
    });

    return { section: section };
  };
})(window, document);
