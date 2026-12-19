/* Home page script (index.html only). Loaded after mb.js, which provides the shared globals ($, $$, still, money, first, P, FAM,
   FC, FTXT, PET, HEART, famXY, BEST, LIVE, NEED, card, photo, bottle, flower, smellsLike, Cart, needView and the rest listed at
   the top of mb.js). Everything sits inside this IIFE, so no name here can clash with mb.js or another page script.
   v31 (builder B2, spec section 5): the first view is a slideshow (ask 1), the shelf opens on Best sellers (ask 2), the need
   finder ends with "More" (ask 6), the scent finder has six labeled rows (ask 3). The blend maker moved to custom-blend.html. */
(() => {
  const phone = matchMedia('(max-width:1000px)');   // the same breakpoint as mb.css and home.css

  /* ---------- 1. the slideshow ----------
     Three slides stacked in one grid cell (home.css), a cross-fade between them, controls under the panel.
     Autoplay rules (spec 5.1): advance every 9 seconds; never under prefers-reduced-motion; hold while the pointer is over the
     slideshow or focus is inside it; stop for good as soon as the visitor does anything to it (a slide button, previous or next,
     Pause, a swipe, the plant picker or any other click in it). "Play" starts it again, because the visitor asked for it, and
     focus resting on the Pause / Play button itself does not hold it (otherwise Play would seem to do nothing until focus moved).
     It also holds while the panel is mostly off screen or the tab is hidden, so it never moves where nobody can see it.
     Fix round 1 (RIAND-02): it also holds until the controls are fully on screen (under the sticky header), so a slide never
     changes while Pause is out of sight. On a short laptop screen or a phone it starts once the visitor scrolls them into view.
     The timer is one requestAnimationFrame loop that drives both the advance and the progress line, so they never drift apart.
     In Shopify the 9 seconds and autoplay on/off are section settings. */
  const ss = $('.slides'), panel = $('.sl-panel', ss), slides = $$('.slide', ss), dots = $$('.sl-dot', ss), sLive = $('.sl-live', ss);
  const playB = $('.sl-play', ss), word = $('.sl-word', playB), iPause = $('.i-pause', playB), iPlay = $('.i-play', playB);
  const DUR = 9000, FADE = 600;   // ms per slide; the cross-fade is 0.6s in home.css (instant with reduced motion)
  let cur = 0, auto = !still, hover = false, inside = false, seen = true, ctrlSeen = false, acc = 0, t0 = 0, raf = 0, wasT = 0;
  const prog = i => $('.sl-prog i', dots[i]);

  // show slide n. Only a change the visitor made is announced (polite, visually hidden region).
  function show(n, byVisitor) {
    n = (n + slides.length) % slides.length;
    const changed = n !== cur;
    if (changed) {
      // the old slide stays opaque under the new one while that fades in, so the panel never dips between slides
      slides.forEach(s => s.classList.remove('was'));
      slides[cur].classList.add('was');
      clearTimeout(wasT); wasT = setTimeout(() => slides.forEach(s => s.classList.remove('was')), FADE + 100);
      cur = n;
    }
    slides.forEach((s, i) => { const on = i === cur; s.classList.toggle('on', on); s.inert = !on; if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); });
    dots.forEach((d, i) => { if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); prog(i).style.transform = 'scaleX(0)'; });
    acc = 0;
    if (byVisitor && changed) sLive.textContent = `Slide ${slides[cur].getAttribute('aria-label')}`;
    film();
  }

  const running = () => auto && !hover && !inside && seen && ctrlSeen && !document.hidden;
  /* fix round 1 (ACCESS-08): slide 1's lavender footage belongs to the slideshow. It plays only while the slideshow plays, slide 1
     is showing with Lavender picked, and the panel is on screen; Pause (or anything that stops the slideshow) pauses it too.
     With reduced motion it never plays: the poster shows. (It no longer has data-play, so mb.js leaves it alone.) */
  const vid = $('#slide-1 .h-bg video');
  function film() {
    if (!vid) return;
    const go = !still && auto && cur === 0 && vid.classList.contains('on') && seen && !document.hidden;
    if (go) { if (vid.paused) vid.play().catch(() => {}); } else if (!vid.paused) vid.pause();
  }
  function frame(now) {
    raf = 0;
    if (!running()) { t0 = 0; return; }
    if (t0) acc += Math.min(now - t0, 100);   // a long gap between frames (a busy page) never jumps a slide
    t0 = now;
    if (acc >= DUR) show(cur + 1, false);
    prog(cur).style.transform = `scaleX(${Math.min(1, acc / DUR).toFixed(4)})`;
    raf = requestAnimationFrame(frame);
  }
  // run or hold the loop, and keep the Pause / Play button in step with the state. The button's word and icon are switched in
  // place, never rebuilt: rebuilding the nodes under the pointer makes Chrome skip the pointerleave, and then it would never resume.
  function sync() {
    ss.classList.toggle('playing', auto);
    const w = auto ? 'Pause' : 'Play';
    if (word.textContent !== w) { word.textContent = w; iPause.toggleAttribute('hidden', !auto); iPlay.toggleAttribute('hidden', auto); }
    if (running()) { if (!raf) { t0 = 0; raf = requestAnimationFrame(frame); } }
    else if (raf) { cancelAnimationFrame(raf); raf = 0; t0 = 0; }
    film();
  }
  const stop = () => { if (auto) { auto = false; sync(); } };

  ss.addEventListener('click', e => {
    if (e.target.closest('.sl-play')) { auto = !auto; acc = 0; prog(cur).style.transform = 'scaleX(0)'; sync(); return; }
    stop();
    if (e.target.closest('.sl-prev')) show(cur - 1, true);
    else if (e.target.closest('.sl-next')) show(cur + 1, true);
    else { const d = e.target.closest('.sl-dot'); if (d) show(dots.indexOf(d), true); }
  });
  // hold while a mouse or pen is over it (a touch is a tap, and a tap stops it anyway) or focus is inside it, except on Pause / Play
  ss.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { hover = true; sync(); } });
  ss.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') { hover = false; sync(); } });
  const focusAt = el => { inside = !!el && ss.contains(el) && !el.closest('.sl-play'); sync(); };
  ss.addEventListener('focusin', e => focusAt(e.target));
  ss.addEventListener('focusout', e => focusAt(e.relatedTarget));
  new IntersectionObserver(([e]) => { seen = e.intersectionRatio >= .3; sync(); }, { threshold: [0, .3, .6, 1] }).observe(panel);
  document.addEventListener('visibilitychange', sync);
  // RIAND-02: the controls count as seen only when they are wholly on screen below the sticky header (its height is --headh,
  // kept by mb.js). The observer is rebuilt when the header's height changes, as it does at the 1000px breakpoint.
  const ctl = $('.sl-ctrl', ss);
  let ctrlIO = null, ctrlTop = -1, ctrlT = 0;
  function watchCtrl() {
    const hh = Math.round(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--headh')) || 0);
    if (hh === ctrlTop) return;
    ctrlTop = hh; if (ctrlIO) ctrlIO.disconnect();
    ctrlIO = new IntersectionObserver(([e]) => { ctrlSeen = e.isIntersecting && e.intersectionRatio >= .99; sync(); }, { rootMargin: `-${hh}px 0px 0px 0px`, threshold: [0, .5, .99, 1] });
    ctrlIO.observe(ctl);
  }
  watchCtrl();
  addEventListener('resize', () => { clearTimeout(ctrlT); ctrlT = setTimeout(watchCtrl, 200); });
  /* fix round 1 (ACCESS-16): at 1000px and under the controls sit on two rows, Pause, Previous and Next, then the three slide
     buttons. Next moves before the slide buttons in the page too, so Tab follows what is seen. Wider screens keep spec 5.1's
     one row and order: Pause, Previous, the three slide buttons, Next. */
  const dotsBox = $('.sl-dots', ss), nextB = $('.sl-next', ss);
  function ctrlOrder() {
    const had = document.activeElement === nextB;
    if (phone.matches) { if (nextB.nextElementSibling !== dotsBox) dotsBox.before(nextB); }
    else if (dotsBox.nextElementSibling !== nextB) dotsBox.after(nextB);
    if (had) nextB.focus();
  }
  phone.addEventListener('change', ctrlOrder); ctrlOrder();
  // swipe left or right on a touch screen changes the slide (and stops autoplay). A tap or an up-down scroll is not a swipe.
  let sx = null, sy = 0;
  panel.addEventListener('touchstart', e => { const t = e.touches[0]; sx = e.touches.length === 1 ? t.clientX : null; sy = t.clientY; }, { passive: true });
  panel.addEventListener('touchcancel', () => { sx = null; }, { passive: true });
  panel.addEventListener('touchend', e => {
    if (sx == null) return;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    stop(); show(cur + (dx < 0 ? 1 : -1), true);
  }, { passive: true });
  show(0, false); sync();

  /* ---------- slide 1: pick a plant (v30, unchanged) ---------- */
  // order matches the .h-bg layers in index.html. Frankincense Sacra leads, as in Option B.
  const HERO = [{ id: 'sacra', t: 'Frankincense', c: '#7A3F0E', th: 'mb-resin-900', k: 'One of seven frankincense' }, { id: 'lavfr', t: 'Lavender', c: '#4A2C82', th: 'mb-lavender-flower-macro-1000', k: 'One of six lavenders' },
    { id: 'sandal', t: 'Sandalwood', c: '#0D5C55', th: 'mb-iliahi-flowers-1000', k: 'Grown in Hawaii' }, { id: 'rose', t: 'Rose', c: '#8E1450', th: 'mb-rosa-damascena-celsiana-1000', k: 'Rose otto from Bulgaria' }];
  const hero = $('.hero2'), pick = $('.h-pick'), stage = $('.h-stage');
  pick.innerHTML = HERO.map((h, i) => `<button type="button" role="tab" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-i="${i}"><img src="media/${h.th}.webp" alt="">${h.t}</button>`).join('');
  const card1 = i => { const h = HERO[i], p = P[h.id];
    return `${bottle(p)}<div class="h-card"><p class="k">${h.k}</p><h3>${p.n}</h3><p class="latin"><em>${p.l}</em></p><p class="sm">Smells ${p.a.toLowerCase()}.</p>
      <div class="fl-row">${flower(p.v)}<span>${smellsLike(p)}</span></div><div class="go"><button class="btn" data-add="${p.id}"><span>Add ${first(p)[0]}</span> <span>${money(first(p)[1])}</span></button><a class="link" href="product.html">See the oil</a></div></div>`; };
  // fix round 1 (ACCESS-14): only the photo on show is in the accessibility tree; the hidden layers are aria-hidden
  function plant(i) {
    hero.style.setProperty('--pc', HERO[i].c);
    $$('.h-bg > *').forEach((m, k) => { const on = k === i; m.classList.toggle('on', on); if (on) m.removeAttribute('aria-hidden'); else m.setAttribute('aria-hidden', 'true'); });
    $$('button', pick).forEach(b => { const on = +b.dataset.i === i; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    stage.innerHTML = card1(i); film(); }
  pick.addEventListener('click', e => { const b = e.target.closest('button'); if (b) plant(+b.dataset.i); });
  // fix round 1 (ACCESS-12): the picker is a set of tabs, so it answers the arrow keys, Home and End (choosing a plant this way
  // stops the slideshow for good, as a click does)
  rove(pick, () => $$('button', pick), b => { stop(); plant(+b.dataset.i); });
  plant(0);
  /* v31: on phones the plant cards differ in height (longer names and smell lines wrap), which made the panel, and now the
     slideshow controls under it, jump when a plant was picked. The tallest of the four cards, measured in a hidden copy of the
     stage (so nothing is announced or animated on screen), sets the stage's height. Desktop keeps mb.css's fixed 500px. */
  let holdW = 0, holdT = 0;
  function holdStage() {
    holdW = innerWidth;
    if (!phone.matches) { stage.style.minHeight = ''; return; }
    const probe = stage.cloneNode(false);
    probe.removeAttribute('aria-live'); probe.setAttribute('aria-hidden', 'true'); probe.inert = true;
    probe.style.cssText = `position:absolute;left:0;top:0;width:${stage.getBoundingClientRect().width}px;min-height:0;visibility:hidden;pointer-events:none`;
    stage.after(probe);
    let tall = 0;
    HERO.forEach((h, i) => { probe.innerHTML = card1(i); tall = Math.max(tall, probe.getBoundingClientRect().height); });
    probe.remove();
    stage.style.minHeight = Math.ceil(tall) + 'px';
  }
  // only a change of width matters (a phone's address bar showing or hiding changes the height alone)
  addEventListener('resize', () => { if (innerWidth === holdW) return; clearTimeout(holdT); holdT = setTimeout(holdStage, 150); });
  holdStage(); document.fonts.ready.then(holdStage);

  /* ---------- 2. the shelf: Best sellers first (ask 2) ----------
     Best sellers is BEST in the live order (8 cards, two rows of four). The other tabs show their group, and a last tile fills a
     part-empty row with a pointer to the need finder (v30). ?g=best|lav|frank|wood and any a[data-g] link open the right tab. */
  const SH = { best: 'What our customers buy most. In the shop this list updates itself as orders come in.', lav: 'One plant, six places. Soil and weather change how each one smells.',
    frank: 'Seven species from four countries. Each is a different tree and smells different.', wood: 'Sandalwood grown in Hawaii, palo santo, pine resin and rose otto.' };
  const tabs = $$('#shelf .tabs [role=tab]'), grid = $('#grid');
  function shelf(g) {
    tabs.forEach(b => b.setAttribute('aria-selected', b.dataset.g === g)); grid.setAttribute('aria-labelledby', `tab-${g}`); $('#shelf .lede').textContent = SH[g];
    const list = g === 'best' ? BEST.map(id => P[id]).filter(Boolean) : Object.values(P).filter(p => p.g === g), gap = (4 - list.length % 4) % 4;
    grid.innerHTML = list.map(card).join('') + (gap ? `<article class="finder" style="--span:${gap}"><img src="media/${g === 'frank' ? 'need-meditate' : g === 'lav' ? 'mb-lavender-flower-macro-1000' : 'mb-iliahi-flowers-1000'}.webp" alt="" loading="lazy"><h3>Not sure which one is yours?</h3><p>Start from what you want it for. We will point you to three oils.</p><a class="btn onphoto sm" href="#need">Shop by need</a></article>` : ''); }
  tabs.forEach(b => b.addEventListener('click', () => shelf(b.dataset.g)));
  // tabs also answer the arrow keys, Home and End, as people who use a keyboard expect from tabs
  $('#shelf .tabs').addEventListener('keydown', e => {
    const k = tabs.indexOf(e.target), to = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (k < 0 || to == null) return;
    e.preventDefault(); const b = tabs[(to + tabs.length) % tabs.length]; b.focus(); shelf(b.dataset.g);
  });
  const g0 = new URLSearchParams(location.search).get('g');
  shelf(SH[g0] ? g0 : 'best');
  document.addEventListener('click', e => { const a = e.target.closest('a[data-g]'); if (!a || !SH[a.dataset.g]) return; e.preventDefault(); shelf(a.dataset.g); $('#shelf').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });

  /* ---------- 3. shop by need, with "More": their 24 need collections (ask 6; built in mb.js) ---------- */
  needView(NEED, $('#need'), { more: LIVE.needs, jump: true });   // jump: fix round 1 (RIAND-04), the phone link to the oils

  /* ---------- 4. find by scent (ask 3) ----------
     Six rows, one per family (dot, name, help line, None / Some / A lot). The flower is a live picture of the same choices and
     tapping a petal still cycles None, Some, A lot. Matching: None 0, Some 1.5, A lot 3, compared with each oil's six 0-3 scores
     (p.sc, from mb.js) by cosine similarity over every product; the top three show. One polite live region reads the result once
     the visitor pauses, so quick presses are not each read out. */
  const LVL = [0, 1.5, 3], WORD = ['None', 'Some', 'A lot'], LV = [.3, .68, 1];   // match level, button word, petal size
  const lv = FAM.map(f => f === 'Floral' ? 2 : f === 'Sweet' ? 1 : 0);           // start: floral a lot, sweet some
  const rows = $('.sf-rows'), pf = $('#pflower'), sfLive = $('.sf-live'), sfTop = $('.sf-top');
  rows.innerHTML = FAM.map((f, i) => `<li class="sf-row" style="--fc:${FC[f]}"><span class="sf-dot" aria-hidden="true"></span><p class="sf-name">${f}</p><p class="sf-help" id="sf-help-${i}">${FTXT[f]}</p>
    <div class="sf-seg" role="group" aria-label="${f}" aria-describedby="sf-help-${i}" data-i="${i}">${WORD.map((w, l) => `<button type="button" data-l="${l}" aria-pressed="false">${w}</button>`).join('')}</div></li>`).join('');
  // the flower: a picture of the rows for sighted visitors (the rows are the control for keyboards and screen readers)
  pf.innerHTML = FAM.map((f, i) => `<g class="pp" data-i="${i}" transform="rotate(${i * 60})"><path class="ghost" d="${PET}" transform="scale(1.3)"/><path class="pet" d="${PET}" fill="${FC[f]}"/></g>`).join('')
    + HEART.replace('<path', '<path transform="scale(1.4)"') + FAM.map((f, i) => `<text ${famXY(i, 158)}>${f}</text>`).join('');
  let sayT = 0;
  function scent(say) {
    $$('.sf-seg', rows).forEach((g, i) => $$('button', g).forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === lv[i])));
    $$('.pp', pf).forEach((g, i) => { $('.pet', g).style.transform = `scale(${LV[lv[i]] * 1.3})`; });
    $$('text', pf).forEach((x, i) => x.classList.toggle('off', !lv[i]));
    const u = lv.map(l => LVL[l]), un = Math.hypot(...u);
    const top = !un ? [] : Object.values(P).map(p => { const pn = Math.hypot(...p.sc); return [pn ? u.reduce((a, x, i) => a + x * p.sc[i], 0) / (un * pn) : 0, p]; })
      .sort((a, b) => b[0] - a[0]).slice(0, 3);
    const pct = s => Math.round(s * 100);
    // fix round 1 (RIAND-04): on phones the matches sit below the flower, out of sight while the visitor works down the rows, so
    // one line under the rows says the closest oil as it changes, with a button down to all three (home.css shows it on phones)
    sfTop.innerHTML = top.length ? `Closest: <b>${top[0][1].n}</b>, ${pct(top[0][0])}%&nbsp;match` : 'Choose at least one scent to see your matches.';
    $('#matches').innerHTML = top.length ? top.map(([s, p]) => `<li>${photo(p, '')}<div><span class="pct">${pct(s)}% match</span><b>${p.n}</b><span class="m">${p.o}. Smells ${p.a.toLowerCase()}.</span></div><button type="button" class="btn sm" data-add="${p.id}"><span>Add</span><span class="vh"> ${p.n}, ${first(p)[0]},</span> <span>${money(first(p)[1])}</span></button></li>`).join('')
      : '<li class="none">Choose at least one scent to see your matches.</li>';
    if (say) { clearTimeout(sayT); sayT = setTimeout(() => { sfLive.textContent = top.length ? `Your three closest oils: ${top.map(([s, p]) => `${p.n}, ${pct(s)}% match`).join('. ')}.` : 'Choose at least one scent to see your matches.'; }, 700); }
  }
  // RIAND-04: the result block's height, for its sticky offset in home.css (it sticks by its bottom when taller than the room)
  const sfOut = $('.sf-out'), sfH = () => sfOut.style.setProperty('--sfh', sfOut.offsetHeight + 'px');
  new ResizeObserver(sfH).observe(sfOut);
  rows.addEventListener('click', e => { const b = e.target.closest('.sf-seg button'); if (!b) return; lv[+b.parentElement.dataset.i] = +b.dataset.l; scent(true); });
  pf.addEventListener('click', e => { const g = e.target.closest('.pp'); if (!g) return; const i = +g.dataset.i; lv[i] = (lv[i] + 1) % 3; scent(true); });
  $('.sf-clear').addEventListener('click', () => { lv.fill(0); scent(true); });
  scent(false);

  /* ---------- 5. seven frankincense, one at a time (v30; the cut-out bottle stays here: a curated spot) ---------- */
  const FR = Object.values(P).filter(p => p.g === 'frank'), fl = $('.fx-list');
  fl.innerHTML = FR.map((p, i) => `<li role="presentation"><button type="button" role="tab" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-id="${p.id}"><b>${p.short}</b><span>${p.o}</span><span>from&nbsp;${money(p.s[0][1])}</span></button></li>`).join('');
  // a size label never breaks between its number and unit ("60 ml"); fix round 1 (VISUAL-12)
  const nb = t => t.replace(/ /g, '\u00a0');
  function frank(id) { const p = P[id]; $$('button', fl).forEach(b => { const on = b.dataset.id === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    $('.fx-view').innerHTML = `<div class="pic"><img src="media/mb-resin-900.webp" alt="">${bottle(p)}</div><div class="txt"><p class="k">Grown in ${p.o}</p><h3>Frankincense ${p.short}</h3><p class="latin"><em>${p.l}</em></p>
      <p class="sm">Smells ${p.a.toLowerCase()}.</p><div class="fl-row">${flower(p.v)}<span>${smellsLike(p)}</span></div>${p.needs.length ? `<p class="use"><b>People use it for</b> ${p.needs.join(', ').toLowerCase()}</p>` : ''}<p class="szs">Sizes: ${p.s.map(s => s[2] ? nb(s[0]) : `<s>${nb(s[0])}</s><span class="vh"> (sold out)</span>`).join(', ')}</p>
      <div class="go"><button class="btn" data-add="${p.id}"><span>Add ${first(p)[0]}</span> <span>${money(first(p)[1])}</span></button><a class="link" href="product.html">See the oil</a></div></div>`; }
  fl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) frank(b.dataset.id); });
  rove(fl, () => $$('button', fl), b => frank(b.dataset.id));   // fix round 1 (ACCESS-12): tabs answer the arrow keys
  frank('sacra');

  /* ---------- reviews, copied from the live store (v30) ---------- */
  const R = [['Makes me happy ordering from Miracle Botanicals! They are hard-working, honest business. 100% of the time, they deliver high quality oils.', 'Kristi J', 'Miracle Botanicals customer'],
    ['I love Sandalwood. Tried different types and multiple suppliers over the years and this blend is at the top! Will be the one I always buy from now on.', 'Dena T', 'Sandalwood Blend'],
    ['I have been purchasing this brand for several years. They are definitely my go to!', 'Katherine Domjanich', 'Peppermint Essential Oil']];
  $('.rev-grid').innerHTML = R.map(([t, n, p]) => `<blockquote class="rev"><span class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span><p>${t}</p><footer><b>${n}</b>${p}</footer></blockquote>`).join('');
})();
