# [Módulo 8] Home e navegação

**Responsável:** @viniciusalvez14carvalho-collab  
**Branch:** `feature/modulo-8-home`  
**Dificuldade:** ⭐⭐  
**Depende de:** Núcleo (nenhuma)

## Objetivo
Dar a cara da plataforma e costurar os módulos: landing page, header, footer, menu responsivo e página 404. Você é o(a) **guardião(ã) visual** do projeto.

## Onde você trabalha
- Backend: `server/modules/home/routes.js`
- Frontend: `public/index.html · public/404.html · public/componentes/`

> Só edite arquivos do seu módulo. Precisa mudar algo do núcleo (🔒)? Abra uma Issue de "Mudança no núcleo".

## Páginas e arquivos
- [ ] `index.html`: Hero, categorias, produtos em destaque e "como funciona".
- [ ] `componentes/header.js e footer.js`: Já existe uma versão inicial. Evolua mantendo as funções `renderHeader` e `renderFooter`.
- [ ] `404.html`: Página amigável com caminho de volta.

## Endpoints
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/api/featured` | — | Até 8 produtos em destaque (melhor nota e mais recentes) no **formato de produto (lista)** |

✔ = login · 🏪 = login de lojista. Formato das respostas: `{ "data": ... }` ou `{ "error": { "message": "..." } }`.

## Critérios de aceite
- [ ] Header muda conforme o usuário: visitante, cliente e lojista
- [ ] Menu hambúrguer funciona no mobile, com `aria-expanded` e navegação por teclado
- [ ] Contador do carrinho no header (ele atualiza com o evento `cart:updated`)
- [ ] Home com hero, categorias (links para `/catalogo/?category=...`), destaques e "como funciona"
- [ ] Todas as páginas dos módulos têm navegação funcionando entre si
- [ ] Lighthouse de acessibilidade **≥ 90** na home
- [ ] Funciona de 360 px a 1440 px

## Dicas técnicas
- Os arquivos `layout.css`, `header.js` e `footer.js` já estão prontos como ponto de partida.
- Para os destaques: `LEFT JOIN reviews`, ordene por `AVG(rating) DESC`, depois por `created_at DESC`.
- Revise o visual dos PRs dos colegas usando o checklist do `DESIGN.md`.
- Não quebre as classes do header que outros módulos usam (`cart:updated`, `#app-header`, `#app-footer`).

## Mocks e integração
Sem dependências. Os destaques podem usar o `GET /api/exemplo/produtos` até o seu endpoint existir.

## Desafio extra (opcional)
- [ ] Modo escuro e barra de busca no header.

## Antes de abrir o Pull Request
- [ ] Editei apenas a pasta do meu módulo
- [ ] Segui o contrato de API e os formatos de dados do `ARCHITECTURE.md`
- [ ] Usei tokens e componentes do `DESIGN.md`
- [ ] Tem estados de carregando, vazio e erro
- [ ] Testei em 360 px e em 1280 px
- [ ] Atualizei o status no `MODULES.md`

**Material de apoio:** `PRD.md` (RF-08) · `MODULES.md` · `CONTRIBUTING.md` · exemplo funcionando em `/exemplo/`
