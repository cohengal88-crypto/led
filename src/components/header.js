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

/** Update all bilingual text that cannot use .he-text/.en-text spans (placeholders, options, aria-labels) */
export function applyLangUI(lang) {
  const isEn = lang === 'en';

  // Nav search inputs
  document.querySelectorAll('#site-q, #mm-q').forEach(el => {
    el.placeholder = isEn ? 'Search by product name or SKU' : 'מה אתם מחפשים? שם מוצר או מק"ט · Search';
  });
  document.querySelectorAll('label[for="site-q"]').forEach(el => {
    el.textContent = isEn ? 'Search by name or SKU' : 'חיפוש מוצר לפי שם או מק"ט / Search by name or SKU';
  });
  document.querySelectorAll('label[for="mm-q"]').forEach(el => {
    el.textContent = isEn ? 'Search products' : 'חיפוש מוצר / Search';
  });

  // Catalog search input (data-placeholder-he / data-placeholder-en)
  document.querySelectorAll('[data-placeholder-he][data-placeholder-en]').forEach(el => {
    el.placeholder = isEn ? el.dataset.placeholderEn : el.dataset.placeholderHe;
  });

  // Sort dropdown options (data-he / data-en)
  document.querySelectorAll('select option[data-he][data-en]').forEach(opt => {
    opt.textContent = isEn ? opt.dataset.en : opt.dataset.he;
  });

  // Quote page aria-labels on qty buttons / inputs / remove buttons
  document.querySelectorAll('[data-qty-label]').forEach(el => {
    const model = el.dataset.qtyLabel;
    el.setAttribute('aria-label', isEn ? `Quantity for ${model}` : `כמות ${model}`);
  });
  document.querySelectorAll('[data-rm-label]').forEach(el => {
    const model = el.dataset.rmLabel;
    el.setAttribute('aria-label', isEn ? `Remove ${model}` : `הסר ${model}`);
  });
  document.querySelectorAll('[data-dec-label]').forEach(el => {
    el.setAttribute('aria-label', isEn ? 'Decrease quantity' : 'הפחת כמות');
  });
  document.querySelectorAll('[data-inc-label]').forEach(el => {
    el.setAttribute('aria-label', isEn ? 'Increase quantity' : 'הוסף כמות');
  });
}

export function initHeader() {
  initLang();
  initMobileMenu();
  renderBadge();
  onChange(renderBadge);
  import('../lib/i18n.js').then(({ getLang }) => {
    applyLangUI(getLang());
    document.addEventListener('lang:change', e => applyLangUI(e.detail.lang));
  });
}
