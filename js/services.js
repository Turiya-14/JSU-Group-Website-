/* ==========================================================================
   JSU — Services: accordion for the material sample index.
   One row open at a time. Hover textures are pure CSS.
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initServices = function (ctx) {
    var section = d.querySelector('[data-services]');
    if (!section) return null;
    var items = JSU.qsa('[data-svc]', section);

    function setOpen(item, open) {
      var btn = item.querySelector('.svc__row');
      var panel = item.querySelector('.svc__panel');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
    }

    function toggle(item, open) {
      items.forEach(function (other) { if (other !== item && other.classList.contains('is-open')) setOpen(other, false); });
      setOpen(item, open);
      // panels change the page height: let pinned sections below re-measure
      if (ctx && ctx.ScrollTrigger) w.setTimeout(function () { ctx.ScrollTrigger.refresh(); }, 650);
    }
    items.forEach(function (item) {
      item.querySelector('.svc__row').addEventListener('click', function () {
        toggle(item, !item.classList.contains('is-open'));
      });
    });

    /* #services-rmc etc. (footer links, shared URLs): open that division's row */
    function openFromHash(hash) {
      if (!/^#services-[a-z]+$/.test(hash || '')) return;
      var item = d.getElementById(hash.slice(1));
      if (item && item.hasAttribute('data-svc') && !item.classList.contains('is-open')) toggle(item, true);
    }
    openFromHash(w.location.hash);
    w.addEventListener('hashchange', function () { openFromHash(w.location.hash); });
    d.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href*="#services-"]') : null;
      if (a && a.pathname === w.location.pathname) openFromHash(a.hash);
    });
    return { section: section };
  };
})(window, document);
