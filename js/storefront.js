const products = [
  { id: 'mug', name: 'Sunday Ceramic Mug', category: 'Kitchen', price: 18, rating: '4.9', reviews: 284, badge: 'BESTSELLER', image: 'photo-1514228742587-6b1558fcca3d', alt: 'Handmade ceramic mug on a wooden table' },
  { id: 'lamp', name: 'Forma Table Lamp', category: 'Home', price: 64, rating: '4.8', reviews: 156, badge: 'JUST IN', image: 'photo-1507473885765-e6ed057f782c', alt: 'Warm modern table lamp' },
  { id: 'headphones', name: 'Studio Wireless Headphones', category: 'Tech', price: 89, rating: '4.7', reviews: 392, badge: 'GOOD FIND', image: 'photo-1505740420928-5e560c06d30e', alt: 'Over-ear headphones' },
  { id: 'tote', name: 'Everywhere Canvas Tote', category: 'Style', price: 32, rating: '4.9', reviews: 218, badge: '', image: 'photo-1590874103328-eac38a683ce7', alt: 'Everyday canvas tote bag' },
  { id: 'chair', name: 'Sunday Lounge Chair', category: 'Home', price: 148, rating: '4.8', reviews: 93, badge: 'LOW STOCK', image: 'photo-1598300056393-4aac492f4344', alt: 'Minimal lounge chair in a bright room' },
  { id: 'bottle', name: 'Daybreak Insulated Bottle', category: 'Outdoors', price: 27, rating: '4.6', reviews: 177, badge: '', image: 'photo-1602143407151-7111542de6e8', alt: 'Reusable stainless steel water bottle' },
  { id: 'linen', name: 'Soft Landing Linen Throw', category: 'Home', price: 58, rating: '4.9', reviews: 121, badge: 'CUSTOMER LOVE', image: 'photo-1600210492486-724fe5c67fb0', alt: 'Soft textured linen throw in a neutral room' },
  { id: 'speaker', name: 'Pocket Radio Speaker', category: 'Tech', price: 46, rating: '4.7', reviews: 202, badge: '', image: 'photo-1608043152269-423dbba4e7e1', alt: 'Compact portable wireless speaker' }
];

const grid = document.querySelector('#product-grid');
const searchInput = document.querySelector('#search-input');
const sortSelect = document.querySelector('#sort-select');
const cart = new Map();
const storageKey = 'northstar-market-cart';
let activeCategory = 'All';
let toastTimer;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  saved.forEach(({ id, quantity }) => {
    if (products.some((product) => product.id === id) && Number.isInteger(quantity) && quantity > 0) cart.set(id, quantity);
  });
} catch {
  localStorage.removeItem(storageKey);
}

function money(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

function productImage(product, width = 520) {
  return `https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=${width}&q=80`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const sort = sortSelect.value;
  const visible = products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (sort === 'price-low') visible.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') visible.sort((a, b) => b.price - a.price);

  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-photo">
        <img src="${productImage(product)}" alt="${product.alt}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-meta">
        <span class="product-category">${product.category}</span>
        <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-price">${money(product.price)}</span></div>
        <div class="product-rating"><span class="rating-stars" aria-label="${product.rating} out of 5 stars">★★★★★</span> <span>${product.rating} (${product.reviews})</span></div>
        <button class="product-add" type="button" data-add="${product.id}">Add to basket</button>
      </div>
    </article>`).join('');

  document.querySelector('#results-count').textContent = `${visible.length} ${visible.length === 1 ? 'find' : 'finds'}`;
  document.querySelector('#empty-state').hidden = visible.length > 0;
  const filter = document.querySelector('#active-filter');
  filter.hidden = activeCategory === 'All' && !query;
  filter.textContent = `${activeCategory === 'All' ? 'All categories' : activeCategory}${query ? ` · “${query}”` : ''}  × Clear`;
  filter.onclick = () => {
    activeCategory = 'All';
    searchInput.value = '';
    document.querySelectorAll('.category-link').forEach((button) => button.classList.toggle('is-active', button.dataset.category === 'All'));
    renderProducts();
  };
}

function saveCart() {
  localStorage.setItem(storageKey, JSON.stringify([...cart].map(([id, quantity]) => ({ id, quantity }))));
}

function renderCart() {
  const count = [...cart.values()].reduce((total, quantity) => total + quantity, 0);
  const items = [...cart].map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }));
  document.querySelector('#cart-count').textContent = count;
  document.querySelector('#drawer-count').textContent = `(${count})`;
  document.querySelector('#cart-empty').hidden = items.length > 0;
  document.querySelector('#cart-summary').hidden = items.length === 0;
  document.querySelector('#cart-items').innerHTML = items.map(({ product, quantity }) => `
    <div class="cart-line">
      <img src="${productImage(product, 180)}" alt="${product.alt}">
      <div><h3>${product.name}</h3><span class="line-price">${money(product.price * quantity)}</span><div class="quantity-control"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Remove one ${product.name}">−</button><span>${quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Add one ${product.name}">+</button></div></div>
      <button class="remove-item" type="button" data-remove="${product.id}" aria-label="Remove ${product.name}">Remove</button>
    </div>`).join('');
  const subtotal = items.reduce((total, { product, quantity }) => total + product.price * quantity, 0);
  document.querySelector('#cart-subtotal').textContent = money(subtotal);
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function setDrawer(open) {
  const drawer = document.querySelector('#cart-drawer');
  drawer.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  document.querySelector('#cart-scrim').hidden = !open;
  document.body.classList.toggle('drawer-visible', open);
  if (open) document.querySelector('#cart-close').focus();
}

grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const id = button.dataset.add;
  cart.set(id, (cart.get(id) || 0) + 1);
  saveCart();
  renderCart();
  showToast(`${products.find((product) => product.id === id).name} added to your basket`);
});

document.querySelector('#cart-items').addEventListener('click', (event) => {
  const quantityButton = event.target.closest('[data-quantity]');
  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) cart.delete(removeButton.dataset.remove);
  if (quantityButton) {
    const id = quantityButton.dataset.quantity;
    const next = (cart.get(id) || 0) + Number(quantityButton.dataset.change);
    if (next > 0) cart.set(id, next);
    else cart.delete(id);
  }
  saveCart();
  renderCart();
});

document.querySelector('#search-form').addEventListener('submit', (event) => event.preventDefault());
searchInput.addEventListener('input', renderProducts);
sortSelect.addEventListener('change', renderProducts);
document.querySelectorAll('.category-link').forEach((button) => button.addEventListener('click', () => {
  activeCategory = button.dataset.category;
  document.querySelectorAll('.category-link').forEach((link) => link.classList.toggle('is-active', link === button));
  document.querySelector('#category-links').classList.remove('is-open');
  document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false');
  renderProducts();
}));
document.querySelector('#menu-toggle').addEventListener('click', () => {
  const menu = document.querySelector('#category-links');
  const open = menu.classList.toggle('is-open');
  document.querySelector('#menu-toggle').setAttribute('aria-expanded', String(open));
});
document.querySelector('#cart-open').addEventListener('click', () => setDrawer(true));
document.querySelector('#cart-close').addEventListener('click', () => setDrawer(false));
document.querySelector('#cart-scrim').addEventListener('click', () => setDrawer(false));
document.querySelector('#continue-shopping').addEventListener('click', () => setDrawer(false));
document.querySelector('#checkout-button').addEventListener('click', () => showToast('Checkout demo: connect a payment provider to accept orders.'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setDrawer(false);
});
document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  showToast('You’re on the list. Watch your inbox!');
});

renderProducts();
renderCart();
