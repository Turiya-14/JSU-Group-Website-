/* ==========================================================================
   JSU — Where we work: the district map
   Always: hovering (or focusing) a district name outlines it on the map, and
     hovering a reported district on the map marks its name in the list.
     A click or tap keeps the outline. Project markers show their name on
     hover, focus or tap.
   Motion: as the map scrolls through, the eight districts fill saffron one
     after another from Nashik outward (each grows from inside the district),
     their labels following; then Ratnagiri's hatch and the project markers.
   Reduced motion: everything is simply there (CSS).
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  JSU.initWhere = function (ctx) {
    var section = d.querySelector('[data-where]');
    if (!section) return null;
    var svg = section.querySelector('.map__svg');
    var hot = svg.querySelector('[data-hot]');
    var links = JSU.qsa('[data-district-link]', section);
    var order = links.map(function (l) { return l.getAttribute('data-district-link'); });
    var kept = null;

    /* ---- list <-> map ------------------------------------------------------ */
    function show(slug) {
      if (slug) {
        hot.setAttribute('href', '#mh-' + slug);
        hot.classList.add('is-on');
      } else {
        hot.classList.remove('is-on');
      }
      links.forEach(function (l) { l.classList.toggle('is-hot', l.getAttribute('data-district-link') === slug); });
    }
    function keep(slug) {
      kept = kept === slug ? null : slug;
      links.forEach(function (l) { l.setAttribute('aria-pressed', String(l.getAttribute('data-district-link') === kept)); });
      show(kept);
    }
    function bind(el, slug) {
      el.addEventListener('mouseenter', function () { show(slug); });
      el.addEventListener('mouseleave', function () { show(kept); });
      el.addEventListener('click', function () { keep(slug); });
    }
    links.forEach(function (l) {
      var slug = l.getAttribute('data-district-link');
      bind(l, slug);
      l.addEventListener('focus', function () { show(slug); });
      l.addEventListener('blur', function () { show(kept); });
    });
    JSU.qsa('.map__base use', svg).forEach(function (u) {
      var slug = u.getAttribute('data-district');
      if (order.indexOf(slug) === -1) return;
      u.classList.add('is-reported');
      bind(u, slug);
    });

    /* ---- project markers: tap to show the name ------------------------------ */
    var markers = JSU.qsa('[data-ms]', section);
    markers.forEach(function (m) {
      m.querySelector('button').addEventListener('click', function (e) {
        e.stopPropagation();
        var open = !m.classList.contains('is-open');
        markers.forEach(function (o) { o.classList.remove('is-open'); });
        m.classList.toggle('is-open', open);
      });
    });
    d.addEventListener('click', function () { markers.forEach(function (o) { o.classList.remove('is-open'); }); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') markers.forEach(function (o) { o.classList.remove('is-open'); }); });

    if (ctx.reduceMotion) return { section: section };

    /* ---- the fill, from Nashik outward --------------------------------------- */
    var gsap = ctx.gsap;
    var fills = order.map(function (s) { return svg.querySelector('[data-fill="' + s + '"]'); });
    var labels = order.map(function (s) { return section.querySelector('[data-label="' + s + '"]'); });
    var ratna = [svg.querySelector('[data-hatch]'), svg.querySelector('[data-map-leader]'), section.querySelector('[data-label="ratnagiri"]')];

    fills.forEach(function (f) { gsap.set(f, { scale: 0, opacity: 0, svgOrigin: f.getAttribute('data-origin') }); });
    gsap.set(labels.concat(ratna), { opacity: 0 });
    gsap.set(markers, { opacity: 0, scale: 0.4, transformOrigin: '50% 100%' });

    var STEP = 0.55;
    var tl = gsap.timeline({
      // complete by the time the whole map is in view
      scrollTrigger: { trigger: section.querySelector('[data-map-stage]'), start: 'top 80%', end: 'center 52%', scrub: 0.8 },
    });
    fills.forEach(function (f, i) {
      tl.to(f, { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }, i * STEP)
        .to(labels[i], { opacity: 1, duration: 0.4, ease: 'none' }, i * STEP + 0.5);
    });
    var end = fills.length * STEP;
    tl.to(ratna, { opacity: 1, duration: 0.6, ease: 'none' }, end)
      .to(markers, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.12, ease: 'back.out(2)' }, end + 0.3);

    /* Keyboard: Tab can reach a marker before the scroll has drawn it (focus
       scrolls it only to the bottom edge). Bring the whole map into view and
       finish the drawing, so focus never lands on an invisible button. */
    markers.forEach(function (m) {
      m.querySelector('button').addEventListener('focus', function () {
        var st = tl.scrollTrigger;
        if (!st || tl.progress() > 0.999) return;
        if (w.scrollY < st.end) {
          if (ctx.lenis) ctx.lenis.scrollTo(st.end + 1, { immediate: true, force: true });
          else w.scrollTo(0, st.end + 1);
        }
        var tw = st.getTween && st.getTween();
        if (tw) tw.progress(1);
        tl.progress(1);
      });
    });

    return { section: section };
  };
})(window, document);
