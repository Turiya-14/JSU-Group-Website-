/* ==========================================================================
   JSU — Gallery
   Homepage (#gallery): one film strip that drifts slowly sideways and speeds
     up a little with fast scrolling, then eases back. It pauses on hover or
     focus, and a button stops it (WCAG 2.2.2). Reduced motion: no drift.
   gallery.html: category tabs, a contact-sheet grid built from
     js/gallery-data.js, and a lightbox (arrow keys and swipe, Esc closes,
     focus trapped and returned; MP4 with poster, YouTube loaded on click
     from youtube-nocookie.com).
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});

  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* Inner markup of one frame (placeholder panel, photo or video poster) */
  JSU.frameInner = function (item) {
    var html = '';
    if (item.isPlaceholder || !item.src && !item.poster) {
      var tex = item.texture === 'contour' ? '' : ' tex-host tex--' + esc(item.texture || 'integrated');
      html += '<span class="frame__ph frame__ph--' + (item.tone === 'stone' ? 'stone' : 'navy') + (item.texture === 'contour' ? ' frame__ph--contour' : '') + tex + '" aria-hidden="true"><span class="frame__tex"></span></span>';
    } else {
      var img = item.type === 'video' ? item.poster : item.src;
      if (img) html += '<img class="frame__img" src="' + esc(img) + '" alt="" loading="lazy" decoding="async">';
    }
    if (item.type === 'video') html += '<span class="frame__play" aria-hidden="true"></span>';
    if (item.isPlaceholder) html += '<span class="frame__tag">Representative</span>';
    html += '<span class="frame__label">' + esc(item.caption) + '</span>';
    return html;
  };

  /* ---- Homepage film strip ------------------------------------------------- */
  JSU.initFilm = function (ctx) {
    var film = d.querySelector('[data-film]');
    if (!film) return null;
    var track = film.querySelector('[data-film-track]');
    var toggle = d.querySelector('[data-film-toggle]');
    if (ctx.reduceMotion || !ctx.gsap) return null;
    var gsap = ctx.gsap;

    // a second copy of the frames makes the loop seamless (hidden from AT and focus)
    var first = track.querySelector('.film__frames');
    var copy = first.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.removeAttribute('role');
    JSU.qsa('a, button', copy).forEach(function (a) { a.setAttribute('tabindex', '-1'); });
    track.appendChild(copy);

    var x = 0, speed = 0.35, BASE = 0.35, stopped = false, held = false, visible = false;
    function loopWidth() { return first.offsetWidth; }
    function tick() {
      if (!visible) return;
      var v = ctx.lenis ? Math.abs(ctx.lenis.velocity || 0) : 0;
      var target = (stopped || held) ? 0 : BASE + Math.min(v * 0.12, 6);
      speed += (target - speed) * 0.06;   // eases up with fast scrolling, then back
      x -= speed;
      var wv = loopWidth();
      if (wv && -x >= wv) x += wv;
      track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
    }
    gsap.ticker.add(tick);
    ctx.ScrollTrigger.create({ trigger: film, start: 'top bottom', end: 'bottom top', onToggle: function (self) { visible = self.isActive; } });

    film.addEventListener('mouseenter', function () { held = true; });
    film.addEventListener('mouseleave', function () { held = false; });
    film.addEventListener('focusin', function () { held = true; });
    film.addEventListener('focusout', function () { held = false; });
    if (toggle) {
      toggle.addEventListener('click', function () {
        stopped = !stopped;
        toggle.setAttribute('aria-pressed', String(stopped));
        toggle.querySelector('[data-film-toggle-label]').textContent = stopped ? 'Play the film strip' : 'Pause the film strip';
      });
    }
    return { film: film };
  };

  /* ---- gallery.html ------------------------------------------------------------ */
  JSU.initGalleryPage = function (ctx) {
    var page = d.querySelector('[data-gallery]');
    if (!page || !w.JSU_GALLERY) return null;
    var cats = w.JSU_GALLERY_CATEGORIES || [];
    var items = w.JSU_GALLERY;
    var tablist = page.querySelector('[data-gtabs]');
    var panel = page.querySelector('[data-gpanel]');
    var intro = page.querySelector('[data-gintro]');
    var rows = page.querySelector('[data-grows]');
    var current = cats[0] ? cats[0].id : null;
    var shown = [];

    // tabs
    tablist.innerHTML = cats.map(function (c) {
      var n = items.filter(function (it) { return it.category === c.id; }).length;
      return '<button class="gtab" type="button" role="tab" id="gtab-' + c.id + '" aria-controls="gpanel" aria-selected="false" tabindex="-1" data-cat="' + c.id + '">' + esc(c.label) + '<span class="gtab__count">' + n + '</span></button>';
    }).join('');
    var tabs = JSU.qsa('[role="tab"]', tablist);

    function perRow() { return w.innerWidth >= 1100 ? 4 : w.innerWidth >= 700 ? 3 : 2; }
    function render() {
      var cat = cats.filter(function (c) { return c.id === current; })[0];
      intro.textContent = cat ? cat.intro : '';
      shown = items.filter(function (it) { return it.category === current; });
      var n = perRow(), html = '';
      for (var r = 0; r < shown.length; r += n) {
        html += '<ul class="sheet-row" role="list">';
        shown.slice(r, r + n).forEach(function (it, k) {
          var i = r + k;
          var num = String(i + 1).padStart(2, '0');
          html += '<li><span class="film__num" aria-hidden="true">' + num + '</span>' +
            '<button class="frame" type="button" data-index="' + i + '" style="--edge:' + (2 + (i * 7) % 3) + 'px" aria-label="' + esc(it.caption) + (it.type === 'video' ? ' (video)' : '') + ', open larger">' + JSU.frameInner(it) + '</button></li>';
        });
        html += '</ul>';
      }
      rows.innerHTML = html;
      panel.setAttribute('aria-labelledby', 'gtab-' + current);
    }
    function select(id, focus) {
      if (!cats.some(function (c) { return c.id === id; })) return;
      current = id;
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-cat') === id;
        t.setAttribute('aria-selected', String(on));
        t.setAttribute('tabindex', on ? '0' : '-1');
        if (on && focus) t.focus();
      });
      render();
      if (w.history && w.history.replaceState) w.history.replaceState(null, '', '#' + id);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t.getAttribute('data-cat')); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, j = null;
        if (k === 'ArrowRight') j = (i + 1) % tabs.length;
        else if (k === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        else if (k === 'Home') j = 0;
        else if (k === 'End') j = tabs.length - 1;
        if (j === null) return;
        e.preventDefault();
        select(tabs[j].getAttribute('data-cat'), true);
      });
    });
    var resizeT = 0, lastN = perRow();
    w.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(function () { if (perRow() !== lastN) { lastN = perRow(); render(); } }, 150); });
    var fromHash = (w.location.hash || '').replace('#', '');
    select(fromHash && cats.some(function (c) { return c.id === fromHash; }) ? fromHash : current);

    /* ---- lightbox ---- */
    var box = d.querySelector('[data-lightbox]');
    var media = box.querySelector('[data-lb-media]');
    var capEl = box.querySelector('[data-lb-caption]');
    var creditEl = box.querySelector('[data-lb-credit]');
    var countEl = box.querySelector('[data-lb-count]');
    var opener = null, at = 0;

    function show(i) {
      at = (i + shown.length) % shown.length;
      var it = shown[at];
      var html = '';
      if (it.isPlaceholder || (!it.src && !it.youtube)) {
        html = '<div class="frame" aria-hidden="true">' + JSU.frameInner(it) + '</div>' +
          (it.type === 'video' ? '<p class="lightbox__note">Video to be supplied.</p>' : '');
      } else if (it.type === 'video' && it.youtube) {
        html = '<button class="lightbox__yt" type="button" data-yt="' + esc(it.youtube) + '"><span class="frame__play" aria-hidden="true" style="position:static;translate:none"></span><span>Play video (loads YouTube)</span></button>';
      } else if (it.type === 'video') {
        html = '<video src="' + esc(it.src) + '" poster="' + esc(it.poster) + '" controls playsinline preload="none"></video>';
      } else {
        html = '<img src="' + esc(it.src) + '" alt="' + esc(it.caption) + '">';
      }
      media.innerHTML = html;
      capEl.textContent = it.caption;
      creditEl.textContent = it.credit || (it.isPlaceholder ? 'Representative placeholder, not a JSU photograph.' : '');
      countEl.textContent = (at + 1) + ' / ' + shown.length;
      var yt = media.querySelector('[data-yt]');
      if (yt) yt.addEventListener('click', function () {
        media.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt.getAttribute('data-yt')) + '?autoplay=1&rel=0" title="' + esc(it.caption) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      });
    }
    function focusables() { return JSU.qsa('button, [href], video, iframe', box).filter(function (el) { return !el.hasAttribute('disabled') && el.offsetParent !== null; }); }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
      else if (e.key === 'Tab') {
        var f = focusables(); if (!f.length) return;
        if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    }
    function open(i, from) {
      opener = from;
      show(i);
      box.hidden = false;
      d.documentElement.style.overflow = 'hidden';
      if (ctx.lenis) ctx.lenis.stop();
      d.addEventListener('keydown', onKey);
      box.querySelector('[data-lb-close]').focus();
    }
    function close() {
      box.hidden = true;
      media.innerHTML = '';   // stops any video
      d.documentElement.style.overflow = '';
      if (ctx.lenis) ctx.lenis.start();
      d.removeEventListener('keydown', onKey);
      if (opener) opener.focus();
    }
    rows.addEventListener('click', function (e) {
      var b = e.target.closest('[data-index]');
      if (b) open(+b.getAttribute('data-index'), b);
    });
    box.querySelector('[data-lb-close]').addEventListener('click', close);
    box.querySelector('[data-lb-prev]').addEventListener('click', function () { show(at - 1); });
    box.querySelector('[data-lb-next]').addEventListener('click', function () { show(at + 1); });
    // swipe
    var sx = null;
    media.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    media.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
    });
    return { page: page };
  };
})(window, document);
