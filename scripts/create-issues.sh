#!/usr/bin/env bash
# Cria os labels e as Issues do projeto no GitHub, uma por arquivo de .github/issues/.
# Requisitos: GitHub CLI (https://cli.github.com) instalado e autenticado (`gh auth login`).
# Uso (na raiz do repositório, já com o remoto configurado):  bash scripts/create-issues.sh
set -euo pipefail

command -v gh >/dev/null || { echo "Instale o GitHub CLI: https://cli.github.com"; exit 1; }

# Labels (--force atualiza se já existirem)
gh label create geral    --color "6B5B4D" --description "Regras e combinados da turma" --force
gh label create nucleo   --color "B91C1C" --description "Mudança em arquivo do núcleo"  --force
for n in 1 2 3 4 5 6 7 8; do
  gh label create "modulo-$n" --color "C2410C" --description "Módulo $n" --force
done

# Issues
for f in .github/issues/issue-*.md; do
  title=$(head -n 1 "$f" | sed 's/^# //')
  base=$(basename "$f")
  num=${base#issue-}; num=${num%%-*}          # 00, 01, 02...
  if [ "$num" = "00" ]; then label="geral"; else label="modulo-$((10#$num))"; fi
  body=$(tail -n +3 "$f")
  echo "Criando: $title"
  gh issue create --title "$title" --label "$label" --body "$body"
done
echo "Pronto! Fixe a Issue [Geral] e atribua cada módulo a um aluno."
