/* Custom blend page script (custom-blend.html only). Loaded after mb.js, which provides the shared globals ($, $$, P, FAM,
   COUNT, LIVE, photo, flower, smellsLike, first, money, flash, Cart and the rest listed at the top of mb.js).
   Two parts:
     1. the product-style first view: Agreed amount, which recipe (agreed by email, or planned here), quantity, Add to cart.
        The cart line's note says which: "Recipe agreed by email" (plus the name or email given), or the planner's recipe.
     2. the blend maker, moved from the v30 home page (v30 mb.js lines 228-236): three rows, a result card with the flower,
        the drops, "Email this recipe to us" (a mailto with the recipe filled in) and "Or buy the three oils".
   Everything sits inside this IIFE, so no name here can clash with mb.js or another page script.
   In Shopify: Add to cart posts the variant for the chosen amount with the recipe as a line-item property. */
(() => {
  /* ---------- data ---------- */
  // the live listing's 21 variants, each titled and priced at its dollar amount (custom-blend.json, read 19 Dec 2026)
  const AMOUNTS = [35, 45, 55, 60, 70, 75, 80, 85, 95, 100, 120, 130, 140, 150, 160, 200, 220, 230, 250, 275, 460];
  // the cart's product object for this listing; the cart line reads "<amount> blend, Made to order" with the photo customblend
  const CB = { id: 'customblend', n: 'Essential Oil Custom Blend', o: 'Made to order' };
  /* The three rows. Which oil is a base, middle or top note is OUR draft from common practice; the store's own listings give
     Base for Sacra, Middle for Cocoa and Top for Hinoki. Tony must confirm the rest. drops: v30's proportions, 1, 3 and 2. */
  const BL = [
    { n: 'Base', d: 'the scent that stays longest', drops: 1, ids: ['sandal', 'sacra', 'carterii', 'papyrifera'] },
    { n: 'Middle', d: 'the heart of the blend', drops: 3, ids: ['lavfr', 'rose', 'lavks', 'cocoa'] },
    { n: 'Top', d: 'what you notice first', drops: 2, ids: ['pine', 'palo', 'lavnz', 'hinoki'] }];
  const pick = BL.map(() => 0);                        // the chosen option in each row (first one to start)

  const chosen = () => BL.map((r, i) => P[r.ids[pick[i]]]);
  const drops = n => `${n} ${n > 1 ? 'drops' : 'drop'}`;
  // the recipe, one line per note: the cart note, the box in the first view and the email all use this exact text
  const recipe = () => chosen().map((p, i) => `${BL[i].n}: ${p.n}, ${drops(BL[i].drops)}.`).join('\n');
  // the blend's six family values: each oil's petals (p.v) weighted by its drops, then scaled so the strongest is 1 (as v30)
  const mixV = () => { const ps = chosen(), mix = FAM.map((f, k) => ps.reduce((a, p, i) => a + p.v[k] * BL[i].drops, 0)), mx = Math.max(...mix);
    return mix.map(x => mx ? x / mx : 0); };
  // mailto: subject and body URL-encoded, line breaks as CRLF (RFC 6068). The two blank lines are for the visitor to fill in.
  const mailto = () => {
    const body = ['Hello,', '', 'I would like a custom blend with this recipe:', '', ...recipe().split('\n'), '', 'Bottle size I would like:', '', 'Anything else:', ''].join('\r\n');
    return `mailto:${LIVE.email}?subject=${encodeURIComponent('Custom blend request')}&body=${encodeURIComponent(body)}`;
  };

  /* ---------- 1. first view: agreed amount, which recipe, quantity, add to cart ----------
     v31 fix round 1 (RIAND-01): the cart line no longer carries the planner's recipe unless the visitor chose it. Most people
     who pay here agreed their recipe with the shop by email first (their own listing says so), so "I agreed my blend with you
     by email" is chosen on load, with an optional "Name or email you wrote from" so staff can match the payment to the email.
     Using the planner chooses "Use the recipe I planned on this page" for the visitor; only then does the recipe box show here
     and the recipe go with the order. The planner has no memory, so a reload starts again from "by email". */
  const sel = $('#cb-amt'), add = $('#cb-add'), qn = $('#cb-q');
  const which = $$('.cb-which input[type=radio]'), from = $('#cb-from'), fromBox = $('.cb-from'), goes = $('.cb-goes'), goesLine = $('#bl-goes');
  const GOES = { plan: 'When you <a href="#amount">add your agreed amount to the cart</a>, this recipe goes with it.',
    email: 'To send this recipe, choose it when you <a href="#amount">add your agreed amount</a>.' };
  let qty = 1;
  sel.innerHTML = AMOUNTS.map(a => `<option value="${a}">${money(a)}</option>`).join('');
  $('.cb-price').textContent = `From ${money(Math.min(...AMOUNTS))}`;
  const price = () => { qn.textContent = qty; $('[data-price]', add).textContent = money(+sel.value * qty); };
  sel.addEventListener('change', price);
  $$('.cb-buy .qty button').forEach((b, i) => b.addEventListener('click', () => { qty = Math.min(99, Math.max(1, qty + (i ? 1 : -1))); price(); }));
  const usePlan = () => which[1].checked;
  // the note that goes with the cart line: the planner's recipe, or "Recipe agreed by email" plus the name or email, if given
  const note = () => { if (usePlan()) return recipe(); const w = from.value.replace(/\s+/g, ' ').trim();
    return ['Recipe agreed by email', w && `Name or email you wrote from: ${w}`].filter(Boolean).join('\n'); };
  // show what goes with the order: the recipe box for the planned recipe, the name field for an emailed one. The line under the
  // email button swaps between two texts of the same length, so the result card keeps its height (blend.css, .bl-out).
  function mode() {
    const plan = usePlan();
    goes.hidden = !plan; fromBox.hidden = plan;
    goesLine.innerHTML = plan ? GOES.plan : GOES.email;
  }
  which.forEach(r => r.addEventListener('change', () => { mode(); fit(); }));
  add.addEventListener('click', () => { const a = +sel.value; Cart.add(CB, [`$${a} blend`, a, 1], qty, note()); flash(add); });
  price(); mode();

  /* ---------- 2. the blend maker ---------- */
  const rows = $('#bl-rows'), out = $('.bl-out'), fl = $('.bl-fl', out), say = $('#bl-say'), buy3 = $('#bl-buy3');
  let sayT = 0;
  $('#bl-n').textContent = COUNT.singles;
  // one group of buttons per note. photo() alt is empty because the oil's name is written in the same button.
  rows.innerHTML = BL.map((r, i) => `<div class="bl-row"><h3>${r.n} note <span>${r.d}</span></h3>
    <div class="bl-opts" role="group" aria-label="${r.n} note">${r.ids.map((id, k) => `<button type="button" aria-pressed="${k === pick[i]}" data-r="${i}" data-k="${k}">${photo(P[id], '')}<span>${P[id].n}</span></button>`).join('')}</div></div>`).join('');

  // the result card is redrawn in place (never rebuilt), so a button with keyboard focus keeps it
  function draw(changed) {
    const ps = chosen(), v = mixV(), smell = smellsLike(v);
    $$('button', rows).forEach(b => b.setAttribute('aria-pressed', pick[+b.dataset.r] === +b.dataset.k));
    if (!fl.firstElementChild) fl.innerHTML = flower(v);
    else $$('g path', fl).forEach((pt, k) => { pt.style.transform = `scale(${(.3 + .7 * v[k]).toFixed(2)})`; });   // the petals grow and shrink
    $('#bl-smell').textContent = smell;
    // one line per note: role, oil, drops (the spaces keep the words apart for screen readers)
    $('#bl-list').innerHTML = ps.map((p, i) => `<li><span class="r">${BL[i].n}</span> <span class="nm">${p.n}</span> <b>${drops(BL[i].drops)}</b></li>`).join('');
    $('#bl-mail').href = mailto();
    buy3.dataset.add = ps.map(p => p.id).join(',');   // mb.js adds the smallest size in stock of each
    $('.p', buy3).textContent = money(ps.reduce((a, p) => a + first(p)[1], 0));
    $('#cb-recipe').textContent = recipe();
    // say what changed, once, only when the visitor changed it
    if (changed !== undefined) { say.textContent = ''; clearTimeout(sayT); sayT = setTimeout(() => { say.textContent = `${ps[changed].n} is now your ${BL[changed].n.toLowerCase()} note. ${smell}`; }, 50); }
    fit();
  }
  rows.addEventListener('click', e => {
    const b = e.target.closest('button[data-r]'); if (!b) return;
    // any use of the planner, even pressing the option already chosen, means the visitor is planning here: the order now uses
    // this recipe (they can still switch back to "by email" above Add to cart)
    if (!usePlan()) { which[1].checked = true; mode(); fit(); }
    const r = +b.dataset.r, k = +b.dataset.k; if (pick[r] === k) return;
    pick[r] = k; draw(r);
  });

  // the result card stays in view while the rows scroll (desktop), unless it is taller than the space under the header
  function fit() {
    const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--headh')) || 0;
    out.classList.toggle('tall', out.offsetHeight > innerHeight - hh - 48);
  }
  addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  draw();
})();
