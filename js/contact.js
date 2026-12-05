/* ==========================================================================
   JSU — Enquiry form (static site, no backend yet)
   Validates inline (aria-invalid + an error line under the field), then opens
   WhatsApp (primary) or the visitor's email app (secondary) with a neatly
   formatted message built from the fields. Nothing is sent anywhere by the
   site itself.
   ========================================================================== */
(function (w, d) {
  'use strict';
  var JSU = (w.JSU = w.JSU || {});
  var WHATSAPP = '919273737373';
  var EMAIL = 'info@jsugroup.in';

  JSU.initEnquiry = function () {
    var form = d.querySelector('[data-enquiry]');
    if (!form) return null;
    var status = form.querySelector('[data-enquiry-status]');
    var f = function (name) { return form.elements[name]; };

    var RULES = {
      name: function (v) { return v ? '' : 'Please enter your name.'; },
      phone: function (v) { return !v ? 'Please enter a phone number.' : v.replace(/\D/g, '').length < 10 ? 'Please enter a full phone number (at least 10 digits).' : ''; },
      email: function (v) { return v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Please check the email address.' : ''; },
      type: function (v) { return v ? '' : 'Please choose an enquiry type.'; },
      message: function (v) { return v ? '' : 'Please write a short message.'; },
    };
    function check(name) {
      var el = f(name), msg = RULES[name](el.value.trim());
      var err = d.getElementById(el.id + '-error');
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) { err.textContent = msg; err.hidden = !msg; }
      return !msg;
    }
    Object.keys(RULES).forEach(function (name) {
      var el = f(name);
      el.addEventListener('blur', function () { if (el.value.trim() || el.getAttribute('aria-invalid') === 'true') check(name); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(name); });
    });

    function compose() {
      var v = function (n) { return f(n).value.trim(); };
      var lines = ['Website enquiry: ' + v('type'), '', 'Name: ' + v('name')];
      if (v('organisation')) lines.push('Organisation: ' + v('organisation'));
      lines.push('Phone: ' + v('phone'));
      if (v('email')) lines.push('Email: ' + v('email'));
      lines.push('', v('message'));
      return lines.join('\n');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(RULES).forEach(function (name) { if (!check(name) && !firstBad) firstBad = f(name); });
      if (firstBad) { firstBad.focus(); status.textContent = 'Please check the highlighted fields.'; return; }
      var via = e.submitter && e.submitter.value === 'email' ? 'email' : 'whatsapp';
      var text = compose();
      if (via === 'whatsapp') {
        w.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        status.textContent = 'WhatsApp has opened with your message. Press send there to reach us.';
      } else {
        var subject = 'Website enquiry — ' + f('type').value.trim();
        w.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
        status.textContent = 'Your email app has opened with your message. Press send there to reach us.';
      }
    });
    return { form: form };
  };

  /* Prompt 09, C1: the quick contact panel in the contact hero.
     Quiet motion only: the plate rises 6px, the rows' rules draw in turn
     (text already visible). "Send an enquiry" and the cue glide to the form
     and put the cursor in Name. The cue hides once the form is in view.    */
  JSU.initQuickContact = function (ctx) {
    var panel = d.querySelector('[data-qc]');
    if (!panel) return null;
    var gsap = ctx && ctx.gsap, reduce = !ctx || ctx.reduceMotion;
    var form = d.getElementById('enquiry');
    var nameField = d.getElementById('f-name');
    var cue = d.querySelector('[data-cue]');

    function toForm(e) {
      if (!form) return;
      e.preventDefault();
      e.stopPropagation(); // keep Lenis's own anchor handler from taking over this scroll
      var focused = false;
      var focus = function () { if (focused || !nameField) return; focused = true; nameField.focus({ preventScroll: true }); };
      w.setTimeout(focus, 1400); // in case the scroll is interrupted
      if (ctx && ctx.lenis) {
        ctx.lenis.scrollTo(form, { offset: -(JSU.navHeight() + 24), duration: 1.1, onComplete: focus });
      } else {
        form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        w.setTimeout(focus, reduce ? 0 : 650);
      }
    }
    JSU.qsa('[data-to-form]').forEach(function (a) { a.addEventListener('click', toForm); });

    if (cue && form && 'IntersectionObserver' in w) {
      new IntersectionObserver(function (es) { cue.classList.toggle('is-hidden', es[0].isIntersecting); }, { threshold: 0.12 }).observe(form);
    }

    if (reduce || !gsap) return { panel: panel };
    var plate = panel.querySelector('.qc-plate');
    var rules = panel.querySelectorAll('.act__rule');
    gsap.set(plate, { opacity: 0, y: 6 });
    gsap.set(rules, { scaleX: 0, transformOrigin: '0 50%' });
    function play() {
      gsap.to(plate, { opacity: 1, y: 0, duration: 0.8, delay: 0.35, ease: 'power2.out', clearProps: 'transform' });
      gsap.to(rules, { scaleX: 1, duration: 0.6, delay: 0.45, stagger: 0.06, ease: ctx.EASE.out });
    }
    if (JSU.isGated && JSU.gatesOpened) JSU.gatesOpened.then(play); else play();
    return { panel: panel };
  };
})(window, document);
