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

  addEventListener('resize', fitWord);
  fitWord();
  if (document.fonts) document.fonts.ready.then(fitWord);

  /* Header is clear at the top of the page, glass once you scroll */
  const head = $('.top');
  const tint = () => head.classList.toggle('clear', scrollY < 24);
  addEventListener('scroll', tint, { passive: true });
  tint();

  /* Slideshow: the owl mark pops up, then opens into the next photo */
  const show = $('.show'), stage = $('.stage'), slides = $$('.slide'), ticks = $$('.ticks button');
  const pause = $('.pause');
  const HOLD = 6000, POP = 480, OPEN = 860;
  const cx = 150.5, brow = 80, middle = 96;     // brow: solid spot in the mark that we zoom through
  const owl = stage.dataset.owl.split('Z').filter(Boolean)
    .map(part => part.slice(1).split('L').map(pt => pt.split(' ').map(Number)));
  const owlAt = (s, x, y) => 'path(evenodd,"' + owl.map(part =>
    'M' + part.map(([a, b]) => (x + (a - cx) * s).toFixed(1) + ' ' + (y + (b - brow) * s).toFixed(1)).join('L') + 'Z').join('') + '")';
  let now = 0, busy = false, wanted = null, held = 0, last = 0;
  let paused = calm, resting = false, visible = true;

  const label = i => {
    ticks.forEach((t, n) => { n === i ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'); t.style.setProperty('--p', paused ? 1 : 0); });
  };
  requestAnimationFrame(() => requestAnimationFrame(() => slides[0].classList.add('said')));
  const go = async to => {
    to = (to + slides.length) % slides.length;
    if (busy) { wanted = to; return; }
    if (to === now) return;
    busy = true; held = 0;
    const from = slides[now], next = slides[to], img = $('img', next);
    if (!img.complete) await img.decode().catch(() => {});
    label(to);
    const finish = () => {
      next.style.clipPath = ''; next.classList.remove('coming'); next.classList.add('on');
      from.classList.remove('on', 'said'); from.inert = true;
      next.inert = false; next.classList.add('said');
      now = to; busy = false; held = 0;
      if (wanted !== null) { const w = wanted; wanted = null; go(w); }
    };
    if (calm) return finish();
    const w = stage.clientWidth, h = stage.clientHeight;
    const mark = Math.min(h * .5 / 152, w * .6 / 176), full = Math.hypot(w, h) / 2 / 32;
    let start;
    const frame = t => {
      start ??= t;
      const ms = t - start;
      if (ms >= POP + OPEN) return finish();
      const pop = 1 - Math.pow(1 - Math.min(1, ms / POP), 4);
      if (ms > POP + OPEN * .55) next.classList.add('said');
      const k = Math.max(0, (ms - POP) / OPEN), open = k * k * (3 - 2 * k);
      const s = Math.max(.001, mark * pop) * Math.pow(full / mark, open);
      next.style.clipPath = owlAt(s, w / 2, h / 2 - (middle - brow) * mark * pop * (1 - open));
      next.classList.add('coming');
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  const clock = t => {
    const dt = Math.min(100, t - (last || t)); last = t;
    if (!paused && !resting && !busy && visible) {
      held += dt;
      ticks[now].style.setProperty('--p', Math.min(1, held / HOLD));
      if (held >= HOLD) go(now + 1);
    }
    requestAnimationFrame(clock);
  };
  const setPaused = v => {
    paused = v; show.classList.toggle('paused', v);
    pause.setAttribute('aria-label', v ? 'Play slideshow' : 'Pause slideshow');
    held = 0; ticks[now].style.setProperty('--p', v ? 1 : 0);
  };
  setPaused(paused);
  if (!calm) requestAnimationFrame(clock);
  if (calm) pause.hidden = true;
  $('.next').addEventListener('click', () => go(now + 1));
  $('.prev').addEventListener('click', () => go(now - 1));
  ticks.forEach((t, i) => t.addEventListener('click', () => go(i)));
  pause.addEventListener('click', () => setPaused(!paused));
  show.addEventListener('focusin', e => { resting = e.target.matches(':focus-visible'); });
  show.addEventListener('focusout', () => { resting = false; });
  let downX = null, swiped = false;
  stage.addEventListener('dragstart', e => e.preventDefault());
  stage.addEventListener('pointerdown', e => { downX = e.clientX; swiped = false; });
  addEventListener('pointerup', e => {
    if (downX === null) return;
    const d = e.clientX - downX; downX = null;
    if (Math.abs(d) > 45) { swiped = true; go(now + (d < 0 ? 1 : -1)); }
  });
  addEventListener('pointercancel', () => { downX = null; });
  stage.addEventListener('click', e => { if (swiped) { e.preventDefault(); swiped = false; } });

  /* RE//MIX pieces drop in when they reach the screen */
  const remix = $('.hero');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(stage);
    const arrive = new IntersectionObserver(([en]) => { if (en.isIntersecting) { remix.classList.add('in'); arrive.disconnect(); } }, { threshold: .2 });
    arrive.observe(remix);
  } else remix.classList.add('in');

  /* Reveals */
  const targets = $$('.block h2, .liminal > *, .glow-rail > *, .speaker-pic, .speaker-copy, .core > *, .end-owl');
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
