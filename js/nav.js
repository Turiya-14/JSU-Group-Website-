/* ==========================================================================
   JSU — Navigation
   - transparent over the hero; stone + hairline after 80px (logo cross-fades
     from the light lockup to the navy one in CSS)
   - hides on scroll down, returns on scroll up
   - mobile (<900px): full-screen navy-deep menu with a focus trap
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});
  var SOLID_AT = 80;
  var HIDE_AFTER = 160;

  JSU.initNav = function (ctx) {
    var gsap = ctx.gsap, lenis = ctx.lenis, EASE = ctx.EASE;
    var header = d.querySelector('[data-nav]');
    if (!header) return null;

    /* ---- Scroll states ---------------------------------------------------- */
    var lastY = w.scrollY, ticking = false, menuOpen = false;
    var alwaysSolid = header.hasAttribute('data-nav-solid'); // pages without a dark hero
    function update() {
      var y = Math.max(0, w.scrollY);
      header.classList.toggle('is-solid', alwaysSolid || y > SOLID_AT);
      var delta = y - lastY;
      if (!menuOpen && !header.contains(d.activeElement)) {
        if (y > HIDE_AFTER && delta > 4) header.classList.add('is-hidden');
        else if (delta < -4 || y <= HIDE_AFTER) header.classList.remove('is-hidden');
      }
      if (Math.abs(delta) > 4 || y <= HIDE_AFTER) lastY = y;
      ticking = false;
    }
    w.addEventListener('scroll', function () {
      if (!ticking) { w.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
    update();

    /* Logo on whole device pixels (Prompt 09, C9) */
    var brandEl = header.querySelector('[data-brand]');
    var snap = function () { JSU.snapToPixels(brandEl); };
    snap();
    JSU.fontsReady(3000).then(snap);
    var snapTimer = 0;
    w.addEventListener('resize', function () { clearTimeout(snapTimer); snapTimer = setTimeout(snap, 120); });

    /* ---- Mobile menu ------------------------------------------------------- */
    var menu = d.querySelector('[data-menu]');
    var openBtn = header.querySelector('[data-menu-open]');
    if (!menu || !openBtn) return { header: header };

    var closeBtn = menu.querySelector('[data-menu-close]');
    var labels = menu.querySelectorAll('.menu__label');
    var nums = menu.querySelectorAll('.menu__num');
    var forts = menu.querySelectorAll('.menu__fort');
    var foot = menu.querySelector('[data-menu-foot]');
    var closeLines = closeBtn.querySelectorAll('line');
    function focusables() { return Array.prototype.slice.call(menu.querySelectorAll('a[href], button:not([disabled])')); }

    var tl = null;
    function build() {
      if (tl) tl.kill();
      tl = gsap.timeline({ paused: true });
      if (ctx.reduceMotion) {
        tl.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'none' });
        return;
      }
      tl.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: EASE.inOut }, 0)
        .fromTo(labels, { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: EASE.out }, 0.32)
        .fromTo(nums, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.06, ease: 'none' }, 0.45)
        .fromTo(forts, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.06, ease: 'none' }, 0.6)
        .fromTo(foot, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'none' }, 0.75)
        .fromTo(closeLines, { strokeDashoffset: 32 }, { strokeDashoffset: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' }, 0.45);
    }

    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function open() {
      if (menuOpen) return;
      menuOpen = true;
      build();
      menu.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      if (lenis) lenis.stop();
      d.body.style.overflow = 'hidden';
      tl.timeScale(1).play(0);
      d.addEventListener('keydown', onKey);
      w.requestAnimationFrame(function () { closeBtn.focus(); });
    }

    function close(opts) {
      var restoreFocus = !opts || opts.restoreFocus !== false;
      if (!menuOpen) return Promise.resolve();
      menuOpen = false;
      d.removeEventListener('keydown', onKey);
      openBtn.setAttribute('aria-expanded', 'false');
      return new Promise(function (resolve) {
        tl.eventCallback('onReverseComplete', function () {
          menu.hidden = true;
          d.body.style.overflow = '';
          if (lenis) lenis.start();
          if (restoreFocus) openBtn.focus();
          resolve();
        });
        tl.timeScale(1.8).reverse();
      });
    }

    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', function () { close(); });

    // Menu links: close first, then travel to the target.
    menu.querySelectorAll('[data-menu-link]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (!id || id.charAt(0) !== '#') return;
        e.preventDefault();
        e.stopPropagation();
        close({ restoreFocus: false }).then(function () {
          var target = id === '#top' ? 0 : d.querySelector(id);
          if (target === null) return;
          if (lenis) lenis.scrollTo(target, { offset: 0 });
          else if (target === 0) w.scrollTo({ top: 0 });
          else target.scrollIntoView();
        });
      });
    });

    w.matchMedia('(min-width: 900px)').addEventListener('change', function (e) {
      if (e.matches) close({ restoreFocus: false });
    });

    return { header: header, open: open, close: close };
  };
})(window, document);
