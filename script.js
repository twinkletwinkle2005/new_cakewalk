/* =========================================================
   CAKÉ – storefront logic
   Edit PRODUCTS, FLAVOURS and prices below to suit your shop.
   ========================================================= */

const CUSTOMISATION_FEE = 50; // ₹ per item

const FLAVOURS = [
  'Strawberry', 'Vanilla', 'Chocolate', 'Blueberry', 'Oreo Crème',
  'Biscoff Cheesecake', 'Coffee Delight', 'Coconut Crunch',
  'Dark Black Forest', 'Classic Black Forest (Vanilla / Red)',
  'Dark Choco Crunch with Hazelnut','brownie blast','pistachio'
];

// Flavours that make sense for each type of bake (by category).
// To give one product its own list, add a `flavours: [...]` field to that product.
const FLAVOUR_SETS = {
  cookies:      ['Chocolate Chip', 'Double Chocolate', 'Oreo Crème', 'Biscoff', 'Red Velvet', 'Coconut Crunch', 'Dark Choco Crunch with Hazelnut'],
  brownies:     ['Classic Chocolate', 'Brownie Blast', 'Walnut', 'Dark Choco Crunch with Hazelnut', 'Oreo Crème', 'Biscoff'],
  macarons:     ['Salted Caramel', 'Pistachio', 'Vanilla', 'Strawberry', 'Chocolate', 'Coffee Delight', 'Blueberry'],
  cakes:        ['Chocolate', 'Vanilla', 'Strawberry', 'Blueberry', 'Pistachio', 'Coffee Delight', 'Biscoff Cheesecake', 'Dark Black Forest', 'Classic Black Forest (Vanilla / Red)', 'Dark Choco Crunch with Hazelnut'],
  'Bento cake': ['Biscoff Cheesecake', 'Dark Chocolate', 'Strawberry', 'Vanilla', 'Blueberry', 'Oreo Crème', 'Coffee Delight', 'Dark Black Forest', 'Classic Black Forest (Vanilla / Red)'],
  treats:       ['Chocolate', 'Strawberry', 'Raspberry', 'Blueberry', 'Vanilla', 'Oreo Crème', 'Biscoff']
};
// Overrides for specific products (by id)
// An empty list [] means the product has NO flavour dropdown.
const FLAVOUR_BY_ID = {
  'brownies':         ['Classic Chocolate', 'Walnut'],
  'macarons':         ['Salted Caramel', 'Pistachio', 'Chocolate'],
  'cookies-assorted': ['Chocolate Chip', 'Oreo Crème', 'Red Velvet', 'Biscoff', 'Coconut Crunch'],
  'cookies-platter':  ['Chocolate Chip', 'Oreo Crème', 'Red Velvet', 'Biscoff', 'Coconut Crunch'],
  'cookies-jar':      [],
  'cake-choco':       [],
  'cake-stack':       [],
  'tarts':            ['Strawberry', 'Raspberry', 'Blueberry'],
  'tarts-2':          ['Strawberry', 'Raspberry', 'Blueberry'],
  'donuts':  ['Chocolate Glaze', 'Strawberry', 'Vanilla Glaze', 'Oreo Crème', 'Biscoff'],
  'muffins': ['Chocolate Chip', 'Double Chocolate', 'Blueberry', 'Vanilla']
};
const flavoursFor = p => p.flavours || (p.id in FLAVOUR_BY_ID ? FLAVOUR_BY_ID[p.id] : (FLAVOUR_SETS[p.cat] || FLAVOURS));

// Size options
const BOX_SIZES = [
  { label: 'Box of 4', mult: 0 },
  { label: 'Box of 6', mult: 1 },
  { label: 'Box of 10', mult: 2 }
];
const CAKE_SIZES = [
  { label: '0.5 lb/226 g', mult: 0 },
  { label: '1 lb /453 g', mult: 1 }
];
const BENTO_SIZES = [
  { label: 'Bento (0.33 lb/150 g)', mult: 0 }
];

const sizesFor = p => {
  if (p.type === 'cake') return CAKE_SIZES;
  if (p.type === 'bento') return BENTO_SIZES;
  return BOX_SIZES;
  };
  const unitLabel = p => (p.type === 'box' ? 'box' : 'cake');


// prices: array matching the size list (box: 4 / 6 / 10, cake: 0.5 lb / 1 lb)
const PRODUCTS = [
  { id: 'cookies-classic', name: 'Signature Cookies',   cat: 'cookies',    type: 'box',  prices: [399, 549, 849], img: 'image/box_cokie.jpg',  desc: 'Soft-centred, chunky chocolate cookies baked fresh.', best: true },
  { id: 'cookies-assorted', name: 'Love Cravings Box', cat: 'cookies',   type: 'box',  prices: [429, 579, 899], img: 'image/6box.jpg',       desc: 'Cookies, brownies &  macarons in one gift box.' },
  { id: 'cookies-stuffed', name: 'Stuffed Cookies',     cat: 'cookies',    type: 'box',  prices: [449, 629, 979], img: 'image/cookies_indulged.jpeg',    desc: 'Oreo, Biscoff, Nutella & pistachio centres.', best: true },
  { id: 'cookies-jar',     name: 'Almond Choco Cookies', cat: 'cookies',   type: 'box',  prices: [419, 589, 899], img: 'image/almond.jpg',        desc: 'Crunchy almonds, dark chocolate chip .' },
  { id: 'cookies-platter', name: 'Cookie Platter',      cat: 'cookies',    type: 'box',  prices: [459, 639, 999], img: 'image/box_cook.jpeg',  desc: 'A mixed assortment for sharing.' },
  { id: 'brownies',        name: 'Fudgy Choco Brownies', cat: 'brownies',  type: 'box',  prices: [349, 479, 729], img: 'image/brownie.jpeg',           desc: 'Dense, glossy ganache-topped brownies.', best: true },
  { id: 'macarons',        name: 'Salted Caramel Macarons', cat: 'macarons', type: 'box', prices: [449, 649, 999], img: 'image/salted.jpg',           desc: 'Delicate shells with silky caramel & chocolate fillings.', best: true },
  { id: 'cake',            name: 'Pistachio cake',          cat: 'cakes',     type: 'box', prices: [329, 459, 699], img: 'image/pista.jpg',         desc: 'Buttery shortbread dipped in dark chocolate & pistachio.' },
  { id: 'cake-choco',      name: 'Chocolate Strawberry Cake', cat: 'cakes',    type: 'cake', prices: [499, 899],      img: 'image/cakes.jpeg',         desc: 'Moist cocoa sponge, ganache & fresh strawberries.',  },
  { id: 'cake-stack',      name: 'Strawberry Cream Cake',       cat: 'cakes',    type: 'cake', prices: [459, 849],      img: 'image/creamcake.jpg',   desc: 'Fluffy layers, whipped cream & fresh berries.' },
  { id: 'tarts',           name: 'Chocolate strawberry Tarts',        cat: 'treats',   type: 'box',  prices: [379, 529, 819], img: 'image/strawberry.jpg',             desc: 'Crisp tart shell, ganache, fresh berries.' },
  { id: 'tarts-2',         name: 'Ganache Raspberry Tarts',           cat: 'treats',   type: 'box',  prices: [389, 539, 829], img: 'image/strawbeery_chco tart.jpg',             desc: 'Golden shell, dark ganache, powdered sugar.' },
  { id: 'donuts',          name: 'Luxe Dough Donuts',              cat: 'treats',   type: 'box',  prices: [399, 569, 879], img: 'image/doughnut.jpg',             desc: 'Flavourfull doughnuts with strawberries & drizzles.' },
  { id: 'muffins',         name: 'Choco Chip Muffins',             cat: 'treats',    type: 'box',  prices: [299, 419, 649], img: 'image/muffin.jpeg',            desc: 'Bakery-style muffins loaded with chocolate chips.',best: true },
  { id: 'Bento-biscoff ',  name: 'Biscoff Bento Cake',             cat: 'Bento cake', type:'bento',prices: [299],          img: 'image/Biscoff33.jpg',        desc: 'cakes for small gathering or just for you.'},
  { id: 'Bento-choco',     name: 'Dark Choco Bento Cake',          cat: 'Bento cake',  type:'bento', prices: [299],        img: 'image/bento.jpg',        desc: 'cakes for small gathering or just for you.',best: true } 
];

const COUPONS = {
  BLACK10: { pct: 10, onlineOnly: false, label: '10% off applied' },
  BLACK15: { pct: 15, onlineOnly: true,  label: '15% online-order discount applied' }
};

/* ---------------- helpers ---------------- */
const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rupee = n => '₹' + n.toLocaleString('en-IN');


function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------------- product cards ---------------- */
function cardHTML(p) {
  const sizes = sizesFor(p);
  const label = p.type === 'cake' ? 'Weight' : p.type === 'bento' ? 'Size' : 'Quantity';
  return  `
  <article class="card" data-id="${p.id}">
    <div class="card-img">
      ${p.best ? '<span class="badge">BESTSELLER</span>' : ''}
      <img src="${p.img}" alt="${p.name}" loading="lazy"
           onerror="this.style.display='none'" />
    </div>
    <div class="card-body">
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>

      <label class="field">${label}
        <select class="sel-size">
          ${sizes.map((s, i) => `<option value="${i}">${s.label} — ${rupee(p.prices[i])}</option>`).join('')}
        </select>
      </label>

      ${flavoursFor(p).length ? `
      <label class="field">Flavour
        <select class="sel-flavour">
          ${flavoursFor(p).map(f => `<option>${f}</option>`).join('')}
        </select>
      </label>` : ''}

      <label class="custom-row">
        <input type="checkbox" class="chk-custom" />
        Customise it (+${rupee(CUSTOMISATION_FEE)})
      </label>
      <input type="text" class="custom-note" placeholder="Name on cake / message / special request" />

      <div class="card-foot">
        <div class="price"><span class="price-val"></span><small> /${unitLabel(p)}</small></div>
      </div>
    </div>
  </article>`;
}

function updateCardPrice(card) {
  const p = PRODUCTS.find(x => x.id === card.dataset.id);
  const idx = +$('.sel-size', card).value;
  const custom = $('.chk-custom', card).checked;
  $('.price-val', card).textContent = rupee(p.prices[idx] + (custom ? CUSTOMISATION_FEE : 0));
}

function bindCards(root) {
  $$('.card', root).forEach(card => {
    updateCardPrice(card);
    $('.sel-size', card).addEventListener('change', () => updateCardPrice(card));
    $('.chk-custom', card).addEventListener('change', e => {
      $('.custom-note', card).classList.toggle('show', e.target.checked);
      updateCardPrice(card);
    });
  });
}

function renderBestsellers() {
  const el = $('#bestsellerGrid');
  el.innerHTML = PRODUCTS.filter(p => p.best).map(cardHTML).join('');
  bindCards(el);
}

let activeCat = 'all';
let searchTerm = '';

function renderProducts() {
  const el = $('#productGrid');
  const list = PRODUCTS.filter(p => {
    const catOk = activeCat === 'all' || p.cat === activeCat;
    const q = searchTerm.trim().toLowerCase();
    const qOk = !q || (p.name + ' ' + p.cat + ' ' + p.desc).toLowerCase().includes(q);
    return catOk && qOk;
  });
  el.innerHTML = list.map(cardHTML).join('');
  $('#noResults').hidden = list.length > 0;
  bindCards(el);
}

function setCategory(cat) {
  activeCat = cat;
  $$('#filters .chip').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
  renderProducts();
}

$('#filters').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (chip) setCategory(chip.dataset.cat);
});

$$('.mood-card').forEach(btn =>
  btn.addEventListener('click', () => {
    setCategory(btn.dataset.filter);
    $('#shop').scrollIntoView({ behavior: 'smooth' });
  })
);

/* ---------------- search ---------------- */
// (search box removed from the header)

/* ---------------- cart ---------------- */
let cart = JSON.parse(localStorage.getItem('cakeCart') || '[]');
let coupon = null;

function saveCart() { localStorage.setItem('cakeCart', JSON.stringify(cart)); }

function addToCart(card) {
  const p = PRODUCTS.find(x => x.id === card.dataset.id);
  const sizeIdx = +$('.sel-size', card).value;
  const flavourEl = $('.sel-flavour', card);
  const flavour = flavourEl ? flavourEl.value : '';
  const custom = $('.chk-custom', card).checked;
  const note = custom ? $('.custom-note', card).value.trim() : '';
  const unit = p.prices[sizeIdx] + (custom ? CUSTOMISATION_FEE : 0);
  const size = sizesFor(p)[sizeIdx].label;

  const key = [p.id, size, flavour, custom, note].join('|');
  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty++;
  else cart.push({ key, id: p.id, name: p.name, img: p.img, size, flavour, custom, note, unit, qty: 1 });

  saveCart();
  renderCart();
  toast(`${p.name} added to cart 🛒`);
}

function totals() {
  const sub = cart.reduce((s, i) => s + i.unit * i.qty, 0);
  let disc = 0;
  const online = $('#payOnline').checked;
  if (coupon && (!coupon.onlineOnly || online)) disc = Math.round(sub * coupon.pct / 100);
  return { sub, disc, total: sub - disc };
}

function renderCart() {
  const box = $('#cartItems');
  const cc = $('#cartCount');
  if (cc) cc.textContent = cart.reduce((s, i) => s + i.qty, 0);

  if (!cart.length) {
    box.innerHTML = '<p class="empty-cart">Your cart is empty.<br/>Add something sweet </p>';
  } else {
    box.innerHTML = cart.map((i, n) => `
      <div class="cart-line">
        <img src="${i.img}" alt="" onerror="this.style.visibility='hidden'" />
        <div class="info">
          <strong>${i.name}</strong>
          ${i.size}${i.flavour ? ' · ' + i.flavour : ''}
          ${i.custom ? `<br/><em>Customised (+${rupee(CUSTOMISATION_FEE)})${i.note ? ': ' + escapeHTML(i.note) : ''}</em>` : ''}
          <div class="qty">
            <button data-act="dec" data-n="${n}">−</button>
            <span>${i.qty}</span>
            <button data-act="inc" data-n="${n}">+</button>
          </div>
        </div>
        <div class="line-price">
          <span>${rupee(i.unit * i.qty)}</span>
          <button class="remove" data-act="rm" data-n="${n}">Remove</button>
        </div>
      </div>`).join('');
  }

  const t = totals();
  $('#subTotal').textContent = rupee(t.sub);
  $('#discount').textContent = '−' + rupee(t.disc);
  $('#grandTotal').textContent = rupee(t.total);

  // coupon message
  const msg = $('#couponMsg');
  if (coupon) {
    if (coupon.onlineOnly && !$('#payOnline').checked) {
      msg.textContent = 'Tick “I’ll pay online” to unlock this 15% offer.';
      msg.classList.remove('ok');
    } else {
      msg.textContent = coupon.label;
      msg.classList.add('ok');
    }
  }
}

function escapeHTML(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

$('#cartItems').addEventListener('click', e => {
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  const n = +b.dataset.n;
  if (b.dataset.act === 'inc') cart[n].qty++;
  if (b.dataset.act === 'dec') cart[n].qty = Math.max(1, cart[n].qty - 1);
  if (b.dataset.act === 'rm') cart.splice(n, 1);
  saveCart();
  renderCart();
});

$('#applyCoupon').addEventListener('click', () => {
  const code = $('#couponInput').value.trim().toUpperCase();
  const msg = $('#couponMsg');
  if (COUPONS[code]) {
    coupon = COUPONS[code];
    renderCart();
  } else {
    coupon = null;
    msg.textContent = 'Invalid coupon code.';
    msg.classList.remove('ok');
    renderCart();
    msg.textContent = 'Invalid coupon code.';
  }
});
$('#payOnline').addEventListener('change', renderCart);

$('#checkoutBtn').addEventListener('click', () => {
  if (!cart.length) return toast('Your cart is empty');
  // TODO: connect to your payment gateway / backend here
  toast('Order placed! (demo) 🎉');
  cart = []; coupon = null; $('#couponInput').value = '';
  saveCart(); renderCart(); closeCart();
});

function openCart()  { $('#cartDrawer').classList.add('open'); $('#overlay').classList.add('show'); }
function closeCart() { $('#cartDrawer').classList.remove('open'); $('#overlay').classList.remove('show'); }
const cartBtn = $('#cartBtn');
if (cartBtn) cartBtn.addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
$('#overlay').addEventListener('click', closeCart);

/* ---------------- hero slider (2 s) ---------------- */
(function heroSlider() {
  const slides = $$('#heroSlider .slide');
  const dotsBox = $('#heroDots');
  let cur = 0;
  slides.forEach((_, i) => dotsBox.appendChild(document.createElement('span')));
  const dots = $$('span', dotsBox);

  function show(n) {
    slides[cur].classList.remove('active'); dots[cur].classList.remove('active');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('active'); dots[cur].classList.add('active');
  }
  dots[0].classList.add('active');
  setInterval(() => show(cur + 1), 2000);
})();

/* ---------------- query form ---------------- */
$('#queryFab').addEventListener('click', () => {
  const open = $('#queryForm').classList.toggle('open');
  $('#queryFab').setAttribute('aria-expanded', open);
});
$('#queryClose').addEventListener('click', () => $('#queryForm').classList.remove('open'));

// The CONTACT link in the header opens the same questions form
$('#navContact').addEventListener('click', e => {
  e.preventDefault();
  $('#queryForm').classList.add('open');
  $('#queryFab').setAttribute('aria-expanded', true);
  $('#qName').focus();
});

$('#queryForm').addEventListener('submit', e => {
  e.preventDefault();
  // TODO: send to your backend / email service
  $('#queryMsg').textContent = 'Thank you! We’ll get back to you shortly.';
  e.target.reset();
});

/* ---------------- mobile nav ---------------- */
$('#menuToggle').addEventListener('click', () => $('#mainNav').classList.toggle('open'));
$$('#mainNav a').forEach(a => a.addEventListener('click', () => $('#mainNav').classList.remove('open')));

/* ---------------- init ---------------- */
renderBestsellers();
renderProducts();
renderCart();
