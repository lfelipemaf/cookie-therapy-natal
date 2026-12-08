'use strict';

// Altere apenas esta constante se o catálogo for implantado em outro endereço.
const CATALOG_URL = 'https://script.google.com/macros/s/AKfycbw8Ux1QQAAtaJdvZsO82Twoy85y3UYXYiE0ltm2VsIeQdxIEaXWBtl0pY7KdC_-A8aO/exec';

function isInstagramOrFacebookBrowser() {
  const ua = navigator.userAgent || '';
  return /Instagram|FBAN|FBAV|FB_IAB|FBIOS|FB4A|Messenger|Threads/i.test(ua);
}

function showSection(sectionId, mode) {
  const section = document.getElementById(sectionId);
  if (section) section.hidden = false;
  document.body.dataset.mode = mode;
}

async function copyCatalogLink() {
  const feedback = document.getElementById('copy-feedback');
  const manual = document.getElementById('manual-copy');
  const input = document.getElementById('catalog-url');

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(CATALOG_URL);
    } else {
      // Alternativa para alguns navegadores internos do Instagram/Facebook.
      input.value = CATALOG_URL;
      manual.hidden = false;
      input.focus();
      input.select();
      if (!document.execCommand('copy')) throw new Error('Cópia bloqueada');
      manual.hidden = true;
    }
    feedback.textContent = 'Link copiado! Cole no Safari ou Chrome.';
  } catch (_) {
    manual.hidden = false;
    input.value = CATALOG_URL;
    input.focus();
    input.select();
    feedback.textContent = 'Selecione o endereço acima e escolha Copiar.';
  }
}

function init() {
  const input = document.getElementById('catalog-url');
  if (input) input.value = CATALOG_URL;
  document.getElementById('copy-link')?.addEventListener('click', copyCatalogLink);

  if (isInstagramOrFacebookBrowser()) {
    showSection('inapp-instructions', 'inapp');
    return;
  }

  showSection('external-redirect', 'external');
  // Navegadores comuns recebem a navegação direta para o Apps Script.
  window.location.replace(CATALOG_URL);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
