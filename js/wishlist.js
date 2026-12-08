/* Wishlist page */
(() => {
  const list = Wish.get().map(getProduct);
  $('#grid').innerHTML = list.length ? list.map(productCard).join('')
    : '<div class="empty"><h3>Nothing saved yet</h3><p>Tap the heart on any product to save it here.</p><br><a class="btn" href="shop.html">Browse Products</a></div>';
})();
