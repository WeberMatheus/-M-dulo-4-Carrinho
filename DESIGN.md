# Identidade Visual · Mercadinho do Bairro

## 1. Essência
**Acolhedora, local, confiável.** Parece a vitrine de uma loja de bairro, não um site de multinacional.

- **Personalidade:** simpática, direta, calorosa.
- **Tom de voz:** informal e respeitoso. Fale "você". Frases curtas.
  - ✅ "Seu pedido está a caminho!"
  - ❌ "Operação concluída com sucesso."
- **Logo:** emoji 🧺 + texto **Mercadinho** (peso 800, laranja) **do Bairro** (peso 600, verde).

## 2. Cores

| Token | Hex | Uso |
|---|---|---|
| `--color-primary-500` | `#F97316` | Marca, destaques, ícones, bordas de foco |
| `--color-primary-600` | `#EA580C` | Hover de elementos de marca |
| `--color-primary-700` | `#C2410C` | **Fundo de botão primário** (texto branco, contraste AA) |
| `--color-primary-50` | `#FFF1E6` | Fundos suaves, badges |
| `--color-secondary-500` | `#16A34A` | Sucesso, "em estoque", detalhes |
| `--color-secondary-700` | `#15803D` | **Botão secundário e texto verde** (contraste AA) |
| `--color-secondary-50` | `#E8F7EE` | Fundos suaves de sucesso |
| `--color-bg` | `#FFF8EF` | Fundo das páginas (creme) |
| `--color-surface` | `#FFFFFF` | Cards, modais, inputs |
| `--color-text` | `#2B2118` | Texto principal |
| `--color-text-muted` | `#6B5B4D` | Texto secundário |
| `--color-border` | `#EADBC8` | Bordas e divisórias |
| `--color-danger` | `#B91C1C` | Erros e ações destrutivas |
| `--color-warning` | `#B45309` | Avisos, "estoque baixo" |
| `--color-star` | `#F59E0B` | Estrelas de avaliação |

> ⚠️ **Contraste:** texto branco sobre `#F97316` NÃO passa em AA. Para botões com texto branco, use `primary-700`. Use `primary-500` só como cor decorativa.

## 3. Tipografia
- **Títulos:** [Poppins](https://fonts.google.com/specimen/Poppins) 600/700
- **Corpo:** [Nunito](https://fonts.google.com/specimen/Nunito) 400/600/700
- Já importadas em `tokens.css`. Não importe outras fontes.

| Estilo | Tamanho | Peso | Fonte |
|---|---|---|---|
| H1 | 2.25rem (36px) | 700 | Poppins |
| H2 | 1.75rem (28px) | 600 | Poppins |
| H3 | 1.25rem (20px) | 600 | Poppins |
| Corpo | 1rem (16px) | 400 | Nunito |
| Pequeno | 0.875rem (14px) | 400 | Nunito |

## 4. Espaçamento, raios e sombras
- **Espaçamento (base 4px):** `--space-1` (4) · `-2` (8) · `-3` (12) · `-4` (16) · `-6` (24) · `-8` (32) · `-12` (48)
- **Raios:** `--radius-sm` 8px · `--radius-md` 12px · `--radius-lg` 20px · `--radius-full` 999px
- **Sombras:** `--shadow-sm` (cards) · `--shadow-md` (hover, dropdown)
- **Largura máxima do conteúdo:** 1120px, centralizado, com 16px de margem lateral no mobile.

## 5. Componentes (em `components.css`)
Use as classes prontas. Não crie variações próprias sem combinar.

| Componente | Classes | Notas |
|---|---|---|
| Botão primário | `.btn .btn-primary` | Laranja escuro, texto branco |
| Botão secundário | `.btn .btn-secondary` | Verde escuro, texto branco |
| Botão contorno | `.btn .btn-outline` | Borda laranja, fundo transparente |
| Botão perigo | `.btn .btn-danger` | Excluir, cancelar |
| Card | `.card` | Fundo branco, borda, raio 12px |
| Card de produto | `.product-card` | Imagem 4:3, nome, loja, preço |
| Input | `.field` > `label` + `.input` | Sempre com `label` visível |
| Badge | `.badge .badge-success/-warning/-neutral` | Status, categoria |
| Alerta | `.alert .alert-error/-success` | Mensagens de formulário |
| Grade | `.grid` + `.grid-products` | 2 col no mobile, 4 no desktop |
| Container | `.container` | Largura máxima + margens |

## 6. Regras de uso
1. **Preço** sempre no formato `R$ 12,90` (use `formatPrice(cents)`), em negrito e cor `--color-text`.
2. **Uma ação primária por tela.** O resto é outline ou link.
3. **Imagens** de produto com proporção 4:3 e `object-fit: cover`. Sempre com `alt`.
4. **Estados:** todo módulo precisa ter estado de **carregando**, **vazio** e **erro**.
5. **Foco visível:** nunca remova o `outline` de foco.
6. **Mobile-first:** escreva o CSS para 360px e adicione `@media (min-width: 768px)` depois.
7. **Ícones:** emojis ou [Lucide](https://lucide.dev) via SVG inline. Sem bibliotecas de ícones pesadas.
8. **Cores:** nunca escreva hex direto no CSS do módulo. Use `var(--color-...)`.

## 7. Checklist visual do PR
- [ ] Só usei variáveis do `tokens.css`
- [ ] Usei os componentes de `components.css`
- [ ] Testei em 360px e em 1280px
- [ ] Tem estados de carregando, vazio e erro
- [ ] Contraste e foco ok
