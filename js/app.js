import { products, getProductById, getCategories } from './products.js';
import { addToCart, cartState, clearCart, getCartCount, getCartTotal, removeFromCart, updateCartQuantity } from './cart.js';
import { formatPrice, debounce, getStorageItem, setStorageItem, showToast } from './utils.js';
import { navigateTo, renderRoute, getCurrentRoute } from './router.js';

const state = {
  products: products,
  cart: cartState.items,
  wishlist: getStorageItem('novacart-wishlist', []),
  filters: {
    search: '',
    category: 'All',
    price: 'All',
    sort: 'featured',
  },
};

const app = document.getElementById('app');
const cartCountEl = document.getElementById('cart-count');
const wishlistCountEl = document.getElementById('wishlist-count');
const searchInput = document.getElementById('global-search');
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

function updateCounters() {
  cartCountEl.textContent = String(getCartCount());
  wishlistCountEl.textContent = String(state.wishlist.length);
}

function persistWishlist() {
  setStorageItem('novacart-wishlist', state.wishlist);
}

function toggleWishlist(productId) {
  const exists = state.wishlist.includes(productId);
  if (exists) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
  } else {
    state.wishlist.push(productId);
  }
  persistWishlist();
  updateCounters();
  if (document.getElementById('product-grid')) {
    renderProducts();
  }
}

function getFilteredProducts() {
  const query = state.filters.search.trim().toLowerCase();
  return state.products.filter((product) => {
    const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
    const matchesCategory = state.filters.category === 'All' || product.category === state.filters.category;
    let matchesPrice = true;
    if (state.filters.price === 'under-100') matchesPrice = product.price < 100;
    if (state.filters.price === '100-300') matchesPrice = product.price >= 100 && product.price <= 300;
    if (state.filters.price === '300-plus') matchesPrice = product.price > 300;
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    switch (state.filters.sort) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return Number(b.newest) - Number(a.newest);
      default: return 0;
    }
  });
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const productsToRender = getFilteredProducts();

  if (!productsToRender.length) {
    grid.innerHTML = '<div class="info-card"><h2>No products found.</h2><p>Try adjusting your search or filters.</p></div>';
    return;
  }

  grid.innerHTML = productsToRender.map((product) => `
    <article class="product-card" aria-label="${product.name}">
      <img loading="lazy" src="${product.image}" alt="${product.name}" />
      <div class="content">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>${product.availability}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price-row">
          <div>
            <div class="price">${formatPrice(product.price)}</div>
            <div class="discount">Save ${product.discount}%</div>
          </div>
          <button class="wishlist-btn ${state.wishlist.includes(product.id) ? 'active' : ''}" data-wishlist="${product.id}" aria-label="Toggle wishlist for ${product.name}">
            ♥
          </button>
        </div>
        <div class="price-row">
          <button class="btn" data-add="${product.id}">Add to Cart</button>
          <button class="btn-secondary" data-view="${product.id}">View Details</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderHome() {
  const featured = state.products.slice(0, 3);
  app.innerHTML = `
    <section class="hero">
      <div>
        <p class="section-label">Modern Commerce Experience</p>
        <h1>Discover curated products with a premium shopping experience.</h1>
        <p>Browse featured gadgets, stay organized with smart filters, and enjoy fast, accessible shopping.</p>
        <div class="price-row">
          <a class="btn" href="/products" data-route="/products">Shop Now</a>
          <a class="btn-secondary" href="/about" data-route="/about">Learn More</a>
        </div>
      </div>
      <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80" alt="Premium shopping showcase" />
    </section>
    <div class="section-title">
      <h2>Featured Products</h2>
      <a href="/products" data-route="/products">View all</a>
    </div>
    <div class="product-grid">
      ${featured.map((product) => `
        <article class="product-card">
          <img loading="lazy" src="${product.image}" alt="${product.name}" />
          <div class="content">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price-row">
              <span class="price">${formatPrice(product.price)}</span>
              <button class="btn" data-add="${product.id}">Add</button>
            </div>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderProductsPage() {
  app.innerHTML = `
    <section class="info-card">
      <div class="section-title">
        <h1>Products</h1>
        <span>${state.products.length} items</span>
      </div>
      <div class="filters" aria-label="Product filters">
        <input id="search-field" type="search" placeholder="Search products" value="${state.filters.search}" />
        <select id="category-filter">
          <option value="All">All Categories</option>
          ${getCategories().map((category) => `<option value="${category}" ${state.filters.category === category ? 'selected' : ''}>${category}</option>`).join('')}
        </select>
        <select id="price-filter">
          <option value="All" ${state.filters.price === 'All' ? 'selected' : ''}>Any Price</option>
          <option value="under-100" ${state.filters.price === 'under-100' ? 'selected' : ''}>Under $100</option>
          <option value="100-300" ${state.filters.price === '100-300' ? 'selected' : ''}>$100 – $300</option>
          <option value="300-plus" ${state.filters.price === '300-plus' ? 'selected' : ''}>$300+</option>
        </select>
        <select id="sort-filter">
          <option value="featured" ${state.filters.sort === 'featured' ? 'selected' : ''}>Featured</option>
          <option value="price-asc" ${state.filters.sort === 'price-asc' ? 'selected' : ''}>Price Low to High</option>
          <option value="price-desc" ${state.filters.sort === 'price-desc' ? 'selected' : ''}>Price High to Low</option>
          <option value="rating" ${state.filters.sort === 'rating' ? 'selected' : ''}>Highest Rating</option>
          <option value="newest" ${state.filters.sort === 'newest' ? 'selected' : ''}>Newest</option>
        </select>
      </div>
      <div id="product-grid" class="product-grid"></div>
    </section>
  `;
  renderProducts();
}

function renderProductDetails(productId) {
  const product = getProductById(productId);
  if (!product) {
    app.innerHTML = '<section class="info-card"><h1>Product not found</h1><p>The requested product is unavailable.</p></section>';
    return;
  }
  app.innerHTML = `
    <section class="detail-layout">
      <div class="info-card">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="info-card">
        <p class="discount">${product.category}</p>
        <h1>${product.name}</h1>
        <p>${product.description}</p>
        <div class="price-row">
          <span class="price">${formatPrice(product.price)}</span>
          <span class="discount">Save ${product.discount}%</span>
        </div>
        <p><strong>Rating:</strong> ${product.rating}/5</p>
        <p><strong>Availability:</strong> ${product.availability}</p>
        <div class="price-row">
          <button class="btn" data-add="${product.id}">Add to Cart</button>
          <button class="btn-secondary" data-back="back">Back to Products</button>
        </div>
      </div>
    </section>
  `;
}

function renderCart() {
  app.innerHTML = `
    <section class="info-card">
      <div class="section-title">
        <h1>Your Cart</h1>
        <button class="btn-secondary" id="empty-cart">Empty Cart</button>
      </div>
      ${state.cart.length ? state.cart.map((item) => `
        <article class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <h3>${item.name}</h3>
            <p>${formatPrice(item.price)}</p>
            <div class="qty-controls">
              <button class="qty-btn" data-qty="decrease" data-id="${item.id}">−</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" data-qty="increase" data-id="${item.id}">+</button>
            </div>
          </div>
          <div>
            <p><strong>${formatPrice(item.price * item.quantity)}</strong></p>
            <button class="btn-secondary" data-remove="${item.id}">Remove</button>
          </div>
        </article>
      `).join('') : '<p>Your cart is empty.</p>'}
      <div class="section-title">
        <h2>Total</h2>
        <strong>${formatPrice(getCartTotal())}</strong>
      </div>
    </section>
  `;
}

function renderAbout() {
  app.innerHTML = `
    <section class="info-card">
      <h1>About NovaCart</h1>
      <p>This project showcases a modern e-commerce catalog experience with modular JavaScript, accessible UI, and responsive design.</p>
      <p>Built as a capstone project to demonstrate architecture, state management, routing, and deployment readiness.</p>
    </section>
  `;
}

function renderContact() {
  app.innerHTML = `
    <section class="info-card">
      <h1>Contact Us</h1>
      <p>Email: hello@novacart.dev</p>
      <p>Phone: +1 (555) 010-2024</p>
      <p>Address: 120 Commerce Street, Seattle, WA</p>
    </section>
  `;
}

function render404() {
  app.innerHTML = '<section class="info-card"><h1>404 - Page Not Found</h1><p>The page you requested could not be found.</p></section>';
}

function resolveRoute(route) {
  if (route === '/') {
    renderHome();
    return;
  }
  if (route === '/products') {
    renderProductsPage();
    return;
  }
  if (route.startsWith('/product')) {
    const productId = route.split('/').pop();
    renderProductDetails(productId);
    return;
  }
  if (route === '/cart') {
    renderCart();
    return;
  }
  if (route === '/about') {
    renderAbout();
    return;
  }
  if (route === '/contact') {
    renderContact();
    return;
  }
  render404();
}

function handleAppClick(event) {
  const addButton = event.target.closest('[data-add]');
  const viewButton = event.target.closest('[data-view]');
  const backButton = event.target.closest('[data-back]');
  const wishlistButton = event.target.closest('[data-wishlist]');
  const qtyButton = event.target.closest('[data-qty]');
  const removeButton = event.target.closest('[data-remove]');

  if (addButton) {
    const product = state.products.find((item) => item.id === Number(addButton.dataset.add));
    if (product) {
      addToCart(product);
      state.cart = cartState.items;
      updateCounters();
      if (document.getElementById('cart')) {
        renderCart();
      }
    }
    return;
  }

  if (viewButton) {
    navigateTo(`/product/${viewButton.dataset.view}`);
    return;
  }

  if (backButton) {
    navigateTo('/products');
    return;
  }

  if (wishlistButton) {
    toggleWishlist(Number(wishlistButton.dataset.wishlist));
    return;
  }

  if (qtyButton) {
    const id = Number(qtyButton.dataset.id);
    const action = qtyButton.dataset.qty;
    const item = state.cart.find((entry) => entry.id === id);
    if (action === 'increase') {
      updateCartQuantity(id, (item?.quantity || 0) + 1);
    } else {
      updateCartQuantity(id, (item?.quantity || 0) - 1);
    }
    state.cart = cartState.items;
    renderCart();
    updateCounters();
    return;
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
    state.cart = cartState.items;
    renderCart();
    updateCounters();
    return;
  }
}

function bindGlobalEvents() {
  document.addEventListener('click', handleAppClick);
  document.addEventListener('click', (event) => {
    const target = event.target.closest('a[data-route]');
    if (target) {
      event.preventDefault();
      navigateTo(target.getAttribute('data-route'));
    }
  });

  document.addEventListener('input', (event) => {
    if (event.target.id === 'search-field') {
      state.filters.search = event.target.value;
      debounce(renderProducts, 120)();
    }
  });

  document.addEventListener('change', (event) => {
    if (event.target.id === 'category-filter') {
      state.filters.category = event.target.value;
      renderProducts();
    }
    if (event.target.id === 'price-filter') {
      state.filters.price = event.target.value;
      renderProducts();
    }
    if (event.target.id === 'sort-filter') {
      state.filters.sort = event.target.value;
      renderProducts();
    }
  });

  document.addEventListener('click', (event) => {
    if (event.target.id === 'empty-cart') {
      clearCart();
      state.cart = [];
      renderCart();
      updateCounters();
    }
  });

  searchInput?.addEventListener('input', (event) => {
    state.filters.search = event.target.value;
    debounce(() => {
      navigateTo('/products');
    }, 100)();
  });

  document.querySelector('.nav-toggle')?.addEventListener('click', () => {
    document.querySelector('.site-header').classList.toggle('nav-open');
  });
}

function initialize() {
  bindGlobalEvents();
  state.cart = cartState.items;
  updateCounters();

  window.addEventListener('route:changed', (event) => {
    const route = event.detail?.route || getCurrentRoute();
    state.cart = cartState.items;
    updateCounters();
    resolveRoute(route);
  });

  const route = getCurrentRoute();
  renderRoute(route);
}

initialize();
