(function () {
  var DESKTOP_QUERY = '(min-width: 768px)';
  var VIDEO_SRC = 'assets/video/heroveloura-clean.mp4';

  function initHero() {
    var video = document.getElementById('hero-video');
    var posterImg = document.getElementById('hero-poster-img');
    var playToggle = document.getElementById('hero-play-toggle');
    var content = document.getElementById('hero-content');

    function startVideo() {
      if (video.dataset.loaded !== 'true') {
        var source = document.createElement('source');
        source.src = VIDEO_SRC;
        source.type = 'video/mp4';
        video.appendChild(source);
        video.load();
        video.dataset.loaded = 'true';
      }
      video.play().catch(function () { /* autoplay may be blocked; poster remains visible */ });
      video.classList.add('is-active');
      if (playToggle) playToggle.hidden = true;
    }

    function isDesktop() {
      return window.matchMedia(DESKTOP_QUERY).matches;
    }

    if (isDesktop()) {
      startVideo();
    } else if (playToggle) {
      playToggle.hidden = false;
      playToggle.addEventListener('click', function () {
        startVideo();
      }, { once: true });
    }

    // If the viewport crosses the breakpoint (e.g. orientation change / resize
    // from a tablet), load the video the first time we cross into desktop.
    var mq = window.matchMedia(DESKTOP_QUERY);
    var handleChange = function (e) {
      if (e.matches) startVideo();
    };
    if (mq.addEventListener) mq.addEventListener('change', handleChange);

    // Entrance: fade + upward drift.
    requestAnimationFrame(function () {
      setTimeout(function () { content.classList.add('in'); }, 150);
    });

    // Gentle scroll-linked fade as the hero leaves the viewport.
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      var hero = document.getElementById('hero');
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var progress = Math.min(1, window.scrollY / hero.offsetHeight);
          content.style.opacity = String(Math.max(0, 1 - progress * 1.4));
          content.style.transform = 'translateY(' + (progress * 40) + 'px)';
          ticking = false;
        });
      }, { passive: true });
    }
  }

  function renderFeatured() {
    var grid = document.getElementById('featured-grid');
    if (!grid || typeof VELOURA_PRODUCTS === 'undefined') return;
    var featured = VELOURA_PRODUCTS.slice(0, 4);
    grid.innerHTML = featured.map(function (p) {
      return (
        '<a class="product-card reveal" href="shop.html?product=' + p.id + '">' +
          '<div class="thumb" style="background: linear-gradient(150deg, ' + p.palette[0] + ', ' + p.palette[1] + ')">' +
            '<img src="assets/img/motif-abaya.svg" alt="" width="60" height="120" loading="lazy" style="filter: brightness(0) invert(1); opacity: 0.55;">' +
          '</div>' +
          '<div class="meta">' +
            '<div class="p-name">' + p.name + '</div>' +
            '<div class="p-price">' + p.currency + ' ' + p.price + '</div>' +
          '</div>' +
        '</a>'
      );
    }).join('');
    document.dispatchEvent(new CustomEvent('veloura:chrome-ready'));
  }

  document.addEventListener('veloura:chrome-ready', function once() {
    document.removeEventListener('veloura:chrome-ready', once);
    initHero();
  });

  document.addEventListener('DOMContentLoaded', renderFeatured);
})();
