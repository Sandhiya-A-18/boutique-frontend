/* Product detail page */
(() => {
  const p = getProduct(qs.get('id'));
  const wrap = $('#wrap');
  if (!p) {
    wrap.innerHTML = '<div class="empty" style="padding:120px 0"><h3>Product not found</h3><p>This item may have been removed.</p><br><a class="btn" href="shop.html">Back to shop</a></div>';
    return;
  }
  document.title = `${p.name} | ${SHOP.name}`;
  let size = p.sizes[0] || '', color = p.colors[0] || '', qty = 1;
  const off = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const opts = (arr, key) => arr.map((v, i) => `<button class="opt ${i ? '' : 'on'}" data-${key}="${esc(v)}">${esc(v)}</button>`).join('');

  wrap.innerHTML = `
    <div class="crumbs" style="padding-top:30px"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <a href="shop.html?category=${encodeURIComponent(p.category)}">${esc(p.category)}</a></div>
    <div class="pd">
      <div class="pd-img"><img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="imgFail(this)"></div>
      <div class="pd-info">
        <span class="eyebrow">${esc(p.category)}</span>
        <h1>${esc(p.name)}</h1>
        <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))}</span> <small style="color:var(--muted)">${p.rating} (${p.reviews} reviews)</small>
        <div class="pd-price">${money(p.price)}${off ? `<s>${money(p.mrp)}</s><em>${off}% off</em>` : ''}</div>
        <p>${esc(p.description)}</p>
        ${p.sizes.length ? `<div class="pd-label">Size</div><div class="opts" id="sizes">${opts(p.sizes, 'size')}</div>` : ''}
        ${p.colors.length ? `<div class="pd-label">Colour</div><div class="opts" id="colors">${opts(p.colors, 'color')}</div>` : ''}
        <div class="pd-label">Quantity</div>
        <div class="qty"><button id="minus" aria-label="Less">−</button><span id="qv">1</span><button id="plus" aria-label="More">+</button></div>
        <div class="pd-actions">
          <button class="btn" id="add">Add to Cart</button>
          <button class="btn btn-outline" id="buy">Buy Now</button>
        </div>
        <div class="pd-actions" style="margin-top:-14px">
          <button class="btn btn-outline pd-wish ${Wish.has(p.id) ? 'on' : ''}" data-wish="${p.id}">Save to Wishlist</button>
          <a class="btn btn-outline" target="_blank" rel="noopener" href="${waLink(`Hi ${SHOP.name}, I'm interested in "${p.name}" (${money(p.price)}). Is it available?`)}">Ask on WhatsApp</a>
        </div>
        <div class="pd-meta"><div><b>Fabric:</b> ${esc(p.fabric)}</div><div><b>Custom stitching:</b> Available - message us your measurements</div><div><b>Shipping:</b> Free above ${money(SHOP.freeShippingAbove)}</div></div>
      </div>
    </div>
    <div id="related"></div>`;

  const pick = (box, set) => $$('.opt', $(box)).forEach(o => o.onclick = () => { $$('.opt', $(box)).forEach(x => x.classList.remove('on')); o.classList.add('on'); set(o.textContent); });
  if ($('#sizes')) pick('#sizes', v => size = v);
  if ($('#colors')) pick('#colors', v => color = v);
  $('#plus').onclick = () => { qty = Math.min(10, qty + 1); $('#qv').textContent = qty; };
  $('#minus').onclick = () => { qty = Math.max(1, qty - 1); $('#qv').textContent = qty; };
  $('#add').onclick = () => { Cart.add(p.id, { size, color, qty }); toast('Added to cart'); };
  $('#buy').onclick = () => { Cart.add(p.id, { size, color, qty }); location.href = 'cart.html'; };

  let rel = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id);
  if (rel.length < 4) rel = [...rel, ...PRODUCTS.filter(x => x.category !== p.category && x.id !== p.id)];
  $('#related').innerHTML = `<div class="sec-head" style="margin-top:20px"><span class="eyebrow">You may also like</span><h2>Related Pieces</h2></div>
    <div class="pgrid h-mobile" style="padding-bottom:90px">${rel.slice(0, 4).map(productCard).join('')}</div>`;
})();
