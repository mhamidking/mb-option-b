/* Miracle Botanicals, v30 prototype (v25 finalized). Shared script for index.html and product.html.
   Data: names, origins, aroma lines, sizes and prices are the store's own (read 4 Dec 2026). Bottle photos and logo are Tony's, from his live site. */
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

/* ---------- what people use the oils for ----------
   Use-based wording only: how people use an oil and what the room or routine feels like. No medical claims.
   Which oil sits under which need is OUR draft, from each oil's scent and common practice. Tony must confirm every line. */
const NEED = [
  { id: 'sleep', n: 'Sleep and winding down', s: 'Sleep', img: 'need-sleep', alt: 'Morning light on a white linen bed', h: 'For the hour before bed', how: 'Add 3 to 5 drops to a diffuser about half an hour before you turn in. Soft, floral and woody oils suit a bedroom best.', oils: ['lavfr', 'lavbg', 'sandal'] },
  { id: 'calm', n: 'A calmer room', s: 'A calm room', img: 'need-calm', alt: 'A diffuser sending a ribbon of mist into a dim room', h: 'For slowing the evening down', how: 'Diffuse in the room you unwind in. Warm resins and woods settle a space without filling it with perfume.', oils: ['carterii', 'palo', 'lavks'] },
  { id: 'focus', n: 'Focus at the desk', s: 'Focus', img: 'need-focus', alt: 'A plant on a wooden desk in early sunlight', h: 'For a clear start to the day', how: 'Diffuse a fresh, green oil where you work. Two or three drops are enough for a small room.', oils: ['frereana', 'pine', 'neglecta'] },
  { id: 'meditate', n: 'Meditation and prayer', s: 'Meditation', img: 'need-meditate', alt: 'Incense smoke rising beside a small brass figure', h: 'For sitting still', how: 'Frankincense and sandalwood have scented temples and churches for thousands of years. Diffuse while you sit.', oils: ['sacra', 'sandal', 'palo'] },
  { id: 'skin', n: 'Skin and body care', s: 'Skin care', img: 'need-skin', alt: 'A glass dropper releasing one drop into an amber bottle', h: 'For your own blends', how: 'Always diluted. Mix 2 to 3 drops into a teaspoon of carrier oil such as jojoba, then use as a body or face oil.', oils: ['rose', 'sacra', 'lavfr'] },
  { id: 'fresh', n: 'A fresh home', s: 'A fresh home', img: 'need-fresh', alt: 'A diffuser on a wooden shelf in a bright bathroom', h: 'For clean, open air', how: 'Diffuse pine or a bright lavender in the bathroom, hallway or kitchen instead of a synthetic air freshener.', oils: ['pine', 'lavor', 'lavnz'] }
];
for (const p of Object.values(P)) p.needs = NEED.filter(n => n.oils.includes(p.id)).map(n => n.s);

/* ---------- pieces ---------- */
// Tony's own product photo with his real label (10 ml photo from the live store, cut out), standing on a photographed wall.
const bottle = p => `<span class="bottle"><img src="media/bottles/${p.id}.webp" alt="${p.n}, amber glass bottle with the Miracle Botanicals label"></span>`;
const onwall = p => `<span class="onwall">${bottle(p)}</span>`;
const BIG = { '5 ml': '5ml', '10 ml': '10ml', '30 ml': '30ml', '60 ml': '60ml', '4 oz': '4oz' };
const LOGO = `<img class="lm" src="media/mb-mark.png" alt="" width="400" height="400"><img class="lw" src="media/mb-wordmark.png" alt="Miracle Botanicals" width="1062" height="157">`;
const perMl = s => money(s[1] / ML[s[0]]) + ' a ml';
// the scent shape: six radii, one smooth closed outline. Used large on the product page.
function printPath(v, c, rMin, rMax) {
  const pts = v.map((x, i) => { const a = -Math.PI / 2 + i * Math.PI / 3, r = rMin + (rMax - rMin) * Math.max(x, .24); return [c + r * Math.cos(a), c + r * Math.sin(a)]; });
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f = n => n.toFixed(1);
  let d = `M${mid(pts[5], pts[0]).map(f)}`;
  pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % 6]); d += `Q${p.map(f)} ${m.map(f)}`; });
  return d + 'Z';
}
/* The scent flower. Six petals, one per scent family, each as long as that family is strong in the oil.
   The heart in the middle is the heart from Tony's logo. */
const FC = { Resin: '#E2A33B', Woody: '#A9744A', Spice: '#DE5B45', Sweet: '#F08FB0', Floral: '#A86BD6', Fresh: '#58B95F' };
const FW = { Resin: 'resinous', Woody: 'woody', Spice: 'spicy', Sweet: 'sweet', Floral: 'floral', Fresh: 'fresh' };
const PET = 'M0 0C34 -28 36 -78 0 -100C-36 -78 -34 -28 0 0Z';
const HEART = '<path d="M0 10C-14 -1 -10 -14 0 -6C10 -14 14 -1 0 10Z" fill="#B5126A" stroke="#fff" stroke-width="1.5"/>';
const petals = v => v.map((x, i) => `<g transform="rotate(${i * 60})"><path d="${PET}" fill="${FC[FAM[i]]}" fill-opacity=".92" style="transform:scale(${(.3 + .7 * x).toFixed(2)})"/></g>`).join('');
const flower = v => `<svg class="flower" viewBox="-106 -106 212 212" aria-hidden="true">${petals(v)}${HEART}</svg>`;
const famXY = (i, r) => { const a = -Math.PI / 2 + i * Math.PI / 3; return `x="${(r * Math.cos(a)).toFixed(0)}" y="${(r * Math.sin(a) + 5).toFixed(0)}"`; };
const flowerL = (v, label) => `<svg class="flower flower-l" viewBox="-170 -150 340 300" role="img" aria-label="${label}">${petals(v)}${HEART}${FAM.map((f, i) => `<text ${famXY(i, 128)}>${f}</text>`).join('')}</svg>`;
const smellsLike = v => { const o = v.map((x, i) => [x, FAM[i]]).sort((a, b) => b[0] - a[0]); return `Mostly ${FW[o[0][1]]}, with ${FW[o[1][1]]} and ${FW[o[2][1]]} notes behind it.`; };
const first = p => p.s.find(s => s[2]);
// any button with data-add="id" or "id,id,id" puts the smallest size in stock into the cart
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; b.dataset.add.split(',').forEach(id => Cart.add(P[id], first(P[id]), 1)); flash(b); });
function card(p) {
  const first = p.s.findIndex(s => s[2]);
  return `<article class="pc" data-id="${p.id}">
    ${onwall(p)}<span class="place">${p.o}</span><span class="fl" title="${smellsLike(p.v)}">${flower(p.v)}</span>
    <h3><a href="product.html">${p.n}</a></h3>
    <p class="latin"><em>${p.l}</em></p>
    <p class="smell">Smells ${p.a.toLowerCase()}.</p>
    ${p.needs.length ? `<p class="for"><b>People use it for</b> ${p.needs.join(', ').toLowerCase()}</p>` : '<p class="for">&nbsp;</p>'}
    <div class="buyrow">
      <div class="sz" role="group" aria-label="Size">${p.s.slice(0, 3).map((s, j) => `<button aria-pressed="${j === first}" data-j="${j}" ${s[2] ? '' : 'disabled title="Sold out"'}>${s[0]}</button>`).join('')}</div>
      <button class="add"><span>Add</span> <span class="p">${money(p.s[first][1])}</span></button>
    </div>
    <p class="per">${perMl(p.s[first])}${p.s.length > 3 ? `. ${p.s.length - 3} larger sizes on its page` : ''}</p></article>`;
}
// one listener for every card: choose a size, add to cart
document.addEventListener('click', e => {
  const c = e.target.closest('.pc'); if (!c) return;
  const p = P[c.dataset.id], sz = e.target.closest('.sz button'), add = e.target.closest('.add');
  if (sz) { $$('.sz button', c).forEach(b => b.setAttribute('aria-pressed', b === sz)); const s = p.s[+sz.dataset.j];
    $('.add .p', c).textContent = money(s[1]); $('.per', c).textContent = perMl(s) + (p.s.length > 3 ? `. ${p.s.length - 3} larger sizes on its page` : ''); }
  if (add) { const s = p.s[+$('.sz [aria-pressed=true]', c).dataset.j]; Cart.add(p, s, 1); flash(add); }
});
function flash(btn) { const l = btn.firstElementChild, t = l.textContent; btn.classList.add('done'); l.textContent = 'Added'; setTimeout(() => { btn.classList.remove('done'); l.textContent = t; }, 1400); }

/* ---------- header, footer, cart ---------- */
document.body.insertAdjacentHTML('afterbegin', `<div class="top">Free US shipping on orders of $40 or more. Ships in 1 to 2 business days from Hawaii.</div>
<header class="head"><div class="wrap"><a class="logo" href="index.html">${LOGO}</a>
  <nav id="mnav" aria-label="Main"><a href="index.html#shelf">Shop</a><a href="index.html#need">Shop by need</a><a href="index.html#scent">Find by scent</a><a href="index.html#frankincense">Frankincense</a><a href="index.html#blend">Make a blend</a><a href="index.html#lab">Lab reports</a></nav>
  <div class="r"><a href="#" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></a><a href="#">Account</a><button class="cartbtn" aria-label="Open cart">Cart <span class="cart-n">0</span></button></div>
  <button class="menubtn" aria-label="Menu" aria-expanded="false" aria-controls="mnav"><span></span></button></div></header>`);
// phone menu: the button opens the nav under the header; a link, Escape or a wider screen closes it
const head = $('.head'), menuBtn = $('.menubtn');
const menu = open => { head.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => menu(!head.classList.contains('open')));
$('#mnav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && head.classList.contains('open')) { menu(false); menuBtn.focus(); } });
matchMedia('(min-width:1001px)').addEventListener('change', () => menu(false));
document.body.insertAdjacentHTML('beforeend', `<div class="shade"></div>
<aside class="drawer" aria-label="Cart" aria-hidden="true"><header><h2>Your cart</h2><button aria-label="Close cart">✕</button></header>
  <div class="ship"><span id="ship-t"></span><div class="trk"><i></i></div></div><ul class="lines"></ul>
  <footer><div class="tot"><span>Subtotal</span><span id="tot">$0.00</span></div><a class="btn" href="#">Check out</a><span class="small">Ships in 1 to 2 business days from Keaau, Hawaii. 45 day returns.</span></footer></aside>`);
const foot = $('#foot');
if (foot) foot.innerHTML = `<div class="wrap">
  <div class="join"><div><h2>One email when a new distillation lands.</h2><p>New oils, new batches and their lab reports. Nothing else.</p></div>
    <form onsubmit="return false"><input type="email" placeholder="Your email" aria-label="Your email"><button class="btn onphoto">Sign up</button></form></div>
  <div class="cols"><div><span class="plate">${LOGO}</span><p>A family shop in Keaau, on the Big Island of Hawaii. 389 essential oils, blends and sets, bottled by hand since 2011.</p></div>
    <div><b>Shop</b><a href="index.html#shelf">All oils</a><a href="index.html#frankincense">Frankincense</a><a href="index.html?g=lav#shelf" data-g="lav">Lavender</a><a href="index.html?g=wood#shelf" data-g="wood">Woods and rose</a><a href="index.html#blend">Make a blend</a></div>
    <div><b>Learn</b><a href="index.html#need">Shop by need</a><a href="index.html#scent">Find by scent</a><a href="index.html#steps">How we make it</a><a href="index.html#lab">Lab reports</a><a href="index.html#us">Our story</a></div>
    <div><b>Help</b><a href="index.html#faq">Shipping</a><a href="index.html#faq">Returns</a><a href="#">Contact</a><a href="#">Wholesale</a></div></div>
  <div class="legal"><span>© 2026 Miracle Botanicals. Keaau, Hawaii.</span><span>These statements have not been evaluated by the FDA. Our oils are not intended to diagnose, treat, cure or prevent any disease.</span></div></div>`;

// The cart is a working mock. On Shopify, add() posts the variant to /cart/add.js instead.
const Cart = { items: [], FREE: 40,
  add(p, s, q) { const key = p.id + s[0], it = this.items.find(i => i.key === key); it ? it.q += q : this.items.push({ key, p, s, q }); this.draw(); this.open(); },
  open() { document.body.classList.add('cart-open'); $('.drawer').setAttribute('aria-hidden', 'false'); },
  close() { document.body.classList.remove('cart-open'); $('.drawer').setAttribute('aria-hidden', 'true'); },
  total() { return this.items.reduce((t, i) => t + i.s[1] * i.q, 0); },
  draw() { const t = this.total(), n = this.items.reduce((a, i) => a + i.q, 0), left = this.FREE - t;
    $('.lines').innerHTML = this.items.length ? this.items.map(i => `<li data-k="${i.key}">${onwall(i.p)}<div><b>${i.p.n}</b><span>${i.s[0]}, ${i.p.o}</span><div class="q"><button aria-label="One fewer">−</button>${i.q}<button aria-label="One more">+</button></div></div><span class="pr">${money(i.s[1] * i.q)}</span></li>`).join('') : '<li class="empty">Your cart is empty.</li>';
    $('#tot').textContent = money(t);
    $('#ship-t').innerHTML = !this.items.length ? 'Free US shipping on orders of $40 or more.' : left > 0 ? `Add <b>${money(left)}</b> more for free US shipping.` : '<b>You have free US shipping.</b>';
    $('.ship .trk i').style.width = Math.min(100, t / this.FREE * 100) + '%';
    $$('.cart-n').forEach(c => c.textContent = n);
    document.dispatchEvent(new CustomEvent('cart')); } };
Cart.draw();
document.addEventListener('click', e => {
  if (e.target.closest('.cartbtn')) Cart.open();
  if (e.target.closest('.shade') || e.target.closest('.drawer header button')) Cart.close();
  const q = e.target.closest('.lines .q button'); if (q) { const it = Cart.items.find(i => i.key === q.closest('li').dataset.k); it.q += q.textContent === '+' ? 1 : -1; if (it.q < 1) Cart.items = Cart.items.filter(i => i !== it); Cart.draw(); }
});
addEventListener('keydown', e => { if (e.key === 'Escape') Cart.close(); });
// footage plays only while it is on screen, and not at all if the visitor asked for less motion
const play = new IntersectionObserver(es => es.forEach(e => { if (still) return; e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: .2 });
$$('video[data-play]').forEach(v => play.observe(v));
// the need tiles (home: all six, product: the ones this oil belongs to)
function needView(list, root) {
  const photo = $('.need-photo', root), how = $('.need-how', root), oils = $('.need-oils', root), btns = $('.need-list', root);
  photo.innerHTML = list.map((n, i) => `<img src="media/${n.img}.webp" alt="${n.alt}" class="${i ? '' : 'on'}"${i ? ' loading="lazy"' : ''}>`).join('');
  btns.innerHTML = list.map((n, i) => `<li><button role="tab" aria-selected="${!i}" data-i="${i}">${n.n}<span>${n.oils.length} oils to start with</span></button></li>`).join('');
  function set(i) { const n = list[i];
    $$('button', btns).forEach(b => b.setAttribute('aria-selected', +b.dataset.i === i)); $$('img', photo).forEach((m, j) => m.classList.toggle('on', j === i));
    how.innerHTML = `<div><h3>${n.h}</h3><p>${n.how}</p></div><a class="btn line sm" href="index.html#shelf">Shop oils for ${n.s.toLowerCase()}</a>`;
    oils.innerHTML = n.oils.map(id => P[id]).map(p => `<li><a href="product.html">${onwall(p)}<span><b>${p.n}</b><span>${p.o}. From ${money(p.s[0][1])}</span></span></a></li>`).join(''); }
  btns.addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
  set(0);
}

/* ---------- home ---------- */
if (document.body.dataset.page === 'home') {
  needView(NEED, $('#need'));
  const SH = { frank: 'Seven species from four countries. Each is a different tree and smells different.', lav: 'One plant, six places. Soil and weather change how each one smells.', wood: 'Sandalwood grown in Hawaii, palo santo, pine resin and rose otto.' };
  function shelf(g) { $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.g === g)); $('#shelf .lede').textContent = SH[g];
    const list = Object.values(P).filter(p => p.g === g), gap = (4 - list.length % 4) % 4;
    $('#grid').innerHTML = list.map(card).join('') + (gap ? `<article class="finder" style="--span:${gap}"><img src="media/${g === 'frank' ? 'need-meditate' : g === 'lav' ? 'mb-lavender-flower-macro-1000' : 'mb-iliahi-flowers-1000'}.webp" alt="" loading="lazy"><h3>Not sure which one is yours?</h3><p>Start from what you want it for. We will point you to three oils.</p><a class="btn onphoto sm" href="#need">Shop by need</a></article>` : ''); }
  $$('.tabs button').forEach(b => b.addEventListener('click', () => shelf(b.dataset.g)));
  // footer shelf links (Lavender, woods) open the right tab: from this page directly, from the product page via ?g=
  const g0 = new URLSearchParams(location.search).get('g');
  shelf(SH[g0] ? g0 : 'lav');
  document.addEventListener('click', e => { const a = e.target.closest('a[data-g]'); if (!a) return; e.preventDefault(); shelf(a.dataset.g); $('#shelf').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });

  /* first view: pick a plant */
  // order matches the .h-bg layers in index.html. Frankincense Sacra leads, as in Option B.
  const HERO = [{ id: 'sacra', t: 'Frankincense', c: '#7A3F0E', th: 'mb-resin-900', k: 'One of seven frankincense' }, { id: 'lavfr', t: 'Lavender', c: '#4A2C82', th: 'mb-lavender-flower-macro-1000', k: 'One of six lavenders' },
    { id: 'sandal', t: 'Sandalwood', c: '#0D5C55', th: 'mb-iliahi-flowers-1000', k: 'Grown in Hawaii' }, { id: 'rose', t: 'Rose', c: '#8E1450', th: 'mb-rosa-damascena-celsiana-1000', k: 'Rose otto from Bulgaria' }];
  const hero = $('.hero2'), pick = $('.h-pick');
  pick.innerHTML = HERO.map((h, i) => `<button role="tab" aria-selected="${!i}" data-i="${i}"><img src="media/${h.th}.webp" alt="">${h.t}</button>`).join('');
  function plant(i) { const h = HERO[i], p = P[h.id];
    hero.style.setProperty('--pc', h.c); $$('.h-bg > *').forEach((m, k) => m.classList.toggle('on', k === i)); $$('button', pick).forEach(b => b.setAttribute('aria-selected', +b.dataset.i === i));
    $('.h-stage').innerHTML = `${bottle(p)}<div class="h-card"><p class="k">${h.k}</p><h3>${p.n}</h3><p class="latin"><em>${p.l}</em></p><p class="sm">Smells ${p.a.toLowerCase()}.</p>
      <div class="fl-row">${flower(p.v)}<span>${smellsLike(p.v)}</span></div><div class="go"><button class="btn" data-add="${p.id}"><span>Add ${first(p)[0]}</span> <span>${money(first(p)[1])}</span></button><a class="link" href="product.html">See the oil</a></div></div>`; }
  pick.addEventListener('click', e => { const b = e.target.closest('button'); if (b) plant(+b.dataset.i); });
  plant(0);

  /* find by scent: tap petals, the three closest oils follow */
  const lv = [0, 0, 0, 1, 2, 0], LV = [.3, .68, 1], pf = $('#pflower');
  pf.innerHTML = FAM.map((f, i) => `<g class="pp" data-i="${i}" tabindex="0" role="button" transform="rotate(${i * 60})"><path class="ghost" d="${PET}" transform="scale(1.3)"/><path class="pet" d="${PET}" fill="${FC[f]}"/></g>`).join('') + HEART.replace('<path', '<path transform="scale(1.4)"') + FAM.map((f, i) => `<text ${famXY(i, 158)}>${f}</text>`).join('');
  function lab(last) {
    $$('.pp', pf).forEach((g, i) => { $('.pet', g).style.transform = `scale(${LV[lv[i]] * 1.3})`; g.setAttribute('aria-label', `${FAM[i]}: ${['off', 'some', 'a lot'][lv[i]]}`); }); $$('text', pf).forEach((x, i) => x.classList.toggle('off', !lv[i]));
    $('.sl-note').innerHTML = last == null ? 'Sweet and floral are turned up to start you off.' : `<b>${FAM[last]}.</b> ${FTXT[FAM[last]]}`;
    const u = lv.map(x => x / 2), un = Math.hypot(...u);
    const top = Object.values(P).map(p => [u.reduce((a, x, i) => a + x * p.v[i], 0) / (un * Math.hypot(...p.v) || 1), p]).sort((a, b) => b[0] - a[0]).slice(0, 3);
    $('#matches').innerHTML = un ? top.map(([sc, p]) => `<li>${onwall(p)}<div><span class="pct">${Math.round(sc * 100)}% match</span><b>${p.n}</b><span class="m">${p.o}. Smells ${p.a.toLowerCase()}.</span></div><button class="btn sm" data-add="${p.id}"><span>Add</span> <span>${money(first(p)[1])}</span></button></li>`).join('') : '<li class="none">Tap a petal to start.</li>'; }
  const tap = g => { const i = +g.dataset.i; lv[i] = (lv[i] + 1) % 3; lab(i); };
  pf.addEventListener('click', e => { const g = e.target.closest('.pp'); if (g) tap(g); });
  pf.addEventListener('keydown', e => { const g = e.target.closest('.pp'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g); } });
  $('.sl-reset').addEventListener('click', () => { lv.fill(0); lab(); $('.sl-note').textContent = 'Cleared. Tap a petal to start.'; });
  lab();

  /* seven frankincense, one at a time */
  const FR = Object.values(P).filter(p => p.g === 'frank'), fl = $('.fx-list');
  fl.innerHTML = FR.map((p, i) => `<li><button role="tab" aria-selected="${!i}" data-id="${p.id}"><b>${p.short}</b><span>${p.o}</span><span>from ${money(p.s[0][1])}</span></button></li>`).join('');
  function frank(id) { const p = P[id]; $$('button', fl).forEach(b => b.setAttribute('aria-selected', b.dataset.id === id));
    $('.fx-view').innerHTML = `<div class="pic"><img src="media/mb-resin-900.webp" alt="">${bottle(p)}</div><div class="txt"><p class="k">Grown in ${p.o}</p><h3>Frankincense ${p.short}</h3><p class="latin"><em>${p.l}</em></p>
      <p class="sm">Smells ${p.a.toLowerCase()}.</p><div class="fl-row">${flower(p.v)}<span>${smellsLike(p.v)}</span></div>${p.needs.length ? `<p class="use"><b>People use it for</b> ${p.needs.join(', ').toLowerCase()}</p>` : ''}<p class="szs">Sizes: ${p.s.map(s => s[2] ? s[0] : `<s>${s[0]}</s>`).join(', ')}</p>
      <div class="go"><button class="btn" data-add="${p.id}"><span>Add ${first(p)[0]}</span> <span>${money(first(p)[1])}</span></button><a class="link" href="product.html">See the oil</a></div></div>`; }
  fl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) frank(b.dataset.id); });
  frank('sacra');

  /* make a blend. Which oil is a base, middle or top note is OUR draft from common practice. Tony must confirm. */
  const BL = [['Base', 'the scent that stays longest', 1, ['sandal', 'sacra', 'carterii']], ['Middle', 'the heart of the blend', 3, ['lavfr', 'rose', 'lavks']], ['Top', 'what you notice first', 2, ['pine', 'palo', 'lavnz']]], bp = [0, 0, 0];
  $('#bl-rows').innerHTML = BL.map(([n, d, , ids], r) => `<div class="bl-row"><h3>${n} note<span>${d}</span></h3><div class="bl-opts" role="group" aria-label="${n} note">${ids.map((id, k) => `<button aria-pressed="${!k}" data-r="${r}" data-k="${k}">${onwall(P[id])}${P[id].n}</button>`).join('')}</div></div>`).join('');
  function blend() { const ps = BL.map((b, r) => P[b[3][bp[r]]]), mix = FAM.map((f, i) => ps.reduce((a, p, r) => a + p.v[i] * BL[r][2], 0)), mx = Math.max(...mix), v = mix.map(x => x / mx);
    $$('#bl-rows button').forEach(b => b.setAttribute('aria-pressed', bp[+b.dataset.r] === +b.dataset.k));
    $('.bl-out').innerHTML = `${flower(v)}<h3>Your blend</h3><p class="sm">${smellsLike(v)}</p><ol>${ps.map((p, r) => `<li><span>${p.n}</span><b>${BL[r][2]} ${BL[r][2] > 1 ? 'drops' : 'drop'}</b></li>`).join('')}</ol>
      <p class="small">Six drops in a diffuser with water. Scale it up in the same proportions.</p><button class="btn" data-add="${ps.map(p => p.id).join(',')}"><span>Add all three</span> <span>${money(ps.reduce((a, p) => a + first(p)[1], 0))}</span></button>`; }
  $('#bl-rows').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { bp[+b.dataset.r] = +b.dataset.k; blend(); } });
  blend();
  // reviews copied from the live store
  const R = [['Makes me happy ordering from Miracle Botanicals! They are hard-working, honest business. 100% of the time, they deliver high quality oils.', 'Kristi J', 'Miracle Botanicals customer'],
    ['I love Sandalwood. Tried different types and multiple suppliers over the years and this blend is at the top! Will be the one I always buy from now on.', 'Dena T', 'Sandalwood Blend'],
    ['I have been purchasing this brand for several years. They are definitely my go to!', 'Katherine Domjanich', 'Peppermint Essential Oil']];
  $('.rev-grid').innerHTML = R.map(([t, n, p]) => `<blockquote class="rev"><span class="stars" aria-label="5 out of 5">★★★★★</span><p>${t}</p><footer><b>${n}</b>${p}</footer></blockquote>`).join('');
}

/* ---------- product page ---------- */
if (document.body.dataset.page === 'product') {
  const p = P.sacra; let si = 0, qty = 1;
  const base = p.s[0][1] / ML[p.s[0][0]];
  $('#sizes').innerHTML = p.s.map((s, j) => `<button aria-pressed="${j === 0}" data-j="${j}">${s[0]}<small>${j ? 'Save ' + Math.round((1 - s[1] / ML[s[0]] / base) * 100) + '%' : perMl(s)}</small></button>`).join('');
  function price() { const s = p.s[si], t = s[1] * qty; $$('[data-price]').forEach(n => n.textContent = money(t)); $('#q').textContent = qty; $$('[data-size]').forEach(n => n.textContent = s[0]);
    const im = $('.stage .bottle img'), src = `media/bottles/sacra-${BIG[s[0]]}.webp`; if (!im.src.endsWith(src)) im.src = src; nudge(); }
  function nudge() { const left = Cart.FREE - Cart.total() - p.s[si][1] * qty; $('.nudge').innerHTML = left > 0 ? `Add <b>${money(left)}</b> more after this for free US shipping.` : '<b>This order ships free in the US.</b>'; }
  document.addEventListener('cart', nudge);
  $('#sizes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; si = +b.dataset.j; $$('#sizes button').forEach(x => x.setAttribute('aria-pressed', x === b)); price(); });
  $$('.qty button').forEach((b, i) => b.addEventListener('click', () => { qty = Math.max(1, qty + (i ? 1 : -1)); price(); }));
  $$('.addbig,.buybar .btn').forEach(b => b.addEventListener('click', () => { Cart.add(p, p.s[si], qty); if (b.classList.contains('addbig')) flash(b); }));
  price();
  $('.thumbs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('.thumbs button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const st = $('.stage'); if (b.dataset.src) { $('.ph', st).src = b.dataset.src; $('.ph', st).alt = b.getAttribute('aria-label'); st.classList.add('photo'); } else st.classList.remove('photo'); });
  new IntersectionObserver(([e]) => $('.buybar').classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe($('.addbig'));
  needView(NEED.filter(n => n.oils.includes(p.id)), $('#need'));
  $('#bigprint').outerHTML = flowerL(p.v, 'Scent flower of Frankincense Sacra: strongest in resin, then sweet and fresh');
  $('#cmp').innerHTML = Object.values(P).filter(x => x.g === 'frank').map(x => `<tr class="${x === p ? 'me' : ''}"><td>${x.short}<em>${x.l}</em></td><td>${x.o}</td><td>${x.a}</td><td>${money(x.s[0][1])}</td><td>${x === p ? 'This oil' : '<a class="link" href="product.html">View</a>'}</td></tr>`).join('');
  $('#also').innerHTML = [P.carterii, P.sandal, P.palo, P.rose].map(card).join('');
}
