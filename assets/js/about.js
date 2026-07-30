(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var section = document.querySelector('.parallax-section');
  var img = document.querySelector('.parallax-img');
  if (!section || !img || reduceMotion) return;

  var ticking = false;
  function update() {
    var rect = section.getBoundingClientRect();
    var vh = window.innerHeight;
    if (rect.bottom > 0 && rect.top < vh) {
      var progress = (rect.top) / vh; // ~1 when entering from below, ~ -section/vh when leaving
      img.style.transform = 'translateY(' + (progress * 12) + '%)';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
})();
