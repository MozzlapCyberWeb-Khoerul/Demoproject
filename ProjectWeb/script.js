// ===================== DATA MENU =====================
const menuData = [
  { id: 1, name: "Americano", cat: "Kopi", emoji: "☕", price: 25000, desc: "Espresso dengan air panas, rasa kopi murni yang kuat" },
  { id: 2, name: "Cappuccino", cat: "Kopi", emoji: "☕", price: 30000, desc: "Espresso dengan susu berbusa lembut dan foam tebal" },
  { id: 3, name: "Latte", cat: "Kopi", emoji: "🥛", price: 32000, desc: "Espresso dengan banyak susu panas, rasa lembut" },
  { id: 4, name: "Matcha Latte", cat: "Non-Kopi", emoji: "🍵", price: 35000, desc: "Teh hijau Jepang dengan susu segar" },
  { id: 5, name: "Teh Tarik", cat: "Non-Kopi", emoji: "🧋", price: 18000, desc: "Teh susu khas Asia yang creamy" },
  { id: 6, name: "Croissant", cat: "Makanan", emoji: "🥐", price: 22000, desc: "Pastry renyah luar lembut dalam" },
  { id: 7, name: "Cheesecake", cat: "Makanan", emoji: "🍰", price: 38000, desc: "Kue keju lembut dengan topping stroberi" },
  { id: 8, name: "Sandwich", cat: "Makanan", emoji: "🥪", price: 35000, desc: "Roti isi ayam, sayur, dan saus" },
  { id: 9, name: "Cokelat Panas", cat: "Non-Kopi", emoji: "🍫", price: 28000, desc: "Cokelat hangat dengan marshmallow" },
  { id: 10, name: "Waffle", cat: "Makanan", emoji: "🧇", price: 32000, desc: "Waffle dengan sirup dan buah segar" },
  { id: 11, name: "Cold Brew", cat: "Kopi", emoji: "🧊", price: 35000, desc: "Kopi dingin 12 jam, halus dan strong" },
  { id: 12, name: "Es Teh Lemon", cat: "Non-Kopi", emoji: "🍋", price: 15000, desc: "Teh segar dengan lemon dan es" },
];

// ===================== STATE =====================
let cart = [];
let activeCategory = "Semua";

// ===================== HELPER =====================
function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

// ===================== ADD TO CART =====================
function addToCart(id) {
  const item = menuData.find(m => m.id === id);

  const existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartCount();
  showToast(`☕ ${item.name} ditambahkan`);
}

// ===================== UPDATE CART COUNT =====================
function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = total;
}

// ===================== CHANGE QTY =====================
function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }

  renderCart();
  updateCartCount();
}

// ===================== REMOVE ITEM =====================
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  renderCart();
  updateCartCount();
}

// ===================== TOTAL =====================
function getTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// ===================== RENDER CART =====================
function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <h3>Keranjang kosong</h3>
        <p>Silakan pilih menu terlebih dahulu</p>
        <button class="btn-primary" onclick="showPage('menu')">
          Lihat Menu
        </button>
      </div>
    `;
    cartSummary.innerHTML = "";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>

      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">
          ${formatRupiah(item.price)} × ${item.qty}
        </div>
      </div>

      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <div class="qty-num">${item.qty}</div>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>

      <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join("");

  const subtotal = getTotal();
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  cartSummary.innerHTML = `
    <div class="cart-summary">
      <div class="summary-row">
        <span>Subtotal</span>
        <span>${formatRupiah(subtotal)}</span>
      </div>

      <div class="summary-row">
        <span>Pajak (10%)</span>
        <span>${formatRupiah(tax)}</span>
      </div>

      <div class="summary-row total">
        <span>Total</span>
        <span>${formatRupiah(total)}</span>
      </div>

      <button class="checkout-btn" onclick="goCheckout()">
        Lanjut Checkout
      </button>
    </div>
  `;
}

// ===================== GO CHECKOUT =====================
function goCheckout() {
  renderCheckoutSummary();
  showPage("checkout");
}

// ===================== CHECKOUT SUMMARY =====================
function renderCheckoutSummary() {
  const el = document.getElementById("checkoutSummary");

  const subtotal = getTotal();
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  el.innerHTML = `
    <h3>Ringkasan Pesanan</h3>

    ${cart.map(item => `
      <div class="summary-row">
        <span>${item.emoji} ${item.name} × ${item.qty}</span>
        <span>${formatRupiah(item.price * item.qty)}</span>
      </div>
    `).join("")}

    <div class="summary-row">
      <span>Pajak</span>
      <span>${formatRupiah(tax)}</span>
    </div>

    <div class="summary-row total">
      <span>Total Bayar</span>
      <span>${formatRupiah(total)}</span>
    </div>
  `;
}

// ===================== NAVIGASI HALAMAN =====================
function showPage(page) {
  const pages = document.querySelectorAll(".page");
  pages.forEach(p => p.classList.remove("active"));

  document.getElementById("page-" + page).classList.add("active");

  // update nav active
  document.querySelectorAll(".nav-links a")
    .forEach(a => a.classList.remove("active"));

  const activeLink = document.getElementById("link-" + page);
  if (activeLink) activeLink.classList.add("active");

  // render sesuai halaman
  if (page === "cart") renderCart();
  if (page === "menu") renderMenu();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===================== RENDER MENU =====================
function renderMenu() {
  const categoryBar = document.getElementById("categoryBar");
  const menuGrid = document.getElementById("menuGrid");

  const categories = ["Semua", ...new Set(menuData.map(m => m.cat))];

  categoryBar.innerHTML = categories.map(cat => `
    <button class="cat-btn ${cat === activeCategory ? "active" : ""}"
      onclick="filterCategory('${cat}')">
      ${cat}
    </button>
  `).join("");

  const filtered = activeCategory === "Semua"
    ? menuData
    : menuData.filter(m => m.cat === activeCategory);

  menuGrid.innerHTML = filtered.map(item => `
    <div class="menu-card">
      <div class="menu-img">${item.emoji}</div>

      <div class="menu-body">
        <div class="menu-name">${item.name}</div>
        <div class="menu-desc">${item.desc}</div>

        <div class="menu-footer">
          <div class="menu-price">${formatRupiah(item.price)}</div>
          <button class="add-btn" onclick="addToCart(${item.id})">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ===================== FILTER CATEGORY =====================
function filterCategory(cat) {
  activeCategory = cat;
  renderMenu();
}

// ===================== TOAST =====================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// ===================== PLACE ORDER =====================
function placeOrder() {
  const name = document.getElementById("custName").value.trim();
  const table = document.getElementById("tableNum").value;

  if (!name) {
    showToast("⚠️ Nama belum diisi");
    return;
  }

  if (!table) {
    showToast("⚠️ Pilih meja dulu");
    return;
  }

  const orderId = "#RESPACE-" + Math.floor(1000 + Math.random() * 9000);
  document.getElementById("orderId").textContent = orderId;

  cart = [];
  updateCartCount();

  showPage("success");
}

// ===================== INIT =====================
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  updateCartCount();

  // featured menu (jika ada di home)
  const featured = document.getElementById("featuredGrid");
  if (featured) {
    featured.innerHTML = [1, 2, 4, 6]
      .map(id => {
        const item = menuData.find(m => m.id === id);
        return `
          <div class="menu-card">
            <div class="menu-img">${item.emoji}</div>
            <div class="menu-body">
              <div class="menu-name">${item.name}</div>
              <div class="menu-desc">${item.desc}</div>
              <div class="menu-footer">
                <div class="menu-price">${formatRupiah(item.price)}</div>
                <button class="add-btn" onclick="addToCart(${item.id})">+</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
  }
});