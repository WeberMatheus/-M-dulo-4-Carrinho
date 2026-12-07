# Guia de Contribuição

Trabalhamos como um time de produto real. Este guia é o seu manual.

## 1. Primeira vez no projeto
```bash
git clone <url-do-repositorio>
cd mercadinho-do-bairro
cp .env.example .env
npm install
npm run seed
npm run dev          # http://localhost:3000
```

## 2. Fluxo de trabalho
```
Issue  →  Branch  →  Commits  →  Pull Request  →  Review  →  Merge na main
```

1. **Pegue a Issue do seu módulo** (já criada pelo instrutor) e atribua a você.
2. **Atualize a main** e crie sua branch:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feature/modulo-1-autenticacao
   ```
3. **Trabalhe e faça commits pequenos e frequentes.**
4. **Mantenha-se atualizado** (ao menos uma vez por dia):
   ```bash
   git fetch origin
   git merge origin/main
   ```
5. **Envie a branch** e abra um **Pull Request** para a `main`:
   ```bash
   git push -u origin feature/modulo-1-autenticacao
   ```
6. **Responda os comentários** do review, corrija e dê push de novo.
7. Após a aprovação do instrutor, o **merge** é feito por ele.

> 🚫 **Nunca** faça push direto na `main`. Ela é protegida.

## 3. Nome das branches
`feature/modulo-<número>-<nome>`: ex.: `feature/modulo-4-carrinho`
Correções depois do merge: `fix/<descrição-curta>`

## 4. Mensagens de commit
Formato: `tipo: descrição curta no imperativo`

| Tipo | Quando usar |
|---|---|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `style` | Só CSS/visual, sem mudar lógica |
| `docs` | Documentação |
| `refactor` | Reorganizar código sem mudar comportamento |

Exemplos:
```
feat: adiciona formulário de login
fix: corrige total do carrinho com quantidade zero
style: ajusta grade de produtos no mobile
```

## 5. Regras de ouro
1. **Edite só a pasta do seu módulo** (`server/modules/<modulo>/` e `public/<modulo>/`).
2. **Arquivos 🔒 do núcleo** (`server/index.js`, `db.js`, `css/tokens.css`, `components.css`, `js/api.js`…) só o instrutor altera. Precisa de mudança? Abra uma Issue.
3. **Respeite o contrato de API** do `ARCHITECTURE.md`: mesmos caminhos, mesmos nomes de campos.
4. **Use os componentes e tokens** do `DESIGN.md`. Nada de cor em hex solta.
5. **Dinheiro em centavos**, sempre.
6. **Não suba** `node_modules/`, `.env` nem o arquivo do banco (`*.db`).
7. **Pediu ajuda cedo?** Ótimo. Travou por mais de 20 minutos, pergunte.

## 6. Modelo de Pull Request
O repositório já traz um template em `.github/pull_request_template.md`. Preencha tudo:
- O que foi feito
- Como testar
- Capturas de tela (mobile e desktop)
- Checklist

## 7. Checklist do revisor (instrutor)
- [ ] Mexeu só na própria pasta?
- [ ] Endpoints seguem o contrato?
- [ ] Validação de entrada no servidor?
- [ ] Rotas protegidas usam `requireAuth`/`requireRole`?
- [ ] Usa tokens e componentes do design system?
- [ ] Tem estados de carregando, vazio e erro?
- [ ] Funciona em 360px?
- [ ] Sem `console.log` esquecido, sem código comentado?

## 8. Definição de "pronto" (Definition of Done)
Um módulo está pronto quando:
- ✅ Todos os critérios de aceite do `PRD.md` passam
- ✅ Funciona integrado com o seed e os outros módulos já mergeados
- ✅ O PR foi revisado e aprovado
- ✅ O status foi atualizado no `MODULES.md`

## 9. Resolvendo conflitos
Se o Git avisar `CONFLICT`:
1. Abra o arquivo, procure `<<<<<<<`, `=======`, `>>>>>>>`.
2. Escolha o que fica, apague os marcadores.
3. `git add .` → `git commit` → `git push`.
Não conseguiu? Chame o instrutor. **Não** use `git push --force`.
