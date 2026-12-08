/* ===== Shared helpers: header, footer, cart, wishlist, search, product card ===== */
document.documentElement.classList.add('js');

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const qs = new URLSearchParams(location.search);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '₹' + Number(n || 0).toLocaleString('en-IN');

/* ---------- icons (inline svg) ---------- */
const svg = (d, extra = '') => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const ICON = {
  search: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
  heart: svg('<path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.6 4.5 6.9 4.5c2 0 3.7 1.1 5.1 3 1.4-1.9 3.1-3 5.1-3 3.3 0 5.3 3.1 4.1 6.6-1.7 4.8-9.2 9.4-9.2 9.4z"/>'),
  bag: svg('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>'),
  menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  left: svg('<path d="M15 5l-7 7 7 7"/>'),
  right: svg('<path d="M9 5l7 7-7 7"/>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  instagram: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
  facebook: svg('<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0114 8z"/>'),
  youtube: svg('<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10.5 9.5l4 2.5-4 2.5z" fill="currentColor"/>'),
  wa: svg('<path d="M3 21l1.6-4.6A9 9 0 1112 21a9 9 0 01-4.4-1.1L3 21z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4.5 4.5 0 01-2-2l.8-1-1-2z"/>')
};

const FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="100%" height="100%" fill="#efe4d3"/>' +
  '<text x="50%" y="50%" text-anchor="middle" font-family="Georgia" font-size="28" fill="#a8845a">' + (typeof SHOP !== 'undefined' ? SHOP.name : 'Boutique') + '</text></svg>');
function imgFail(el) { el.onerror = null; el.src = FALLBACK; }

/* ---------- storage (cart + wishlist live in this browser) ---------- */
const store = {
  read(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
  write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } }
};

const Cart = {
  get() { return store.read('nb_cart').filter(l => getProduct(l.id)); },
  save(c) { store.write('nb_cart', c); updateCounts(); },
  add(id, { size = '', color = '', qty = 1 } = {}) {
    const c = this.get(), f = c.find(l => l.id === id && l.size === size && l.color === color);
    if (f) f.qty = Math.min(10, f.qty + qty); else c.push({ id, size, color, qty });
    this.save(c);
  },
  setQty(i, q) { const c = this.get(); if (c[i]) { c[i].qty = Math.min(10, Math.max(1, q)); this.save(c); } },
  remove(i) { const c = this.get(); c.splice(i, 1); this.save(c); },
  clear() { this.save([]); },
  count() { return this.get().reduce((s, l) => s + l.qty, 0); },
  subtotal() { return this.get().reduce((s, l) => s + getProduct(l.id).price * l.qty, 0); }
};
const shippingFor = sub => (sub === 0 || sub >= SHOP.freeShippingAbove ? 0 : SHOP.shippingFee);

const Wish = {
  get() { return store.read('nb_wish').filter(id => getProduct(id)); },
  has(id) { return this.get().includes(id); },
  toggle(id) {
    let w = this.get(); const on = !w.includes(id);
    w = on ? [...w, id] : w.filter(x => x !== id);
    store.write('nb_wish', w); updateCounts(); return on;
  }
};

function updateCounts() {
  const c = Cart.count(), w = Wish.get().length;
  const cb = $('#cartCount'), wb = $('#wishCount');
  if (cb) { cb.textContent = c; cb.hidden = !c; }
  if (wb) { wb.textContent = w; wb.hidden = !w; }
}

function toast(msg) {
  let box = $('#toast');
  if (!box) { box = document.createElement('div'); box.id = 'toast'; document.body.appendChild(box); }
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg; box.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

/* ---------- whatsapp ---------- */
const waLink = (msg = `Hi ${SHOP.name}, I'd like to know more about your collection.`) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`;
const telLink = () => 'tel:' + SHOP.phone.replace(/[^+\d]/g, '');
const mapSrc = () => SHOP.mapEmbed || ('https://maps.google.com/maps?q=' + encodeURIComponent(SHOP.address) + '&output=embed');

/* ---------- product card ---------- */
function productCard(p) {
  const off = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const link = 'product.html?id=' + p.id;
  return `<article class="pcard">
    <a href="${link}" class="pcard-img">
      <img loading="lazy" src="${esc(p.image)}" alt="${esc(p.name)}" onerror="imgFail(this)">
      ${off ? `<span class="badge">${off}% off</span>` : ''}
    </a>
    <button class="wish ${Wish.has(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Add to wishlist">${ICON.heart}</button>
    <div class="pcard-body">
      <small>${esc(p.category)}</small>
      <h3><a href="${link}">${esc(p.name)}</a></h3>
      <div class="price">${money(p.price)}${p.mrp > p.price ? `<s>${money(p.mrp)}</s>` : ''}</div>
      <button class="btn btn-outline btn-block" data-add="${p.id}">Add to Cart</button>
    </div>
  </article>`;
}

/* one click handler for every wishlist heart + add-to-cart button on any page */
document.addEventListener('click', e => {
  const w = e.target.closest('[data-wish]');
  if (w) {
    e.preventDefault();
    const on = Wish.toggle(Number(w.dataset.wish));
    $$(`[data-wish="${w.dataset.wish}"]`).forEach(b => b.classList.toggle('on', on));
    toast(on ? 'Saved to wishlist' : 'Removed from wishlist');
    if (document.body.dataset.page === 'wishlist' && !on) w.closest('.pcard')?.remove();
    return;
  }
  const a = e.target.closest('[data-add]');
  if (a) {
    const p = getProduct(a.dataset.add);
    Cart.add(p.id, { size: p.sizes[0] || '', color: p.colors[0] || '', qty: 1 });
    toast('Added to cart');
  }
});

/* horizontal scroller: arrows + mouse drag (touch & trackpad scroll natively) */
function enableHScroll(sc, prev, next) {
  const step = () => Math.max(260, sc.clientWidth * 0.6);
  const sync = () => {
    if (prev) prev.disabled = sc.scrollLeft <= 2;
    if (next) next.disabled = sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 2;
  };
  if (prev) prev.onclick = () => sc.scrollBy({ left: -step(), behavior: 'smooth' });
  if (next) next.onclick = () => sc.scrollBy({ left: step(), behavior: 'smooth' });
  sc.addEventListener('scroll', sync, { passive: true }); window.addEventListener('resize', sync); sync();
  let down = false, moved = false, sx = 0, sl = 0;
  sc.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = sc.scrollLeft; });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 5) { moved = true; sc.classList.add('dragging'); }
    if (moved) sc.scrollLeft = sl - dx;
  });
  window.addEventListener('pointerup', () => { down = false; sc.classList.remove('dragging'); });
  sc.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
}

/* ---------- header, search, footer, whatsapp button ---------- */
function renderLayout() {
  const page = document.body.dataset.page || '';
  const nav = [['Home', 'index.html', 'home'], ['Collections', 'index.html#collections', ''], ['Shop', 'shop.html', 'shop'], ['Our Story', 'our-story.html', 'story'], ['Contact', 'index.html#contact', '']];
  $('#site-header').innerHTML = `
    <div class="container bar">
      <a href="index.html" class="logo">${esc(SHOP.name)}</a>
      <nav id="menu" aria-label="Main">${nav.map(([t, h, k]) => `<a href="${h}" class="${k && k === page ? 'active' : ''}">${t}</a>`).join('')}</nav>
      <div class="actions">
        <button id="searchBtn" aria-label="Search">${ICON.search}</button>
        <a href="wishlist.html" aria-label="Wishlist" class="has-count">${ICON.heart}<b id="wishCount" hidden>0</b></a>
        <a href="cart.html" aria-label="Cart" class="has-count">${ICON.bag}<b id="cartCount" hidden>0</b></a>
        <button id="burger" aria-label="Menu">${ICON.menu}</button>
      </div>
    </div>
    <div id="searchPanel" class="search-panel" hidden>
      <div class="container">
        <form id="searchForm" class="search-form">${ICON.search}<input id="searchInput" type="search" placeholder="Search sarees, kurtis, dresses..." autocomplete="off"><button type="button" id="searchClose" aria-label="Close">${ICON.close}</button></form>
        <div id="searchResults" class="search-results"></div>
      </div>
    </div>`;

  const socials = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['youtube', 'YouTube']].filter(([k]) => SHOP[k])
    .map(([k, n]) => `<a href="${esc(SHOP[k])}" target="_blank" rel="noopener" aria-label="${n}">${ICON[k]}</a>`).join('');
  $('#site-footer').innerHTML = `<div class="container">
    <div class="foot">
      <div><a href="index.html" class="logo">${esc(SHOP.name)}</a><p>${esc(SHOP.description)}</p><div class="socials">${socials}</div></div>
      <div><h4>Quick Links</h4><a href="index.html">Home</a><a href="shop.html">Shop</a><a href="index.html#collections">Collections</a><a href="our-story.html">Our Story</a><a href="wishlist.html">Wishlist</a></div>
      <div><h4>Customer Support</h4><a href="index.html#contact">Contact Us</a><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp Support</a><a href="cart.html">My Cart</a><a href="${telLink()}">${esc(SHOP.phone)}</a><a href="mailto:${esc(SHOP.email)}">${esc(SHOP.email)}</a></div>
      <div><h4>Visit Us</h4><p>${esc(SHOP.address)}</p><p>${esc(SHOP.hours)}</p></div>
    </div>
    <div class="copy">© ${new Date().getFullYear()} ${esc(SHOP.name)}. All rights reserved.</div></div>`;

  const wa = document.createElement('a');
  wa.className = 'wa-float'; wa.href = waLink(); wa.target = '_blank'; wa.rel = 'noopener'; wa.setAttribute('aria-label', 'Chat on WhatsApp'); wa.innerHTML = ICON.wa;
  document.body.appendChild(wa);
  document.title = document.title.replace('Boutique', SHOP.name);

  $('#burger').onclick = () => $('#menu').classList.toggle('open');
  $$('#menu a').forEach(a => a.addEventListener('click', () => $('#menu').classList.remove('open')));
  window.addEventListener('scroll', () => $('#site-header').classList.toggle('scrolled', scrollY > 10), { passive: true });

  /* search */
  const panel = $('#searchPanel'), input = $('#searchInput'), out = $('#searchResults');
  const open = () => { panel.hidden = false; input.focus(); };
  const close = () => { panel.hidden = true; input.value = ''; out.innerHTML = ''; };
  $('#searchBtn').onclick = () => (panel.hidden ? open() : close());
  $('#searchClose').onclick = close;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  input.oninput = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { out.innerHTML = ''; return; }
    const hits = PRODUCTS.filter(p => [p.name, p.category, p.fabric].join(' ').toLowerCase().includes(q));
    out.innerHTML = hits.length
      ? hits.slice(0, 5).map(p => `<a class="sr" href="product.html?id=${p.id}"><img src="${esc(p.image)}" alt="" onerror="imgFail(this)"><span><b>${esc(p.name)}</b><small>${esc(p.category)}</small></span><em>${money(p.price)}</em></a>`).join('') +
        `<a class="sr-all" href="shop.html?q=${encodeURIComponent(q)}">View all ${hits.length} result${hits.length > 1 ? 's' : ''} →</a>`
      : '<p class="sr-none">No matching products. Try “saree” or “dress”.</p>';
  };
  $('#searchForm').onsubmit = e => { e.preventDefault(); const q = input.value.trim(); if (q) location.href = 'shop.html?q=' + encodeURIComponent(q); };
  updateCounts();
}

/* subtle fade-in on scroll */
function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
  els.forEach(e => io.observe(e));
}
document.addEventListener('DOMContentLoaded', () => { renderLayout(); initReveal(); });
