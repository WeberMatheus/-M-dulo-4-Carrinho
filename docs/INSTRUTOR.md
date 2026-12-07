# Guia do instrutor: do zero ao link para a turma

Passo a passo para quem **nunca publicou um projeto no GitHub**. Comandos para colar no **PowerShell** (Windows). Tempo estimado: 30 a 40 minutos.

## Como o projeto funciona (em 1 minuto)
- **Um único repositório** no GitHub com o esqueleto pronto (servidor, banco, design, header/footer e um módulo de exemplo).
- **Cada aluno cuida de 1 módulo** (8 módulos, 8 alunos). Cada módulo tem sua própria pasta, então ninguém mexe no código do outro.
- O aluno trabalha numa **branch** própria e abre um **Pull Request (PR)**: um pedido de "juntar meu trabalho ao projeto". **Você revisa e aprova**; só então o código entra na `main`.
- Cada módulo tem uma **Issue** (uma "tarefa" no GitHub) com páginas, endpoints e checklist.

## Antes de começar
Você precisa de:
1. **Conta no GitHub** (grátis): <https://github.com/signup>
2. **Git** instalado (já está no seu computador). Teste: `git --version`
3. **Node.js 22 ou mais novo** instalado: `node --version`
4. O **usuário do GitHub de cada aluno** (ex.: `maria-silva`). Peça para todos criarem conta antes da aula.

---

## Passo 1. Criar o repositório vazio no GitHub
1. Entre em <https://github.com/new>.
2. **Repository name:** `mercadinho-do-bairro`
3. **Public** (recomendado: no plano gratuito, a proteção da `main` do Passo 4 só funciona em repositório público; em privado exigiria plano pago).
4. ⚠️ **Não marque** *Add a README*, *.gitignore* nem *license*. O repositório precisa nascer **vazio**, senão dá conflito no primeiro envio.
5. Clique **Create repository**. Deixe a página aberta: ela mostra a URL (algo como `https://github.com/SEU-USUARIO/mercadinho-do-bairro.git`).

## Passo 2. Enviar os arquivos
Abra o PowerShell **dentro da pasta `mercadinho-do-bairro`** (no Explorador de Arquivos, entre na pasta, clique na barra de endereço, digite `powershell` e Enter).

Na primeira vez, o Git precisa saber quem é você:

```powershell
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

Agora envie tudo (troque `SEU-USUARIO`):

```powershell
git init -b main
git add .
git commit -m "chore: esqueleto inicial do projeto"
git remote add origin https://github.com/SEU-USUARIO/mercadinho-do-bairro.git
git push -u origin main
```

- Na primeira vez o Windows abre uma janela para **entrar no GitHub pelo navegador**. Autorize.
- Atualize a página do repositório no GitHub: os arquivos devem aparecer.
- Não precisa se preocupar com `node_modules`, `.env` e o banco: o `.gitignore` já impede que subam.

> **Prefere sem terminal?** Instale o [GitHub Desktop](https://desktop.github.com), use *File → Add local repository*, escolha a pasta e clique em *Publish repository*.

## Passo 3. Testar antes de chamar a turma
No mesmo PowerShell:

```powershell
Copy-Item .env.example .env
npm install
npm run seed
npm run dev
```

Abra <http://localhost:3000/exemplo/>. Se aparecer a lista de produtos, está tudo certo. Pare o servidor com `Ctrl + C`.

## Passo 4. Proteger a `main`
Evita que alguém (inclusive sem querer) altere a `main` sem revisão.

1. No repositório: **Settings → Rules → Rulesets → New ruleset → New branch ruleset**.
2. **Ruleset name:** `proteger-main`. **Enforcement status:** *Active*.
3. **Target branches → Add target → Include default branch**.
4. Marque: ✅ **Require a pull request before merging** (Required approvals: `1`) e ✅ **Block force pushes**.
5. **Bypass list:** adicione você mesmo como *Repository admin*, para poder corrigir algo urgente no núcleo.
6. **Create**.

## Passo 5. Liberar o link para os alunos
**Link para divulgar:** `https://github.com/SEU-USUARIO/mercadinho-do-bairro`

Como o repositório é seu, os alunos precisam ser **colaboradores** para enviar branches nele. (A alternativa seria cada um fazer *fork*, mas aí cada um teria uma cópia separada e fica mais difícil integrar. Com colaboradores + `main` protegida, todo mundo trabalha no mesmo projeto e nada entra sem sua aprovação.)

1. **Settings → Collaborators → Add people**.
2. Digite o usuário do GitHub do aluno e escolha **Write**. Repita para os 8.
3. Cada aluno recebe um **e-mail de convite** e deve clicar em **Accept invitation**. O convite também aparece em <https://github.com/notifications>. Sem aceitar, o aluno não consegue enviar nada.

### Mensagem pronta para a turma
> Pessoal, o projeto final é o **Mercadinho do Bairro**. Cada um desenvolve 1 módulo.
> 1. Aceitem o convite do GitHub que chegou no e-mail.
> 2. Repositório: `https://github.com/SEU-USUARIO/mercadinho-do-bairro`
> 3. Instalem o **Node.js 22+** e o **Git**.
> 4. Leiam o `README.md` e o `docs/GUIA-DO-ALUNO.pdf`. Depois abram a **Issue do seu módulo** (aba *Issues*).
> 5. Para rodar: `git clone <url>` → `cd mercadinho-do-bairro` → `Copy-Item .env.example .env` → `npm install` → `npm run seed` → `npm run dev`
> 6. Nunca façam push direto na `main`. Sigam o `CONTRIBUTING.md`.

## Passo 6. Criar as Issues (uma por módulo)
**Caminho simples (manual, recomendado):**
1. Abra o arquivo `ISSUES.md` do repositório.
2. Na aba **Issues → New issue** do GitHub, copie o **título** e cole o corpo de cada bloco. Crie os *labels* indicados (`geral`, `nucleo`, `modulo-1` … `modulo-8`) em **Issues → Labels → New label** na primeira vez.
3. Repita para as 9 Issues (a `[Geral]` + 8 módulos).

**Caminho automático (opcional):** instale o GitHub CLI e rode o script, que cria labels e Issues de uma vez.
```powershell
winget install GitHub.cli
```
Feche e reabra o PowerShell, e depois:
```powershell
gh auth login
bash scripts/create-issues.sh
```
(O `bash` vem junto com o Git for Windows. Se preferir, rode no *Git Bash*.)

**Depois de criar:**
- Abra a Issue `[Geral]` → `⋯` → **Pin issue** (fixa no topo).
- Em cada Issue de módulo, no campo **Assignees**, selecione o aluno responsável.
- Preencha a coluna "Responsável" da tabela no `MODULES.md` (edite pelo próprio GitHub, no ícone de lápis).

## Passo 7. Quadro de tarefas (opcional)
**Projects → New project → Board**, colunas: *A fazer · Em andamento · Em review · Mergeado*. Use **Add item** para trazer as Issues.

---

## Durante o curso

### Como revisar e aprovar um Pull Request
1. Aba **Pull requests** → abra o PR do aluno.
2. Aba **Files changed**: veja o que mudou. O aluno só deve ter mexido na pasta do módulo dele (`server/modules/<modulo>/` e `public/<modulo>/`).
3. Confira com o checklist do `CONTRIBUTING.md` (seção 7). Se precisar de ajustes: comente nas linhas e clique **Review changes → Request changes**.
4. Se estiver bom: **Review changes → Approve → Submit review**, depois o botão verde **Merge pull request**.
5. Atualize a coluna *Status* do `MODULES.md`.

### Ordem de merge sugerida
Veja o `MODULES.md`: 8 · 1 · 2 → 3 · 4 · 7 → 5 · 6 → integração e demo.

### Quando o PR mostra "This branch has conflicts"
Acontece quando duas pessoas mexeram no mesmo arquivo. Peça ao aluno para rodar `git fetch origin` e `git merge origin/main`, resolver os conflitos e dar `git push` de novo. O PR se atualiza sozinho.

### Mudanças no núcleo
Alunos não alteram os arquivos 🔒 (`server/index.js`, `db.js`, `tokens.css`, `api.js`…). Se precisarem, abrem uma Issue com o template **Mudança no núcleo**. Só você altera.

### Ao final
Remova o módulo de exemplo (`server/modules/exemplo/` e `public/exemplo/`).

## Problemas comuns
| Sintoma | Solução |
|---|---|
| `npm install` tenta compilar e pede Visual Studio / erro `gyp` | O repositório já traz um `.npmrc` que evita isso. Confirme que o arquivo `.npmrc` existe na pasta e rode `npm install` de novo. Use Node 22 ou mais novo. |
| Aluno não consegue dar `git push` ("permission denied" / 403) | Ele ainda não aceitou o convite, ou não foi adicionado como *Write*. |
| `git push` da `main` rejeitado | É a proteção funcionando. Ele deve criar uma branch (`git checkout -b feature/modulo-N-nome`) e abrir PR. |
| Erro `ERRO no módulo "..."` no terminal | O servidor continua funcionando; o módulo com erro é pulado. Leia a mensagem para achar o arquivo. |
| Porta 3000 em uso | Feche o outro servidor ou mude `PORT` no `.env`. |
