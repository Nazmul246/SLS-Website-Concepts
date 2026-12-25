(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Hero word always spans the page width */
  const word = $('.word'), wordText = $('.word span');
  const fitWord = () => {
    const room = word.clientWidth, size = parseFloat(getComputedStyle(word).fontSize);
    if (wordText.offsetWidth) word.style.fontSize = size * room / wordText.offsetWidth + 'px';
  };

  /* Owl mark opens into the campaign photo as you scroll */
  const section = $('.window'), pin = $('.window-pin'), group = $('#owl-clip'), path = $('#owl-path'), photo = $('#owl-photo');
  const cx = 150.5, top = 80, middle = 96;      // solid point in the owl's brow, and the mark's centre
  const narrow = matchMedia('(max-width: 820px)');
  const setPhoto = () => photo.setAttribute('href', narrow.matches ? 'images/photo-remix-mobile.webp' : 'images/photo-remix.webp');
  const drawOwl = () => {
    const w = pin.clientWidth, h = pin.clientHeight, box = section.getBoundingClientRect();
    if (box.top > innerHeight || box.bottom < 0) return;
    const stick = parseFloat(getComputedStyle(pin).top) || 0;
    const raw = (stick - box.top) / Math.max(1, section.offsetHeight - h);
    const p = calm ? 1 : Math.min(1, Math.max(0, raw / .8));
    if (p >= 1) { group.removeAttribute('clip-path'); return; }
    group.setAttribute('clip-path', 'url(#owl)');
    const from = Math.min(h * .66 / 152, w * .8 / 176), to = Math.hypot(w, h) / 2 / 32;
    const e = p * p * (3 - 2 * p), s = from * Math.pow(to / from, e);
    const y = h / 2 - (middle - top) * from * (1 - e);
    path.setAttribute('transform', `translate(${w / 2 - cx * s} ${y - top * s}) scale(${s})`);
  };
  let queued = false;
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; drawOwl(); }); } };
  const onResize = () => { fitWord(); drawOwl(); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onResize);
  narrow.addEventListener('change', setPhoto);
  setPhoto(); onResize();
  if (document.fonts) document.fonts.ready.then(onResize);

  /* Reveals */
  const targets = $$('.block h2, .liminal > *, .glow-rail > *, .glow-photo, .speaker-pic, .speaker-copy, .core > *, .end-owl');
  if (!calm && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(list => {
      let n = 0;
      list.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--d', n++ * .09 + 's');
        en.target.classList.add('in');
        seen.unobserve(en.target);
      });
    }, { threshold: .08 });
    targets.forEach(t => { t.classList.add('reveal'); seen.observe(t); });
  }

  /* Glow: lights go out once when the rail is in view, then the switch is yours */
  const glow = $('.glow'), sw = $('.switch');
  const lights = on => { glow.classList.toggle('dark', !on); sw.setAttribute('aria-checked', on); };
  let touched = false, timer;
  sw.addEventListener('click', () => { touched = true; clearTimeout(timer); lights(glow.classList.contains('dark')); });
  if (!calm && 'IntersectionObserver' in window) {
    const demo = new IntersectionObserver(([en]) => {
      clearTimeout(timer);
      if (touched) return demo.disconnect();
      if (en.isIntersecting) timer = setTimeout(() => { if (!touched) lights(false); demo.disconnect(); }, 1100);
    }, { threshold: .6 });
    demo.observe($('.glow-rail .item'));
  }

  /* Bucket hat alternates between its two product shots on hover */
  const hat = $('img[src="images/bucket-0.webp"]');
  if (hat) {
    new Image().src = 'images/bucket-1.webp';
    const card = hat.closest('.item');
    card.addEventListener('mouseenter', () => { hat.src = 'images/bucket-1.webp'; });
    card.addEventListener('mouseleave', () => { hat.src = 'images/bucket-0.webp'; });
  }

  /* Bag */
  const bag = $('.bag'), lines = $('.lines'), count = $('.count'), items = new Map();
  const money = n => '$' + n.toFixed(2);
  const render = () => {
    lines.innerHTML = [...items].map(([id, i]) => `<li><img src="${i.img}" alt=""><div><h3>${i.name}</h3><p>${i.colour}, ${money(i.price)}</p></div><div class="qty"><button type="button" data-step="-1" data-id="${id}" aria-label="Remove one ${i.name}">\u2212</button><span>${i.qty}</span><button type="button" data-step="1" data-id="${id}" aria-label="Add one more ${i.name}">+</button></div></li>`).join('');
    const all = [...items.values()];
    count.textContent = all.reduce((n, i) => n + i.qty, 0);
    $('.total').textContent = money(all.reduce((n, i) => n + i.qty * i.price, 0));
  };
  $$('[data-add]').forEach(b => b.addEventListener('click', () => {
    const d = b.dataset, i = items.get(d.add);
    if (i) i.qty++; else items.set(d.add, { name: d.name, colour: d.colour, price: +d.price, img: d.img, qty: 1 });
    render();
    count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump');
    const label = b.dataset.label || (b.dataset.label = b.textContent);
    b.textContent = 'Added'; b.classList.add('done');
    clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = label; b.classList.remove('done'); }, 1400);
  }));
  lines.addEventListener('click', e => {
    const b = e.target.closest('[data-step]'); if (!b) return;
    const { id, step } = b.dataset, i = items.get(id);
    i.qty += +step; if (i.qty < 1) items.delete(id);
    render();
    ($(`[data-id="${id}"][data-step="${step}"]`) || $('.bag-close')).focus();
  });
  $('.bag-open').addEventListener('click', () => bag.showModal());
  $('.bag-close').addEventListener('click', () => bag.close());
  bag.addEventListener('click', e => { if (e.target === bag) bag.close(); });
})();
