const products = [
  {
    id: 1,
    name: 'เมล็ดคั่วกาแฟอาราบิก้า — คั่วกลาง',
    category: 'beans',
    categoryLabel: 'เมล็ดคั่ว',
    price: 350,
    unit: '250g',
    icon: '☕',
    badge: 'ขายดี',
    desc: 'คั่วกลาง (Medium Roast) รสชาติสมดุล หวานนุ่ม กลิ่นผลเบอร์รี่และช็อกโกแลต',
    notes: ['เบอร์รี่', 'ช็อกโกแลต', 'ถั่ว'],
  },
  {
    id: 2,
    name: 'เมล็ดคั่วกาแฟอาราบิก้า — คั่วอ่อน',
    category: 'beans',
    categoryLabel: 'เมล็ดคั่ว',
    price: 380,
    unit: '250g',
    icon: '🫘',
    badge: 'ใหม่',
    desc: 'คั่วอ่อน (Light Roast) คงกลิ่นดอกไม้และผลไม้สด เปรี้ยวหวาน สดชื่น',
    notes: ['ดอกไม้', 'ส้ม', 'น้ำผึ้ง'],
  },
  {
    id: 3,
    name: 'เมล็ดคั่วกาแฟอาราบิก้า — คั่วเข้ม',
    category: 'beans',
    categoryLabel: 'เมล็ดคั่ว',
    price: 320,
    unit: '250g',
    icon: '🌰',
    desc: 'คั่วเข้ม (Dark Roast) รสเข้มข้น กลิ่นคาราเมลและถั่ว เนื้อกาแฟหนักแน่น',
    notes: ['คาราเมล', 'ถั่ว', 'โกโก้'],
  },
  {
    id: 4,
    name: 'กาแฟบดอาราบิก้า — สำหรับ French Press',
    category: 'ground',
    categoryLabel: 'บดแล้ว',
    price: 320,
    unit: '250g',
    icon: '🫖',
    desc: 'บดหยาบ เหมาะสำหรับ French Press และ Cold Brew คั่วกลางจากปางขอน',
    notes: ['เบอร์รี่', 'ช็อกโกแลต'],
  },
  {
    id: 5,
    name: 'กาแฟบดอาราบิก้า — สำหรับ Drip',
    category: 'ground',
    categoryLabel: 'บดแล้ว',
    price: 320,
    unit: '250g',
    icon: '💧',
    desc: 'บดปานกลาง เหมาะสำหรับเครื่องชงดริปและ V60 รสชาติสะอาด หอมหวาน',
    notes: ['ดอกไม้', 'ผลไม้'],
  },
  {
    id: 6,
    name: 'กาแฟดริปปางขอน — กล่อง 10 ซอง',
    category: 'drip',
    categoryLabel: 'ดริป',
    price: 290,
    unit: '10 ซอง',
    icon: '📦',
    badge: 'สะดวก',
    desc: 'กาแฟดริปสำเร็จรูป ชงง่าย พกพาสะดวก เหมาะสำหรับคนรักกาแฟทุกที่',
    notes: ['เบอร์รี่', 'ช็อกโกแลต'],
  },
  {
    id: 7,
    name: 'กาแฟดริปปางขอน — กล่อง 5 ซอง',
    category: 'drip',
    categoryLabel: 'ดริป',
    price: 160,
    unit: '5 ซอง',
    icon: '🎁',
    desc: 'ขนาดทดลองชิม เหมาะเป็นของขวัญหรือลองรสชาติกาแฟปางขอนครั้งแรก',
    notes: ['ดอกไม้', 'น้ำผึ้ง'],
  },
  {
    id: 8,
    name: 'เมล็ดคั่วพิเศษ — Micro-lot ปางขอน',
    category: 'beans',
    categoryLabel: 'เมล็ดคั่ว',
    price: 550,
    unit: '250g',
    icon: '✨',
    badge: 'พรีเมียม',
    desc: 'ล็อตพิเศษคัดเกรดสูงสุด จากไร่ยอดดอย จำกัดจำนวน รสชาติซับซ้อนระดับพิเศษ',
    notes: ['เบอร์รี่', 'ดอกไม้', 'ช็อกโกแลต', 'วานิลลา'],
  },
];

let cart = JSON.parse(localStorage.getItem('pangkhon-cart') || '[]');

const productGrid = document.getElementById('productGrid');
const filterBar = document.getElementById('filterBar');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function formatPrice(n) {
  return '฿' + n.toLocaleString('th-TH');
}

function renderProducts(filter = 'all') {
  const filtered = filter === 'all'
    ? products
    : products.filter(p => p.category === filter);

  productGrid.innerHTML = filtered.map(p => `
    <article class="product-card" data-category="${p.category}">
      <div class="product-image ${p.category}">
        ${p.icon}
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-body">
        <span class="product-category">${p.categoryLabel}</span>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-notes">
          ${p.notes.map(n => `<span class="note-tag">${n}</span>`).join('')}
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${formatPrice(p.price)}
            <small> / ${p.unit}</small>
          </div>
          <button class="add-btn" data-id="${p.id}">ใส่ตะกร้า</button>
        </div>
      </div>
    </article>
  `).join('');

  productGrid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(+btn.dataset.id));
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    updateCartUI();
  }
}

function saveCart() {
  localStorage.setItem('pangkhon-cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">ยังไม่มีสินค้าในตะกร้า</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';

    return `
      <div class="cart-item">
        <div class="cart-item-icon product-image ${product.category}" style="height:48px;font-size:1.5rem;border-radius:12px;">
          ${product.icon}
        </div>
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <span class="item-price">${formatPrice(product.price)} / ${product.unit}</span>
          <div class="cart-item-qty">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  cartItems.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQty(+btn.dataset.id, +btn.dataset.delta);
    });
  });
}

function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

filterBar.addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-btn')) return;

  filterBar.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  renderProducts(e.target.dataset.filter);
});

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('กรุณาเลือกสินค้าก่อนชำระเงิน');
    return;
  }
  const total = getCartTotal();
  const shipping = total >= 500 ? 0 : 50;
  showToast(`Demo: ยอดชำระ ${formatPrice(total + shipping)} (จัดส่ง ${shipping === 0 ? 'ฟรี' : formatPrice(shipping)})`);
  cart = [];
  saveCart();
  updateCartUI();
  closeCart();
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

renderProducts();
updateCartUI();
