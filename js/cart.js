/* Cart page (localStorage). Checkout = send the order on WhatsApp (no backend). */
function drawCart() {
  const c = Cart.get(), w = $('#cartWrap');
  if (!c.length) {
    w.className = 'container';
    w.innerHTML = '<div class="empty" style="padding:110px 0"><h3>Your cart is empty</h3><p>Add something beautiful to it.</p><br><a class="btn" href="shop.html">Continue Shopping</a></div>';
    return;
  }
  w.className = 'container cart-wrap';
  const sub = Cart.subtotal(), ship = shippingFor(sub);
  w.innerHTML = `
    <div>${c.map((l, i) => {
      const p = getProduct(l.id);
      return `<div class="line">
        <a href="product.html?id=${p.id}"><img src="${esc(p.image)}" alt="" onerror="imgFail(this)"></a>
        <div><h4><a href="product.html?id=${p.id}">${esc(p.name)}</a></h4>
          <small>${l.size ? 'Size: ' + esc(l.size) : ''}${l.color ? ' • ' + esc(l.color) : ''}</small>
          <div class="price" style="margin:6px 0 10px">${money(p.price)}</div>
          <div class="qty"><button data-a="m" data-i="${i}" aria-label="Less">−</button><span>${l.qty}</span><button data-a="p" data-i="${i}" aria-label="More">+</button></div></div>
        <div style="text-align:right"><b style="font-weight:400">${money(p.price * l.qty)}</b><br><button class="rm" data-a="r" data-i="${i}">Remove</button></div>
      </div>`; }).join('')}
      <p style="margin-top:20px"><a href="shop.html" class="btn btn-outline btn-sm">← Continue Shopping</a> <button class="btn btn-outline btn-sm" id="clear">Clear Cart</button></p>
    </div>
    <div class="summary">
      <h3>Order Summary</h3>
      <div class="row"><span>Subtotal</span><span>${money(sub)}</span></div>
      <div class="row"><span>Shipping</span><span>${ship ? money(ship) : 'Free'}</span></div>
      <div class="row total"><span>Total</span><span>${money(sub + ship)}</span></div>
      ${ship ? `<p class="note">Add ${money(SHOP.freeShippingAbove - sub)} more for free shipping.</p>` : '<p class="note">You have free shipping.</p>'}
      <div class="field"><label for="dd">Delivery name &amp; address</label><textarea id="dd" placeholder="Name, address, pincode, phone"></textarea></div>
      <a class="btn btn-block wa-btn" id="checkout" target="_blank" rel="noopener">Place Order on WhatsApp</a>
      <p class="note" style="margin-top:14px">We confirm availability and payment details on WhatsApp.</p>
    </div>`;
  const msg = () => {
    const lines = Cart.get().map((l, k) => { const p = getProduct(l.id); return `${k + 1}. ${p.name} (${[l.size && 'Size: ' + l.size, l.color && 'Colour: ' + l.color].filter(Boolean).join(', ')}) x ${l.qty} - ${money(p.price * l.qty)}`; });
    return `Hello ${SHOP.name}, I'd like to place this order:\n\n${lines.join('\n')}\n\nSubtotal: ${money(sub)}\nShipping: ${ship ? money(ship) : 'Free'}\nTotal: ${money(sub + ship)}\n\nDelivery details: ${$('#dd').value.trim() || '(will share)'}`;
  };
  $('#checkout').addEventListener('click', e => { e.currentTarget.href = waLink(msg()); });
  $('#clear').onclick = () => { Cart.clear(); drawCart(); };
}
$('#cartWrap').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const i = +b.dataset.i, l = Cart.get()[i];
  if (b.dataset.a === 'p') Cart.setQty(i, l.qty + 1);
  if (b.dataset.a === 'm') Cart.setQty(i, l.qty - 1);
  if (b.dataset.a === 'r') Cart.remove(i);
  drawCart();
});
drawCart();
