import { loadPageTemplate } from './api.js';
import { setActiveLink } from './utils.js';

const routes = {
  '/': 'home',
  '/products': 'products',
  '/product': 'product-details',
  '/cart': 'cart',
  '/about': 'about',
  '/contact': 'contact',
};

function normalizeRoute(route) {
  if (!route || route === '#') return '/';
  const cleaned = route.startsWith('#') ? route.slice(1) : route;
  if (!cleaned.startsWith('/')) {
    return `/${cleaned}`;
  }
  return cleaned;
}

export function getCurrentRoute() {
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    return normalizeRoute(hash);
  }
  return normalizeRoute(window.location.pathname || '/');
}

export async function navigateTo(path, updateHistory = true) {
  const route = normalizeRoute(path);
  const hashRoute = route === '/' ? '/' : route;
  if (updateHistory) {
    window.location.hash = hashRoute;
  }
  await renderRoute(route);
}

export async function renderRoute(path) {
  const route = normalizeRoute(path);
  const app = document.getElementById('app');
  const normalized = route === '/' ? '/' : route;
  let pageName = routes[normalized] || '404';

  if (normalized.startsWith('/product')) {
    pageName = 'product-details';
  }

  try {
    const html = await loadPageTemplate(pageName);
    app.innerHTML = html;
    setActiveLink(normalized);
    window.dispatchEvent(new CustomEvent('route:changed', { detail: { route: normalized, pageName } }));
  } catch (error) {
    app.innerHTML = '<section class="info-card"><h1>Page Not Found</h1><p>The requested page could not be loaded.</p></section>';
  }
}

window.addEventListener('hashchange', () => {
  renderRoute(getCurrentRoute());
});
