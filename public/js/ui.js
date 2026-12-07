// 🔒 NÚCLEO. Funções de interface usadas por todos os módulos.
//
//   import { formatPrice, escapeHtml, toast, showState, getParam, productCardHTML } from '/js/ui.js';

// 1290 -> "R$ 12,90"  (o banco e a API guardam dinheiro em centavos)
export function formatPrice(cents) {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatDate(iso) {
  return new Date(iso.replace(' ', 'T') + 'Z').toLocaleDateString('pt-BR');
}

// SEMPRE use ao colocar texto vindo do usuário/banco dentro de innerHTML
export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// Lê um parâmetro da URL: getParam('id') em /produto/produto.html?id=3 -> "3"
export function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}

// Mensagem rápida no canto da tela. type: 'success' | 'error' | undefined
export function toast(message, type) {
  let area = document.querySelector('.toast-area');
  if (!area) {
    area = document.createElement('div');
    area.className = 'toast-area';
    area.setAttribute('role', 'status');
    document.body.appendChild(area);
  }
  const el = document.createElement('div');
  el.className = 'toast' + (type ? ` toast-${type}` : '');
  el.textContent = message;
  area.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// Estados obrigatórios de toda tela: 'loading' | 'empty' | 'error'
// Depois de carregar com sucesso, defina você mesmo o className e o conteúdo do container.
export function showState(container, type, message) {
  const texts = {
    loading: 'Carregando...',
    empty: 'Nada por aqui ainda.',
    error: 'Algo deu errado. Tente de novo.',
  };
  container.className = 'state';
  container.innerHTML =
    (type === 'loading' ? '<div class="spinner" aria-hidden="true"></div>' : '') +
    `<p role="${type === 'error' ? 'alert' : 'status'}">${escapeHtml(message || texts[type])}</p>`;
}

// Card de produto padrão. Espera: { id, name, price_cents, image_url, seller_name, stock? }
export function productCardHTML(p) {
  const soldOut = p.stock === 0;
  return `
    <a class="product-card" href="/produto/produto.html?id=${p.id}">
      <img src="${escapeHtml(p.image_url)}" alt="${escapeHtml(p.name)}" loading="lazy">
      <div class="product-card-body">
        <h3>${escapeHtml(p.name)}</h3>
        <div class="product-card-store">${escapeHtml(p.seller_name)}</div>
        <div class="product-card-price">${formatPrice(p.price_cents)}</div>
        ${soldOut ? '<span class="badge badge-neutral">Esgotado</span>' : ''}
      </div>
    </a>`;
}
