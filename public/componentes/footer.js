// MÓDULO 8 · Footer global (versão inicial do instrutor).
export function renderFooter(target = document.getElementById('app-footer')) {
  if (!target) return;
  target.innerHTML = `
    <footer class="site-footer">
      <div class="site-footer-inner">
        <span>© ${new Date().getFullYear()} Mercadinho do Bairro. Projeto do curso de Desenvolvimento Web.</span>
        <span>Feito com carinho pela turma. <a href="/catalogo/">Ver produtos</a></span>
      </div>
    </footer>`;
}
