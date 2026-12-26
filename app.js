/* =========================================================
   BurgerKaur — Ratia, Haryana
   Interactive Menu & Direct WhatsApp Ordering
   ========================================================= */

const WHATSAPP_NUMBER = '918059681313';

const MENU_ITEMS = [
  // Burgers
  { id: 'bg-classic', name: 'Crispy Aloo Tikki Burger', cat: 'Burgers', price: 69, bestseller: false, desc: 'Golden spiced potato patty, shredded lettuce, onion rings, tangy house mayo in a toasted bun.' },
  { id: 'bg-cheese', name: 'Double Cheese Crunch Burger', cat: 'Burgers', price: 119, bestseller: true, desc: 'Extra-crispy veg patty layered with melted cheddar, fresh tomato, pickles, and signature smoky sauce.' },
  { id: 'bg-paneer', name: 'Spicy Paneer Supreme', cat: 'Burgers', price: 149, bestseller: true, desc: 'Crispy herb-crusted paneer slab, peri-peri mayo, crunchy slaw, and toasted sesame brioche bun.' },
  { id: 'bg-maharaja', name: 'BurgerKaur Special Tower', cat: 'Burgers', price: 169, bestseller: false, desc: 'Double stacked patty, double cheese slice, jalapeños, caramelized onions, and house garlic dip.' },

  // Wraps
  { id: 'wr-paneer', name: 'Spicy Paneer Tikka Wrap', cat: 'Wraps', price: 139, bestseller: true, desc: 'Our crowd favourite — smoky charred paneer cubes, melted cheese, crisp cabbage, and mint mayo.' },
  { id: 'wr-veggie', name: 'Crispy Veggie Crunch Wrap', cat: 'Wraps', price: 99, bestseller: false, desc: 'Seasoned crispy strips, cucumber, red onions, and zesty chipotle dressing in a grilled tortilla.' },
  { id: 'wr-mex', name: 'Peri-Peri Corn & Cheese Wrap', cat: 'Wraps', price: 129, bestseller: false, desc: 'Sweet corn, capsicum, jalapeños, and molten cheese toasted golden on the flat grill.' },

  // Pizza
  { id: 'pz-margh', name: 'Classic Margherita (8")', cat: 'Pizza', price: 149, bestseller: false, desc: 'House tomato basil sauce loaded with bubbling mozzarella and hand-crushed oregano.' },
  { id: 'pz-loaded', name: 'Loaded Paneer Tikka Pizza (8")', cat: 'Pizza', price: 229, bestseller: true, desc: 'Blistered golden crust topped with spiced paneer, bell peppers, sweet corn, olives, and extra cheese.' },
  { id: 'pz-farm', name: 'Tohana Road Farmfresh (8")', cat: 'Pizza', price: 199, bestseller: false, desc: 'Crisp onion, green & yellow capsicum, red paprika, golden corn, and herb mozzarella.' },
  { id: 'pz-corn', name: 'Golden Corn & Cheese (8")', cat: 'Pizza', price: 169, bestseller: false, desc: 'Simple, cheesy, and comforting — double mozzarella blanket with sweet buttered corn.' },

  // Sides
  { id: 'sd-garlic', name: 'Cheesy Stuffed Garlic Bread', cat: 'Sides', price: 129, bestseller: true, desc: 'Warm herb-buttered breadsticks stuffed with molten mozzarella, chili flakes, and creamy dip.' },
  { id: 'sd-fries', name: 'Peri-Peri Crinkle Fries', cat: 'Sides', price: 99, bestseller: false, desc: 'Crispy golden crinkle-cut fries tossed hot in spicy peri-peri seasoning.' },
  { id: 'sd-cheesefries', name: 'Loaded Cheese Fries', cat: 'Sides', price: 129, bestseller: false, desc: 'Crinkle fries drizzled generously with warm cheddar sauce, jalapeños, and oregano.' },

  // Coffee & Drinks
  { id: 'dr-coldcoffee', name: 'Signature Thick Cold Coffee', cat: 'Coffee & Drinks', price: 109, bestseller: true, desc: 'Rich roasted coffee blended thick and frosty with milk, chocolate swirl, and velvety foam.' },
  { id: 'dr-mojito', name: 'Fresh Mint Virgin Mojito', cat: 'Coffee & Drinks', price: 89, bestseller: true, desc: 'Sparkling soda muddled with garden mint leaves, fresh lime slices, and crushed ice.' },
  { id: 'dr-hazelnut', name: 'Hazelnut Iced Latte', cat: 'Coffee & Drinks', price: 129, bestseller: false, desc: 'Smooth chilled espresso balanced with toasted hazelnut sweetness and creamy milk.' },
  { id: 'dr-blue', name: 'Blue Lagoon Cooler', cat: 'Coffee & Drinks', price: 99, bestseller: false, desc: 'Chilled citrus sparkle served tall over ice — crisp refreshment for Ratia afternoons.' },

  // Combos
  { id: 'cb-student', name: 'Student Snack Combo', cat: 'Combos', price: 149, desc: 'Crispy Aloo Tikki Burger + Salted Fries + Virgin Mint Mojito' },
  { id: 'cb-friends', name: 'Friends Hangout Pack', cat: 'Combos', price: 399, desc: '2 Double Cheese Burgers + 1 Paneer Wrap + Peri-Peri Fries + 2 Cold Coffees' },
  { id: 'cb-family', name: 'Family Pizza Feast', cat: 'Combos', price: 549, desc: 'Loaded Paneer Pizza + Farmfresh Pizza + Stuffed Garlic Bread + 2 Mojitos' }
];

const CATEGORIES = ['All', 'Burgers', 'Wraps', 'Pizza', 'Sides', 'Coffee & Drinks'];

let activeCategory = 'All';
let orderType = 'Delivery';
const cart = new Map();

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function getItemById(id) {
  return MENU_ITEMS.find((i) => i.id === id);
}

function getCartStats() {
  let count = 0;
  let total = 0;
  cart.forEach((qty, id) => {
    const item = getItemById(id);
    if (item && qty > 0) {
      count += qty;
      total += item.price * qty;
    }
  });
  return { count, total };
}

function formatINR(num) {
  return `₹${num.toLocaleString('en-IN')}`;
}

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function updateQty(id, delta) {
  const current = cart.get(id) || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    cart.delete(id);
  } else {
    cart.set(id, next);
  }
  const item = getItemById(id);
  if (delta > 0 && current === 0 && item) {
    showToast(`Added ${item.name} to order`);
  }
  syncAllUI();
}

function renderFilters() {
  const wrap = $('#filterTabs');
  wrap.innerHTML = CATEGORIES.map(
    (cat) =>
      `<button type="button" class="filter-tab ${cat === activeCategory ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
  ).join('');
  wrap.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderMenu();
    });
  });
}

function renderControlHTML(id, label = '+ Add') {
  const qty = cart.get(id) || 0;
  if (qty === 0) {
    return `<button type="button" class="add-btn" data-add="${id}" aria-label="Add to order">${label}</button>`;
  }
  return `
    <div class="qty-ctrl" role="group" aria-label="Quantity selector">
      <button type="button" data-dec="${id}" aria-label="Decrease quantity">−</button>
      <span>${qty}</span>
      <button type="button" data-inc="${id}" aria-label="Increase quantity">+</button>
    </div>
  `;
}

function renderMenu() {
  const grid = $('#menuGrid');
  const items = MENU_ITEMS.filter(
    (item) => item.cat !== 'Combos' && (activeCategory === 'All' || item.cat === activeCategory)
  );
  grid.innerHTML = items
    .map(
      (item) => `
      <article class="menu-item">
        <div class="menu-item-info">
          <div class="menu-item-head">
            <span class="veg-mark" title="100% Vegetarian"></span>
            <h3 class="menu-item-name">${item.name}</h3>
            ${item.bestseller ? '<span class="bestseller-dot">Popular</span>' : ''}
          </div>
          <p class="menu-item-desc">${item.desc}</p>
        </div>
        <div class="menu-item-action">
          <span class="menu-item-price">${formatINR(item.price)}</span>
          ${renderControlHTML(item.id)}
        </div>
      </article>
    `
    )
    .join('');
}

function syncSignatureButtons() {
  $$('[data-sig-ctrl]').forEach((slot) => {
    const id = slot.dataset.sigCtrl;
    slot.innerHTML = renderControlHTML(id, '+ Add to Order');
  });
}

function renderCartDrawer() {
  const { count, total } = getCartStats();
  const listWrap = $('#cartList');
  const emptyEl = $('#cartEmpty');
  const detailsEl = $('#orderDetails');
  const footEl = $('#drawerFoot');

  $('#navBagCount').textContent = count;
  $('#floatCartCount').textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  $('#floatCartTotal').textContent = formatINR(total);
  $('#summarySubtotal').textContent = formatINR(total);
  $('#summaryTotal').textContent = formatINR(total);

  const floatBar = $('#floatCart');
  if (count > 0 && !$('#drawer').classList.contains('open')) {
    floatBar.classList.add('visible');
  } else {
    floatBar.classList.remove('visible');
  }

  if (count === 0) {
    emptyEl.style.display = 'block';
    listWrap.innerHTML = '';
    detailsEl.style.display = 'none';
    footEl.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  detailsEl.style.display = 'flex';
  footEl.style.display = 'block';

  const rows = [];
  cart.forEach((qty, id) => {
    const item = getItemById(id);
    if (!item) return;
    rows.push(`
      <div class="cart-row">
        <div>
          <div class="cart-row-name">${item.name}</div>
          <div class="cart-row-price">${formatINR(item.price)} × ${qty} = ${formatINR(item.price * qty)}</div>
        </div>
        <div class="qty-ctrl">
          <button type="button" data-dec="${id}" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button type="button" data-inc="${id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `);
  });
  listWrap.innerHTML = rows.join('');
}

function syncAllUI() {
  renderMenu();
  syncSignatureButtons();
  renderCartDrawer();
}

function openDrawer() {
  $('#drawer').classList.add('open');
  $('#drawerBackdrop').classList.add('open');
  $('#floatCart').classList.remove('visible');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  $('#drawer').classList.remove('open');
  $('#drawerBackdrop').classList.remove('open');
  document.body.style.overflow = '';
  renderCartDrawer();
}

function buildWhatsAppOrderURL() {
  const { total } = getCartStats();
  const name = $('#custName').value.trim() || 'Guest';
  const address = $('#custAddress').value.trim();
  const note = $('#custNote').value.trim();

  const lines = [
    'Hello Burger Kaur Ratia! 🍔 (EAT IT, repEAT IT)',
    `I'd like to place a *${orderType}* order:`,
    ''
  ];

  cart.forEach((qty, id) => {
    const item = getItemById(id);
    if (item) {
      lines.push(`• ${qty}× ${item.name} — ${formatINR(item.price * qty)}`);
    }
  });

  lines.push('');
  lines.push(`*Estimated Total: ${formatINR(total)}*`);
  lines.push(`*Name:* ${name}`);
  if (address) {
    const label = orderType === 'Delivery' ? 'Address / Area' : orderType === 'Dine-in' ? 'Table / Time' : 'Pickup Time';
    lines.push(`*${label}:* ${address}`);
  }
  if (note) lines.push(`*Note:* ${note}`);
  lines.push('');
  lines.push('Please confirm availability & final bill. Thank you!');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function initEvents() {
  // Delegated add / increment / decrement
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) return updateQty(add.dataset.add, 1);

    const inc = e.target.closest('[data-inc]');
    if (inc) return updateQty(inc.dataset.inc, 1);

    const dec = e.target.closest('[data-dec]');
    if (dec) return updateQty(dec.dataset.dec, -1);

    const combo = e.target.closest('[data-combo]');
    if (combo) {
      updateQty(combo.dataset.combo, 1);
      openDrawer();
    }
  });

  // Drawer open/close
  $('#openBagBtn').addEventListener('click', openDrawer);
  $('#openFloatCartBtn').addEventListener('click', openDrawer);
  $('#closeDrawerBtn').addEventListener('click', closeDrawer);
  $('#drawerBackdrop').addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#drawer').classList.contains('open')) closeDrawer();
  });

  // Order type switcher
  $$('.order-type-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.order-type-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      orderType = btn.dataset.type;
      const addrLabel = $('#custAddressLabel');
      const addrInput = $('#custAddress');
      if (orderType === 'Delivery') {
        addrLabel.textContent = 'Delivery Address in Ratia';
        addrInput.placeholder = 'e.g. Near Main Bus Stand, Ward 9';
      } else if (orderType === 'Takeaway') {
        addrLabel.textContent = 'Preferred Pickup Time';
        addrInput.placeholder = 'e.g. In 20 mins / 7:30 PM';
      } else {
        addrLabel.textContent = 'Arrival Time & Guests';
        addrInput.placeholder = 'e.g. 8:00 PM, 4 people';
      }
    });
  });

  // Send order via WhatsApp
  $('#sendOrderBtn').addEventListener('click', () => {
    const { count } = getCartStats();
    if (count === 0) return;
    window.open(buildWhatsAppOrderURL(), '_blank', 'noopener,noreferrer');
  });

  // Party / Table booking form -> WhatsApp
  $('#bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#bookName').value.trim();
    const phone = $('#bookPhone').value.trim();
    const guests = $('#bookGuests').value;
    const occasion = $('#bookOccasion').value;
    const time = $('#bookTime').value.trim();
    const msg = [
      'Hello Burger Kaur Ratia! 🎉',
      'I would like to book a table / small gathering:',
      `• *Name:* ${name}`,
      `• *Phone:* ${phone}`,
      `• *Guests:* ${guests}`,
      `• *Occasion:* ${occasion}`,
      time ? `• *Preferred Date/Time:* ${time}` : '',
      '',
      'Please let me know availability. Thank you!'
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });

  // Navbar scroll effect
  const nav = $('#navbar');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 36);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  $('#navToggle').addEventListener('click', () => {
    $('#navLinks').classList.toggle('open');
  });
  $$('#navLinks a').forEach((link) => {
    link.addEventListener('click', () => $('#navLinks').classList.remove('open'));
  });

  // Scroll reveal observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$('.reveal').forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderFilters();
  syncAllUI();
  initEvents();
});
