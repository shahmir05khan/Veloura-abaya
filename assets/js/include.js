// Injects shared header/footer partials, then wires up nav behavior.
(function () {
  function loadPartial(el) {
    var url = el.getAttribute('data-include');
    return fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load ' + url);
        return res.text();
      })
      .then(function (html) {
        el.outerHTML = html;
      });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var includes = Array.prototype.slice.call(document.querySelectorAll('[data-include]'));
    Promise.all(includes.map(loadPartial)).then(initSiteChrome);
  });

  function initSiteChrome() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('nav-toggle');
    var navLinks = document.getElementById('nav-links');
    var yearEl = document.getElementById('year');

    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Active nav link
    var current = document.body.getAttribute('data-page');
    if (current) {
      var active = document.querySelector('.nav-links a[data-nav="' + current + '"]');
      if (active) active.setAttribute('aria-current', 'page');
    }

    // Scroll blur/shrink
    function onScroll() {
      if (!header) return;
      if (window.scrollY > 24) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Mobile menu
    if (toggle && navLinks) {
      toggle.addEventListener('click', function () {
        var open = navLinks.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      navLinks.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          navLinks.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.dispatchEvent(new CustomEvent('veloura:chrome-ready'));
  }
})();
