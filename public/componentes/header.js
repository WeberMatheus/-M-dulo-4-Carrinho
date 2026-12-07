// MÓDULO 8 · Header global (versão inicial do instrutor).
// Muda conforme o usuário: visitante, cliente ou lojista.
// O contador do carrinho atualiza sozinho quando alguém dispara:
//   window.dispatchEvent(new Event('cart:updated'));
import { getUser, clearSession } from '/js/auth-state.js';
import { api } from '/js/api.js';
import { escapeHtml } from '/js/ui.js';

const LINKS = {
  base: [
    { href: '/', label: 'Início' },
    { href: '/catalogo/', label: 'Catálogo' },
  ],
  visitante: [
    { href: '/auth/login.html', label: 'Entrar' },
    { href: '/auth/cadastro.html', label: 'Criar conta', primary: true },
  ],
  cliente: [
    { href: '/pedidos/meus-pedidos.html', label: 'Meus pedidos' },
    { href: '/avaliacoes/favoritos.html', label: 'Favoritos' },
    { href: '/auth/perfil.html', label: 'Perfil' },
  ],
  lojista: [
    { href: '/lojista/painel.html', label: 'Meu painel' },
    { href: '/auth/perfil.html', label: 'Perfil' },
  ],
};

function isActive(href) {
  return href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);
}

function linkHTML({ href, label, primary }) {
  if (primary) return `<a class="btn btn-primary" href="${href}">${label}</a>`;
  return `<a href="${href}"${isActive(href) ? ' aria-current="page"' : ''}>${label}</a>`;
}

export function renderHeader(target = document.getElementById('app-header')) {
  if (!target) return;
  const user = getUser();
  const role = user?.role || 'visitante';
  const showCart = role !== 'lojista';

  const links = [...LINKS.base, ...LINKS[role]].map(linkHTML).join('');
  const userArea = user
    ? `<span class="nav-user">Olá, ${escapeHtml(user.name.split(' ')[0])}</span>
       <button type="button" data-logout>Sair</button>`
    : '';

  target.innerHTML = `
    <header class="site-header">
      <div class="site-header-inner">
        <a class="logo" href="/" aria-label="Mercadinho do Bairro, página inicial">
          <span class="logo-basket" aria-hidden="true">🧺</span>
          <span><span class="logo-main">Mercadinho</span> <span class="logo-sub">do Bairro</span></span>
        </a>
        <div class="header-actions">
          ${showCart ? `<a class="cart-link" href="/carrinho/carrinho.html" aria-label="Carrinho">
            <span aria-hidden="true">🛒</span><span class="cart-count" hidden>0</span></a>` : ''}
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menu">
            <span aria-hidden="true">☰</span>
          </button>
        </div>
        <nav class="site-nav" id="site-nav" aria-label="Principal">${links}${userArea}</nav>
      </div>
    </header>`;

  const nav = target.querySelector('#site-nav');
  const toggle = target.querySelector('.nav-toggle');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });

  target.querySelector('[data-logout]')?.addEventListener('click', () => {
    clearSession();
    location.href = '/';
  });

  if (showCart && user) {
    updateCartCount(target);
    window.addEventListener('cart:updated', () => updateCartCount(target));
  }
}

// Conta os itens do carrinho. Se o Módulo 4 ainda não existe, ignora o erro.
async function updateCartCount(target) {
  const badge = target.querySelector('.cart-count');
  if (!badge) return;
  try {
    const { data } = await api.get('/cart');
    const total = data.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = total;
    badge.hidden = total === 0;
  } catch {
    badge.hidden = true;
  }
}
