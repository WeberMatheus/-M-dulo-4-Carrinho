# PRD: Mercadinho do Bairro

> **Versão:** 1.0 · **Responsável:** Instrutor (tech lead) · **Status:** Aprovado para desenvolvimento

## 1. Visão
Uma plataforma web que conecta **pequenos comerciantes do bairro** a **moradores da vizinhança**, facilitando a venda e a compra de produtos locais (padaria, hortifrúti, artesanato, mercearia) sem depender de grandes marketplaces.

## 2. Problema
- Pequenos comerciantes não têm presença online e perdem vendas.
- Moradores não sabem o que há disponível perto de casa.
- Grandes plataformas cobram taxas altas e não valorizam o comércio local.

## 3. Público-alvo e personas

**Dona Rita, lojista (52 anos).** Tem uma padaria. Quer cadastrar produtos rapidamente, controlar estoque e ver os pedidos do dia. Pouca familiaridade com tecnologia.

**Marcos, morador (31 anos).** Trabalha fora e quer encomendar produtos do bairro pelo celular, ver avaliações e repetir pedidos.

## 4. Objetivos
1. Permitir que um lojista cadastre e gerencie seus produtos.
2. Permitir que um cliente encontre produtos, monte um carrinho e finalize um pedido.
3. Entregar uma experiência consistente, responsiva e acessível.
4. **Objetivo pedagógico:** cada aluno entrega um módulo funcional e integrado, seguindo um fluxo de trabalho real (Git, PR, code review).

## 5. Fora do escopo (v1)
- Pagamento real (o checkout é simulado).
- Cálculo de frete e rastreamento de entrega.
- Chat entre cliente e lojista.
- App mobile nativo.
- Painel administrativo da plataforma.

## 6. Fluxo principal
```
Visitante → Home → Catálogo → Produto → Carrinho → (Login) → Checkout → Pedido confirmado
Lojista   → Login → Painel → Cadastrar/editar produtos → Ver pedidos recebidos
```

## 7. Requisitos funcionais

### RF-01 · Autenticação (Módulo 1)
- Cadastro com nome, e-mail, senha e tipo de conta (`cliente` ou `lojista`).
- Login e logout; sessão mantida via token.
- Página de perfil com edição de nome.
- **Aceite:** senha armazenada com hash; rotas protegidas retornam 401 sem token; lojista e cliente veem menus diferentes.

### RF-02 · Catálogo (Módulo 2)
- Listagem de produtos em grade com foto, nome, preço e loja.
- Busca por nome; filtro por categoria; ordenação por preço.
- Estado vazio e estado de carregamento.
- **Aceite:** busca e filtros combinam entre si; funciona em 360px de largura.

### RF-03 · Página do produto (Módulo 3)
- Detalhes: galeria/foto, descrição, preço, estoque, loja, categoria.
- Botão "Adicionar ao carrinho" com seletor de quantidade.
- Exibe a nota média e as avaliações (leitura).
- **Aceite:** produto inexistente mostra página 404 amigável; produto sem estoque desabilita a compra.

### RF-04 · Carrinho (Módulo 4)
- Adicionar, remover e alterar a quantidade de itens.
- Subtotal por item e total geral.
- Carrinho persiste ao recarregar a página.
- **Aceite:** quantidade nunca excede o estoque; total sempre correto; ícone do header mostra a contagem.

### RF-05 · Checkout e pedidos (Módulo 5)
- Formulário de endereço e forma de pagamento (simulada).
- Criação do pedido a partir do carrinho; baixa de estoque.
- Página de confirmação e histórico "Meus pedidos".
- **Aceite:** pedido só é criado com usuário logado; carrinho é esvaziado após o sucesso.

### RF-06 · Painel do lojista (Módulo 6)
- CRUD de produtos (nome, descrição, preço, estoque, categoria, imagem).
- Lista de pedidos recebidos com atualização de status (`recebido`, `preparando`, `pronto`, `entregue`).
- **Aceite:** lojista só edita os próprios produtos; cliente não acessa o painel.

### RF-07 · Avaliações e favoritos (Módulo 7)
- Cliente avalia um produto (1 a 5 estrelas + comentário) uma única vez.
- Favoritar/desfavoritar produtos; página "Meus favoritos".
- **Aceite:** só avalia quem está logado; a nota média é recalculada.

### RF-08 · Home e navegação (Módulo 8)
- Landing page: hero, categorias, produtos em destaque, "como funciona".
- Header e footer globais, menu responsivo (hambúrguer no mobile).
- Página 404 e links de navegação entre módulos.
- **Aceite:** navegação funciona em todas as páginas; Lighthouse de acessibilidade ≥ 90.

## 8. Requisitos não funcionais
- **Responsivo:** mobile-first, de 360px a 1440px.
- **Acessível:** contraste mínimo AA, navegação por teclado, `alt` em imagens, `label` em inputs.
- **Consistente:** todos os módulos usam os tokens e componentes do `DESIGN.md`.
- **Segurança básica:** hash de senha (bcrypt), validação de entrada no servidor, nenhuma senha em log.
- **Simples de rodar:** `npm install && npm run seed && npm run dev`.

## 9. Métricas de sucesso (do curso)
- 8 de 8 módulos mergeados na `main`.
- Fluxo completo funcionando ponta a ponta numa demonstração final.
- Todo PR com ao menos 1 revisão.

## 10. Riscos
| Risco | Mitigação |
|---|---|
| Aluno atrasa e bloqueia outros | Módulos independentes; dados mockados até a integração |
| Conflitos de merge | Cada módulo tem pasta própria; arquivos do núcleo só o instrutor altera |
| Visual inconsistente | Tokens e componentes compartilhados; checklist no PR |
| Níveis diferentes na turma | Módulos com dificuldade variada; duplas para os mais complexos |
