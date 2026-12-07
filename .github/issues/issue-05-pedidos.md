# [Módulo 5] Checkout e pedidos

**Responsável:** @(usuário-do-github)  
**Branch:** `feature/modulo-5-pedidos`  
**Dificuldade:** ⭐⭐⭐⭐  
**Depende de:** 1 (login) · 4 (carrinho)

## Objetivo
Transformar o carrinho em um pedido, de forma segura, e mostrar o histórico ao cliente.

## Onde você trabalha
- Backend: `server/modules/pedidos/routes.js`
- Frontend: `public/pedidos/`

> Só edite arquivos do seu módulo. Precisa mudar algo do núcleo (🔒)? Abra uma Issue de "Mudança no núcleo".

## Páginas e arquivos
- [ ] `checkout.html`: Resumo do carrinho, endereço e forma de pagamento (`pix`, `cartao` ou `dinheiro`, **simulado**).
- [ ] `confirmacao.html`: Lida por `?id=<pedido>`. Mostra o número do pedido, itens, total e status.
- [ ] `meus-pedidos.html`: Histórico do cliente, do mais recente para o mais antigo, com selo de status.

## Endpoints
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| POST | `/api/orders` | ✔ | Body: `address, payment_method`. Cria o pedido a partir do carrinho. **201** com o pedido |
| GET | `/api/orders` | ✔ | Pedidos do cliente logado, com os itens |
| GET | `/api/orders/:id` | ✔ | Detalhe de um pedido. **404** se não for do usuário |

✔ = login · 🏪 = login de lojista. Formato das respostas: `{ "data": ... }` ou `{ "error": { "message": "..." } }`.

## Critérios de aceite
- [ ] Pedido só é criado com usuário logado e carrinho **não vazio**
- [ ] Tudo acontece em uma **transação** (`db.transaction`): pedido, itens, baixa de estoque e limpeza do carrinho. Se algo falhar, nada é gravado
- [ ] O estoque é validado de novo na hora de criar o pedido
- [ ] `unit_price_cents` guarda o preço **no momento da compra** e `seller_id` vem do produto
- [ ] Endereço (mín. 8 caracteres) e forma de pagamento são validados no servidor
- [ ] Um cliente nunca consegue ver o pedido de outro
- [ ] Após o sucesso o carrinho fica vazio (dispare `cart:updated`) e o cliente vai para a confirmação

## Dicas técnicas
- Leia o cálculo do total **no servidor**; nunca confie em valores vindos do navegador.
- `const criar = db.transaction(() => { ... }); criar();` — lance um erro dentro para desfazer tudo.
- Use `.get()` para uma linha e `.all()` para várias no `better-sqlite3`.
- O status inicial é `recebido`; o lojista (Módulo 6) o atualiza depois.

## Mocks e integração
Precisa do carrinho (Módulo 4). Enquanto ele não estiver mergeado, insira linhas direto em `cart_items` com um script ou `sqlite3` para testar.

## Desafio extra (opcional)
- [ ] Cancelar pedido (só enquanto `recebido`), devolvendo o estoque.

## Antes de abrir o Pull Request
- [ ] Editei apenas a pasta do meu módulo
- [ ] Segui o contrato de API e os formatos de dados do `ARCHITECTURE.md`
- [ ] Usei tokens e componentes do `DESIGN.md`
- [ ] Tem estados de carregando, vazio e erro
- [ ] Testei em 360 px e em 1280 px
- [ ] Atualizei o status no `MODULES.md`

**Material de apoio:** `PRD.md` (RF-05) · `MODULES.md` · `CONTRIBUTING.md` · exemplo funcionando em `/exemplo/`
