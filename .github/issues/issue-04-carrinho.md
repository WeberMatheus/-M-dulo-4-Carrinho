# [Módulo 4] Carrinho

**Responsável:** @(usuário-do-github)  
**Branch:** `feature/modulo-4-carrinho`  
**Dificuldade:** ⭐⭐⭐  
**Depende de:** 1 (login) · 3 (botão adicionar)

## Objetivo
Gerenciar os itens que o cliente quer comprar antes de finalizar o pedido.

## Onde você trabalha
- Backend: `server/modules/carrinho/routes.js`
- Frontend: `public/carrinho/`

> Só edite arquivos do seu módulo. Precisa mudar algo do núcleo (🔒)? Abra uma Issue de "Mudança no núcleo".

## Páginas e arquivos
- [ ] `carrinho.html`: Lista de itens com foto, nome, preço, quantidade (+/−), remover, subtotal por item e total geral. Botão "Finalizar pedido" leva a `/pedidos/checkout.html`.

## Endpoints
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/api/cart` | ✔ | Itens do carrinho no **formato de item do carrinho** |
| POST | `/api/cart` | ✔ | Body: `product_id, quantity`. Se o produto já está no carrinho, **soma** a quantidade |
| PUT | `/api/cart/:productId` | ✔ | Body: `quantity`. Define a nova quantidade |
| DELETE | `/api/cart/:productId` | ✔ | Remove o item |

✔ = login · 🏪 = login de lojista. Formato das respostas: `{ "data": ... }` ou `{ "error": { "message": "..." } }`.

## Critérios de aceite
- [ ] A quantidade **nunca** passa do estoque (validar no servidor; erro **400** "Estoque insuficiente.")
- [ ] Produto inexistente retorna **404**
- [ ] O total geral sempre está correto, em centavos no cálculo e `formatPrice` só na tela
- [ ] O carrinho persiste ao recarregar (ele fica no banco, por usuário)
- [ ] Cada alteração dispara `cart:updated` para o contador do header
- [ ] Estado vazio com chamada para ação ("Seu carrinho está vazio" + botão "Ver produtos")
- [ ] Visitante sem login é redirecionado para o login

## Dicas técnicas
- `INSERT ... ON CONFLICT(user_id, product_id) DO UPDATE SET quantity = quantity + excluded.quantity`.
- Use `req.user.id` (de `requireAuth`) em todas as consultas: o usuário só vê o próprio carrinho.
- Atualize a tela sem recarregar a página depois de cada ação.
- O header já soma `quantity` dos itens retornados por `GET /cart`: mantenha esse campo.

## Mocks e integração
Até o login (Módulo 1) ficar pronto, teste com um token gerado do usuário do seed. Até o Módulo 3 existir, adicione itens pelo `curl` ou por um botão temporário.

## Desafio extra (opcional)
- [ ] Guardar o carrinho do visitante no `localStorage` e mesclar ao fazer login.

## Antes de abrir o Pull Request
- [ ] Editei apenas a pasta do meu módulo
- [ ] Segui o contrato de API e os formatos de dados do `ARCHITECTURE.md`
- [ ] Usei tokens e componentes do `DESIGN.md`
- [ ] Tem estados de carregando, vazio e erro
- [ ] Testei em 360 px e em 1280 px
- [ ] Atualizei o status no `MODULES.md`

**Material de apoio:** `PRD.md` (RF-04) · `MODULES.md` · `CONTRIBUTING.md` · exemplo funcionando em `/exemplo/`
