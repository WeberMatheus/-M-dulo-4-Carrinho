# [Módulo 3] Página do produto

**Responsável:** @(usuário-do-github)  
**Branch:** `feature/modulo-3-produto`  
**Dificuldade:** ⭐⭐  
**Depende de:** 2 (link do card) · 7 (avaliações, só leitura) · 4 (botão adicionar)

## Objetivo
Mostrar todos os detalhes de um produto e permitir adicioná-lo ao carrinho.

## Onde você trabalha
- Backend: `server/modules/produto/routes.js`
- Frontend: `public/produto/`

> Só edite arquivos do seu módulo. Precisa mudar algo do núcleo (🔒)? Abra uma Issue de "Mudança no núcleo".

## Páginas e arquivos
- [ ] `produto.html`: Lida por `?id=<id>`. Foto, nome, loja, categoria, preço, descrição, estoque, seletor de quantidade, botão "Adicionar ao carrinho", nota média e lista de avaliações.

## Endpoints
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/api/products/:id` | — | Retorna o **formato de produto (detalhe)**, com `avg_rating` (1 casa decimal ou `null`) e `review_count`. **404** se não existir |

✔ = login · 🏪 = login de lojista. Formato das respostas: `{ "data": ... }` ou `{ "error": { "message": "..." } }`.

## Critérios de aceite
- [ ] Produto inexistente mostra uma página 404 amigável (não uma tela quebrada)
- [ ] Produto sem estoque: botão desabilitado e selo "Esgotado"
- [ ] A quantidade escolhida nunca passa do estoque
- [ ] Visitante que clica em "Adicionar" é levado para `/auth/login.html?next=...`
- [ ] Após adicionar: mostra `toast` de sucesso e dispara `window.dispatchEvent(new Event("cart:updated"))` para o header atualizar o contador
- [ ] Exibe a nota média e as avaliações (somente leitura)
- [ ] Estados de carregando e erro

## Dicas técnicas
- Use `LEFT JOIN reviews` + `AVG(rating)` e `COUNT(r.id)` agrupando por produto.
- Para adicionar ao carrinho: `api.post("/cart", { product_id, quantity })` (Módulo 4).
- As avaliações vêm de `GET /api/products/:id/reviews` (Módulo 7). Se ainda não existir, esconda a seção.
- Combine com o Módulo 7 para importar `starsHTML` e `mountFavoriteButton` dos arquivos deles.

## Mocks e integração
Enquanto o Módulo 4 não existe, crie `public/produto/mock.js` simulando o `POST /cart` e avise no PR: "usa mock de carrinho". Troque pelo `api.js` na integração.

## Desafio extra (opcional)
- [ ] Seção "Mais produtos desta categoria".

## Antes de abrir o Pull Request
- [ ] Editei apenas a pasta do meu módulo
- [ ] Segui o contrato de API e os formatos de dados do `ARCHITECTURE.md`
- [ ] Usei tokens e componentes do `DESIGN.md`
- [ ] Tem estados de carregando, vazio e erro
- [ ] Testei em 360 px e em 1280 px
- [ ] Atualizei o status no `MODULES.md`

**Material de apoio:** `PRD.md` (RF-03) · `MODULES.md` · `CONTRIBUTING.md` · exemplo funcionando em `/exemplo/`
