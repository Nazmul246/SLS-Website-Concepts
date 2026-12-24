const CDN = 'https://shopcaylus.com/cdn/shop/files/';
const img = (file, v, w = 900) => `${CDN}${file}?v=${v}&width=${w}`;

const bloxFiles = [
  ['IMG_6102_09e98126-3714-457d-97ac-b84d39c151f5.png', 1783631703],
  ...['6112','6110','6103','6104'].map(n => [`IMG_${n}.png`, 1783631703]),
  ['IMG_6105.png', 1783631702], ['IMG_6109.png', 1783631702], ['IMG_6113.png', 1783631703],
  ['IMG_6108.png', 1783631702], ['IMG_6106.png', 1783631703], ['IMG_6107.png', 1783631703]
];

/* Add new products (hoodies, tees...) to this list and a card appears automatically.
   variant is the Shopify variant ID. Checkout needs it. */
const products = [
  {
    id: 'mini-plush-blind-box', variant: 67617458553151, note: 'Pre-order, ships mid-January 2027',
    keywords: 'blind bag mystery swim wizard cool pirate small',
    name: 'Fan Faves Mini Plush, Blind Box', price: 25, tag: 'Pre-order', cta: 'Pre-order',
    url: 'https://shopcaylus.com/products/mini-plush-blind-box',
    text: 'About 6 inches tall when sitting. Ships mid-January 2027. Designs are random, may vary and can repeat. Polyester, spot clean only.',
    images: [
      ['caylus-fanfaves-ensemble.png', 1794326245],
      ['Caylus-Blind-Bag-Mockup-front-new_d1c80cdd-a57e-49b6-8b26-8a22cc81d90e.png', 1794343113],
      ['Caylus-Blind-Bag-Mockup-back-new.png', 1794331276]
    ]
  },
  {
    id: 'plush', variant: 51281876189503,
    keywords: 'caylus blox big large',
    name: 'CaylusBlox Plush', price: 35, cta: 'Buy now',
    url: 'https://shopcaylus.com/products/plush',
    text: 'About 11¾ inches tall when sitting, and he sits up on his own. Soft polyester, spot clean only.',
    images: bloxFiles
  }
];

const looks = [
  { id: 'swim', name: 'Swim', back: 1794327891, color: '#ff7fab' },
  { id: 'wizard', name: 'Wizard', back: 1794327892, color: '#feea31' },
  { id: 'cool', name: 'Cool', back: 1794327891, color: '#ff9a3d' },
  { id: 'pirate', name: 'Pirate', back: 1794327891, color: '#45d6c4' }
];
const front = l => img(`caylus-${l.id}.png`, l.id === 'wizard' ? 1794326244 : 1794326245);

const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Logo falls back to text if the image cannot load */
const logo = $('[data-logo]');
const noLogo = () => { logo.hidden = true; logo.nextElementSibling.hidden = false; };
logo.addEventListener('error', noLogo);
if (logo.complete && !logo.naturalWidth) noLogo();

/* Runs once when an element scrolls into view */
const onView = (el, fn, threshold = 0.2) => {
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting || e.boundingClientRect.bottom < 0)) { io.disconnect(); fn(el); } }, { threshold });
  io.observe(el);
};
const reveal = el => onView(el, e => e.classList.add('in'));

/* Mobile menu */
const menuBtn = $('.menu-btn'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('.header')) setMenu(false); });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

/* Moving strip */
const words = ['Collect all 4', 'Fan Faves', 'Pre-orders ship mid-January 2027', 'CaylusBlox Plush'];
$('#ticker').innerHTML = [...words, ...words, ...words, ...words].map(w => `<span>${w}</span>`).join('');

/* Banner slider */
const slides = [...document.querySelectorAll('.slide')];
const dots = $('.dots'), pauseBtn = $('.pause'), hero = $('.hero');
let current = 0, paused = calm, hovering = false;
function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('is-active', n === current));
  [...dots.children].forEach((d, n) => d.setAttribute('aria-current', n === current));
  queue();
}
slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.type = 'button'; d.setAttribute('aria-label', `Show banner ${i + 1}`);
  d.onclick = () => show(i);
  dots.append(d);
});
const label = () => pauseBtn.textContent = paused ? 'Play' : 'Pause';
pauseBtn.onclick = () => { paused = !paused; label(); };
hero.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true; });
hero.addEventListener('pointerleave', () => hovering = false);
let startX = 0, startY = 0;
hero.addEventListener('touchstart', e => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
hero.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
}, { passive: true });
/* The timer restarts on every change, so a banner you picked stays for its full turn */
let timer;
function queue() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (paused || hovering || document.hidden || hero.querySelector(':focus-visible')) queue();
    else show(current + 1);
  }, 7000);
}
show(0); label();

/* Thumbnail gallery in quick view */
function gallery(strip, main, images, name) {
  strip.innerHTML = '';
  const pick = i => {
    main.src = img(...images[i], 1200);
    main.alt = `${name}, photo ${i + 1}`;
    [...strip.children].forEach((b, n) => b.setAttribute('aria-current', n === i));
  };
  images.forEach((file, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<img src="${img(...file, 150)}" alt="Photo ${i + 1}" loading="lazy">`;
    b.onclick = () => pick(i);
    strip.append(b);
  });
  pick(0);
}

/* Product cards and quick view */
const quick = $('#quick');
function openQuick(p) {
  $('#qTitle').textContent = p.name;
  $('#qPrice').textContent = `$${p.price}`;
  $('#qText').textContent = p.text;
  $('#qBuy').textContent = `${p.cta} for $${p.price}`;
  $('#qBuy').href = p.url;
  $('#qBuy').dataset.add = p.id;
  gallery($('#qThumbs'), $('#qImg'), p.images, p.name);
  quick.showModal();
}
$('.close').onclick = () => quick.close();
quick.addEventListener('click', e => { if (e.target === quick) quick.close(); });

products.forEach(p => {
  const card = document.createElement('article');
  card.className = 'card reveal';
  card.innerHTML = `
    <button class="card-pic" type="button" aria-label="Quick view: ${p.name}">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
      <img src="${img(...p.images[0])}" alt="" loading="lazy">
      <img src="${img(...p.images[1])}" alt="" loading="lazy">
    </button>
    <div class="card-body">
      <div class="card-head"><h3>${p.name}</h3><span class="price">$${p.price}</span></div>
      <div class="card-actions">
        <button class="btn btn-line" type="button">Quick view</button>
        <a class="btn btn-yellow" data-add="${p.id}" href="${p.url}">${p.cta}</a>
      </div>
    </div>`;
  card.querySelectorAll('button').forEach(b => b.onclick = () => openQuick(p));
  $('#cards').append(card);
});

/* Search popup: filters the products list above without leaving the page */
const search = $('#search'), searchInput = $('#searchInput');
function runSearch() {
  const q = searchInput.value.trim().toLowerCase();
  const hits = products.filter(p => {
    const text = `${p.name} ${p.keywords || ''}`.toLowerCase();
    return q.split(/\s+/).every(w => text.includes(w));
  });
  $('#searchNote').textContent = !q ? 'All products'
    : hits.length ? `${hits.length} ${hits.length === 1 ? 'product' : 'products'} found`
    : 'Nothing found. Try "blind box" or "CaylusBlox".';
  $('#searchList').replaceChildren(...hits.map(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'hit';
    b.innerHTML = `<img src="${img(...p.images[0], 200)}" alt=""><span>${p.name}</span>$${p.price}`;
    b.onclick = () => { search.close(); openQuick(p); };
    return b;
  }));
}
$('.tool-search').addEventListener('click', e => {
  e.preventDefault();
  setMenu(false);
  searchInput.value = ''; runSearch();
  search.showModal(); searchInput.focus();
});
searchInput.addEventListener('input', runSearch);
$('.search-bar').addEventListener('submit', e => { e.preventDefault(); searchInput.blur(); });
$('.search-close').onclick = () => search.close();
search.addEventListener('click', e => { if (e.target === search) search.close(); });

/* Cart drawer: kept in this browser, then handed to Shopify at checkout */
const cart = $('#cart'), cartCount = $('.cart-count');
let items = {};
try {
  const saved = JSON.parse(localStorage.getItem('caylus-cart')) || {};
  products.forEach(p => { const n = Math.floor(saved[p.id]); if (n > 0) items[p.id] = Math.min(n, 99); });
} catch { items = {}; }
function drawCart() {
  const lines = products.filter(p => items[p.id]);
  const count = lines.reduce((n, p) => n + items[p.id], 0);
  cartCount.textContent = count; cartCount.hidden = !count;
  $('.cart').setAttribute('aria-label', `Cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  $('#cartFoot').hidden = !count;
  $('#cartTotal').textContent = `$${lines.reduce((n, p) => n + items[p.id] * p.price, 0)}`;
  $('#checkout').href = 'https://shopcaylus.com/cart/' + lines.map(p => `${p.variant}:${items[p.id]}`).join(',');
  $('#cartLines').innerHTML = lines.map(p => `
    <div class="line">
      <img src="${img(...p.images[0], 250)}" alt="">
      <div>
        <div class="line-top"><span>${p.name}</span><span>$${p.price * items[p.id]}</span></div>
        ${p.note ? `<p class="line-note">${p.note}</p>` : ''}
        <div class="line-end">
          <div class="qty">
            <button type="button" data-id="${p.id}" data-step="-1" aria-label="One less ${p.name}">−</button>
            <span>${items[p.id]}</span>
            <button type="button" data-id="${p.id}" data-step="1" aria-label="One more ${p.name}">+</button>
          </div>
          <button class="remove" type="button" data-id="${p.id}" data-step="0" aria-label="Remove ${p.name}">Remove</button>
        </div>
      </div>
    </div>`).join('') || `<div class="cart-empty"><img src="${front(looks[0])}" alt=""><p>Your cart is empty</p>
      <button class="btn btn-yellow" type="button" data-shop>Shop the plush</button></div>`;
}
function setQty(id, n) {
  if (n > 0) items[id] = Math.min(n, 99); else delete items[id];
  try { localStorage.setItem('caylus-cart', JSON.stringify(items)); } catch {}
  drawCart();
  const name = products.find(p => p.id === id).name;
  $('#cartStatus').textContent = items[id] ? `${name}: ${items[id]} in cart` : `${name} removed`;
}
function openCart() {
  setMenu(false);
  if (quick.open) quick.close();
  if (!cart.open) { cart.showModal(); $('#cartTitle').focus(); }
}
function closeCart() {
  if (!cart.open || cart.classList.contains('closing')) return;
  cart.classList.add('closing');
  setTimeout(() => { cart.classList.remove('closing'); cart.close(); }, calm ? 0 : 210);
}
$('.cart').addEventListener('click', e => { e.preventDefault(); openCart(); });
$('.cart-close').onclick = closeCart;
cart.addEventListener('cancel', e => { e.preventDefault(); closeCart(); });
cart.addEventListener('click', e => {
  if (e.target === cart) return closeCart();
  if (e.target.closest('[data-shop]')) { closeCart(); $('#shop').scrollIntoView(); return; }
  const b = e.target.closest('[data-step]');
  if (!b) return;
  const { id, step } = b.dataset;
  setQty(id, step === '0' ? 0 : items[id] + Number(step));
  /* The list was redrawn, so put keyboard focus back where it was */
  (cart.querySelector(`[data-id="${id}"][data-step="${step}"]`) || $('#cartTitle')).focus();
});
/* Any button with data-add puts that product in the cart */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]');
  if (!b || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  setQty(b.dataset.add, (items[b.dataset.add] || 0) + 1);
  cartCount.classList.remove('bump'); void cartCount.offsetWidth; cartCount.classList.add('bump');
  openCart();
});
drawCart();

/* Four character panels: tap to turn around */
looks.forEach((l, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'panel'; b.setAttribute('aria-pressed', 'false');
  b.setAttribute('aria-label', `${l.name}, show the back`);
  b.style.cssText = `--c:${l.color};--i:${i}`;
  b.innerHTML = `<span class="panel-name">${l.name}</span>
    <span class="panel-turn"><span class="panel-in">
      <img src="${front(l)}" alt="" loading="lazy">
      <img src="${img(`caylus-${l.id}-back.png`, l.back)}" alt="" loading="lazy">
    </span></span>
    <span class="panel-side">See the back</span>`;
  b.onclick = () => {
    const back = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', back);
    b.querySelector('.panel-side').textContent = back ? 'See the front' : 'See the back';
  };
  $('#flips').append(b);
});

/* Preview blind box */
const box = $('.box'), stage = $('.stage'), closed = $('.box-closed'), prize = $('.box-prize');
const openBtn = $('#openBox'), result = $('.result'), slots = $('#slots');
const found = new Set();
let opened = false, busy = false, last = -1;
looks.forEach(() => {
  const s = document.createElement('div');
  s.className = 'slot'; s.textContent = '?';
  slots.append(s);
});
function confetti() {
  if (calm) return;
  const colors = ['#ff4f8b', '#feea31', '#ffffff', '#111318', '#45d6c4'];
  for (let i = 0; i < 28; i++) {
    const c = document.createElement('i'), a = Math.random() * Math.PI * 2, r = 130 + Math.random() * 170;
    c.className = 'bit';
    c.style.background = colors[i % colors.length];
    if (i % 2) c.style.borderRadius = '50%';
    stage.append(c);
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    c.animate([
      { transform: 'translate(0,0) scale(.4)', opacity: 1 },
      { transform: `translate(${x}px,${y}px) rotate(200deg)`, opacity: 1, offset: 0.55, easing: 'ease-in' },
      { transform: `translate(${x * 1.1}px,${y + 160}px) rotate(420deg)`, opacity: 0 }
    ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => c.remove();
  }
}
function toggleBox() {
  if (busy) return;
  if (opened) {
    prize.hidden = true; closed.hidden = false; opened = false;
    openBtn.textContent = 'Open the box'; result.textContent = 'The box is sealed.';
    box.setAttribute('aria-label', 'Open the preview box');
    return;
  }
  busy = true;
  box.classList.add('shake');
  setTimeout(() => {
    let i;
    do { i = Math.floor(Math.random() * looks.length); } while (i === last);
    last = i;
    const look = looks[i], isNew = !found.has(i);
    prize.src = front(look);
    closed.hidden = true; prize.hidden = false; box.classList.remove('shake');
    if (isNew) {
      found.add(i);
      const s = slots.children[i];
      s.classList.add('got');
      s.innerHTML = `<img src="${front(look)}" alt="${look.name}, found">`;
    }
    result.textContent = isNew
      ? (found.size === looks.length ? `${look.name}! You found all four.` : `You got ${look.name}! ${found.size} of 4 found.`)
      : `${look.name} again. That's a double.`;
    openBtn.textContent = 'Try another box';
    box.setAttribute('aria-label', 'Seal the preview box');
    opened = true; busy = false;
    confetti();
  }, calm ? 0 : 700);
}
box.onclick = openBtn.onclick = toggleBox;
/* Load the plush early so the reveal is instant */
onView($('#mystery'), () => looks.forEach(l => { new Image().src = front(l); }), 0);

/* CaylusBlox turntable: drag, swipe, or use the slider */
const angles = [['Front', bloxFiles[0]], ['Side', bloxFiles[6]], ['Back', bloxFiles[8]], ['Other side', bloxFiles[10]]];
const turnStage = $('#turnStage'), range = $('#turnRange');
turnStage.innerHTML = angles.map(([n, f]) => `<img src="${img(...f, 900)}" alt="CaylusBlox Plush, ${n.toLowerCase()}" draggable="false">`).join('');
let angle = 0, dragX = null;
function turnTo(i) {
  angle = (i + angles.length) % angles.length;
  [...turnStage.children].forEach((im, n) => { im.classList.toggle('on', n === angle); im.setAttribute('aria-hidden', n !== angle); });
  range.value = angle; range.setAttribute('aria-valuetext', angles[angle][0]);
}
turnTo(0);
range.oninput = () => { touched = true; turnTo(+range.value); };
let touched = false;
turnStage.addEventListener('pointerdown', e => { touched = true; dragX = e.clientX; turnStage.setPointerCapture(e.pointerId); });
turnStage.addEventListener('pointermove', e => {
  if (dragX === null) return;
  const dx = e.clientX - dragX;
  if (Math.abs(dx) > 55) { turnTo(angle + (dx > 0 ? 1 : -1)); dragX = e.clientX; }
});
['pointerup', 'pointercancel'].forEach(t => turnStage.addEventListener(t, () => dragX = null));
/* One full spin the first time it is seen */
if (!calm) onView(turnStage, () => [1, 2, 3, 4].forEach(n => setTimeout(() => { if (!touched) turnTo(n); }, 300 + n * 420)), 0.6);

/* Close-up photos */
const closeUps = [[1, 'Stitched face'], [4, 'Infinite Army sleeve'], [5, 'Ripped knees'], [7, 'Palm tree back print']];
$('#details').innerHTML = closeUps.map(([i, t]) => `<figure class="reveal"><div class="shot"><img src="${img(...bloxFiles[i], 600)}" alt="" loading="lazy"></div><figcaption>${t}</figcaption></figure>`).join('');

document.querySelectorAll('.reveal').forEach(reveal);
reveal($('#flips'));
reveal($('#sizes'));
