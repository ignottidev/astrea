# Design

## Theme

Dark medieval fantasy ("fantasia sombria"). Reino em pé de guerra: pedra, ouro velho,
estandartes, runas, cerco. Fundo quase-preto com brasões e cartografia sutil. Identidade
já comprometida — preservar; refinos não trocam o registro.

## Color

Tokens em `src/app/globals.css` `:root` (manter; identity-preservation):

- `--obsidian #0a0906` (bg base), `--deep-keep #12100b`, `--eclipse #1b1710`, `--iron #242018` (superfícies)
- `--old-gold #c99643` (acento primário / marca), `--torch #d77a3d` (acento quente)
- `--banner-green #2f6f4e` (aliança/claims), `--war-wine #8f2f3c` (guerra/cerco)
- `--parchment #f4ead2`, `--moon-white #fff8e8`, `--mist #c6bca6` (tintas claras)
- Linhas: `--line rgba(244,234,210,.15)`, `--line-strong rgba(201,150,67,.42)`; `--radius 8px`

Estratégia: Committed escuro — ouro carrega a marca sobre obsidiana. Verde e vinho são
semânticos (claims/aliança vs guerra/cerco), não decorativos.

## Typography

- Display: **Cinzel** (serif romano, maiúsculas) via `var(--font-display)` / `.display`.
- Corpo: **Alegreya Sans** via `var(--font-body)`.
- Par por contraste (serif display + sans humanista). Não introduzir 3ª família.
- Hierarquia por escala + peso; corpo 45–75ch; texto claro em fundo escuro com
  line-height folgado.

## Components

- `.panel` — superfície principal (borda + gradiente + sombra), com grid sutil `::before`.
- `.button-primary` (gradiente dourado) / `.button-secondary` (contorno). min 48px, foco visível.
- `.system-card`, `.lore-card`, `.showcase-card`, `.step-card`, `.hub-card` — cards de conteúdo.
- `.data-table` — tabelas de dados (níveis do Nexus, comandos).
- `MediaFrame`, `TerritoryMap` (SVG interativo), `NexusPlanner` (calculadoras), `StatusBeacon` (estado + prova social).
- Header fixo com `<details>` para menus; `SiteFooter`.

## Motion

- Entrada/scroll via GSAP (`PageMotion`, alvo `.motion-card`); loops ambientais em CSS
  (embers, rune-veil, crest). Tudo desliga em `prefers-reduced-motion`.
- Easing power/expo (sem bounce).

## Layout

- Container `max-w-7xl`, padding `px-5 lg:px-8`, ritmo de seção `py-8`.
- Grades assimétricas `minmax(0,0.34fr)_minmax(0,0.66fr)` em painéis.
- Header offset `scroll-margin-top: 6.5rem`.

## Known slop tells to retire (polish backlog)

- Eyebrow minúsculo em maiúsculas acima de quase toda seção (reduzir/variar cadência).
- Side-stripe `::before` (border-left 3px) em `.lore-card`/`.showcase-card`/`.step-card` (banido — substituir).
- Template de métrica-herói em `systemShowcase` (número grande + rótulo repetido).
- Grades de cards idênticos repetidas entre páginas.
