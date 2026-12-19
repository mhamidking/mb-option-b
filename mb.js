/* Miracle Botanicals, v31 prototype. Shared script for every page: index.html, product.html, custom-blend.html.
   Load order on each page: mb.css then the page's CSS; mb.js then the page's script (home.js, pdp.js, blend.js).
   Page scripts wrap all their code in an IIFE, so the only top-level names are the shared ones declared here:
     helpers  $, $$, still, money, esc, first, perMl, flash, lockOut, rove
     data     ML, FAM, FTXT, WORDS, HEDGE, scoreScent, P, BEST, COUNT, LIVE, NEED, needLabel, BIG, LOGO
     pieces   photo, bottle, onwall, FC, FW, PET, HEART, petals, flower, famXY, flowerL, famOrder, smellsLike, card, needView
     cart     Cart (add, open, close, total, count, draw)
   The header, menus, footer and cart drawer are drawn and wired by the private block at the end of this file. Nothing here
   looks for a page-specific element, so the file runs cleanly on any page (home, product, blend or a blank one).
   Data: names, origins, aroma lines, sizes and prices are the store's own (read 4 Dec 2026; best sellers and menu 19 Dec 2026). */
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// US money with a thousands comma ($1,380.00), easier to read than $1380.00 (RT2-03); under $1,000 nothing changes
const money = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// text from data or from the visitor (cart notes) is escaped before it goes into HTML
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// millilitres in each size the store sells (2 oz and 8 oz are hydrosol sizes)
const ML = { '2.5 ml': 2.5, '5 ml': 5, '10 ml': 10, '30 ml': 30, '60 ml': 60, '2 oz': 59, '4 oz': 118, '8 oz': 237 };

/* ---------- scent: six families, each scored 0 to 3 ---------- */
const FAM = ['Resin', 'Woody', 'Spice', 'Sweet', 'Floral', 'Fresh'];
// one help line per family (scent-words.json, family_help)
const FTXT = { Resin: 'Warm, deep and a little sweet. The scent of incense. Frankincense, myrrh, copal.',
  Woody: 'Dry, grounded and calm. Bark, heartwood and earth. Sandalwood, cedar, vetiver.',
  Spice: 'Hot, sharp and lively. Clove, cinnamon, black pepper, ginger.',
  Sweet: 'Soft, round and comforting. Vanilla, cocoa, benzoin, sweet orange.',
  Floral: 'Petals and gardens, from light and powdery to rich. Rose, lavender, jasmine, ylang ylang.',
  Fresh: 'Clean, green and bright. Citrus, mint, eucalyptus, pine needles, herbs.' };
/* The shared scoring rule, copied from _build/v31/scent-words.json (words and algorithm). The staff spreadsheet uses the same
   words and steps, so the prototype and the spreadsheet give identical 0-3 scores. Change both together, never one. */
const WORDS = {
  floral: { Floral: 1.3 }, gentle: { Floral: .4 }, fresh: { Fresh: 1 }, crisp: { Fresh: .8 }, light: { Fresh: .6 },
  minty: { Fresh: .7 }, herbaceous: { Fresh: .6, Woody: .2 }, woody: { Woody: 1.2 }, woodsy: { Woody: 1.3 }, earthy: { Woody: .8 },
  musty: { Woody: .5 }, rich: { Woody: .4, Sweet: .3 }, resinous: { Resin: 1.4 }, 'incense-like': { Resin: 1.3 }, deep: { Resin: .7 },
  warm: { Resin: .4, Spice: .4 }, spicy: { Spice: 1 }, intense: { Spice: .5 }, sweet: { Sweet: .7 }, fruity: { Sweet: .4 },
  citrus: { Fresh: 1.1 }, citrusy: { Fresh: 1.1 }, citrusey: { Fresh: 1.1 }, lemony: { Fresh: 1 }, lemon: { Fresh: 1 },
  'lemon-like': { Fresh: 1 }, orange: { Fresh: .8, Sweet: .3 }, zesty: { Fresh: .9 }, tangy: { Fresh: .6 }, tart: { Fresh: .6 },
  sour: { Fresh: .5 }, clean: { Fresh: .7 }, green: { Fresh: .9 }, grassy: { Fresh: .8 }, herbal: { Fresh: .7, Woody: .2 },
  camphorous: { Fresh: .9 }, camphoraceous: { Fresh: .9 }, camphor: { Fresh: .9 }, medicinal: { Fresh: .6, Spice: .2 }, mint: { Fresh: .9 },
  cooling: { Fresh: .7 }, cool: { Fresh: .6 }, bright: { Fresh: .6 }, uplifting: { Fresh: .5 }, sharp: { Spice: .6, Fresh: .3 },
  hot: { Spice: .9 }, peppery: { Spice: 1.1 }, pungent: { Spice: .8 }, piney: { Woody: .7, Fresh: .6 }, 'pine-like': { Woody: .7, Fresh: .6 },
  coniferous: { Woody: .7, Fresh: .6 }, evergreen: { Woody: .7, Fresh: .6 }, forest: { Woody: .7, Fresh: .4 }, balsamic: { Resin: 1, Sweet: .3 }, smoky: { Resin: .6, Woody: .6 },
  smokey: { Resin: .6, Woody: .6 }, musky: { Woody: .6, Resin: .3 }, leathery: { Woody: .7 }, dry: { Woody: .6 }, mossy: { Woody: .7, Fresh: .2 },
  'valerian-like': { Woody: .5 }, tobacco: { Woody: .5, Sweet: .3 }, amber: { Resin: .8, Sweet: .4 }, honey: { Sweet: 1, Floral: .2 }, honeyed: { Sweet: 1, Floral: .2 },
  'honey-like': { Sweet: 1, Floral: .2 }, vanilla: { Sweet: 1.1 }, 'vanilla-like': { Sweet: 1.1 }, chocolaty: { Sweet: 1 }, chocolatey: { Sweet: 1 },
  chocolate: { Sweet: 1 }, caramel: { Sweet: 1 }, sugary: { Sweet: .9 }, creamy: { Sweet: .6 }, buttery: { Sweet: .5 },
  nutty: { Sweet: .4, Woody: .3 }, berry: { Sweet: .6 }, 'hay-like': { Sweet: .4, Woody: .4 }, hay: { Sweet: .4, Woody: .4 }, apple: { Sweet: .5, Fresh: .4 },
  powdery: { Floral: .6, Sweet: .3 }, rosy: { Floral: 1.1 }, 'rose-like': { Floral: 1.1 }, 'jasmine-like': { Floral: 1 }, heady: { Floral: .8 },
  exotic: { Floral: .5, Spice: .3 }, romantic: { Floral: .6 }, delicate: { Floral: .5 }, soft: { Floral: .3, Sweet: .3 }, mellow: { Sweet: .3, Woody: .3 },
  licorice: { Spice: .7, Sweet: .5 }, anise: { Spice: .7, Sweet: .5 }, aniseed: { Spice: .7, Sweet: .5 }, 'clove-like': { Spice: 1 }, cinnamon: { Spice: 1 },
  gingery: { Spice: 1 }
};
// a mapped word right after one of these (within two words) counts half: "slightly minty", "hint of mint"
const HEDGE = ['slightly', 'mildly', 'faintly', 'subtly', 'subtle', 'hint'];
/* scoreScent('Sweet, light, warm, resinous') -> { sc: [3, 0, 1, 2, 0, 1], raw: [1, 0, .25, .58, 0, .44], none: false }
   The algorithm steps of scent-words.json, in order: lower-case and split on anything not a letter or hyphen; halve a word after
   a hedge; weight the i-th mapped word by max(0.4, 1 - 0.12 i); add up per family; divide by the largest; score = floor(x*3 + .5). */
function scoreScent(aroma) {
  const t = String(aroma || '').toLowerCase().split(/[^a-z-]+/).filter(Boolean), tot = FAM.map(() => 0);
  let i = 0;                                            // counts mapped words only
  t.forEach((w, j) => {
    const m = Object.prototype.hasOwnProperty.call(WORDS, w) && WORDS[w]; if (!m) return;
    const h = HEDGE.includes(t[j - 1]) || HEDGE.includes(t[j - 2]) ? .5 : 1, k = Math.max(.4, 1 - .12 * i++);
    for (const f in m) tot[FAM.indexOf(f)] += m[f] * h * k;
  });
  const max = Math.max(...tot), raw = tot.map(x => max ? x / max : 0);
  return { raw, sc: raw.map(x => Math.floor(x * 3 + .5)), none: !max };
}

/* ---------- products ----------
   n name, l Latin name, o origin, g shelf group, a the store's aroma line, s sizes [label, price, in stock (1/0)].
   Optional sc: six 0-3 scores (FAM order) set by staff. When present it wins over the draft from the aroma line. */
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
  rose: { n: 'Rose Otto', l: 'Rosa damascena', o: 'Bulgaria', g: 'wood', a: 'Fresh, floral, deep, sweet, and mildly spicy', s: [['2.5 ml', 89.97, 1], ['5 ml', 154.97, 1], ['10 ml', 284.97, 1]] },
  // three best sellers added 19 Dec 2026 (best-sellers.json). Group 'best' keeps them out of the other shelf tabs.
  cocoa: { n: 'Cocoa Absolute', l: 'Theobroma cacao', o: 'France', g: 'best', a: 'Chocolaty, sweet, warm, exotic', s: [['5 ml', 19.97, 1], ['10 ml', 29.97, 1], ['30 ml', 71.97, 1], ['60 ml', 136.97, 1], ['4 oz', 258.97, 1]] },
  hinoki: { n: 'Hinoki', l: 'Chamaecyparis obtusa', o: 'Japan', g: 'best', a: 'Woody, spicy, lemony', s: [['5 ml', 14.97, 1], ['10 ml', 24.97, 1], ['30 ml', 54.97, 1], ['60 ml', 104.97, 1], ['4 oz', 198.97, 1]] },
  sandalhy: { n: 'Hawaiian Sandalwood Hydrosol', l: 'Santalum paniculatum', o: 'Hawaii', g: 'best', a: 'Warm, sweet, rich, woodsy, caramel', s: [['2 oz', 18.97, 1], ['4 oz', 32.97, 1], ['8 oz', 46.97, 1]] }
};
// the live best-seller order on 19 Dec 2026. In Shopify the Best sellers tab reads best-selling-collection, which sorts itself.
const BEST = ['sacra', 'lavbg', 'palo', 'rose', 'cocoa', 'sandal', 'hinoki', 'sandalhy'];
// families from strongest to weakest: by score, ties broken by the unrounded value, then by FAM order
const famOrder = p => FAM.map((f, i) => i).sort((a, b) => p.sc[b] - p.sc[a] || p.raw[b] - p.raw[a]);
// every product gets sc (six 0-3 scores), raw (the unrounded values), v (sc / 3, petal lengths for the flower) and top
for (const [id, p] of Object.entries(P)) {
  const d = scoreScent(p.a);
  p.id = id; p.raw = d.raw;
  if (!Array.isArray(p.sc)) p.sc = d.sc;              // a staff score always wins over the draft
  if (!p.sc.some(Boolean)) p.needsScoring = true;     // no scent words found: the spreadsheet flags this row "Needs scoring"
  p.v = p.sc.map(x => x / 3);
  p.top = p.needsScoring ? null : FAM[famOrder(p)[0]];
  p.short = p.n.replace('Frankincense ', '');
}
// Riand's counts, 19 Dec 2026. 389 is every botanical product, never "389 oils".
const COUNT = { all: 389, singles: 181, blends: 75, carriers: 19, sets: 34 };

/* ---------- live store links ----------
   Every live URL the pages need, from _build/v31/live-menu.json (read 19 Dec 2026), pasted in (file:// cannot fetch JSON).
   Lists are [label, url] pairs. Labels are the store's own, in sentence case; the spec renames "NEW" to "New arrivals" and
   "Collections" to "All collections". A third item in a Shop link is Riand's count, shown beside it in the Shop menu.
   LIVE.needs keeps the store's own collection names; needLabel() shortens them for display. */
const LIVE = {
  bestSellers: 'https://miraclebotanicals.com/collections/best-selling-collection',
  all: 'https://miraclebotanicals.com/collections/all',
  singles: 'https://miraclebotanicals.com/collections/single-essential-oils-miracle-botanicals',
  blends: 'https://miraclebotanicals.com/collections/all-essential-oil-blends-miracle-botanicals',
  carriers: 'https://miraclebotanicals.com/collections/carrier-oils-miracle-botanicals',
  sets: 'https://miraclebotanicals.com/collections/essential-oil-sets-miracle-botanicals',
  giftCard: 'https://miraclebotanicals.com/products/miracle-botanicals-gift-card',
  giftGuide: 'https://miraclebotanicals.com/pages/holiday-gift-guide-2026',
  shipping: 'https://miraclebotanicals.com/pages/shipping-and-return-policy',
  points: 'https://miraclebotanicals.com/pages/our-points-program',   // the header's URL; the footer's old one redirects here
  account: 'https://miraclebotanicals.com/account',
  orderStatus: 'https://miraclebotanicals.com/account/login',
  search: 'https://miraclebotanicals.com/search',                      // GET, field name q (the store's real search)
  blog: 'https://miraclebotanicals.com/blogs/essential-oils',
  videos: 'https://miraclebotanicals.com/pages/videos',
  about: 'https://miraclebotanicals.com/pages/about-us',
  faq: 'https://miraclebotanicals.com/pages/frequesntly-asked-questions',  // the store's own spelling of this handle
  reviews: 'https://miraclebotanicals.com/pages/miracle-botanicals-reviews',
  contact: 'https://miraclebotanicals.com/pages/contact-us',
  refund: 'https://miraclebotanicals.com/policies/refund-policy',
  privacy: 'https://miraclebotanicals.com/pages/privacy-policy',
  terms: 'https://miraclebotanicals.com/policies/terms-of-service',
  youtube: 'https://www.youtube.com/c/Miraclebotanicalsessentialoil/videos',
  email: 'orders@miraclebotanicals.com'
};
Object.assign(LIVE, {
  // Lead decision, 19 Dec: no counts beside these links. The live collections hold different totals (single oils 201, blends 95,
  // carriers 18, sets 35 on 19 Dec) from Riand's catalog numbers, so a count here would disagree with the page it opens.
  // Riand's numbers appear as prose instead (slide 1, the About us numbers and the line under them, the footer).
  shop: [
    { t: 'Essential oils', links: [['All single essential oils', LIVE.singles],
      ['Certified organic essential oils', 'https://miraclebotanicals.com/collections/organic-essential-oils'],
      ['Essential oils for beginners', 'https://miraclebotanicals.com/collections/essentail-oils-for-beginners'],
      ['Made in Hawaii', 'https://miraclebotanicals.com/collections/made-in-hawaii-essential-oils-miracle-botanicals'],
      ['New arrivals', 'https://miraclebotanicals.com/collections/new-collection']] },
    { t: 'Blends and sets', links: [['Essential oil blends', LIVE.blends], ['All essential oil sets', LIVE.sets],
      ['Organic essential oil sets', 'https://miraclebotanicals.com/collections/organic-sets'], ['Holiday gift guide', LIVE.giftGuide]] },
    { t: 'Carrier oils and hydrosols', links: [['All carrier oils', LIVE.carriers],
      ['Organic carrier oils', 'https://miraclebotanicals.com/collections/organic-carrier-oils-miracle-botanicals'],
      ['All hydrosols', 'https://miraclebotanicals.com/collections/essential-oil-hydrosols-miracle-botanicals'],
      ['Organic hydrosols', 'https://miraclebotanicals.com/collections/organic-hydrosols']] },
    { t: 'More from us', links: [['Sticks and resins', 'https://miraclebotanicals.com/collections/smudge-sticks-resins-miracle-botanicals'],
      ['Serums', 'https://miraclebotanicals.com/collections/serums'], ['Tinctures', 'https://miraclebotanicals.com/collections/tinctures'],
      ['Accessories', 'https://miraclebotanicals.com/collections/essential-oil-accessories-miracle-botanicals'],
      ['Gift certificates', LIVE.giftCard], ['All collections', 'https://miraclebotanicals.com/collections']] }
  ],
  // the store's own order (Lemon before Lavender is theirs)
  popular: [['Clary sage', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Clary+Sage+Essential+Oil'],
    ['Eucalyptus', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Eucalyptus+essential+oil'],
    ['Frankincense', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Frankincense+essential+oil'],
    ['Lemon', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Lemon+essential+oil'],
    ['Lavender', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Lavender+Essential+Oil'],
    ['Peppermint', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Peppermint+Essential+Oil'],
    ['Pine resin', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Pine+Resin+Essential+Oil'],
    ['Roman chamomile', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Roman+Chamomile+Essential+Oil'],
    ['Rosemary', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Rosemary+Essential+Oil'],
    ['Tea tree', 'https://miraclebotanicals.com/pages/rapid-search-results?q=tea+tree+essential+oil'],
    ['Ylang ylang', 'https://miraclebotanicals.com/pages/rapid-search-results?q=Ylang+Ylang+Essential+Oil']],
  // the 24 live "Essential oils for" collections, store names verbatim
  needs: [['Essential Oils for Addiction', 'https://miraclebotanicals.com/collections/essential-oils-for-addiction'],
    ['Essential Oils for Anxiety', 'https://miraclebotanicals.com/collections/essential-oils-for-anxiety'],
    ['Essential Oils for Babies and Children', 'https://miraclebotanicals.com/collections/essential-oils-for-babies-and-children'],
    ['Essential Oils for Burns', 'https://miraclebotanicals.com/collections/essential-oils-for-burns'],
    ['Essential Oils for Cats', 'https://miraclebotanicals.com/collections/essential-oils-for-cats'],
    ['Essential Oils for Congestion', 'https://miraclebotanicals.com/collections/essential-oils-for-congestion'],
    ['Essential Oils for Deodorant', 'https://miraclebotanicals.com/collections/essential-oils-for-deodorant'],
    ['Essential Oils for Digestive Health', 'https://miraclebotanicals.com/collections/essential-oils-for-digestion'],
    ['Essential Oils for Dry Skin', 'https://miraclebotanicals.com/collections/essential-oils-for-dry-skin'],
    ['Essential Oils for Erectile Dysfunction', 'https://miraclebotanicals.com/collections/erectile-dysfunction'],
    ['Essential Oils for Focus and Concentration', 'https://miraclebotanicals.com/collections/essential-oils-for-focus-and-concentration'],
    ['Essential Oils for Hair Growth', 'https://miraclebotanicals.com/collections/essential-oils-for-hair-growth'],
    ['Essential Oils for Headache Relief', 'https://miraclebotanicals.com/collections/essential-oils-for-headache'],
    ['Essential Oils for Hormone Balance', 'https://miraclebotanicals.com/collections/essential-oils-for-hormonal-balance'],
    ['Essential Oils for Inflammation', 'https://miraclebotanicals.com/collections/essential-oils-for-inflammation'],
    ['Essential Oils for Lymphatic Drainage', 'https://miraclebotanicals.com/collections/essential-oils-for-lymph'],
    ['Essential Oils for Nausea', 'https://miraclebotanicals.com/collections/essential-oils-for-nausea'],
    ['Essential Oils for Pain Relief', 'https://miraclebotanicals.com/collections/pain-relief'],
    ['Essential Oils for Pregnancy', 'https://miraclebotanicals.com/collections/essential-oils-for-pregnancy'],
    ['Essential Oils For Skincare', 'https://miraclebotanicals.com/collections/essential-oils-for-skincare'],
    ['Essential Oils for Sleep', 'https://miraclebotanicals.com/collections/essential-oils-for-sleep'],
    ['Essential Oils for Sore Throat', 'https://miraclebotanicals.com/collections/essential-oils-for-sore-throat'],
    ['Essential Oils for Weight Loss', 'https://miraclebotanicals.com/collections/essential-oils-for-weight-loss'],
    ['Essential Oils While Breastfeeding', 'https://miraclebotanicals.com/collections/essential-oils-while-breastfeeding']],
  learn: [['Blog', LIVE.blog], ['Videos', LIVE.videos], ['About us', LIVE.about], ['Questions and answers', LIVE.faq], ['Reviews', LIVE.reviews], ['Contact us', LIVE.contact]],
  help: [['Order status', LIVE.orderStatus], ['Shipping and return policy', LIVE.shipping], ['Refund policy', LIVE.refund],
    ['Privacy policy', LIVE.privacy], ['Terms of service', LIVE.terms], ['Contact us', LIVE.contact]],
  social: [['Instagram', 'https://www.instagram.com/miraclebotanicals/'], ['Facebook', 'https://www.facebook.com/MiracleBotanicals/'],
    ['YouTube', LIVE.youtube], ['X (Twitter)', 'https://twitter.com/MiracleBotanics']]
});
// 'Essential Oils for Hormone Balance' -> 'Hormone balance'; 'Essential Oils While Breastfeeding' -> 'While breastfeeding'
const needLabel = t => { const s = String(t).replace(/^Essential Oils (for )?/i, ''); return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); };

/* ---------- what people use the oils for ----------
   Use-based wording only: how people use an oil and what the room or routine feels like. No medical claims.
   Which oil sits under which need is OUR draft, from each oil's scent and common practice. Tony must confirm every line.
   url: the live collection for that need, where the store has one; the others link to all products. */
const NEED = [
  { id: 'sleep', n: 'Sleep and winding down', s: 'Sleep', img: 'need-sleep', alt: 'Morning light on a white linen bed', h: 'For the hour before bed', how: 'Add 3 to 5 drops to a diffuser about half an hour before you turn in. Soft, floral and woody oils suit a bedroom best.', oils: ['lavfr', 'lavbg', 'sandal'], url: 'https://miraclebotanicals.com/collections/essential-oils-for-sleep' },
  { id: 'calm', n: 'A calmer room', s: 'A calm room', img: 'need-calm', alt: 'A diffuser sending a ribbon of mist into a dim room', h: 'For slowing the evening down', how: 'Diffuse in the room you unwind in. Warm resins and woods settle a space without filling it with perfume.', oils: ['carterii', 'palo', 'lavks'] },
  { id: 'focus', n: 'Focus at the desk', s: 'Focus', img: 'need-focus', alt: 'A plant on a wooden desk in early sunlight', h: 'For a clear start to the day', how: 'Diffuse a fresh, green oil where you work. Two or three drops are enough for a small room.', oils: ['frereana', 'pine', 'neglecta'], url: 'https://miraclebotanicals.com/collections/essential-oils-for-focus-and-concentration' },
  { id: 'meditate', n: 'Meditation and prayer', s: 'Meditation', img: 'need-meditate', alt: 'Incense smoke rising beside a small brass figure', h: 'For sitting still', how: 'Frankincense and sandalwood have scented temples and churches for thousands of years. Diffuse while you sit.', oils: ['sacra', 'sandal', 'palo'] },
  { id: 'skin', n: 'Skin and body care', s: 'Skin care', img: 'need-skin', alt: 'A glass dropper releasing one drop into an amber bottle', h: 'For your own blends', how: 'Always diluted. Mix 2 to 3 drops into a teaspoon of carrier oil such as jojoba, then use as a body or face oil.', oils: ['rose', 'sacra', 'lavfr'], url: 'https://miraclebotanicals.com/collections/essential-oils-for-skincare' },
  { id: 'fresh', n: 'A fresh home', s: 'A fresh home', img: 'need-fresh', alt: 'A diffuser on a wooden shelf in a bright bathroom', h: 'For clean, open air', how: 'Diffuse pine or a bright lavender in the bathroom, hallway or kitchen instead of a synthetic air freshener.', oils: ['pine', 'lavor', 'lavnz'] }
];
for (const p of Object.values(P)) p.needs = NEED.filter(n => n.oils.includes(p.id)).map(n => n.s);

/* ---------- pieces ---------- */
/* photo(p, alt): the product's white-background studio photo, media/photos/<id>.webp (720 x 900, 4:5). Every dynamic product
   image uses it: cards, need finder, scent matches, cart lines, buy bar, blend options. Pass alt '' when the product name is
   written right next to it (inside the same link or button). In Shopify this is simply each product's featured image. */
const photo = (p, alt) => `<span class="ph4"><img src="media/photos/${p.id}.webp" alt="${esc(alt ?? `${p.n}, bottle with the Miracle Botanicals label`)}" width="720" height="900" loading="lazy" decoding="async"></span>`;
// Tony's cut-out bottle photos. Used only in the curated spots: hero slide 1, the frankincense explorer and the home lab section.
const bottle = p => `<span class="bottle"><img src="media/bottles/${p.id}.webp" alt="${p.n}, amber glass bottle with the Miracle Botanicals label"></span>`;
const onwall = p => `<span class="onwall">${bottle(p)}</span>`;
const BIG = { '5 ml': '5ml', '10 ml': '10ml', '30 ml': '30ml', '60 ml': '60ml', '4 oz': '4oz' };
const LOGO = `<img class="lm" src="media/mb-mark.png" alt="" width="400" height="400"><img class="lw" src="media/mb-wordmark.png" alt="Miracle Botanicals" width="1062" height="157">`;
const perMl = s => money(s[1] / ML[s[0]]) + ' a ml';
/* The scent flower. Six petals, one per scent family, each as long as that family is strong in the oil (p.v).
   The heart in the middle is the heart from Tony's logo. */
const FC = { Resin: '#E2A33B', Woody: '#A9744A', Spice: '#DE5B45', Sweet: '#F08FB0', Floral: '#A86BD6', Fresh: '#58B95F' };
const FW = { Resin: 'resinous', Woody: 'woody', Spice: 'spicy', Sweet: 'sweet', Floral: 'floral', Fresh: 'fresh' };
const PET = 'M0 0C34 -28 36 -78 0 -100C-36 -78 -34 -28 0 0Z';
const HEART = '<path d="M0 10C-14 -1 -10 -14 0 -6C10 -14 14 -1 0 10Z" fill="#B5126A" stroke="#fff" stroke-width="1.5"/>';
const petals = v => v.map((x, i) => `<g transform="rotate(${i * 60})"><path d="${PET}" fill="${FC[FAM[i]]}" fill-opacity=".92" style="transform:scale(${(.3 + .7 * x).toFixed(2)})"/></g>`).join('');
const flower = v => `<svg class="flower" viewBox="-106 -106 212 212" aria-hidden="true">${petals(v)}${HEART}</svg>`;
const famXY = (i, r) => { const a = -Math.PI / 2 + i * Math.PI / 3; return `x="${(r * Math.cos(a)).toFixed(0)}" y="${(r * Math.sin(a) + 5).toFixed(0)}"`; };
const flowerL = (v, label) => `<svg class="flower flower-l" viewBox="-170 -150 340 300" role="img" aria-label="${label}">${petals(v)}${HEART}${FAM.map((f, i) => `<text ${famXY(i, 128)}>${f}</text>`).join('')}</svg>`;
/* smellsLike(p) for a product: families in famOrder, so two equal scores never flip the wording (the unrounded value decides).
   smellsLike(v) for any six numbers, such as a blend. Families at 0 are left out rather than named. */
const smellsLike = x => {
  const o = Array.isArray(x) ? FAM.map((f, i) => i).filter(i => x[i] > 0).sort((a, b) => x[b] - x[a]) : famOrder(x).filter(i => x.sc[i] > 0);
  const w = o.slice(0, 3).map(i => FW[FAM[i]]);
  return !w.length ? 'Not scored yet.' : w.length === 1 ? `Mostly ${w[0]}.` : `Mostly ${w[0]}, with ${w.slice(1).join(' and ')} notes behind it.`;
};
// the smallest size in stock
const first = p => p.s.find(s => s[2]);
// any button with data-add="id" or "id,id,id" puts the smallest size in stock of each into the cart
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; b.dataset.add.split(',').filter(id => P[id]).forEach(id => Cart.add(P[id], first(P[id]), 1)); flash(b); });
// a product card: white photo, origin, scent flower, name, smell line, uses, sizes (first three), add button
function card(p) {
  const j0 = Math.max(0, p.s.findIndex(s => s[2])), more = p.s.length > 3 ? `. ${p.s.length - 3} larger sizes on its page` : '';
  return `<article class="pc" data-id="${p.id}">
    ${photo(p)}<span class="place">${p.o}</span><span class="fl" title="${smellsLike(p)}">${flower(p.v)}</span>
    <h3><a href="product.html">${p.n}</a></h3>
    <p class="latin"><em>${p.l}</em></p>
    <p class="smell">Smells ${p.a.toLowerCase()}.</p>
    ${p.needs.length ? `<p class="for"><b>People use it for</b> ${p.needs.join(', ').toLowerCase()}</p>` : '<p class="for">&nbsp;</p>'}
    <div class="buyrow">
      <div class="sz" role="group" aria-label="Size of ${p.n}">${p.s.slice(0, 3).map((s, j) => `<button type="button" aria-pressed="${j === j0}" data-j="${j}" ${s[2] ? '' : 'disabled title="Sold out"'}>${s[0]}</button>`).join('')}</div>
      <button type="button" class="add"><span>Add</span><span class="vh"> ${p.n},</span> <span class="p">${money(p.s[j0][1])}</span></button>
    </div>
    <p class="per">${perMl(p.s[j0])}${more}</p></article>`;
}
// one listener for every card: choose a size, add to cart
document.addEventListener('click', e => {
  const c = e.target.closest('.pc'), p = c && P[c.dataset.id]; if (!p) return;
  const sz = e.target.closest('.sz button'), add = e.target.closest('.add');
  if (sz) { $$('.sz button', c).forEach(b => b.setAttribute('aria-pressed', b === sz)); const s = p.s[+sz.dataset.j];
    $('.add .p', c).textContent = money(s[1]); $('.per', c).textContent = perMl(s) + (p.s.length > 3 ? `. ${p.s.length - 3} larger sizes on its page` : ''); }
  if (add) { Cart.add(p, p.s[+$('.sz [aria-pressed=true]', c).dataset.j], 1); flash(add); }
});
// "Added" for a moment on the button that was pressed. Its first child element holds the label.
function flash(btn) {
  const l = btn && btn.firstElementChild; if (!l) return;
  if (!btn.classList.contains('done')) btn.dataset.label = l.textContent;   // a second press while it reads "Added" keeps the real label
  btn.classList.add('done'); l.textContent = 'Added';
  clearTimeout(btn.flashT); btn.flashT = setTimeout(() => { btn.classList.remove('done'); l.textContent = btn.dataset.label; }, 1400);
}
// while a drawer or the phone menu is open, everything else on the page is made inert. Returns the undo.
function lockOut(keep) {
  const shut = [...document.body.children].filter(el => !keep.includes(el) && !el.inert && el.tagName !== 'SCRIPT');
  shut.forEach(el => { el.inert = true; });
  return () => shut.forEach(el => { el.inert = false; });
}

/* rove(box, list, choose): fix round 1 (ACCESS-12). A set of tabs answers the keyboard the way tabs should: Left or Up and Right or
   Down move to the previous or next tab (wrapping round), Home and End to the first and last. The new tab gets focus and is
   chosen at once. Only the chosen tab is in the Tab order: the page code gives it tabindex 0 and the others -1.
   list() returns the tab buttons in order; choose(button) shows that tab's content. */
function rove(box, list, choose) {
  box.addEventListener('keydown', e => {
    const tabs = list(), k = tabs.indexOf(e.target);
    const to = k < 0 ? null : { ArrowRight: k + 1, ArrowDown: k + 1, ArrowLeft: k - 1, ArrowUp: k - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to == null) return;
    e.preventDefault();
    const b = tabs[(to + tabs.length) % tabs.length]; b.focus(); choose(b);
  });
}

/* ---------- cart ----------
   A working mock. In Shopify, add() posts the variant to /cart/add.js, with the note as a line-item property. */
const Cart = { items: [], FREE: 40,
  /* add(p, s, q, note): p a product (from P, or any object with id, n and o, such as the custom blend), s a size row
     [label, price, inStock], q how many (default 1), note optional details for this line, such as a blend recipe.
     The line key includes the note, so two different recipes stay two lines. Opens the drawer. */
  add(p, s, q = 1, note = '') {
    note = note ? String(note).trim() : '';
    const key = `${p.id}|${s[0]}|${note}`, it = this.items.find(i => i.key === key);
    it ? it.q += q : this.items.push({ key, p, s, q, note });
    this.draw(); this.open();
  },
  open() {
    const d = $('.drawer'); if (!d || document.body.classList.contains('cart-open')) return;
    document.dispatchEvent(new CustomEvent('mb:overlay'));   // the header closes any open menu first
    this.back = document.activeElement; this.undo = lockOut([d, $('.shade')]);
    document.body.classList.add('cart-open'); d.setAttribute('aria-hidden', 'false');
    // fix round 1 (ACCESS-01): the Close button can still be hidden for a moment while the drawer's style changes apply (with
    // reduced motion the transition lasted .01ms, and focus() on a hidden button does nothing), so try again on the next frame
    const x = $('.dclose', d); x.focus();
    if (document.activeElement !== x) requestAnimationFrame(() => { if (document.body.classList.contains('cart-open')) x.focus(); });
  },
  close() {
    const d = $('.drawer'); if (!d || !document.body.classList.contains('cart-open')) return;
    document.body.classList.remove('cart-open'); d.setAttribute('aria-hidden', 'true');
    if (this.undo) this.undo(); this.undo = null;
    const b = this.back; this.back = null;
    if (b && b.isConnected && b !== document.body && typeof b.focus === 'function') b.focus();   // back to the button that opened it
    const say = $('#cart-say'); if (say) say.textContent = '';
  },
  total() { return this.items.reduce((t, i) => t + i.s[1] * i.q, 0); },
  what(i) { return `${i.p.n} ${i.s[0]}`; },   // a line in words, for the quantity buttons and the announcement (ACCESS-10)
  count() { return this.items.reduce((a, i) => a + i.q, 0); },
  draw() {
    const L = $('.lines'); if (!L) return;
    const t = this.total(), n = this.count(), left = this.FREE - t;
    // each line: photo, name, "size, origin" (or "size, Made to order"), the note if any, quantity, price
    L.innerHTML = this.items.length ? this.items.map((i, k) => `<li data-i="${k}">${photo(i.p, '')}<div class="ln"><b>${esc(i.p.n)}</b><span class="lsz">${esc(i.s[0])}${i.p.o ? `, ${esc(i.p.o)}` : ''}</span>${i.note ? `<span class="note">${esc(i.note)}</span>` : ''}
      <div class="q" role="group" aria-label="How many"><button type="button" data-d="-1" aria-label="One fewer, ${esc(Cart.what(i))}">−</button><span>${i.q}</span><button type="button" data-d="1" aria-label="One more, ${esc(Cart.what(i))}">+</button></div></div><span class="pr">${money(i.s[1] * i.q)}</span></li>`).join('') : '<li class="empty">Your cart is empty.</li>';
    $('#tot').textContent = money(t);
    $('#ship-t').innerHTML = !this.items.length ? 'Free US shipping on orders of $40 or more.' : left > 0 ? `Add <b>${money(left)}</b> more for free US shipping.` : '<b>You have free US shipping.</b>';
    $('.ship .trk i').style.width = Math.min(100, t / this.FREE * 100) + '%';
    $$('.cart-n').forEach(c => c.textContent = n); $$('.cart-w').forEach(c => c.textContent = n === 1 ? 'item' : 'items');
    document.dispatchEvent(new CustomEvent('cart'));
  } };
document.addEventListener('click', e => {
  const q = e.target.closest('.lines .q button'); if (!q) return;
  const k = +q.closest('li').dataset.i, it = Cart.items[k], d = +q.dataset.d; if (!it) return;
  it.q += d; const gone = it.q < 1; if (gone) Cart.items.splice(k, 1);
  Cart.draw();
  // fix round 1 (ACCESS-10): say what changed, politely (visually hidden line in the drawer)
  const say = $('#cart-say');
  if (say) say.textContent = `${Cart.what(it)}, ${gone ? 'removed' : `quantity ${it.q}`}. Subtotal ${money(Cart.total())}.`;
  // the list was redrawn: keep keyboard focus in the drawer
  ((!gone && $(`.lines li[data-i="${k}"] .q button[data-d="${d}"]`)) || $('.dclose')).focus();
});

/* ---------- the need finder ----------
   needView(list, root, opts): list is NEED or part of it; root holds .need-list, .need-view, .need-photo, .need-how, .need-oils.
   opts.more: an array of [label, url] collections (LIVE.needs on the home page). It adds a last choice, "More", which swaps the
   photo, how-to and oils for one panel listing every collection as a link. Without opts.more it behaves as in v30.
   opts.jump (fix round 1, RIAND-04; the home page): on phones, a link under the list that jumps down to the chosen need's
   how-to and oils (or to the More panel). The product page's short need finder is left as v30 (spec 6.3). */
function needView(list, root, opts = {}) {
  const view = $('.need-view', root), pic = $('.need-photo', root), how = $('.need-how', root), oils = $('.need-oils', root), btns = $('.need-list', root);
  const more = Array.isArray(opts.more) && opts.more.length ? opts.more.map(([t, u]) => [needLabel(t), u]).sort((a, b) => a[0].localeCompare(b[0])) : null;
  pic.innerHTML = list.map((n, i) => `<img src="media/${n.img}.webp" alt="${n.alt}" class="${i ? '' : 'on'}"${i ? ' loading="lazy"' : ''}>`).join('');
  btns.innerHTML = list.map((n, i) => `<li role="presentation"><button type="button" role="tab" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-i="${i}">${n.n}<span>${n.oils.length} oils to start with</span></button></li>`).join('')
    + (more ? `<li role="presentation"><button type="button" role="tab" aria-selected="false" tabindex="-1" data-i="more" class="nmore">More<span>${more.length} more, like hormone balance and lymphatic drainage</span></button></li>` : '');
  /* fix round 1 (RIAND-04): on phones the chosen need's how-to and oils sit far below the list, so a choice seemed to do nothing.
     A link under the list jumps down to them (mb.css shows it at 1000px and under). It needs the root's id for its target. */
  let jump = null;
  if (opts.jump && root.id) {
    how.id = `${root.id}-how`;
    $$('.need-jump', root).forEach(x => x.remove());
    btns.insertAdjacentHTML('afterend', `<p class="need-jump"><a class="btn line sm" href="#${how.id}"></a></p>`);
    jump = $('.need-jump a', root);
  }
  let box, live;
  if (more) {
    $$('.need-more, .need-live', view).forEach(x => x.remove());
    view.insertAdjacentHTML('beforeend', `<div class="need-more" hidden><h3>More reasons people come to us</h3><p>We have a collection for each. Pick one to see its oils.</p>
      <ul>${more.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul></div><p class="need-live vh" aria-live="polite"></p>`);
    box = $('.need-more', view); live = $('.need-live', view);
    if (root.id) box.id = `${root.id}-more`;
  }
  function set(i) {
    const isMore = i === 'more';
    $$('button', btns).forEach(b => { const on = b.dataset.i === String(i); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    if (jump) { jump.textContent = isMore ? `See all ${more.length} collections` : `See the ${list[i].oils.length} oils`; jump.href = isMore ? `#${root.id}-more` : `#${how.id}`; }
    if (more) { box.hidden = !isMore; pic.hidden = how.hidden = oils.hidden = isMore;
      live.textContent = isMore ? 'More reasons people come to us. We have a collection for each. Pick one to see its oils.' : ''; }
    if (isMore) return;
    const n = list[i];
    $$('img', pic).forEach((m, j) => m.classList.toggle('on', j === i));
    how.innerHTML = `<div><h3>${n.h}</h3><p>${n.how}</p></div><a class="btn line sm" href="${n.url || LIVE.all}">${n.url ? `Shop oils for ${n.s.toLowerCase()}` : 'Shop all oils'}</a>`;
    oils.innerHTML = n.oils.map(id => P[id]).map(p => `<li><a href="product.html">${photo(p, '')}<span><b>${p.n}</b><span class="m">${p.o}. From ${money(p.s[0][1])}</span></span></a></li>`).join('');
  }
  btns.addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(b.dataset.i === 'more' ? 'more' : +b.dataset.i); });
  rove(btns, () => $$('button', btns), b => set(b.dataset.i === 'more' ? 'more' : +b.dataset.i));   // fix round 1 (ACCESS-12)
  set(0);
}

// footage plays only while it is on screen, and not at all if the visitor asked for less motion
const play = new IntersectionObserver(es => es.forEach(e => { if (still) return; e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: .2 });
$$('video[data-play]').forEach(v => play.observe(v));

/* ---------- header, menus, footer, cart drawer (private) ----------
   Desktop (wider than 1000px): row 1 logo, search, Log in, Cart; row 2 the main nav. Shop, Shop by need and Learn open a
   panel on click (never on hover). One panel at a time; Escape (focus returns), a click outside, the same button, a link
   or focus leaving the button and its panel close it. Phone and tablet: logo, Search, Cart, Menu; the menu is a full-height
   panel with accordions. The header's height is kept in --headh for scroll-padding-top and every sticky offset. */
(() => {
  const root = document.documentElement;
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
  const I = { search: icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20.5 20.5"/>'),
    user: icon('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.3-4 4.2-6 7.5-6s6.2 2 7.5 6"/>'),
    bag: icon('<path d="M5.5 8.5h13l-1.1 12h-10.8z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>'),
    menu: icon('<path d="M4 6.5h16M4 12h16M4 17.5h16"/>'), close: icon('<path d="M6 6l12 12M18 6L6 18"/>'), caret: icon('<path d="M6 9.5l6 6 6-6"/>') };
  const lk = ([t, u, n]) => `<li><a href="${u}">${t}${n ? `<span class="n">${n}</span>` : ''}</a></li>`;
  const needs = LIVE.needs.map(([t, u]) => [needLabel(t), u]).sort((a, b) => a[0].localeCompare(b[0]));
  const form = (id, cls, fid) => `<form class="sform ${cls}"${fid ? ` id="${fid}"` : ''} action="${LIVE.search}" method="get" role="search"><label class="vh" for="${id}">Search the shop</label><input id="${id}" type="search" name="q" placeholder="Search ${COUNT.all} products" autocomplete="off" enterkeyhint="search"><button type="submit">${I.search}<span>Search</span></button></form>`;
  const col = (id, t, links) => `<div><p class="mp-h" id="${id}">${t}</p><ul aria-labelledby="${id}">${links.map(lk).join('')}</ul></div>`;
  const panel = (id, inner) => `<div class="mp" id="mp-${id}" hidden tabindex="-1"><div class="wrap">${inner}</div></div>`;
  const nbtn = (id, t) => `<button class="nb" type="button" aria-expanded="false" aria-controls="mp-${id}">${t}${I.caret}</button>`;
  const shopPanel = panel('shop', `<div class="mp-strip"><a class="btn" href="${LIVE.bestSellers}">Best sellers</a><a class="btn line" href="${LIVE.all}">Shop all ${COUNT.all} products</a></div>
    <div class="mp-cols">${LIVE.shop.map((g, k) => col(`mph-${k}`, g.t, g.links)).join('')}${col('mph-4', 'Popular oils', LIVE.popular)}</div>`);
  const needPanel = panel('need', `<p class="mp-h" id="mph-need">Essential oils for</p><ul class="mp-4" aria-labelledby="mph-need">${needs.map(lk).join('')}</ul>
    <p class="mp-foot"><a class="link" href="index.html#need">Not sure? Try our need finder</a></p>`);
  const learnPanel = panel('learn', `<ul class="mp-3">${LIVE.learn.map(lk).join('')}</ul>`);
  const plain = `<li><a href="index.html#scent">Find by scent</a></li><li><a href="index.html#frankincense">Frankincense</a></li><li><a href="index.html#lab">Lab reports</a></li>`;
  // phone menu: search, three accordions, plain links, the email line
  const acc = (id, t, body) => `<li><button class="acc" type="button" aria-expanded="false" aria-controls="mm-${id}">${t}${I.caret}</button><div class="mm-sub" id="mm-${id}" hidden>${body}</div></li>`;
  const ml = links => `<ul class="mm-links">${links.map(lk).join('')}</ul>`;
  const mShop = ml([['Best sellers', LIVE.bestSellers], [`Shop all ${COUNT.all} products`, LIVE.all]]) + [...LIVE.shop, { t: 'Popular oils', links: LIVE.popular }].map(g => `<p class="mm-h">${g.t}</p>${ml(g.links)}`).join('');
  const mNeed = `<p class="mm-h">Essential oils for</p>${ml([...needs, ['Not sure? Try our need finder', 'index.html#need']])}`;

  const main = $('main'); if (main && !main.id) main.id = 'main';
  document.body.insertAdjacentHTML('afterbegin', `${main ? `<a class="skip" href="#${main.id}">Skip to main content</a>` : ''}
<div class="top"><p>Free US shipping on orders of $40 or more. Ships in 1 to 2 business days from Hawaii.</p></div>
<header class="head">
  <div class="wrap row1">
    <a class="logo" href="index.html" aria-label="Miracle Botanicals home">${LOGO}</a>
    ${form('hq', 'hsearch', 'hsearch')}
    <div class="hact">
      <button class="hbtn sbtn" type="button" aria-expanded="false" aria-controls="hsearch">${I.search}<span>Search</span></button>
      <a class="hbtn login" href="${LIVE.account}">${I.user}<span>Log in</span></a>
      <button class="hbtn cartbtn" type="button">${I.bag}<span>Cart</span> <span class="cart-n">0</span><span class="vh cart-w">items</span></button>
      <button class="hbtn menubtn" type="button" aria-expanded="false" aria-controls="mmenu">${I.menu}<span>Menu</span></button>
    </div>
  </div>
  <nav class="hnav" aria-label="Main"><div class="wrap"><ul>
    <li>${nbtn('shop', 'Shop')}${shopPanel}</li><li>${nbtn('need', 'Shop by need')}${needPanel}</li>${plain}
    <li>${nbtn('learn', 'Learn')}${learnPanel}</li><li><a href="${LIVE.points}">Miracle Points</a></li></ul></div></nav>
  <nav class="mmenu" id="mmenu" aria-label="Menu" hidden>
    ${form('mq', 'msearch')}
    <ul class="mm">${acc('shop', 'Shop', mShop)}${acc('need', 'Shop by need', mNeed)}${acc('learn', 'Learn', ml(LIVE.learn))}${plain}
      <li><a href="${LIVE.points}">Miracle Points</a></li><li><a href="${LIVE.account}">Log in</a></li></ul>
    <p class="mm-q">Questions? Email <a href="mailto:${LIVE.email}">${LIVE.email}</a></p>
  </nav>
</header>`);
  document.body.insertAdjacentHTML('beforeend', `<div class="shade"></div>
<aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="cart-h" aria-hidden="true"><header><h2 id="cart-h">Your cart</h2><button class="dclose" type="button">${I.close}<span>Close</span></button></header>
  <div class="ship"><span id="ship-t"></span><div class="trk"><i></i></div></div><ul class="lines"></ul><p class="vh" id="cart-say" aria-live="polite"></p>
  <footer><div class="tot"><span>Subtotal</span><span id="tot">$0.00</span></div><a class="btn" href="#">Check out</a><span class="small">Ships in 1 to 2 business days from Keaau, Hawaii. 45&nbsp;day returns.</span></footer></aside>`);

  // footer: newsletter (unchanged), brand, Shop, Learn, Help, Rewards, legal. Live URLs except the three index.html anchors.
  const foot = $('#foot');
  const fcol = (id, t, links) => `<div><h2 class="fh" id="${id}">${t}</h2><ul aria-labelledby="${id}">${links.map(([a, u]) => `<li><a href="${u}">${a}</a></li>`).join('')}</ul></div>`;
  if (foot) foot.innerHTML = `<div class="wrap">
  <div class="join"><div><h2>One email when a new distillation lands.</h2><p>New oils, new batches and their lab reports. Nothing else.</p></div>
    <form onsubmit="return false"><input type="email" placeholder="Your email" aria-label="Your email"><button class="btn onphoto">Sign up</button></form></div>
  <div class="cols">
    <div class="fbrand"><span class="plate">${LOGO}</span><p>A family shop in Keaau, on the Big Island of Hawaii. ${COUNT.all} botanical products, bottled by hand since 2011.</p>
      <p class="fmail"><a href="mailto:${LIVE.email}">${LIVE.email}</a></p>
      <ul class="fsoc" aria-label="Social media">${LIVE.social.map(([t, u]) => u === LIVE.youtube
        ? `<li><a href="${u}" target="_blank" rel="noopener">${t} <span class="nt">(opens in a new tab)</span></a></li>` /* spec: YouTube opens in a new tab and says so */
        : `<li><a href="${u}">${t}</a></li>`).join('')}</ul></div>
    <nav class="fnav" aria-label="Footer">
      ${fcol('fh-shop', 'Shop', [['Best sellers', LIVE.bestSellers], [`All ${COUNT.all} products`, LIVE.all], ['Single essential oils', LIVE.singles], ['Essential oil blends', LIVE.blends], ['Carrier oils', LIVE.carriers], ['Essential oil sets', LIVE.sets]])}
      ${fcol('fh-learn', 'Learn', [['Find by scent', 'index.html#scent'], ['Shop by need', 'index.html#need'], ['Lab reports', 'index.html#lab'], ['Blog', LIVE.blog], ['Videos', LIVE.videos], ['About us', LIVE.about]])}
      ${fcol('fh-help', 'Help', [['Contact us', LIVE.contact], ['Order status', LIVE.orderStatus], ['Shipping and returns', LIVE.shipping], ['Refund policy', LIVE.refund], ['Questions and answers', LIVE.faq], ['Reviews', LIVE.reviews]])}
      ${fcol('fh-rew', 'Rewards', [['Miracle Points', LIVE.points], ['Gift certificates', LIVE.giftCard], ['Log in', LIVE.account]])}
    </nav>
  </div>
  <div class="legal"><p>© 2026 Miracle Botanicals. Keaau, Hawaii.</p><p class="lgl"><a href="${LIVE.privacy}">Privacy policy</a><a href="${LIVE.terms}">Terms of service</a></p>
    <p>These statements have not been evaluated by the FDA. Our oils are not intended to diagnose, treat, cure or prevent any disease.</p></div></div>`;

  const head = $('.head'), mm = $('#mmenu'), mBtn = $('.menubtn'), sBtn = $('.sbtn');
  // the header's height, for scroll-padding-top and the sticky offsets in mb.css (and any page CSS)
  const setH = () => root.style.setProperty('--headh', head.offsetHeight + 'px');
  setH(); new ResizeObserver(setH).observe(head);

  // desktop panels
  let nbOpen = null;
  const pane = b => document.getElementById(b.getAttribute('aria-controls'));
  const fit = () => { if (nbOpen) pane(nbOpen).style.maxHeight = Math.max(160, innerHeight - head.getBoundingClientRect().bottom) + 'px'; };
  function nb(b, open, focus) {
    if (open && nbOpen && nbOpen !== b) nb(nbOpen, false);
    if (open) nbOpen = b; else if (nbOpen === b) nbOpen = null;
    b.setAttribute('aria-expanded', open); pane(b).hidden = !open;
    if (open) fit(); else if (focus) b.focus();
  }
  const nbClose = focus => { if (nbOpen) nb(nbOpen, false, focus); };
  $$('.hnav .nb').forEach(b => {
    b.addEventListener('click', () => nb(b, nbOpen !== b));
    // focus leaving the button and its panel (Tab onwards, or a click elsewhere) closes it
    b.parentElement.addEventListener('focusout', e => { if (nbOpen === b && !b.parentElement.contains(e.relatedTarget)) nb(b, false); });
  });
  $$('.mp').forEach(p => p.addEventListener('click', e => { if (e.target.closest('a')) nbClose(); }));
  document.addEventListener('click', e => { if (nbOpen && !nbOpen.parentElement.contains(e.target)) nbClose(); });
  addEventListener('resize', fit); addEventListener('scroll', fit, { passive: true });

  // phone menu: full height under the header, page scroll locked, the rest of the page inert while open
  let mUndo = null;
  const accOpen = (a, open) => { a.setAttribute('aria-expanded', open); document.getElementById(a.getAttribute('aria-controls')).hidden = !open; };
  const mTop = () => { mm.style.top = head.getBoundingClientRect().bottom + 'px'; };
  function menu(open, focus) {
    if (open === !mm.hidden) return;
    if (open) { search(false); nbClose(); mTop(); }
    mm.hidden = !open; root.classList.toggle('lock', open);
    if (open) mUndo = lockOut([head]); else { if (mUndo) mUndo(); mUndo = null; $$('.acc', mm).forEach(a => accOpen(a, false)); }
    mBtn.setAttribute('aria-expanded', open); mBtn.innerHTML = open ? `${I.close}<span>Close</span>` : `${I.menu}<span>Menu</span>`;
    if (!open && focus) mBtn.focus();
  }
  mBtn.addEventListener('click', () => menu(mm.hidden));
  mm.addEventListener('click', e => { const a = e.target.closest('.acc'); if (a) accOpen(a, a.getAttribute('aria-expanded') !== 'true'); if (e.target.closest('a')) menu(false); });
  addEventListener('resize', () => { if (!mm.hidden) mTop(); });

  // phone search row: the header's own search form, shown under the header and focused
  function search(open, focus) {
    if (open === head.classList.contains('sopen')) return;
    head.classList.toggle('sopen', open); sBtn.setAttribute('aria-expanded', open);
    if (open) { menu(false); nbClose(); $('#hq').focus(); } else if (focus) sBtn.focus();
  }
  sBtn.addEventListener('click', () => search(!head.classList.contains('sopen')));
  document.addEventListener('click', e => { if (head.classList.contains('sopen') && !e.target.closest('#hsearch, .sbtn')) search(false); });

  // Escape closes the top-most thing and puts focus back on the control that opened it
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (document.body.classList.contains('cart-open')) Cart.close();
    else if (nbOpen) nbClose(true);
    else if (!mm.hidden) menu(false, true);
    else if (head.classList.contains('sopen')) search(false, true);
  });
  document.addEventListener('click', e => {
    if (e.target.closest('.cartbtn')) Cart.open();
    if (e.target.closest('.shade, .dclose')) Cart.close();
  });
  document.addEventListener('mb:overlay', () => { nbClose(); menu(false); search(false); });
  matchMedia('(min-width:1001px)').addEventListener('change', () => { menu(false); search(false); nbClose(); });
  Cart.draw();
  /* fix round 1 (VISUAL-14): arriving with a #section in the address. The browser's own jump is animated (html has smooth
     scrolling) and aims before the web fonts swap in and the page scripts set their heights; those change the heights above
     and could leave the heading under the sticky header. So the arrival jump is instant, and until the page has settled
     (loaded, fonts in, then 1.5 s) the section is put back under the header whenever the page's height changes, unless the
     visitor has started to scroll, type or tap. Then smooth scrolling comes back for in-page links. */
  if (location.hash.length > 1 && 'ResizeObserver' in window) {
    let t = null; try { t = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* a malformed hash */ }
    if (t) {
      const root = document.documentElement, EV = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
      let done = false;
      const land = () => { if (!done) t.scrollIntoView({ block: 'start', behavior: 'instant' }); };
      const ro = new ResizeObserver(land);
      const end = () => { if (done) return; done = true; ro.disconnect(); root.style.scrollBehavior = ''; EV.forEach(ev => removeEventListener(ev, end)); };
      root.style.scrollBehavior = 'auto';
      ro.observe(document.body);                                   // also lands once at once (an observer reports the first size)
      EV.forEach(ev => addEventListener(ev, end, { passive: true }));
      const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => addEventListener('load', r, { once: true }));
      Promise.all([loaded, document.fonts ? document.fonts.ready : 0]).then(() => { land(); setTimeout(end, 1500); });
    }
  }
})();
