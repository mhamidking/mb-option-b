/* Product page script (product.html only: the one sample product, Frankincense Sacra). Loaded after mb.js, which provides the
   shared globals ($, $$, P, NEED, ML, BIG, FAM, famOrder, photo, card, perMl, flowerL, money, Cart, flash, needView and the rest
   listed at the top of mb.js). Everything sits inside this IIFE, so no name here can clash with mb.js or another page script.
   v31 (spec section 6): white gallery with the five size photos and labeled thumbnails, the "About this oil" items with a
   click-to-load video, two quiet links under the smell line, photo() in the buy bar. */
(() => {
  const p = P.sacra;
  let si = 0, qty = 1;                                   // chosen size (index into p.s) and quantity
  const base = p.s[0][1] / ML[p.s[0][0]];                // price per ml of the smallest size, for "Save x%"

  /* ---------- gallery: one white stage, five labeled thumbnails, a caption that names what is shown ---------- */
  const gal = $('#gallery'), stage = $('#stage-img'), cap = $('#stage-cap'), box = stage.closest('.sbox');
  const thumbs = $$('.thumbs button', gal), bottleThumb = thumbs.find(t => t.dataset.v === 'bottle');
  const sizePhoto = () => `media/pdp/sacra-${BIG[p.s[si][0]]}.webp`;   // 900 x 900, white background, one per size
  // show('bottle' | 'color' | 'tree' | 'resin' | 'bark'): swap the stage photo, its alt and fit, the caption and the pressed thumbnail
  function show(v) {
    const b = thumbs.find(t => t.dataset.v === v) || bottleThumb, bottle = b === bottleThumb, size = p.s[si][0];
    thumbs.forEach(t => t.setAttribute('aria-pressed', t === b));
    const src = bottle ? sizePhoto() : b.dataset.src;
    if (stage.getAttribute('src') !== src) stage.src = src;
    stage.alt = bottle ? `Frankincense Sacra essential oil, ${size} amber glass bottle with the Miracle Botanicals label` : b.dataset.alt;
    box.classList.toggle('fill', b.dataset.fit === 'cover');             // the three nature photos fill the square
    const words = bottle ? `${size} bottle` : b.dataset.cap;
    if (cap.textContent !== words) cap.textContent = words;              // the caption is a polite live region: only real changes
  }
  $('.thumbs', gal).addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.v); });

  /* ---------- sizes, quantity, price ---------- */
  $('#sizes').innerHTML = p.s.map((s, j) => `<button type="button" aria-pressed="${j === 0}" data-j="${j}">${s[0]}<small>${j ? 'Save ' + Math.round((1 - s[1] / ML[s[0]] / base) * 100) + '%' : perMl(s)}</small></button>`).join('');
  function price() {
    const s = p.s[si], t = s[1] * qty;
    $$('[data-price]').forEach(n => n.textContent = money(t)); $('#q').textContent = qty; $$('[data-size]').forEach(n => n.textContent = s[0]);
    nudge();
  }
  function nudge() { const left = Cart.FREE - Cart.total() - p.s[si][1] * qty; $('.nudge').innerHTML = left > 0 ? `Add <b>${money(left)}</b> more after this for free US shipping.` : '<b>This order ships free in the US.</b>'; }
  document.addEventListener('cart', nudge);
  // choosing a size swaps the photo (and the Bottle thumbnail) and returns the stage to the bottle view
  $('#sizes').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    si = +b.dataset.j; $$('#sizes button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('img', bottleThumb).src = sizePhoto(); show('bottle'); price();
  });
  $$('.qty button').forEach((b, i) => b.addEventListener('click', () => { qty = Math.max(1, qty + (i ? 1 : -1)); price(); }));
  $$('.addbig,.buybar .btn').forEach(b => b.addEventListener('click', () => { Cart.add(p, p.s[si], qty); if (b.classList.contains('addbig')) flash(b); }));
  price();

  /* ---------- the buy bar: photo() thumbnail; it slides up once the main Add to cart has gone up behind the header ----------
     A scroll check, not an IntersectionObserver: an observer only reports crossings, so a jump past the button (End key, the
     quiet links, reduced motion) never showed the bar.
     Fix round 1 (VISUAL-01): on a laptop (wider than 1000px) the bar also shows while the main button is not yet fully on screen
     (its bottom below the window), so a short screen or a zoomed browser always has a whole Add to cart in view. Phones keep the bar
     hidden until the button has gone up: there the first view is the photo, and the bar would cover the page from the start. */
  const headBottom = () => { const h = $('.head'); return h ? Math.max(0, h.getBoundingClientRect().bottom) : 0; };
  $('.buybar .bb-ph').outerHTML = photo(p, '');             // alt '': the name is written right next to it
  const bar = $('.buybar'), addBig = $('.addbig');
  let barQueued = false;
  const wide = matchMedia('(min-width:1001px)');
  const barCheck = () => { barQueued = false; const r = addBig.getBoundingClientRect(); bar.classList.toggle('show', r.bottom < headBottom() || (wide.matches && r.bottom > innerHeight)); };
  addEventListener('scroll', () => { if (!barQueued) { barQueued = true; requestAnimationFrame(barCheck); } }, { passive: true });
  addEventListener('resize', barCheck);
  barCheck();

  /* ---------- the video (ask 10): click to load, inside "Watch the video" ----------
     The markup is a link to the YouTube watch page (new tab), because embeds do not play on file://. Served over http(s), the
     link becomes a button that swaps in the youtube-nocookie player, which starts at once. Closing the item puts the
     thumbnail back, which also stops the sound. */
  const vid = $('#a-video'), yt = $('.yt', vid);
  let face = null;                                           // the play button, kept so the thumbnail can come back
  if (/^https?:$/.test(location.protocol)) {
    const a = $('.yt-play', yt), b = document.createElement('button');
    b.type = 'button'; b.className = a.className; b.innerHTML = a.innerHTML;
    $('.yt-x', b).remove();                                  // "(opens YouTube)" is only true for the link
    a.replaceWith(b); face = b;
    b.addEventListener('click', () => {
      yt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt.dataset.id)}?autoplay=1&rel=0" title="Video: ${esc(yt.dataset.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      $('iframe', yt).focus();                               // keyboard users land in the player
    });
    vid.addEventListener('toggle', () => { if (!vid.open && $('iframe', yt)) yt.replaceChildren(face); });
  }

  /* ---------- the two quiet links under the smell line ---------- */
  // "Watch the video": open that item, bring it into view and put keyboard focus on its summary
  $('#ql-video').addEventListener('click', e => {
    e.preventDefault(); vid.open = true;
    $('summary', vid).focus({ preventScroll: true }); vid.scrollIntoView({ block: 'start' });
  });
  // "See what the oil looks like": choose the Oil color thumbnail; scroll only if the gallery is not already fully on screen
  $('#ql-color').addEventListener('click', e => {
    e.preventDefault(); show('color');
    const t = thumbs.find(x => x.dataset.v === 'color'); t.focus({ preventScroll: true });
    const r = gal.getBoundingClientRect(); if (r.top < headBottom() - 1 || r.bottom > innerHeight + 1) gal.scrollIntoView({ block: 'start' });
  });
  // fix round 2 (RIAND-05): "See How to use below" in the skin use row opens the store's How to use the same way: open, focus the
  // summary, bring it into view. Without script the link still jumps to the item. Guarded, because a product with no such row
  // or no How to use item must not stop the rest of this script.
  const use = $('#a-use'), useLink = $('#gf-use');
  const openUse = e => {
    e.preventDefault(); use.open = true;
    $('summary', use).focus({ preventScroll: true }); use.scrollIntoView({ block: 'start' });
  };
  if (use && useLink) useLink.addEventListener('click', openUse);

  /* ---------- lower sections: need finder (no "More" here), scent flower, the other six, smell these next ---------- */
  // Lead decision, 19 Dec (RT2-01): on a product page the "Skin and body care" tab also points to the store's own How to use,
  // so one page never gives two different doses. The home need finder keeps the general "Always diluted" line until Riand
  // says which advice the site should give. The link sits in running text, opens How to use the same way as the use row.
  const SKIN_HERE = 'For how much to use on the skin, see <a href="#a-use" data-use>How to use</a>, under About this oil near the top of this page.';
  needView(NEED.filter(n => n.oils.includes(p.id)).map(n => n.id === 'skin' && use ? { ...n, how: SKIN_HERE } : n), $('#need'));
  if (use) $('#need').addEventListener('click', e => { if (e.target.closest('a[data-use]')) openUse(e); });
  const fam = famOrder(p).filter(i => p.sc[i] > 0).map(i => FAM[i].toLowerCase());
  $('#bigprint').outerHTML = flowerL(p.v, `Scent flower of Frankincense Sacra: strongest in ${fam[0]}${fam.length > 1 ? `, then ${fam.slice(1, 3).join(' and ')}` : ''}`);
  $('#cmp').innerHTML = Object.values(P).filter(x => x.g === 'frank').map(x => `<tr class="${x === p ? 'me' : ''}"><td>${x.short}<em>${x.l}</em></td><td>${x.o}</td><td>${x.a}</td><td>${money(x.s[0][1])}</td><td>${x === p ? 'This oil' : `<a class="link" href="product.html">View<span class="vh"> ${x.n}</span></a>`}</td></tr>`).join('');
  $('#also').innerHTML = [P.carterii, P.sandal, P.palo, P.rose].map(card).join('');
})();
