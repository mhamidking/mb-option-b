/* Miracle Botanicals, v22 prototype. Shared script for index.html and product.html.
   Data: names, origins, aroma lines, sizes and prices are the store's own, as collected in _build/theme/assets/mb-home.js (read 4 Dec 2026).
   The cart here is a working mock. On Shopify, add() posts the variant to /cart/add.js instead. */
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = v => '$' + v.toFixed(2);
const ML = { '2.5 ml': 2.5, '5 ml': 5, '10 ml': 10, '30 ml': 30, '60 ml': 60, '4 oz': 118 };

/* ---------- data ---------- */
const FAM = ['Resin', 'Woody', 'Spice', 'Sweet', 'Floral', 'Fresh'];
const FTXT = { Resin: 'Warm, deep and a little sweet. The scent of incense.', Woody: 'Dry, grounded and calm. Bark, heartwood and earth.', Spice: 'Hot, sharp and lively. A little goes a long way.',
  Sweet: 'Soft, round and comforting.', Floral: 'Petals and gardens, from light and powdery to rich.', Fresh: 'Clean, green and bright. Leaf, mint and morning air.' };
// which family each of the store's aroma words feeds, and how strongly
const WORD = { floral: { Floral: 1.3 }, gentle: { Floral: .4 }, fresh: { Fresh: 1 }, crisp: { Fresh: .8 }, light: { Fresh: .6 }, minty: { Fresh: .7 }, herbaceous: { Fresh: .6, Woody: .2 },
  woody: { Woody: 1.2 }, woodsy: { Woody: 1.3 }, earthy: { Woody: .8 }, musty: { Woody: .5 }, rich: { Woody: .4, Sweet: .3 }, resinous: { Resin: 1.4 }, 'incense-like': { Resin: 1.3 }, deep: { Resin: .7 },
  warm: { Resin: .4, Spice: .4 }, spicy: { Spice: 1 }, intense: { Spice: .5 }, sweet: { Sweet: .7 }, fruity: { Sweet: .4 } };
// one colour per country, used on the frankincense shelf
const CC = { Oman: '#E0A23A', Somalia: '#DB6C43', Ethiopia: '#58B58E', India: '#DE7FA8' };
const P = {
  sacra: { n: 'Frankincense Sacra', l: 'Boswellia sacra', o: 'Oman', g: 'frank', a: 'Sweet, light, warm, resinous', s: [['5 ml', 19.97, 1], ['10 ml', 29.97, 1], ['30 ml', 79.97, 1], ['60 ml', 151.97, 1], ['4 oz', 287.97, 1]] },
  carterii: { n: 'Frankincense Carterii', l: 'Boswellia carterii', o: 'Somalia', g: 'frank', a: 'Deep, sweet, incense-like', s: [['5 ml', 14.97, 1], ['10 ml', 19.97, 1], ['30 ml', 50.97, 1], ['60 ml', 96.97, 1], ['4 oz', 184.97, 1]] },
  frereana: { n: 'Frankincense Frereana', l: 'Boswellia frereana', o: 'Somalia', g: 'frank', a: 'Fresh, woody, spicy', s: [['5 ml', 14.97, 1], ['10 ml', 21.97, 1], ['30 ml', 54.97, 1]] },
  neglecta: { n: 'Frankincense Neglecta', l: 'Boswellia neglecta', o: 'Ethiopia', g: 'frank', a: 'Fresh, earthy, and sweet with a slight minty note', s: [['5 ml', 24.97, 1], ['10 ml', 39.97, 1], ['30 ml', 95.97, 1]] },
  papyrifera: { n: 'Frankincense Papyrifera', l: 'Boswellia papyrifera', o: 'Ethiopia', g: 'frank', a: 'Deep, sweet, incense-like', s: [['5 ml', 29.97, 1], ['10 ml', 49.97, 1], ['30 ml', 119.97, 1]] },
  rivae: { n: 'Frankincense Rivae', l: 'Boswellia rivae', o: 'Ethiopia', g: 'frank', a: 'Fresh, woody, spicy', s: [['5 ml', 39.97, 1], ['10 ml', 69.97, 0], ['30 ml', 189.97, 0]] },
  serrata: { n: 'Frankincense Serrata', l: 'Boswellia serrata', o: 'India', g: 'frank', a: 'Fresh, spicy, musty, and slightly sweet', s: [['5 ml', 13.97, 1], ['10 ml', 18.97, 1], ['30 ml', 47.97, 1], ['60 ml', 89.97, 0], ['4 oz', 169.97, 0]] },
  lavbg: { n: 'Lavender, Bulgaria', l: 'Lavandula angustifolia', o: 'Bulgaria', g: 'lav', a: 'Sweet, floral, fruity, and fresh', s: [['5 ml', 12.97, 1], ['10 ml', 15.97, 1], ['30 ml', 42.97, 1], ['60 ml', 79.97, 1], ['4 oz', 149.97, 1]] },
  lavfr: { n: 'Lavender, France', l: 'Lavandula angustifolia', o: 'France', g: 'lav', a: 'Floral, crisp, sweet, herbaceous, gentle', s: [['5 ml', 12.97, 1], ['10 ml', 15.97, 1], ['30 ml', 40.97, 1], ['60 ml', 73.97, 1], ['4 oz', 147.97, 1]] },
  lavks: { n: 'Lavender, Kashmir', l: 'Lavandula angustifolia', o: 'Kashmir', g: 'lav', a: 'Sweet, floral, fruity, and fresh', s: [['5 ml', 14.97, 1], ['10 ml', 22.97, 1], ['30 ml', 49.97, 1]] },
  lavnz: { n: 'Lavender, New Zealand', l: 'Lavandula angustifolia', o: 'New Zealand', g: 'lav', a: 'Fresh, sweet, floral, herbaceous', s: [['5 ml', 14.97, 1], ['10 ml', 22.97, 1], ['30 ml', 49.97, 1]] },
  lavor: { n: 'Lavender, Oregon', l: 'Lavandula angustifolia', o: 'Oregon', g: 'lav', a: 'Warm, crisp, sweet, herbaceous, gentle', s: [['5 ml', 13.97, 1], ['10 ml', 16.97, 1], ['30 ml', 41.97, 1]] },
  lavtas: { n: 'Lavender, Tasmania', l: 'Lavandula angustifolia', o: 'Tasmania', g: 'lav', a: 'Sweet, floral, fruity, and fresh', s: [['5 ml', 14.97, 1], ['10 ml', 24.97, 1], ['30 ml', 59.97, 1]] },
  sandal: { n: 'Hawaiian Sandalwood', l: 'Santalum paniculatum', o: 'Hawaii', g: 'wood', a: 'Warm, sweet, rich, and woodsy', s: [['5 ml', 59.97, 1], ['10 ml', 95.97, 1], ['30 ml', 259.97, 1]] },
  palo: { n: 'Palo Santo', l: 'Bursera graveolens', o: 'Ecuador', g: 'wood', a: 'Woody, fresh, intense, and slightly minty', s: [['5 ml', 17.97, 1], ['10 ml', 22.97, 1], ['30 ml', 57.97, 1], ['60 ml', 104.97, 1], ['4 oz', 189.97, 1]] },
  pine: { n: 'Pine Resin Turpentine', l: 'Pinus pinaster', o: 'Portugal', g: 'wood', a: 'Fresh, woody, earthy', s: [['5 ml', 10.97, 1], ['10 ml', 12.97, 1], ['30 ml', 32.97, 1], ['60 ml', 59.97, 1], ['4 oz', 98.97, 1]] },
  rose: { n: 'Rose Otto', l: 'Rosa damascena', o: 'Bulgaria', g: 'wood', a: 'Fresh, floral, deep, sweet, and mildly spicy', s: [['2.5 ml', 89.97, 1], ['5 ml', 154.97, 1], ['10 ml', 284.97, 1]] }
};
// score every oil on the six families from its aroma line. The first word counts most.
for (const [id, p] of Object.entries(P)) {
  const v = Object.fromEntries(FAM.map(f => [f, 0]));
  p.a.toLowerCase().match(/[a-z-]+/g).filter(w => WORD[w]).forEach((w, i) => { for (const f in WORD[w]) v[f] += WORD[w][f] * (1 - i * .12); });
  const max = Math.max(...Object.values(v));
  p.id = id; p.v = FAM.map(f => v[f] / max); p.top = FAM[p.v.indexOf(1)];
  p.k = p.g === 'frank' ? CC[p.o] : `var(--${p.top})`;   // frankincense is coloured by country, everything else by scent family
  p.short = p.n.replace('Frankincense ', '');
}

/* ---------- pieces ---------- */
const bottle = (p, size = '5 ml') => `<span class="bottle" style="--k:${p.k}"><img src="media/mb-bottle.webp" alt=""><span class="lbl"><span class="b"><span>Miracle Botanicals</span><span>${size}</span></span><span class="d"></span><span class="n">${p.n}</span><span class="s">${p.l}</span><span class="f"><span>${p.o}</span><span>Lab tested</span></span></span></span>`;
// the Scent Print: six radii, one smooth closed shape. Same oil, same shape, everywhere on the site.
function printPath(v, c, rMin, rMax) {
  const pts = v.map((x, i) => { const a = -Math.PI / 2 + i * Math.PI / 3, r = rMin + (rMax - rMin) * Math.max(x, .24); return [c + r * Math.cos(a), c + r * Math.sin(a)]; });
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f = n => n.toFixed(1);
  let d = `M${mid(pts[5], pts[0]).map(f)}`;
  pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % 6]); d += `Q${p.map(f)} ${m.map(f)}`; });
  return d + 'Z';
}
const print = p => `<svg class="print" viewBox="0 0 66 66" aria-hidden="true"><circle cx="33" cy="33" r="30"/><path d="${printPath(p.v, 33, 9, 30)}"/></svg>`;
const perMl = (s) => money(s[1] / ML[s[0]]) + ' a ml';

function card(p, i) {
  const first = p.s.findIndex(s => s[2]);
  return `<article class="pc" style="--k:${p.k};--i:${i}" data-id="${p.id}">
    <div class="pc-top"><span class="tag line"><i></i>${p.o}</span>${print(p)}${bottle(p)}</div>
    <h3><a href="product.html">${p.g === 'frank' ? p.short : p.n}</a></h3>
    <p class="lt"><i>${p.l}</i></p>
    <p class="ar"><b>Smells</b> ${p.a.toLowerCase()}</p>
    <div class="pc-buy">
      <div class="sz" role="group" aria-label="Size">${p.s.slice(0, 3).map((s, j) => `<button aria-pressed="${j === first}" data-j="${j}" ${s[2] ? '' : 'disabled title="Sold out"'}>${s[0]}</button>`).join('')}</div>
      <button class="add"><span>Add<span class="x"> to cart</span></span><span class="p">${money(p.s[first][1])}</span></button>
      <span class="per">${perMl(p.s[first])}${p.s.length > 3 ? `, ${p.s.length - 3} larger sizes` : ''}</span>
    </div></article>`;
}
// one listener for every card on the page: choose a size, add to cart
document.addEventListener('click', e => {
  const c = e.target.closest('.pc'); if (!c) return;
  const p = P[c.dataset.id], sz = e.target.closest('.sz button'), add = e.target.closest('.add');
  if (sz) { $$('.sz button', c).forEach(b => b.setAttribute('aria-pressed', b === sz)); const s = p.s[+sz.dataset.j];
    $('.add .p', c).textContent = money(s[1]); $('.per', c).textContent = perMl(s) + (p.s.length > 3 ? `, ${p.s.length - 3} larger sizes` : ''); $('.lbl .b span:last-child', c).textContent = s[0]; }
  if (add) { const s = p.s[+$('.sz [aria-pressed=true]', c).dataset.j]; Cart.add(p, s, 1); flash(add); }
});
function flash(btn) { const l = btn.firstElementChild, t = l.innerHTML; btn.classList.add('done'); l.textContent = 'Added'; setTimeout(() => { btn.classList.remove('done'); l.innerHTML = t; }, 1400); }

/* ---------- header, footer, cart ---------- */
const NAV = `<a class="mark" href="index.html">Miracle Botanicals</a><a href="index.html#shelf">Shop oils</a><a href="index.html#scent">By scent</a><a href="index.html#label">The label</a><a href="product.html#lab">Lab reports</a><a href="index.html#us">About</a>
  <div class="r"><a href="#" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></a><a href="#">Account</a><button class="cartbtn" aria-label="Open cart">Cart <span class="cart-n">0</span></button></div>`;
$$('[data-nav]').forEach(n => n.innerHTML = NAV);
document.body.insertAdjacentHTML('beforeend', `<div class="stick${document.body.dataset.page === 'product' ? ' show' : ''}"><nav class="nav" aria-label="Main">${NAV}</nav></div>
<div class="shade"></div>
<aside class="drawer" aria-label="Cart" aria-hidden="true"><header><h2>Your cart</h2><button aria-label="Close cart">✕</button></header>
  <div class="ship"><span id="ship-t"></span><div class="trk"><i></i></div></div><ul class="lines"></ul>
  <footer><div class="tot"><span>Subtotal</span><span id="tot">$0.00</span></div><a class="pill buy" href="#">Check out</a><small>Ships in 1 to 2 business days from Keaau, Hawaii. 45 day returns.</small></footer></aside>`);
const foot = $('#foot');
if (foot) foot.innerHTML = `<div class="wrap">
  <div class="join"><div><h2 data-r>One email when a new distillation lands.</h2><p class="lede" style="color:rgba(253,251,246,.7)" data-r>New oils, new batches and their lab reports. Nothing else.</p></div>
    <form onsubmit="return false" data-r><input type="email" placeholder="Your email" aria-label="Your email"><button class="pill light">Sign up</button></form></div>
  <div class="cols"><div><p>A family shop in Keaau, on the Big Island of Hawaii. 389 essential oils, blends and sets, bottled by hand since 2011.</p></div>
    <div><b>Shop</b><a href="#">All oils</a><a href="#">Frankincense</a><a href="#">Lavender</a><a href="#">Hawaiian oils</a><a href="#">Blends and sets</a></div>
    <div><b>Learn</b><a href="#">Lab reports</a><a href="#">Find an oil by scent</a><a href="#">Journal</a><a href="#">About us</a></div>
    <div><b>Help</b><a href="#">Shipping</a><a href="#">Returns</a><a href="#">Contact</a><a href="#">Wholesale</a></div></div>
  <div class="word" aria-hidden="true">Miracle Botanicals</div>
  <div class="legal"><span>© 2026 Miracle Botanicals. Keaau, Hawaii.</span><span>Free US shipping on orders of $40 or more</span></div></div>`;

const Cart = { items: [], FREE: 40,
  add(p, s, q) { const key = p.id + s[0], it = this.items.find(i => i.key === key); it ? it.q += q : this.items.push({ key, p, s, q }); this.draw(); this.open(); },
  open() { document.body.classList.add('cart-open'); $('.drawer').setAttribute('aria-hidden', 'false'); },
  close() { document.body.classList.remove('cart-open'); $('.drawer').setAttribute('aria-hidden', 'true'); },
  total() { return this.items.reduce((t, i) => t + i.s[1] * i.q, 0); },
  draw() { const t = this.total(), n = this.items.reduce((a, i) => a + i.q, 0), left = this.FREE - t;
    $('.lines').innerHTML = this.items.length ? this.items.map(i => `<li data-k="${i.key}">${bottle(i.p, i.s[0])}<div><b>${i.p.n}</b><span>${i.s[0]}, ${i.p.o}</span><div class="q"><button aria-label="One fewer">−</button>${i.q}<button aria-label="One more">+</button></div></div><b>${money(i.s[1] * i.q)}</b></li>`).join('') : '<li class="empty">Your cart is empty.</li>';
    $('#tot').textContent = money(t);
    $('#ship-t').innerHTML = !this.items.length ? 'Free US shipping on orders of $40 or more.' : left > 0 ? `Add <b>${money(left)}</b> more for free US shipping.` : '<b>You have free US shipping.</b>';
    $('.ship').classList.toggle('ok', left <= 0); $('.ship .trk i').style.width = Math.min(100, t / this.FREE * 100) + '%';
    $$('.cart-n').forEach(c => { c.textContent = n; c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 320); });
    document.dispatchEvent(new CustomEvent('cart', { detail: { total: t, left } })); } };
Cart.draw();
document.addEventListener('click', e => {
  if (e.target.closest('.cartbtn')) Cart.open();
  if (e.target.closest('.shade') || e.target.closest('.drawer header button')) Cart.close();
  const q = e.target.closest('.lines .q button'); if (q) { const it = Cart.items.find(i => i.key === q.closest('li').dataset.k); it.q += q.textContent === '+' ? 1 : -1; if (it.q < 1) Cart.items = Cart.items.filter(i => i !== it); Cart.draw(); }
});
addEventListener('keydown', e => { if (e.key === 'Escape') Cart.close(); });

/* ---------- motion ---------- */
// things rise into place once, when they first come into view
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });
const watch = () => $$('[data-r]:not(.in),[data-in]:not(.in)').forEach(n => seen.observe(n));
// footage plays only while it is on screen
const play = new IntersectionObserver(es => es.forEach(e => { if (still) return; e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: .25 });
$$('video[data-play]').forEach(v => play.observe(v));
// numbers count up once
const count = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; count.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, dec = (el.dataset.count.split('.')[1] || '').length, fmt = v => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  if (still) { el.textContent = fmt(to); return; } const t0 = performance.now();
  (function step(t) { const k = Math.min(1, (t - t0) / 1400), ez = 1 - Math.pow(1 - k, 3); el.textContent = fmt(to * ez); if (k < 1) requestAnimationFrame(step); })(t0); }), { threshold: .6 });
$$('[data-count]').forEach(n => count.observe(n));
// slow drift on a few large pictures, and the header that follows you
const drift = $$('[data-drift]'), stick = $('.stick'), say = $('.say');
let words = [];
if (say) { (function wrap(n) { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) f.append(w); else { const s = document.createElement('span'); s.textContent = w; f.append(s); } }); c.replaceWith(f); } else wrap(c); }); })(say); words = $$('span', say); }
let tick = false;
function onScroll() { tick = false; const vh = innerHeight;
  if (stick && document.body.dataset.page !== 'product') stick.classList.toggle('show', scrollY > 620);
  if (!still) drift.forEach(n => { const r = n.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) n.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * -.07).toFixed(1) + 'px'); });
  if (say) { const r = say.getBoundingClientRect(), p = Math.min(1, Math.max(0, (vh * .86 - r.top) / (r.height + vh * .34))); words.forEach((w, i) => w.classList.toggle('lit', i < p * (words.length + 2))); } }
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- home ---------- */
if ($('.hero')) {
  const H = { frankincense: { p: P.sacra, h1: ['Frankincense, before', 'it becomes oil.'], part: 'Resin, on the tree in Oman', from: 'Resin', k: '#E0A23A' },
    lavender: { p: P.lavfr, h1: ['Lavender, before', 'it becomes oil.'], part: 'Flowers, in the field', from: 'Flowers', k: '#B3A2F2' },
    sandalwood: { p: P.sandal, h1: ['Sandalwood, before', 'it becomes oil.'], part: 'The tree in flower, in Hawaii', from: 'Wood', k: '#6CCB98' } };
  const hero = $('.hero'), copy = $('.h-copy'), hc = $('.h-card'), keys = Object.keys(H); let cur = 0, timer;
  function setPlant(k, user) {
    const d = H[k]; cur = keys.indexOf(k);
    $$('.h-plants button').forEach(b => b.setAttribute('aria-selected', b.dataset.p === k));
    $$('.hero .m').forEach(m => { const on = m.dataset.m === k; m.classList.toggle('on', on); if (m.tagName === 'VIDEO') on && !still ? m.play().catch(() => {}) : m.pause(); });
    hero.style.setProperty('--k', d.k); hc.classList.add('swap'); copy.classList.remove('go');
    setTimeout(() => {
      $('h1', copy).innerHTML = d.h1.map((l, i) => `<span style="animation-delay:${i * 90}ms">${l}</span>`).join(''); $('.h-part span', copy).textContent = d.part;
      $('.bottle', hc).outerHTML = bottle({ ...d.p, k: d.k }); $('.nm', hc).textContent = d.p.n; $('.lt i', hc).textContent = d.p.l;
      const dd = $$('dd', hc); dd[0].textContent = d.p.o; dd[1].textContent = d.from; dd[2].textContent = d.p.a.replace(/,? and /g, ', ');
      $('.row b', hc).textContent = money(d.p.s[0][1]);
      void copy.offsetWidth; copy.classList.add('go'); hc.classList.remove('swap');
    }, user === 'init' ? 0 : 240);
    if (user === true) { clearInterval(timer); $('.h-plants').classList.remove('auto'); }
  }
  $$('.h-plants button').forEach(b => b.addEventListener('click', () => setPlant(b.dataset.p, true)));
  setPlant('frankincense', 'init');
  // the hero walks through the three plants on its own until you choose one
  if (!still) { $('.h-plants').classList.add('auto'); timer = setInterval(() => { if (document.hidden) return; setPlant(keys[(cur + 1) % keys.length]); }, 7000); }
  // the bottle in the card leans toward the pointer
  if (!still && matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => { const r = hc.getBoundingClientRect(), x = Math.max(-1, Math.min(1, (e.clientX - (r.left + 60)) / 500)); hc.style.setProperty('--ry', (x * 16).toFixed(1) + 'deg'); hc.style.setProperty('--rz', (x * -3).toFixed(1) + 'deg'); });

  // strip of facts
  const facts = [['Bottled by hand in Hawaii', 'Fresh'], ['Family owned since 2011', 'Resin'], ['Seven species of frankincense', 'Spice'], ['Six lavenders', 'Floral'], ['Every oil GC/MS tested', 'Fresh'], ['389 oils, blends and sets', 'Woody'], ['4.97 from 1,759 reviews', 'Sweet'], ['Free US shipping on $40 or more', 'Resin']];
  const one = facts.map(([t, k]) => `<span style="--k:var(--${k})">${t}</span>`).join(''); $('.mq div').innerHTML = one + one;

  // the shelf
  const QUIZ = `<article class="quiz"><span class="tag" style="align-self:flex-start">Three questions</span><h3>Not sure which one is yours?</h3><p>Tell us what you like to smell and we will point you to one oil.</p><a class="pill light sm" href="#scent">Find my scent</a></article>`;
  const SH = { frank: ['Seven frankincense, four countries.', 'Most shops sell one. Each of these is a different tree, and each smells different.'],
    lav: ['Six lavenders, six places.', 'Same plant, different soil and weather. Compare how each one smells.'],
    wood: ['Sacred woods and rose.', 'Sandalwood grown in Hawaii, palo santo, pine resin and rose otto.'] };
  function shelf(g) { const list = Object.values(P).filter(p => p.g === g);
    $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.g === g));
    $('#shelf h2').textContent = SH[g][0]; $('#shelf .lede').textContent = SH[g][1];
    $('#grid').innerHTML = list.map(card).join('') + (list.length % 4 ? QUIZ : ''); }
  $$('.tabs button').forEach(b => b.addEventListener('click', () => shelf(b.dataset.g)));
  shelf('frank');

  // scent wheel
  const svg = $('#wheel'), pt = (r, a) => [250 + r * Math.cos(a), 250 + r * Math.sin(a)];
  svg.innerHTML = FAM.map((n, i) => { const g = .035, a0 = -Math.PI / 2 + i * Math.PI / 3 + g, a1 = -Math.PI / 2 + (i + 1) * Math.PI / 3 - g, [x0, y0] = pt(240, a0), [x1, y1] = pt(240, a1), [x2, y2] = pt(150, a1), [x3, y3] = pt(150, a0), [tx, ty] = pt(195, (a0 + a1) / 2);
    return `<path tabindex="0" role="button" aria-label="${n}" data-i="${i}" fill="var(--${n})" d="M${x0} ${y0}A240 240 0 0 1 ${x1} ${y1}L${x2} ${y2}A150 150 0 0 0 ${x3} ${y3}Z"/><text x="${tx}" y="${ty + 5}">${n}</text>`; }).join('');
  function setFam(i) { const n = FAM[i], list = Object.values(P).filter(p => p.v[i] >= .6).sort((a, b) => b.v[i] - a.v[i]).slice(0, 4);
    $$('path', svg).forEach(p => p.classList.toggle('on', +p.dataset.i === i)); $('#fam-name').textContent = n; $('.wheel-sec').style.setProperty('--k', `var(--${n})`);
    $('#fam').innerHTML = `<h3><i></i>${n}</h3><p>${FTXT[n]}</p><ul>${list.map((p, j) => `<li style="--i:${j}">${bottle(p)}<div><b>${p.n}</b><span>${p.o}<span class="x">. Smells ${p.a.toLowerCase()}</span></span></div><span class="pr">from ${money(p.s[0][1])}</span><a class="pill sm ghost" href="product.html">View</a></li>`).join('')}</ul><a class="pill" href="#">Shop all ${n.toLowerCase()} oils</a>`; }
  svg.addEventListener('click', e => { const p = e.target.closest('path'); if (p) setFam(+p.dataset.i); });
  svg.addEventListener('keydown', e => { const p = e.target.closest('path'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setFam(+p.dataset.i); } });
  setFam(0);

  // reviews copied from the live store
  const R = [['Makes me happy ordering from Miracle Botanicals! They are hard-working, honest business. 100% of the time, they deliver high quality oils.', 'Kristi J', 'Miracle Botanicals customer'],
    ['I have been purchasing this brand for several years. They are definitely my go to!', 'Katherine Domjanich', 'Peppermint Essential Oil'],
    ['I love Sandalwood. Tried different types and multiple suppliers over the years and this blend is at the top! Will be the one I always buy from now on.', 'Dena T', 'Sandalwood Blend'],
    ['Love it! Very grounding. Only need a drop, a little goes a long way!', 'Ashlee Mallory', 'Miracle Botanicals customer'],
    ['It’s a great middle ground. I love all of the patchouli oils these guys offer but this one fits squarely in between the dark aged and the light one.', 'Clark Riley Mason', 'Patchouli Essential Oil'],
    ['I purchased the pumpkin spice for my daughter. She is a teacher, and the students love the pumpkin smell.', 'ginne bailey', 'Pumpkin Pie Spice']];
  const rv = R.map(([t, n, p]) => `<blockquote class="rev"><span class="stars">★★★★★</span><p>${t}</p><footer><b>${n}</b>${p}</footer></blockquote>`).join(''); $('.rev-track').innerHTML = rv + rv;

  try { $('#time').textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'Pacific/Honolulu', hour: 'numeric', minute: '2-digit' }).replace(' AM', ' am').replace(' PM', ' pm') + ' in Keaau now'; } catch (e) {}
}

/* ---------- product page ---------- */
if (document.body.dataset.page === 'product') {
  const p = P.sacra; let si = 0, qty = 1;
  const base = p.s[0][1] / ML[p.s[0][0]];
  $('#sizes').innerHTML = p.s.map((s, j) => `<button aria-pressed="${j === 0}" data-j="${j}">${s[0]}<small>${j ? 'Save ' + Math.round((1 - s[1] / ML[s[0]] / base) * 100) + '%' : perMl(s)}</small></button>`).join('');
  function price() { const s = p.s[si], t = s[1] * qty; $$('[data-price]').forEach(n => n.textContent = money(t)); $('#q').textContent = qty; $$('[data-size]').forEach(n => n.textContent = s[0]); $('.stage .lbl .b span:last-child').textContent = s[0]; nudge(); }
  function nudge() { const left = Cart.FREE - Cart.total() - p.s[si][1] * qty; $('.nudge').innerHTML = left > 0 ? `Add <b>${money(left)}</b> more after this for free US shipping.` : '<b>This order ships free in the US.</b>'; }
  document.addEventListener('cart', nudge);
  $('#sizes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; si = +b.dataset.j; $$('#sizes button').forEach(x => x.setAttribute('aria-pressed', x === b)); price(); });
  $$('.qty button').forEach((b, i) => b.addEventListener('click', () => { qty = Math.max(1, qty + (i ? 1 : -1)); price(); }));
  $$('.addbig,.buybar .pill').forEach(b => b.addEventListener('click', () => { Cart.add(p, p.s[si], qty); if (b.classList.contains('addbig')) flash(b); }));
  price();
  // gallery
  $('.thumbs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('.thumbs button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const st = $('.stage'); if (b.dataset.src) { $('.ph', st).src = b.dataset.src; $('.ph', st).alt = b.getAttribute('aria-label'); st.classList.add('photo'); } else st.classList.remove('photo'); });
  // the buy bar shows once the main button has scrolled away
  new IntersectionObserver(([e]) => $('.buybar').classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe($('.addbig'));
  // scent print, large
  const lab = (i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [150 + 138 * Math.cos(a), 150 + 138 * Math.sin(a) + 4]; };
  $('#bigprint').innerHTML = `<circle class="ring" cx="150" cy="150" r="112"/><circle class="ring" cx="150" cy="150" r="70"/><path class="shape" d="${printPath(p.v, 150, 30, 112)}"/>${FAM.map((f, i) => `<text x="${lab(i)[0]}" y="${lab(i)[1]}">${f}</text>`).join('')}`;
  // the other six, side by side
  $('#cmp').innerHTML = Object.values(P).filter(x => x.g === 'frank').map(x => `<tr class="${x === p ? 'me' : ''}"><td><b>${x.short}</b><i>${x.l}</i></td><td><span class="tag line" style="--k:${x.k}"><i></i>${x.o}</span></td><td>${x.a}</td><td><b>${money(x.s[0][1])}</b></td><td>${x === p ? 'This oil' : '<a class="txt" href="product.html">View</a>'}</td></tr>`).join('');
  $('#also').innerHTML = [P.carterii, P.sandal, P.palo, P.rose].map(card).join('');
}
watch();
