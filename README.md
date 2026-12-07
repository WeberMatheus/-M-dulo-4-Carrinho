# 🧺 Mercadinho do Bairro

Marketplace local onde pequenos comerciantes do bairro cadastram produtos e moradores fazem pedidos.
Projeto colaborativo do curso de Desenvolvimento Web: **8 módulos, 8 alunos, 1 plataforma**.

## Comece por aqui
1. Leia o [`PRD.md`](PRD.md) para entender o produto.
2. Leia o [`MODULES.md`](MODULES.md) e encontre o seu módulo.
3. Leia o [`CONTRIBUTING.md`](CONTRIBUTING.md) para saber como trabalhar com Git.
4. Consulte o [`ARCHITECTURE.md`](ARCHITECTURE.md) (estrutura, banco, API) e o [`DESIGN.md`](DESIGN.md) (identidade visual).
5. Leia o [Guia do Aluno (PDF)](docs/GUIA-DO-ALUNO.pdf) para o passo a passo do dia a dia.

## Rodando o projeto
Requisitos: **Node.js 22 ou mais novo** e **Git**.

```bash
git clone <url-do-repositorio>
cd mercadinho-do-bairro
cp .env.example .env     # no PowerShell: Copy-Item .env.example .env
npm install
npm run seed             # cria o banco com dados de exemplo
npm run dev              # http://localhost:3000
```

Logins de teste (senha `123456`): `rita@exemplo.com` (lojista) e `marcos@exemplo.com` (cliente).

> **`npm install` pedindo Visual Studio / erro `gyp`?** Confirme que o arquivo `.npmrc` existe na pasta (ele já vem no repositório) e rode de novo.

## O que já vem pronto
- Servidor Express que **carrega os módulos sozinho** (`server/modules/*/routes.js`)
- Banco SQLite com todas as tabelas + `npm run seed` com 14 produtos, avaliações e 1 pedido
- Autenticação por JWT (`requireAuth`, `requireRole`) e helpers (`api.js`, `ui.js`, `auth-state.js`)
- Design system (`tokens.css`, `components.css`), header e footer responsivos
- **Módulo de exemplo funcionando:** abra <http://localhost:3000/exemplo/> e leia `server/modules/exemplo/` e `public/exemplo/`

## Issues e organização
As Issues de cada módulo estão em [`ISSUES.md`](ISSUES.md) (para colar) e em `.github/issues/`. O instrutor encontra o passo a passo de configuração em [`docs/INSTRUTOR.md`](docs/INSTRUTOR.md).

## Documentos
| Arquivo | Para que serve |
|---|---|
| `PRD.md` | O que estamos construindo e por quê |
| `ARCHITECTURE.md` | Stack, pastas, banco de dados, contratos de API |
| `DESIGN.md` | Identidade visual e componentes |
| `CONTRIBUTING.md` | Fluxo de Git, commits e Pull Requests |
| `MODULES.md` | Os 8 módulos, donos, dependências e status |
