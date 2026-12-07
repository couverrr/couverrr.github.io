(() => {
 'use strict';
 const L = window.DOTA_LOCALE;
 L.mount(document.getElementById('world-languages'));
 for (const link of document.querySelectorAll('[data-world-link]')) {
  link.href = L.url(link.getAttribute('href'));
 }
 if (!L.isEnglish) return;
 document.querySelectorAll('[data-en]').forEach(node => { node.textContent = node.dataset.en; });
 document.querySelectorAll('[data-en-aria]').forEach(node => { node.setAttribute('aria-label', node.dataset.enAria); });
 document.querySelectorAll('.world-sources a[href*="language=russian"]').forEach(node => {
  const url = new URL(node.href);
  url.searchParams.set('language', 'english');
  node.href = url.href;
 });
 document.title = document.querySelector('.activity-title').textContent + ' · Dota 2 Quiz';
})();
