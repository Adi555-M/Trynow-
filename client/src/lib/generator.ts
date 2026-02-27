import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { ShopConfig } from './store';

export const getSingleFileHtml = (config: ShopConfig) => {
  const css = `
:root {
  --primary: ${config.design.primaryColor};
  --secondary: ${config.design.secondaryColor};
  --radius: ${config.design.borderRadius === 'small' ? '8px' : config.design.borderRadius === 'medium' ? '12px' : '24px'};
  --shadow: ${config.design.showShadows ? '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)' : 'none'};
  --font-main: ${config.design.fontFamily === 'serif' ? '"Outfit", Georgia, serif' : config.design.fontFamily === 'mono' ? 'monospace' : '"Inter", system-ui, sans-serif'};
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body { 
  font-family: var(--font-main); 
  background: #fff; 
  color: #1f2937; 
  line-height: 1.5;
  padding-bottom: 80px;
}

.container { max-width: 600px; margin: 0 auto; padding: 1rem; }
.hidden { display: none !important; }
.flex { display: flex; }
.justify-between { justify-content: space-between; }
.items-center { align-items: center; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
.text-primary { color: var(--primary); }
.bg-primary { background-color: var(--primary); color: white; }
.bg-secondary { background-color: var(--secondary); color: var(--primary); }
.font-bold { font-weight: bold; }
.text-sm { font-size: 0.875rem; }
.text-lg { font-size: 1.125rem; }
.w-full { width: 100%; }
.rounded { border-radius: var(--radius); }
.shadow { box-shadow: var(--shadow); }

.header { 
  background: white; 
  padding: 1.25rem 1rem; 
  position: sticky; 
  top: 0; 
  z-index: 10; 
  border-bottom: 1px solid #f3f4f6;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.header h1 { font-size: 1.5rem; font-weight: 800; letter-spacing: -0.025em; color: #111827; }

.hero {
  background: var(--secondary);
  padding: 3.5rem 1.5rem;
  text-align: center;
  border-radius: var(--radius);
  margin-bottom: 2.5rem;
  position: relative;
  overflow: hidden;
}
.hero h2 { font-size: 1.875rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem; }
.hero p { font-size: 1rem; color: #4b5563; }

.search-bar {
  width: 100%;
  padding: 1rem 1.25rem;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  margin-bottom: 2rem;
  font-size: 1rem;
  transition: all 0.2s;
}
.search-bar:focus { outline: none; border-color: var(--primary); background: white; box-shadow: 0 0 0 4px var(--secondary); }

.category-filter {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  margin-bottom: 1.5rem;
  scrollbar-width: none;
}
.category-btn {
  padding: 0.5rem 1rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 99px;
  white-space: nowrap;
  cursor: pointer;
}
.category-btn.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.product-card {
  background: white;
  border-radius: var(--radius);
  padding: 1rem;
  box-shadow: var(--shadow);
  border: 1px solid #f3f4f6;
  display: flex;
  flex-direction: column;
}
.product-name { font-weight: 600; margin-bottom: 0.25rem; }
.product-meta { color: #6b7280; font-size: 0.875rem; margin-bottom: 0.75rem; }
.product-price { font-weight: 700; color: var(--primary); font-size: 1.125rem; }
.add-btn {
  margin-top: auto;
  padding: 0.5rem;
  background: var(--secondary);
  color: var(--primary);
  border: none;
  border-radius: var(--radius);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.add-btn:hover { background: var(--primary); color: white; }

/* Template Layouts */
.template-modern .grid { grid-template-columns: 1fr; gap: 1rem; }
.template-modern .product-card { flex-direction: row; align-items: center; gap: 1rem; }
.template-modern .add-btn { width: auto; padding: 0.5rem 1rem; }

.template-grid4 .grid { grid-template-columns: 1fr 1fr; }

.template-minimalist .product-card { border: none; border-bottom: 1px solid #eee; border-radius: 0; box-shadow: none; padding: 1.5rem 0.5rem; }
.template-minimalist .header { border-bottom: none; }

.template-bold .header { background: var(--primary); color: white; }
.template-bold .header h1 { color: white; }
.template-bold .hero { border-radius: 0; transform: skewY(-2deg); margin: 2rem 0; padding: 4rem 1rem; }
.template-bold .hero > * { transform: skewY(2deg); }

.qty-control {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--primary);
  color: white;
  border-radius: var(--radius);
  padding: 0.25rem;
  margin-top: auto;
}
.qty-btn {
  background: none;
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  font-size: 1.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-bar {
  position: fixed;
  bottom: 1rem;
  left: 1rem;
  right: 1rem;
  max-width: 568px;
  margin: 0 auto;
  background: var(--primary);
  color: white;
  padding: 1rem;
  border-radius: var(--radius);
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  z-index: 40;
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: end;
  z-index: 50;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
}
.modal.open { opacity: 1; pointer-events: auto; }
.modal-content {
  background: white;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease-out;
}
@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }

.cart-header { padding: 1rem; border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; }
.cart-items { padding: 1rem; overflow-y: auto; }
.cart-footer { padding: 1rem; border-top: 1px solid #e5e7eb; background: #f9fafb; }

.form-group { margin-bottom: 1rem; }
.form-label { display: block; margin-bottom: 0.5rem; font-size: 0.875rem; font-weight: 500; }
.form-input { 
  width: 100%; 
  padding: 0.75rem; 
  border: 1px solid #d1d5db; 
  border-radius: var(--radius); 
}

.btn-primary {
  width: 100%;
  padding: 1rem;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--radius);
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
}
`;

  const js = `
const SHOP_CONFIG = ${JSON.stringify(config)};
let cart = JSON.parse(localStorage.getItem('cart') || '{}');
let user = JSON.parse(localStorage.getItem('user') || '{}');
let activeCategory = 'All';

function init() {
  document.body.classList.add('template-' + SHOP_CONFIG.template);
  renderHeader();
  renderProducts();
  updateCartUI();
  
  document.getElementById('close-cart').addEventListener('click', () => {
    document.getElementById('cart-modal').classList.remove('open');
  });
  
  document.getElementById('cart-bar').addEventListener('click', () => {
    renderCartItems();
    document.getElementById('cart-modal').classList.add('open');
  });

  document.getElementById('checkout-btn').addEventListener('click', handleCheckout);
  document.getElementById('search-input').addEventListener('input', (e) => {
    renderProducts(e.target.value);
  });
}

function renderHeader() {
  document.getElementById('shop-name').textContent = SHOP_CONFIG.details.name;
  document.getElementById('shop-tagline').textContent = SHOP_CONFIG.details.tagline;
  document.getElementById('hero-address').textContent = SHOP_CONFIG.details.address;
}

function renderProducts(searchTerm = '') {
  const container = document.getElementById('products-grid');
  container.innerHTML = '';
  const categories = ['All', ...new Set(SHOP_CONFIG.products.map(p => p.category))];
  renderCategories(categories);
  const filtered = SHOP_CONFIG.products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory && p.inStock;
  });
  filtered.forEach(product => {
    const qty = cart[product.id] || 0;
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = \`
      <div style="flex: 1">
        <div class="product-name">\${product.name}</div>
        <div class="product-meta">\${product.unit}</div>
        <div class="product-price">\${SHOP_CONFIG.details.currency}\${product.price}</div>
      </div>
      \${qty === 0 
        ? \`<button class="add-btn" onclick="addToCart('\${product.id}')">ADD</button>\`
        : \`<div class="qty-control">
             <button class="qty-btn" onclick="updateQty('\${product.id}', -1)">−</button>
             <span>\${qty}</span>
             <button class="qty-btn" onclick="updateQty('\${product.id}', 1)">+</button>
           </div>\`
      }
    \`;
    container.appendChild(card);
  });
}

function renderCategories(categories) {
  const container = document.getElementById('categories');
  container.innerHTML = categories.map(cat => \`
    <button class="category-btn \${activeCategory === cat ? 'active' : ''}" onclick="setCategory('\${cat}')">\${cat}</button>
  \`).join('');
}

window.setCategory = (cat) => {
  activeCategory = cat;
  renderProducts(document.getElementById('search-input').value);
};

window.addToCart = (id) => {
  cart[id] = 1;
  saveCart();
};

window.updateQty = (id, delta) => {
  if (!cart[id]) cart[id] = 0;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
};

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
  renderProducts(document.getElementById('search-input').value);
  if (document.getElementById('cart-modal').classList.contains('open')) renderCartItems();
}

function updateCartUI() {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.keys(cart).reduce((sum, id) => {
    const product = SHOP_CONFIG.products.find(p => p.id === id);
    return sum + (product ? product.price * cart[id] : 0);
  }, 0);
  document.getElementById('cart-count').textContent = count + ' items';
  document.getElementById('cart-total').textContent = SHOP_CONFIG.details.currency + total;
  if (count > 0) document.getElementById('cart-bar').classList.remove('hidden');
  else document.getElementById('cart-bar').classList.add('hidden');
}

function renderCartItems() {
  const container = document.getElementById('cart-items-container');
  container.innerHTML = '';
  let total = 0;
  Object.keys(cart).forEach(id => {
    const product = SHOP_CONFIG.products.find(p => p.id === id);
    if (!product) return;
    const qty = cart[id];
    const itemTotal = qty * product.price;
    total += itemTotal;
    const row = document.createElement('div');
    row.className = 'flex justify-between items-center mb-4';
    row.innerHTML = \`
      <div><div class="font-bold">\${product.name}</div><div class="text-sm text-gray-500">\${qty} x \${product.price}</div></div>
      <div class="flex items-center gap-4">
        <div class="font-bold">\${SHOP_CONFIG.details.currency}\${itemTotal}</div>
        <div class="qty-control" style="width: 80px">
           <button class="qty-btn" onclick="updateQty('\${product.id}', -1)">−</button>
           <span class="text-sm">\${qty}</span>
           <button class="qty-btn" onclick="updateQty('\${product.id}', 1)">+</button>
        </div>
      </div>
    \`;
    container.appendChild(row);
  });
  document.getElementById('modal-total').textContent = SHOP_CONFIG.details.currency + total;
}

function handleCheckout() {
  const name = document.getElementById('user-name').value;
  const address = document.getElementById('user-address').value;
  if (!name || !address) { alert('Please enter your name and address'); return; }
  localStorage.setItem('user', JSON.stringify({ name, address }));
  let message = \`*New Order from \${name}*\\n\\n📍 \${address}\\n\\n*Order Details:*\\n\`;
  let total = 0;
  Object.keys(cart).forEach(id => {
    const product = SHOP_CONFIG.products.find(p => p.id === id);
    if (product) {
      const itemTotal = product.price * cart[id];
      total += itemTotal;
      message += \`- \${product.name} (\${cart[id]} \${product.unit}) : \${SHOP_CONFIG.details.currency}\${itemTotal}\\n\`;
    }
  });
  message += \`\\n*Total: \${SHOP_CONFIG.details.currency}\${total}*\`;
  const phone = SHOP_CONFIG.details.whatsapp.replace(/[^0-9]/g, '');
  window.open(\`https://wa.me/\${phone}?text=\${encodeURIComponent(message)}\`, '_blank');
}

if (user.name) {
  document.getElementById('user-name').value = user.name;
  document.getElementById('user-address').value = user.address;
}
init();
`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.details.name}</title>
  <style>${css}</style>
</head>
<body class="template-${config.template}">
  <div class="container">
    <header class="header">
      <h1 id="shop-name">Shop Name</h1>
      <button class="text-primary">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      </button>
    </header>
    <div class="hero">
      <h2 id="shop-tagline" class="text-lg font-bold mb-2">Tagline</h2>
      <p id="hero-address" class="text-sm text-gray-500">Address</p>
    </div>
    <input type="text" id="search-input" class="search-bar" placeholder="Search products...">
    <div id="categories" class="category-filter"></div>
    <div id="products-grid" class="grid"></div>
  </div>
  <div id="cart-bar" class="cart-bar hidden">
    <div><div id="cart-count" class="font-bold">0 items</div><div class="text-sm text-white/80">View Cart</div></div>
    <div id="cart-total" class="font-bold text-lg">₹0</div>
  </div>
  <div id="cart-modal" class="modal">
    <div class="modal-content">
      <div class="cart-header"><h2 class="font-bold text-lg">Your Cart</h2><button id="close-cart" class="text-gray-500">&times;</button></div>
      <div id="cart-items-container" class="cart-items" style="flex: 1;"></div>
      <div class="cart-footer">
        <div class="flex justify-between mb-4 font-bold text-lg"><span>Total</span><span id="modal-total">₹0</span></div>
        <div class="form-group"><label class="form-label">Your Name</label><input type="text" id="user-name" class="form-input" placeholder="John Doe"></div>
        <div class="form-group"><label class="form-label">Delivery Address</label><input type="text" id="user-address" class="form-input" placeholder="Flat No, Building, Area"></div>
        <button id="checkout-btn" class="btn-primary">Order via WhatsApp</button>
      </div>
    </div>
  </div>
  <script>${js}</script>
</body>
</html>
`;
};

export const generateSite = async (config: ShopConfig) => {
  const html = getSingleFileHtml(config);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  saveAs(blob, `${config.details.name.replace(/\s+/g, '-').toLowerCase()}.html`);
};
