/* Home page */
(() => {
  $('#heroImg').src = SHOP.heroImage || $('#heroImg').src;
  $('#heroDesc').textContent = SHOP.description;
  $('#storyImg').src = SHOP.storyImage || $('#storyImg').src;
  $('#offerText').textContent = SHOP.offerText;
  $('#offerTitle').innerHTML = SHOP.offerTitle.split(' ').map((w, i) => i === 1 ? `<em>${esc(w)}</em>` : esc(w)).join(' ');

  /* categories */
  const sc = $('#catScroll');
  sc.innerHTML = CATEGORIES.map(c => `
    <a class="ccard" draggable="false" href="shop.html?category=${encodeURIComponent(c.name)}">
      <img draggable="false" loading="lazy" src="${esc(c.image)}" alt="${esc(c.name)}" onerror="imgFail(this)">
      <div class="cinfo"><h3>${esc(c.name)}</h3><span>${esc(c.blurb)}</span><i>Explore</i></div>
    </a>`).join('');
  enableHScroll(sc, $('#catPrev'), $('#catNext'));

  /* featured products (4 on desktop, swipe row on mobile) */
  $('#featured').innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join('');

  /* contact */
  $('#contactList').innerHTML = `
    <li>${ICON.pin}<div><b>Address</b>${esc(SHOP.address)}</div></li>
    <li>${ICON.phone}<div><b>Phone</b><a href="${telLink()}">${esc(SHOP.phone)}</a></div></li>
    <li>${ICON.mail}<div><b>Email</b><a href="mailto:${esc(SHOP.email)}">${esc(SHOP.email)}</a></div></li>
    <li>${ICON.clock}<div><b>Hours</b>${esc(SHOP.hours)}</div></li>
    ${[['instagram', 'Instagram'], ['facebook', 'Facebook'], ['youtube', 'YouTube']].filter(([k]) => SHOP[k]).map(([k, n]) =>
      `<li>${ICON[k]}<div><b>${n}</b><a href="${esc(SHOP[k])}" target="_blank" rel="noopener">Follow us</a></div></li>`).join('')}`;
  $('#waBtn').href = waLink();
  $('#mapFrame').src = mapSrc();

  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const msg = `Hi ${SHOP.name}, I am ${$('#cn').value.trim()} (${$('#cp').value.trim()}).\n${$('#ct').value}: ${$('#cm').value.trim()}`;
    window.open(waLink(msg), '_blank', 'noopener');
    e.target.reset();
    toast('Opening WhatsApp...');
  });
})();
