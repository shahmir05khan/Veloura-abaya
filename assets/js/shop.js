(function () {
  var WHATSAPP_NUMBER = '971000000000';
  var state = { style: 'All', color: 'All', occasion: 'All' };

  function unique(arr) {
    return arr.filter(function (v, i) { return arr.indexOf(v) === i; });
  }

  function buildFilterBar() {
    var groups = [
      { key: 'style', label: 'Style', values: unique(VELOURA_PRODUCTS.map(function (p) { return p.style; })) },
      { key: 'color', label: 'Color', values: unique(VELOURA_PRODUCTS.map(function (p) { return p.color; })) },
      { key: 'occasion', label: 'Occasion', values: unique(VELOURA_PRODUCTS.map(function (p) { return p.occasion; })) }
    ];
    var bar = document.getElementById('filter-bar-inner');
    bar.innerHTML = groups.map(function (g) {
      var tabs = ['All'].concat(g.values).map(function (v) {
        var active = state[g.key] === v ? ' active' : '';
        return '<button class="filter-tab' + active + '" data-group="' + g.key + '" data-value="' + v + '">' + v + '</button>';
      }).join('');
      return '<div class="filter-group"><span class="filter-label">' + g.label + '</span>' + tabs + '</div>';
    }).join('');

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-tab');
      if (!btn) return;
      state[btn.dataset.group] = btn.dataset.value;
      buildFilterBar();
      renderGrid();
    });
  }

  function matches(p) {
    return (state.style === 'All' || p.style === state.style) &&
           (state.color === 'All' || p.color === state.color) &&
           (state.occasion === 'All' || p.occasion === state.occasion);
  }

  function renderGrid() {
    var grid = document.getElementById('shop-grid');
    var countEl = document.getElementById('result-count');
    var empty = document.getElementById('empty-state');
    var filtered = VELOURA_PRODUCTS.filter(matches);

    countEl.textContent = filtered.length + (filtered.length === 1 ? ' piece' : ' pieces');
    empty.classList.toggle('show', filtered.length === 0);

    grid.innerHTML = filtered.map(function (p) {
      return (
        '<a class="product-card reveal in-view" href="shop.html?product=' + p.id + '" data-id="' + p.id + '">' +
          '<div class="thumb" style="background: linear-gradient(150deg, ' + p.palette[0] + ', ' + p.palette[1] + ')">' +
            '<img src="assets/img/motif-abaya.svg" alt="" width="60" height="120" loading="lazy">' +
          '</div>' +
          '<div class="meta">' +
            '<div class="p-name">' + p.name + '</div>' +
            '<div class="p-price">' + p.currency + ' ' + p.price + '</div>' +
            '<span class="view-details">View Details &rarr;</span>' +
          '</div>' +
        '</a>'
      );
    }).join('');
  }

  function whatsappUrl(product, size) {
    var text = 'Hi Veloura, I\'d like to order the ' + product.name +
      (size ? ' (Size ' + size + ')' : '') + '. Could you help me with availability?';
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
  }

  function renderDetail(product) {
    document.getElementById('shop-listing').classList.add('hidden');
    var detail = document.getElementById('product-detail');
    detail.classList.add('active');
    document.title = product.name + ' — Veloura';

    var slides = ['Front', 'Detail', 'Drape'];
    document.getElementById('gallery-main').innerHTML = slides.map(function (label, i) {
      return (
        '<div class="g-slide' + (i === 0 ? ' active' : '') + '" data-slide="' + i + '" ' +
          'style="background: linear-gradient(' + (150 + i * 40) + 'deg, ' + product.palette[0] + ', ' + product.palette[1] + ')">' +
          '<img src="assets/img/motif-abaya.svg" alt="' + product.name + ' — ' + label + ' view">' +
          '<span class="g-caption">' + label + '</span>' +
        '</div>'
      );
    }).join('');

    document.getElementById('gallery-thumbs').innerHTML = slides.map(function (label, i) {
      return '<button class="' + (i === 0 ? 'active' : '') + '" data-slide="' + i + '" aria-label="Show ' + label + ' view"></button>';
    }).join('');

    document.getElementById('detail-name').textContent = product.name;
    document.getElementById('detail-price').textContent = product.currency + ' ' + product.price;
    document.getElementById('detail-desc').textContent = product.description;
    document.getElementById('detail-meta').textContent = product.style + ' · ' + product.color + ' · ' + product.occasion;

    var sizeWrap = document.getElementById('size-options');
    var selectedSize = product.sizes[2] || product.sizes[0];
    sizeWrap.innerHTML = product.sizes.map(function (s) {
      return '<button data-size="' + s + '" class="' + (s === selectedSize ? 'active' : '') + '">' + s + '</button>';
    }).join('');

    var waLink = document.getElementById('whatsapp-order');
    function updateWaLink() { waLink.href = whatsappUrl(product, selectedSize); }
    updateWaLink();

    sizeWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      sizeWrap.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
      updateWaLink();
    });

    var gallery = document.getElementById('gallery-main');
    var thumbs = document.getElementById('gallery-thumbs');
    thumbs.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var idx = btn.dataset.slide;
      gallery.querySelectorAll('.g-slide').forEach(function (s) { s.classList.toggle('active', s.dataset.slide === idx); });
      thumbs.querySelectorAll('button').forEach(function (b) { b.classList.toggle('active', b === btn); });
    });
  }

  function init() {
    if (typeof VELOURA_PRODUCTS === 'undefined') return;
    var params = new URLSearchParams(window.location.search);
    var productId = params.get('product');
    var product = productId ? VELOURA_PRODUCTS.find(function (p) { return p.id === productId; }) : null;

    buildFilterBar();
    renderGrid();

    if (product) renderDetail(product);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
