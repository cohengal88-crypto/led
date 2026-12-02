// Shared header behaviour: language, mobile menu, quote-cart badge.
import { initLang } from '../lib/i18n.js';
import { count, onChange } from '../lib/quote-cart.js';

function initMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('hamburger');
  if (!menu || !btn) return;
  const set = open => {
    menu.classList.toggle('open', open);
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => set(!menu.classList.contains('open')));
  menu.querySelectorAll('a, button').forEach(el => el.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}

function renderBadge() {
  const n = count();
  document.querySelectorAll('[data-quote-count]').forEach(el => {
    el.textContent = String(n);
    el.hidden = n === 0;
  });
}

function updateSearchPlaceholders(lang) {
  const isEn = lang === 'en';
  document.querySelectorAll('#site-q, #mm-q').forEach(el => {
    el.placeholder = isEn ? 'Search by product name or SKU' : 'מה אתם מחפשים? שם מוצר או מק"ט · Search';
  });
  document.querySelectorAll('label[for="site-q"]').forEach(el => {
    el.textContent = isEn ? 'Search by name or SKU' : 'חיפוש מוצר לפי שם או מק"ט / Search by name or SKU';
  });
  document.querySelectorAll('label[for="mm-q"]').forEach(el => {
    el.textContent = isEn ? 'Search products' : 'חיפוש מוצר / Search';
  });
}

export function initHeader() {
  initLang();
  initMobileMenu();
  renderBadge();
  onChange(renderBadge);
  // sync search placeholders on load and on language change
  import('../lib/i18n.js').then(({ getLang }) => {
    updateSearchPlaceholders(getLang());
    document.addEventListener('lang:change', e => updateSearchPlaceholders(e.detail.lang));
  });
}
