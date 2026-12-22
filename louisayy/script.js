/* =========================================================
   LouisAyy — storefront script
   All official banners, logos & 93 product variant photos
   loaded locally from ./images/
   ========================================================= */
(function () {
  'use strict';

  var CURRENCY = '£';
  var FREE_SHIP = 60;

  var PRODUCTS = [
    {
      id: 'caramel',
      title: 'I Think You Forgot the Caramel...',
      badge: 'Best seller',
      bg: '#fff1c9',
      variants: {
        hoodie: {
          price: 39,
          colors: [
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/unisex-heavy-blend-hoodie-royal-front-693c46a9d6260.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/unisex-heavy-blend-hoodie-black-front-693c46a9cde88.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/unisex-heavy-blend-hoodie-red-front-693c46a9d20e4.jpg' },
            { name: 'Irish Green', hex: '#15803d', img: 'images/products/unisex-heavy-blend-hoodie-irish-green-front-693c46a9dc13a.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/unisex-heavy-blend-hoodie-azalea-front-693c46a9e439c.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/unisex-heavy-blend-hoodie-gold-front-693c46a9eec99.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/unisex-heavy-blend-hoodie-white-front-693c46aa05b46.jpg' }
          ]
        },
        tee: {
          price: 27,
          colors: [
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/unisex-classic-tee-royal-front-2-693c47835b7d7.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/unisex-classic-tee-black-front-2-693c478357f5d.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/unisex-classic-tee-red-front-2-693c478359fe3.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/unisex-classic-tee-azalea-front-2-693c47835dbb5.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/unisex-classic-tee-gold-front-2-693c478360bc6.jpg' },
            { name: 'Lime', hex: '#84cc16', img: 'images/products/unisex-classic-tee-lime-front-2-693c478364ae4.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/unisex-classic-tee-white-front-2-693c478369321.jpg' }
          ]
        },
        khoodie: {
          price: 35,
          colors: [
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/youth-heavy-blend-hoodie-royal-front-693c458aa2ea1.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/youth-heavy-blend-hoodie-black-front-693c458aa15d7.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/youth-heavy-blend-hoodie-white-front-693c458aa4263.jpg' }
          ]
        },
        ktee: {
          price: 23,
          colors: [
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/youth-classic-tee-royal-front-693c45ce548ed.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/youth-classic-tee-black-front-693c45ce53017.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/youth-classic-tee-red-front-693c45ce5453b.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/youth-classic-tee-azalea-front-693c45ce54d11.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/youth-classic-tee-gold-front-693c45ce55549.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/youth-classic-tee-white-front-693c45ce5644c.jpg' }
          ]
        }
      }
    },
    {
      id: 'dyson',
      title: "She's Still Got the Dyson Hoover!",
      badge: 'New',
      bg: '#dff1fb',
      variants: {
        hoodie: {
          price: 39,
          colors: [
            { name: 'White', hex: '#ffffff', img: 'images/products/unisex-heavy-blend-hoodie-white-front-6930c2fc480ce.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/unisex-heavy-blend-hoodie-black-front-6930c2fc20639.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/unisex-heavy-blend-hoodie-red-front-6930c2fc23ced.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/unisex-heavy-blend-hoodie-royal-front-6930c2fc26bed.jpg' },
            { name: 'Irish Green', hex: '#15803d', img: 'images/products/unisex-heavy-blend-hoodie-irish-green-front-6930c2fc2ceed.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/unisex-heavy-blend-hoodie-azalea-front-6930c2fc336cd.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/unisex-heavy-blend-hoodie-gold-front-6930c2fc3b8f3.jpg' }
          ]
        },
        tee: {
          price: 27,
          colors: [
            { name: 'White', hex: '#ffffff', img: 'images/products/unisex-classic-tee-white-front-2-6930c786b4ab0.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/unisex-classic-tee-black-front-2-6930c786a3b35.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/unisex-classic-tee-red-front-2-6930c786a56b9.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/unisex-classic-tee-royal-front-2-6930c786a6bd7.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/unisex-classic-tee-azalea-front-2-6930c786a8b2d.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/unisex-classic-tee-gold-front-2-6930c786ab60f.jpg' },
            { name: 'Lime', hex: '#84cc16', img: 'images/products/unisex-classic-tee-lime-front-2-6930c786b0400.jpg' }
          ]
        },
        khoodie: {
          price: 35,
          colors: [
            { name: 'White', hex: '#ffffff', img: 'images/products/youth-heavy-blend-hoodie-white-front-692e051a58976.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/youth-heavy-blend-hoodie-royal-front-692e051a55793.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/youth-heavy-blend-hoodie-black-front-692e051a56f4d.jpg' }
          ]
        },
        ktee: {
          price: 23,
          colors: [
            { name: 'White', hex: '#ffffff', img: 'images/products/youth-classic-tee-white-front-692dde5de0919.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/youth-classic-tee-azalea-front-692dde5de37b8.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/youth-classic-tee-black-front-692dde5de283b.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/youth-classic-tee-red-front-692dde5de2bc4.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/youth-classic-tee-royal-front-692dde5de30d9.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/youth-classic-tee-gold-front-692dde5de407c.jpg' }
          ]
        }
      }
    },
    {
      id: 'doris',
      title: 'Who Put Doris in the Forest?!',
      badge: '',
      bg: '#d9f4e3',
      variants: {
        hoodie: {
          price: 39,
          colors: [
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/unisex-heavy-blend-hoodie-azalea-front-6930bf02c4aec.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/unisex-heavy-blend-hoodie-black-front-6930bf02b2120.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/unisex-heavy-blend-hoodie-red-front-6930bf02b55fb.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/unisex-heavy-blend-hoodie-royal-front-6930bf02ba2a2.jpg' },
            { name: 'Irish Green', hex: '#15803d', img: 'images/products/unisex-heavy-blend-hoodie-irish-green-front-6930bf02bf536.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/unisex-heavy-blend-hoodie-gold-front-6930bf02cccd8.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/unisex-heavy-blend-hoodie-white-front-6930bf02d5ef8.jpg' }
          ]
        },
        tee: {
          price: 27,
          colors: [
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/unisex-classic-tee-azalea-front-2-6930c6f26ed84.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/unisex-classic-tee-black-front-2-6930c6f268736.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/unisex-classic-tee-red-front-2-6930c6f26a7f7.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/unisex-classic-tee-royal-front-2-6930c6f26bd66.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/unisex-classic-tee-gold-front-2-6930c6f273ce9.jpg' },
            { name: 'Lime', hex: '#84cc16', img: 'images/products/unisex-classic-tee-lime-front-2-6930c6f27988c.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/unisex-classic-tee-white-front-2-6930c6f27d5b2.jpg' }
          ]
        },
        khoodie: {
          price: 35,
          colors: [
            { name: 'Light Pink', hex: '#f9c6d4', img: 'images/products/youth-heavy-blend-hoodie-light-pink-front-692dfc841d279.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/youth-heavy-blend-hoodie-royal-front-692dfc841c4a1.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/youth-heavy-blend-hoodie-black-front-692dfc841bd55.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/youth-heavy-blend-hoodie-white-front-692dfc841dcd9.jpg' }
          ]
        },
        ktee: {
          price: 23,
          colors: [
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/youth-classic-tee-azalea-front-692ddeb518518.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/youth-classic-tee-royal-front-692ddeb518146.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/youth-classic-tee-gold-front-692ddeb516105.jpg' },
            { name: 'Black', hex: '#191919', img: 'images/products/youth-classic-tee-black-front-692ddeb517c3b.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/youth-classic-tee-red-front-692ddeb517e75.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/youth-classic-tee-white-front-692ddeb5191a2.jpg' }
          ]
        }
      }
    },
    {
      id: 'sax',
      title: "World's Best Baritone Saxophone",
      badge: 'Fan fave',
      bg: '#ffe0d2',
      variants: {
        hoodie: {
          price: 39,
          colors: [
            { name: 'Black', hex: '#191919', img: 'images/products/unisex-heavy-blend-hoodie-black-front-6930c2bc524fb.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/unisex-heavy-blend-hoodie-red-front-6930c2bc55481.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/unisex-heavy-blend-hoodie-royal-front-6930c2bc583ab.jpg' },
            { name: 'Irish Green', hex: '#15803d', img: 'images/products/unisex-heavy-blend-hoodie-irish-green-front-6930c2bc5c6c5.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/unisex-heavy-blend-hoodie-azalea-front-6930c2bc61969.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/unisex-heavy-blend-hoodie-gold-front-6930c2bc67821.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/unisex-heavy-blend-hoodie-white-front-6930c2bc6fbc8.jpg' }
          ]
        },
        tee: {
          price: 27,
          colors: [
            { name: 'Black', hex: '#191919', img: 'images/products/unisex-classic-tee-black-front-2-6930c73c71e51.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/unisex-classic-tee-red-front-2-6930c73c74000.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/unisex-classic-tee-royal-front-2-6930c73c75d1f.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/unisex-classic-tee-azalea-front-2-6930c73c78434.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/unisex-classic-tee-gold-front-2-6930c73c7b56c.jpg' },
            { name: 'Lime', hex: '#84cc16', img: 'images/products/unisex-classic-tee-lime-front-2-6930c73c7f451.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/unisex-classic-tee-white-front-2-6930c73c85189.jpg' }
          ]
        },
        khoodie: {
          price: 35,
          colors: [
            { name: 'Black', hex: '#191919', img: 'images/products/youth-heavy-blend-hoodie-black-front-692dfd7921497.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/youth-heavy-blend-hoodie-royal-front-692dfd79219e9.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/youth-heavy-blend-hoodie-white-front-692dfd7922fe1.jpg' }
          ]
        },
        ktee: {
          price: 23,
          colors: [
            { name: 'Black', hex: '#191919', img: 'images/products/youth-classic-tee-black-front-692ddf28c5353.jpg' },
            { name: 'Azalea', hex: '#f472b6', img: 'images/products/youth-classic-tee-azalea-front-692ddf28c73c9.jpg' },
            { name: 'Gold', hex: '#f59e0b', img: 'images/products/youth-classic-tee-gold-front-692ddf28c7b50.jpg' },
            { name: 'Red', hex: '#c81d25', img: 'images/products/youth-classic-tee-red-front-692ddf28c6752.jpg' },
            { name: 'Royal', hex: '#1d4ed8', img: 'images/products/youth-classic-tee-royal-front-692ddf28c6ccf.jpg' },
            { name: 'White', hex: '#ffffff', img: 'images/products/youth-classic-tee-white-front-692ddf28c8adf.jpg' }
          ]
        }
      }
    }
  ];

  var VARIANTS = {
    hoodie:  { label: 'Adult hoodie', price: 39, kids: false, type: 'hoodie' },
    tee:     { label: 'Adult tee',    price: 27, kids: false, type: 'tee' },
    khoodie: { label: 'Kids hoodie',  price: 35, kids: true,  type: 'hoodie' },
    ktee:    { label: 'Kids tee',     price: 23, kids: true,  type: 'tee' }
  };
  var ADULT_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'];
  var KIDS_SIZES  = ['XS', 'S', 'M', 'L', 'XL'];

  var ICONS = {
    bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    truck: '<svg class="i-inline" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
    check: '<svg class="i-inline" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    heart: '<svg class="i-inline" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1.1 5.5 3 2-1.9 3.5-3 5.5-3C21 5 22.8 8.6 21.5 11.8 19.5 16.4 12 21 12 21Z"/></svg>',
    arrow: '<svg class="i-inline" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return CURRENCY + n.toFixed(2); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- State ---------- */
  var state = { filter: 'all', query: '', cart: [], wish: {} };
  try { state.cart = JSON.parse(localStorage.getItem('lay_cart') || '[]'); } catch (e) { state.cart = []; }
  try { state.wish = JSON.parse(localStorage.getItem('lay_wish') || '{}'); } catch (e) { state.wish = {}; }
  function save() {
    try { localStorage.setItem('lay_cart', JSON.stringify(state.cart)); localStorage.setItem('lay_wish', JSON.stringify(state.wish)); } catch (e) {}
  }
  function findProduct(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  /* ---------- Product cards ---------- */
  var grid = $('#productGrid');
  var cardState = {};
  function defaultVariantFor(filter) {
    return filter === 'tee' ? 'tee' : filter === 'kids' ? 'khoodie' : 'hoodie';
  }
  function currentColors(p, vKey) {
    return p.variants[vKey].colors;
  }
  function cardHTML(p) {
    var cs = cardState[p.id], v = VARIANTS[cs.variant];
    var pv = p.variants[cs.variant];
    var colors = pv.colors;
    if (cs.colorIdx >= colors.length) cs.colorIdx = 0;
    var mainColor = colors[cs.colorIdx];
    var altColor = colors[(cs.colorIdx + 1) % colors.length];
    var sizes = v.kids ? KIDS_SIZES : ADULT_SIZES;
    if (sizes.indexOf(cs.size) < 0) cs.size = sizes[1];
    return '' +
      '<div class="card__top">' +
        '<div class="card__media" style="background:' + p.bg + '">' +
          (p.badge ? '<span class="badge' + (p.badge === 'Best seller' ? ' badge--hot' : '') + '">' + esc(p.badge) + '</span>' : '') +
          '<button class="wish' + (state.wish[p.id] ? ' on' : '') + '" data-act="wish" aria-label="Save to wishlist"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1.1 5.5 3 2-1.9 3.5-3 5.5-3C21 5 22.8 8.6 21.5 11.8 19.5 16.4 12 21 12 21Z"/></svg></button>' +
          '<div class="img img--main"><img src="' + esc(mainColor.img) + '" alt="' + esc(p.title + ' — ' + v.label + ' (' + mainColor.name + ')') + '" loading="lazy"></div>' +
          '<div class="img img--alt"><img src="' + esc(altColor.img) + '" alt="' + esc(p.title + ' — ' + v.label + ' (' + altColor.name + ')') + '" loading="lazy"></div>' +
        '</div>' +
        '<button class="quick" data-act="add">+ Add to bag</button>' +
      '</div>' +
      '<div class="card__body">' +
        '<h3 class="card__title">' + esc(p.title) + '</h3>' +
        '<div class="price">' + money(pv.price) + ' <small>' + v.label + ' · ' + esc(mainColor.name) + '</small></div>' +
        '<div class="variants" role="group" aria-label="Type">' +
          Object.keys(VARIANTS).map(function (k) { return '<button class="chip' + (k === cs.variant ? ' on' : '') + '" data-act="variant" data-v="' + k + '">' + VARIANTS[k].label + '</button>'; }).join('') +
        '</div>' +
        '<div class="sizes" role="group" aria-label="Size">' +
          sizes.map(function (s) { return '<button class="size' + (s === cs.size ? ' on' : '') + '" data-act="size" data-s="' + s + '">' + s + '</button>'; }).join('') +
        '</div>' +
        '<div class="swatches" role="group" aria-label="Colour">' +
          colors.map(function (c, idx) {
            return '<button type="button" class="sw' + (idx === cs.colorIdx ? ' on' : '') + '" data-act="color" data-c="' + idx + '" title="' + esc(c.name) + '" aria-label="' + esc(c.name) + '" style="background:' + c.hex + '"></button>';
          }).join('') +
          '<small style="color:var(--muted);font-size:.74rem;margin-left:.2rem">' + colors.length + ' colours</small>' +
        '</div>' +
      '</div>';
  }
  function renderGrid() {
    grid.innerHTML = '';
    PRODUCTS.forEach(function (p) {
      if (!cardState[p.id]) cardState[p.id] = { variant: 'hoodie', size: 'M', colorIdx: 0 };
      var el = document.createElement('article');
      el.className = 'card'; el.dataset.id = p.id; el.innerHTML = cardHTML(p);
      grid.appendChild(el);
    });
    applyFilter();
  }
  function refreshCard(id) {
    var el = $('.card[data-id="' + id + '"]'); if (el) el.innerHTML = cardHTML(findProduct(id));
  }
  function applyFilter() {
    var shown = 0, q = state.query.toLowerCase();
    PRODUCTS.forEach(function (p) {
      var el = $('.card[data-id="' + p.id + '"]');
      var ok = !q || p.title.toLowerCase().indexOf(q) > -1;
      el.classList.toggle('hide', !ok); if (ok) shown++;
    });
    $('#emptyMsg').hidden = shown > 0;
  }
  function setFilter(f) {
    state.filter = f;
    $$('.tab').forEach(function (t) { t.classList.toggle('is-active', t.dataset.filter === f); });
    if (f !== 'all') PRODUCTS.forEach(function (p) { cardState[p.id].variant = defaultVariantFor(f); cardState[p.id].colorIdx = 0; refreshCard(p.id); });
    else PRODUCTS.forEach(function (p) { cardState[p.id].variant = 'hoodie'; cardState[p.id].colorIdx = 0; refreshCard(p.id); });
    applyFilter();
  }

  function isPhone() {
    return window.matchMedia && window.matchMedia('(max-width: 600px)').matches;
  }

  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]');
    var card = e.target.closest('.card');
    if (!card) return;
    var id = card.dataset.id, cs = cardState[id];
    if (!btn) {
      if (isPhone() && e.target.closest('.card__media')) openProductModal(id);
      return;
    }
    var act = btn.dataset.act;
    if (act === 'variant') { cs.variant = btn.dataset.v; cs.colorIdx = 0; refreshCard(id); }
    else if (act === 'size') { cs.size = btn.dataset.s; refreshCard(id); }
    else if (act === 'color') { cs.colorIdx = +btn.dataset.c; refreshCard(id); }
    else if (act === 'wish') { state.wish[id] = !state.wish[id]; save(); btn.classList.toggle('on', !!state.wish[id]); toast(state.wish[id] ? 'Saved to wishlist' : 'Removed from wishlist', ICONS.heart); }
    else if (act === 'add') {
      if (isPhone()) { openProductModal(id); return; }
      var p = findProduct(id);
      var cObj = currentColors(p, cs.variant)[cs.colorIdx] || currentColors(p, cs.variant)[0];
      addToCart(id, cs.variant, cs.size, cObj.name, cObj.img);
    }
  });

  /* ---------- Mobile Product Options Modal ---------- */
  var pmodal = $('#productModal'), pmodalBody = $('#pmodalBody'), activeModalId = null;
  function renderProductModal(id) {
    var p = findProduct(id), cs = cardState[id], v = VARIANTS[cs.variant], pv = p.variants[cs.variant];
    var colors = pv.colors;
    if (cs.colorIdx >= colors.length) cs.colorIdx = 0;
    var mainColor = colors[cs.colorIdx];
    var sizes = v.kids ? KIDS_SIZES : ADULT_SIZES;
    if (sizes.indexOf(cs.size) < 0) cs.size = sizes[1];
    pmodalBody.innerHTML = '' +
      '<div class="pmodal__top">' +
        '<div class="pmodal__img" style="background:' + p.bg + '"><img src="' + esc(mainColor.img) + '" alt="' + esc(p.title) + '"></div>' +
        '<div class="pmodal__meta">' +
          (p.badge ? '<span class="pmodal__badge' + (p.badge === 'Best seller' ? ' hot' : '') + '">' + esc(p.badge) + '</span>' : '') +
          '<h3 class="pmodal__title" id="pmodalTitle">' + esc(p.title) + '</h3>' +
          '<div class="pmodal__price">' + money(pv.price) + ' <small>' + v.label + ' · ' + esc(mainColor.name) + '</small></div>' +
        '</div>' +
        '<button type="button" class="icon-btn" id="pmodalClose" aria-label="Close options"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
      '</div>' +
      '<div class="pmodal__group">' +
        '<span class="pmodal__label">Type<strong>' + v.label + '</strong></span>' +
        '<div class="variants">' +
          Object.keys(VARIANTS).map(function (k) { return '<button type="button" class="chip' + (k === cs.variant ? ' on' : '') + '" data-mact="variant" data-v="' + k + '">' + VARIANTS[k].label + '</button>'; }).join('') +
        '</div>' +
      '</div>' +
      '<div class="pmodal__group">' +
        '<span class="pmodal__label">Size<strong>' + esc(cs.size) + '</strong></span>' +
        '<div class="sizes">' +
          sizes.map(function (s) { return '<button type="button" class="size' + (s === cs.size ? ' on' : '') + '" data-mact="size" data-s="' + s + '">' + s + '</button>'; }).join('') +
        '</div>' +
      '</div>' +
      '<div class="pmodal__group">' +
        '<span class="pmodal__label">Colour<strong>' + esc(mainColor.name) + '</strong></span>' +
        '<div class="swatches">' +
          colors.map(function (c, idx) {
            return '<button type="button" class="sw' + (idx === cs.colorIdx ? ' on' : '') + '" data-mact="color" data-c="' + idx + '" title="' + esc(c.name) + '" aria-label="' + esc(c.name) + '" style="background:' + c.hex + '"></button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<button type="button" class="btn btn--primary pmodal__cta" data-mact="add">Add to bag — ' + money(pv.price) + '</button>';
  }
  function openProductModal(id) {
    activeModalId = id;
    renderProductModal(id);
    pmodal.classList.add('open');
    overlay.classList.add('open');
    pmodal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeProductModal() {
    if (!pmodal.classList.contains('open')) return;
    pmodal.classList.remove('open');
    pmodal.setAttribute('aria-hidden', 'true');
    activeModalId = null;
    if (!drawer.classList.contains('open') && !nav.classList.contains('open')) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
  pmodal.addEventListener('click', function (e) {
    if (e.target === pmodal || e.target.closest('#pmodalClose')) { closeProductModal(); return; }
    var btn = e.target.closest('[data-mact]'); if (!btn || !activeModalId) return;
    var cs = cardState[activeModalId], act = btn.dataset.mact;
    if (act === 'variant') { cs.variant = btn.dataset.v; cs.colorIdx = 0; renderProductModal(activeModalId); refreshCard(activeModalId); }
    else if (act === 'size') { cs.size = btn.dataset.s; renderProductModal(activeModalId); refreshCard(activeModalId); }
    else if (act === 'color') { cs.colorIdx = +btn.dataset.c; renderProductModal(activeModalId); refreshCard(activeModalId); }
    else if (act === 'add') {
      var p = findProduct(activeModalId);
      var cObj = currentColors(p, cs.variant)[cs.colorIdx] || currentColors(p, cs.variant)[0];
      addToCart(activeModalId, cs.variant, cs.size, cObj.name, cObj.img);
      closeProductModal();
    }
  });

  /* ---------- Signature Design Banners ---------- */
  var bannersWrap = $('#designBanners');
  if (bannersWrap) {
    bannersWrap.innerHTML = PRODUCTS.map(function (p, idx) {
      var hImg = p.variants.hoodie.colors[0].img;
      var tImg = p.variants.tee.colors[0].img;
      var dropNum = '0' + (idx + 1);
      return '<button type="button" class="design-banner reveal" data-jump="' + p.id + '">' +
        '<div class="design-banner__stage" style="background:' + p.bg + '">' +
          '<span class="design-banner__drop">Drop ' + dropNum + '</span>' +
          '<span class="design-banner__price">From £23</span>' +
          '<img class="design-banner__main" src="' + esc(hImg) + '" alt="' + esc(p.title) + ' Hoodie" loading="lazy">' +
          '<div class="design-banner__inset"><img src="' + esc(tImg) + '" alt="' + esc(p.title) + ' Tee" loading="lazy"></div>' +
        '</div>' +
        '<div class="design-banner__info">' +
          '<div class="design-banner__text"><strong>' + esc(p.title) + '</strong><small>Hoodie · Tee · Kids</small></div>' +
          '<span class="design-banner__go" aria-hidden="true">' + ICONS.arrow + '</span>' +
        '</div>' +
      '</button>';
    }).join('');
    bannersWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-jump]'); if (!btn) return;
      var target = $('.card[data-id="' + btn.dataset.jump + '"]');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- Cart ---------- */
  var drawer = $('#drawer'), overlay = $('#overlay');
  function addToCart(id, variant, size, colorName, img) {
    var key = id + '|' + variant + '|' + size + '|' + colorName;
    var line = state.cart.filter(function (l) { return l.key === key; })[0];
    if (line) line.qty++;
    else state.cart.push({ key: key, id: id, variant: variant, size: size, colorName: colorName, img: img, qty: 1 });
    save(); renderCart();
    var c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    toast('Added to bag', ICONS.check);
  }
  function renderCart() {
    var items = $('#cartItems'), count = 0, sub = 0;
    if (!state.cart.length) {
      items.innerHTML = '<div class="drawer__empty"><div class="drawer__empty-icon">' + ICONS.bag + '</div><p>Your bag is empty.</p><p><a href="#shop" class="btn btn--ghost" data-close>Start shopping</a></p></div>';
    } else {
      items.innerHTML = state.cart.map(function (l, i) {
        var p = findProduct(l.id), v = VARIANTS[l.variant];
        if (!p || !v) return '';
        var thumb = l.img || p.variants[l.variant].colors[0].img;
        var cname = l.colorName || p.variants[l.variant].colors[0].name;
        count += l.qty; sub += v.price * l.qty;
        return '<div class="line"><div class="line__img" style="background:' + p.bg + '"><img src="' + esc(thumb) + '" alt="' + esc(p.title) + '"></div>' +
          '<div><h4>' + esc(p.title) + '</h4><small>' + v.label + ' · ' + esc(cname) + ' · ' + esc(l.size) + '</small>' +
          '<div class="qty"><button data-q="-1" data-i="' + i + '" aria-label="Decrease">−</button><span>' + l.qty + '</span><button data-q="1" data-i="' + i + '" aria-label="Increase">+</button></div></div>' +
          '<div class="line__price">' + money(v.price * l.qty) + '<button class="line__rm" data-rm="' + i + '">Remove</button></div></div>';
      }).join('');
    }
    $('#subtotal').textContent = money(sub);
    var cc = $('#cartCount'); cc.textContent = count; cc.classList.toggle('show', count > 0);
    var left = FREE_SHIP - sub;
    var shipEl = $('#shipMsg');
    shipEl.classList.toggle('is-free', left <= 0);
    shipEl.innerHTML = left > 0
      ? ICONS.truck + '<span>Add <strong>' + money(left) + '</strong> more for free UK delivery</span>'
      : ICONS.check + '<span>You\'ve unlocked <strong>free UK delivery</strong>!</span>';
    $('#shipFill').style.width = Math.min(100, sub / FREE_SHIP * 100) + '%';
  }
  $('#cartItems').addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { closeCart(); return; }
    var q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
    if (q) { var l = state.cart[+q.dataset.i]; l.qty += +q.dataset.q; if (l.qty < 1) state.cart.splice(+q.dataset.i, 1); }
    else if (r) { state.cart.splice(+r.dataset.rm, 1); }
    else return;
    save(); renderCart();
  });
  function openCart() {
    closeNav(); closeProductModal();
    drawer.classList.add('open'); overlay.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    drawer.classList.remove('open');
    if (!nav.classList.contains('open') && !pmodal.classList.contains('open')) overlay.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (!nav.classList.contains('open') && !pmodal.classList.contains('open')) document.body.style.overflow = '';
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  $('#checkoutBtn').addEventListener('click', function () {
    if (!state.cart.length) { toast('Your bag is empty'); return; }
    toast('Demo checkout — connect to Shopify', ICONS.bag);
  });

  /* ---------- Mobile Nav ---------- */
  var menuBtn = $('#menuBtn'), nav = $('#nav'), navClose = $('#navClose');
  function openNav() {
    nav.classList.add('open'); overlay.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    nav.classList.remove('open');
    if (!drawer.classList.contains('open') && !pmodal.classList.contains('open')) overlay.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (!drawer.classList.contains('open') && !pmodal.classList.contains('open')) document.body.style.overflow = '';
  }
  menuBtn.addEventListener('click', function () { nav.classList.contains('open') ? closeNav() : openNav(); });
  if (navClose) navClose.addEventListener('click', closeNav);
  $$('#nav a').forEach(function (a) { a.addEventListener('click', closeNav); });
  overlay.addEventListener('click', function () { closeCart(); closeNav(); closeProductModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeCart(); closeNav(); closeProductModal(); $('#searchbar').classList.remove('open'); }
  });

  /* ---------- Smooth FAQ Accordion ---------- */
  $$('.faq-item').forEach(function (details) {
    var summary = $('summary', details);
    var content = $('.faq-content', details);
    var inner = $('.faq-content__inner', details);
    if (!summary || !content || !inner) return;

    var animTimer = null;
    summary.addEventListener('click', function (e) {
      e.preventDefault();
      clearTimeout(animTimer);
      var isOpen = details.hasAttribute('open');
      if (isOpen) {
        content.style.height = content.scrollHeight + 'px';
        content.style.opacity = '1';
        void content.offsetHeight;
        content.style.height = '0px';
        content.style.opacity = '0';
        animTimer = setTimeout(function () {
          details.removeAttribute('open');
          content.style.height = '';
          content.style.opacity = '';
        }, 380);
      } else {
        details.setAttribute('open', '');
        content.style.height = '0px';
        content.style.opacity = '0';
        void content.offsetHeight;
        var targetH = inner.offsetHeight;
        content.style.height = targetH + 'px';
        content.style.opacity = '1';
        animTimer = setTimeout(function () {
          content.style.height = 'auto';
        }, 380);
      }
    });
  });

  /* ---------- Toast ---------- */
  var tt;
  function toast(msg, iconSvg) {
    var t = $('#toast');
    t.innerHTML = (iconSvg || ICONS.check) + '<span>' + esc(msg) + '</span>';
    t.classList.add('show');
    clearTimeout(tt);
    tt = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------- UI wiring ---------- */
  $$('.tab').forEach(function (t) { t.addEventListener('click', function () { setFilter(t.dataset.filter); }); });
  $$('.cat[data-filter]').forEach(function (c) {
    c.addEventListener('click', function () { setFilter(c.dataset.filter); $('#shop').scrollIntoView({ behavior: 'smooth' }); });
  });
  $('#searchBtn').addEventListener('click', function () {
    var b = $('#searchbar'); b.classList.toggle('open'); if (b.classList.contains('open')) setTimeout(function () { $('#searchInput').focus(); }, 200);
  });
  $('#searchInput').addEventListener('input', function (e) {
    state.query = e.target.value.trim(); applyFilter();
    if (state.query) $('#shop').scrollIntoView({ behavior: 'smooth' });
  });
  window.addEventListener('scroll', function () { $('#header').classList.toggle('is-stuck', window.scrollY > 10); }, { passive: true });
  $('#newsForm').addEventListener('submit', function (e) { e.preventDefault(); toast("Thanks! You're on the list", ICONS.check); e.target.reset(); });

  /* ---------- Story chips & Hero floating card ---------- */
  var chipColors = ['#ffd23f', '#bdf0d0', '#d9ccff', '#ffc1b3'];
  $('#storyChips').innerHTML = PRODUCTS.map(function (p, i) { return '<span style="background:' + chipColors[i] + '">' + esc(p.title) + '</span>'; }).join('');

  var heroFloatImg = $('#heroFloat img');
  if (heroFloatImg) {
    var heroGallery = [
      'images/products/unisex-heavy-blend-hoodie-royal-front-693c46a9d6260.jpg',
      'images/products/unisex-classic-tee-azalea-front-2-6930c6f26ed84.jpg',
      'images/products/unisex-heavy-blend-hoodie-white-front-6930c2fc480ce.jpg',
      'images/products/unisex-classic-tee-black-front-2-6930c73c71e51.jpg'
    ];
    var hIdx = 0;
    setInterval(function () {
      hIdx = (hIdx + 1) % heroGallery.length;
      heroFloatImg.src = heroGallery[hIdx];
    }, 3500);
  }

  /* ---------- Scroll reveal ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .12 });
    $$('.reveal').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); }

  renderGrid();
  renderCart();
})();
