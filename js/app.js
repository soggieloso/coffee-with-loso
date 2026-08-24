/* ===================== MENU DATA ===================== */
const MENU = [
  // Coffee & Tea — R10 to R40
  { id: 1, category: "coffee", name: "Espresso", desc: "A bold, concentrated shot of our house blend.", price: 18, icon: "☕" },
  { id: 2, category: "coffee", name: "Americano", desc: "Espresso lengthened with hot water.", price: 22, icon: "☕" },
  { id: 3, category: "coffee", name: "Cappuccino", desc: "Equal parts espresso, steamed milk and foam.", price: 28, icon: "☕" },
  { id: 4, category: "coffee", name: "Café Latte", desc: "Smooth espresso with silky steamed milk.", price: 30, icon: "☕" },
  { id: 5, category: "coffee", name: "Flat White", desc: "Double shot with velvety micro-foam.", price: 32, icon: "☕" },
  { id: 6, category: "coffee", name: "Mocha", desc: "Espresso, steamed milk and rich chocolate.", price: 35, icon: "☕" },
  { id: 7, category: "coffee", name: "Filter Coffee", desc: "Slow filtered, light and aromatic.", price: 15, icon: "☕" },
  { id: 8, category: "coffee", name: "Iced Coffee", desc: "Chilled espresso over ice with milk.", price: 38, icon: "🥤" },
  { id: 9, category: "coffee", name: "Rooibos Tea", desc: "Naturally caffeine-free, earthy and smooth.", price: 14, icon: "🍵" },
  { id: 10, category: "coffee", name: "English Breakfast Tea", desc: "Classic full-bodied black tea.", price: 14, icon: "🍵" },
  { id: 11, category: "coffee", name: "Chai Latte", desc: "Spiced tea with steamed milk.", price: 30, icon: "🍵" },
  { id: 12, category: "coffee", name: "Hot Chocolate", desc: "Rich melted chocolate topped with cream.", price: 25, icon: "🍫" },

  // Muffins — R30 to R40
  { id: 13, category: "muffins", name: "Blueberry Muffin", desc: "Bursting with juicy blueberries.", price: 32, icon: "🧁" },
  { id: 14, category: "muffins", name: "Chocolate Chip Muffin", desc: "Loaded with dark chocolate chips.", price: 34, icon: "🧁" },
  { id: 15, category: "muffins", name: "Banana & Walnut Muffin", desc: "Moist banana bread flavour with crunchy walnuts.", price: 30, icon: "🧁" },
  { id: 16, category: "muffins", name: "Bran Muffin", desc: "Wholesome and lightly spiced.", price: 30, icon: "🧁" },
  { id: 17, category: "muffins", name: "Double Chocolate Muffin", desc: "Cocoa muffin with melted chocolate centre.", price: 38, icon: "🧁" },
  { id: 18, category: "muffins", name: "Cranberry Orange Muffin", desc: "Zesty orange with tart cranberries.", price: 35, icon: "🧁" },

  // Cheesecakes
  { id: 19, category: "cheesecake", name: "New York Cheesecake", desc: "Rich, dense and classically baked.", price: 75, icon: "🍰" },
  { id: 20, category: "cheesecake", name: "Baked Vanilla Cheesecake", desc: "Creamy vanilla bean on a buttery crust.", price: 70, icon: "🍰" },
  { id: 21, category: "cheesecake", name: "Salted Caramel Cheesecake", desc: "Swirled with salted caramel sauce.", price: 85, icon: "🍰" },
  { id: 22, category: "cheesecake", name: "Lemon Cheesecake", desc: "Bright, tangy and light.", price: 65, icon: "🍰" },
  { id: 23, category: "cheesecake", name: "Chocolate Cheesecake", desc: "Decadent double chocolate layers.", price: 80, icon: "🍰" },
  { id: 24, category: "cheesecake", name: "White Chocolate Raspberry Cheesecake", desc: "White chocolate swirled with raspberry coulis.", price: 95, icon: "🍰" },

  // Carrot Cakes
  { id: 25, category: "carrot", name: "Classic Carrot Cake Slice", desc: "Spiced carrot cake, walnuts, cream cheese icing.", price: 60, icon: "🥕" },
  { id: 26, category: "carrot", name: "Carrot Cake with Cream Cheese Icing", desc: "Extra thick cream cheese frosting.", price: 65, icon: "🥕" },
  { id: 27, category: "carrot", name: "Carrot Cupcake", desc: "Single-serve spiced carrot cupcake.", price: 40, icon: "🥕" },
  { id: 28, category: "carrot", name: "Spiced Carrot Cake Slice", desc: "Cinnamon, nutmeg and toasted pecans.", price: 58, icon: "🥕" },
];

/* ===================== STATE ===================== */
let cart = JSON.parse(localStorage.getItem("cwl_cart") || "{}");

/* ===================== ELEMENTS ===================== */
const menuGrid = document.getElementById("menuGrid");
const menuFilters = document.getElementById("menuFilters");
const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartTotalEl = document.getElementById("cartTotal");
const cartFooter = document.getElementById("cartFooter");
const checkoutForm = document.getElementById("checkoutForm");
const tableNo = document.getElementById("tableNo");
const modalOverlay = document.getElementById("modalOverlay");
const closeModal = document.getElementById("closeModal");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

/* ===================== HELPERS ===================== */
const formatPrice = (n) => `R${n.toFixed(2)}`;

function saveCart() {
  localStorage.setItem("cwl_cart", JSON.stringify(cart));
}

function findItem(id) {
  return MENU.find((m) => m.id === id);
}

/* ===================== RENDER MENU ===================== */
function renderMenu(filter = "all") {
  const items = filter === "all" ? MENU : MENU.filter((m) => m.category === filter);
  menuGrid.innerHTML = items
    .map(
      (item) => `
    <div class="menu-card">
      <div class="menu-card-top">
        <div class="menu-icon">${item.icon}</div>
        <h3>${item.name}</h3>
      </div>
      <p class="menu-desc">${item.desc}</p>
      <div class="menu-card-bottom">
        <span class="menu-price">${formatPrice(item.price)}</span>
        <button class="add-btn" data-id="${item.id}">Add to Cart</button>
      </div>
    </div>`
    )
    .join("");
}

menuFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderMenu(btn.dataset.filter);
});

menuGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
});

/* ===================== CART LOGIC ===================== */
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  openCartDrawer();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
}

function removeItem(id) {
  delete cart[id];
  saveCart();
  renderCart();
}

function cartTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = findItem(Number(id));
    return sum + (item ? item.price * qty : 0);
  }, 0);
}

function cartItemCount() {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

function renderCart() {
  const entries = Object.entries(cart);
  cartCount.textContent = cartItemCount();

  if (entries.length === 0) {
    cartEmptyEl.style.display = "block";
    cartItemsEl.innerHTML = "";
    cartFooter.style.display = "none";
    return;
  }

  cartEmptyEl.style.display = "none";
  cartFooter.style.display = "block";

  cartItemsEl.innerHTML = entries
    .map(([id, qty]) => {
      const item = findItem(Number(id));
      if (!item) return "";
      return `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>${formatPrice(item.price * qty)}</span>
        </div>
        <div class="qty-controls">
          <button data-action="dec" data-id="${item.id}">&minus;</button>
          <span>${qty}</span>
          <button data-action="inc" data-id="${item.id}">&plus;</button>
        </div>
        <button class="remove-btn" data-action="remove" data-id="${item.id}">&times;</button>
      </div>`;
    })
    .join("");

  cartTotalEl.textContent = formatPrice(cartTotal());
}

cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;
  if (action === "inc") changeQty(id, 1);
  if (action === "dec") changeQty(id, -1);
  if (action === "remove") removeItem(id);
});

/* ===================== DRAWER TOGGLE ===================== */
function openCartDrawer() {
  cartDrawer.classList.add("open");
  overlay.classList.add("active");
}
function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("active");
}
cartToggle.addEventListener("click", openCartDrawer);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", () => {
  closeCartDrawer();
  closeConfirmModal();
});

/* ===================== ORDER TYPE TOGGLE ===================== */
document.querySelectorAll('input[name="orderType"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    tableNo.classList.toggle("hidden", e.target.value !== "Dine-in");
    tableNo.required = e.target.value === "Dine-in";
  });
});

/* ===================== CHECKOUT ===================== */
checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (cartItemCount() === 0) return;

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const orderType = document.querySelector('input[name="orderType"]:checked').value;
  const table = tableNo.value.trim();

  const orderId = `CWL-${Date.now().toString().slice(-6)}`;
  const items = Object.entries(cart).map(([id, qty]) => {
    const item = findItem(Number(id));
    return { name: item.name, qty, price: item.price };
  });
  const total = cartTotal();

  const order = {
    id: orderId,
    name,
    phone,
    orderType,
    table: orderType === "Dine-in" ? table : null,
    items,
    total,
    date: new Date().toISOString(),
  };

  const orders = JSON.parse(localStorage.getItem("cwl_orders") || "[]");
  orders.push(order);
  localStorage.setItem("cwl_orders", JSON.stringify(orders));

  showConfirmation(order);

  cart = {};
  saveCart();
  renderCart();
  checkoutForm.reset();
  tableNo.classList.add("hidden");
  closeCartDrawer();
});

/* ===================== CONFIRMATION MODAL ===================== */
function showConfirmation(order) {
  document.getElementById("orderNumber").textContent = `#${order.id}`;
  const itemsText = order.items.map((i) => `${i.qty}× ${i.name}`).join(", ");
  const typeText = order.orderType === "Dine-in" ? `Dine-in (Table ${order.table})` : "Pickup";
  document.getElementById("orderSummaryText").textContent =
    `${itemsText} — Total ${formatPrice(order.total)} — ${typeText}`;
  document.getElementById("orderEta").textContent =
    order.orderType === "Dine-in" ? "10 minutes" : "15 minutes";
  modalOverlay.classList.add("active");
}
function closeConfirmModal() {
  modalOverlay.classList.remove("active");
}
closeModal.addEventListener("click", closeConfirmModal);

/* ===================== MOBILE NAV ===================== */
navToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});
mainNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") mainNav.classList.remove("open");
});

/* ===================== INIT ===================== */
renderMenu();
renderCart();
