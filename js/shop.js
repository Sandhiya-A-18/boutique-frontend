/* Shop page: category chips, search, price filter, sort */
(() => {
  const state = { cat: qs.get('category') || '', q: qs.get('q') || '', price: '', sort: '' };
  $('#q').value = state.q;

  $('#chips').innerHTML = [['', 'All'], ...CATEGORIES.map(c => [c.name, c.name])]
    .map(([v, t]) => `<button class="chip ${state.cat === v ? 'on' : ''}" data-cat="${esc(v)}">${esc(t)}</button>`).join('');

  function render() {
    let list = PRODUCTS.filter(p => {
      if (state.cat && p.category !== state.cat) return false;
      if (state.q && ![p.name, p.category, p.fabric, p.description].join(' ').toLowerCase().includes(state.q.toLowerCase())) return false;
      if (state.price) { const [lo, hi] = state.price.split('-').map(Number); if (p.price < lo || p.price > hi) return false; }
      return true;
    });
    if (state.sort === 'low') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'high') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    $('#count').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    $('#grid').innerHTML = list.length ? list.map(productCard).join('')
      : '<div class="empty"><h3>No products found</h3>Try a different search or clear the filters.</div>';
    try { const p = new URLSearchParams(); if (state.cat) p.set('category', state.cat); if (state.q) p.set('q', state.q); history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '')); } catch { /* ignore */ }
  }

  $('#chips').onclick = e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    state.cat = b.dataset.cat;
    $$('#chips .chip').forEach(c => c.classList.toggle('on', c === b));
    render();
  };
  let t; $('#q').oninput = e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value.trim(); render(); }, 250); };
  $('#price').onchange = e => { state.price = e.target.value; render(); };
  $('#sort').onchange = e => { state.sort = e.target.value; render(); };
  render();
})();
