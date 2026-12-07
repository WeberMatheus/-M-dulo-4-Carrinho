// EXEMPLO de página de módulo. Copie e adapte para o seu módulo.
import { api } from '/js/api.js';
import { showState, productCardHTML, toast } from '/js/ui.js';

const lista = document.getElementById('lista');

async function carregar() {
  showState(lista, 'loading');                       // 1) carregando
  try {
    const { data } = await api.get('/exemplo/produtos?limit=8');
    if (data.length === 0) {
      showState(lista, 'empty', 'Nenhum produto cadastrado ainda.'); // 2) vazio
      return;
    }
    lista.className = 'grid grid-products';          // 3) sucesso
    lista.innerHTML = data.map(productCardHTML).join('');
  } catch (err) {
    showState(lista, 'error', err.message);          // 4) erro
  }
}

document.getElementById('btn-eu').addEventListener('click', async () => {
  try {
    const { data } = await api.get('/exemplo/eu');
    toast(`Você é ${data.name} (${data.role})`, 'success');
  } catch (err) {
    toast(err.message, 'error');                     // sem login: "Faça login para continuar."
  }
});

carregar();
