/* ================================================
   TatBridge IT Security — main.js
   ================================================ */

(function () {
  'use strict';

  /* 1. Sticky nav shadow
     ============================================== */
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* 2. IntersectionObserver — scroll fade-in
     ============================================== */
  var animObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
    animObserver.observe(el);
  });

  /* 3. Mobile hamburger menu
     ============================================== */
  var hamburger  = document.querySelector('.nav__hamburger');
  var mobileMenu = document.querySelector('.nav__mobile');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* 4. Form submission handler
     ============================================== */
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var requiredFields = form.querySelectorAll('[required]');

    /* Remove error state on input */
    requiredFields.forEach(function (field) {
      field.addEventListener('input', function () {
        field.classList.remove('error');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var valid = true;
      requiredFields.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.classList.add('error');
        } else {
          field.classList.remove('error');
        }
      });

      if (!valid) return;

      /* Show success state */
      var successEl = form.nextElementSibling;
      form.style.display = 'none';
      if (successEl && successEl.classList.contains('form-success')) {
        successEl.style.display = 'block';
      }
    });
  });

  /* 5. WhatsApp FAB — injected so it appears on every page
     ============================================== */
  (function injectFAB() {
    var fab = document.createElement('a');
    fab.className = 'whatsapp-fab';
    fab.href = 'https://wa.me/263771234567';
    fab.target = '_blank';
    fab.rel = 'noopener noreferrer';
    fab.setAttribute('aria-label', 'Chat with TatBridge on WhatsApp');
    fab.innerHTML =
      '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-' +
        '.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644' +
        '.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059' +
        '-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-' +
        '.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-' +
        '2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-' +
        '.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 ' +
        '1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625' +
        '.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694' +
        '.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a' +
        '9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a' +
        '9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 ' +
        '5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 ' +
        '9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 ' +
        '5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a' +
        '11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893' +
        'a11.821 11.821 0 00-3.48-8.413z"/>' +
      '</svg>';
    document.body.appendChild(fab);
  }());

  /* 6. Animated number counters
     ============================================== */
  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el     = entry.target;
      var target = parseInt(el.dataset.target, 10);
      var steps  = 1400 / 16;
      var inc    = target / steps;
      var cur    = 0;

      var timer = setInterval(function () {
        cur = Math.min(cur + inc, target);
        el.textContent = Math.floor(cur).toLocaleString();
        if (cur >= target) clearInterval(timer);
      }, 16);

      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(function (c) {
    counterObserver.observe(c);
  });

}());
