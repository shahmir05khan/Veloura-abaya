// Shared scroll-reveal + lazy media helpers used across all pages.
(function () {
  function initReveal() {
    var targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || !targets.length) {
      targets.forEach(function (t) { t.classList.add('in-view'); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    targets.forEach(function (t) { io.observe(t); });
  }

  if (document.readyState !== 'loading') initReveal();
  else document.addEventListener('DOMContentLoaded', initReveal);

  // Re-run once header/footer partials are injected, in case reveal
  // targets were added dynamically by page scripts after that point.
  document.addEventListener('veloura:chrome-ready', initReveal);
})();
