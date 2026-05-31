# Astrea Discord Server Kit

Este kit define a estrutura recomendada para o Discord oficial do Astrea
Factions. Ele foi escrito para combinar com o site, a wiki do mod e os
regulamentos do Discord e do servidor in-game, com foco em facções, Nexus,
claims, guerra, diplomacia, mercado, Fama e beta fechado.

## Arquivos

- `astrea-discord-blueprint.md`: estrutura completa do servidor, cargos,
  categorias, canais decorados, permissoes, moderacao e checklist.
- `astrea-discord-copy.md`: textos prontos para colar nos canais principais.
- `astrea-discord-permissions.md`: guia operacional de permissoes por cargo,
  categoria e canal.
- `astrea-discord-structure.json`: versao estruturada para futura automacao ou
  conferencia manual.

## Uso recomendado

1. Crie o servidor manualmente no Discord com o nome `Astrea Factions`.
2. Ative `Community`, `Rules Screening`, `Onboarding` e `AutoMod`.
3. Crie os cargos na ordem indicada no blueprint.
4. Crie categorias e canais usando o JSON como checklist, mantendo o padrao
   `emoji│nome-do-canal`.
5. Aplique as permissoes pelo guia `astrea-discord-permissions.md`.
6. Cole as mensagens prontas de `astrea-discord-copy.md`.
7. Se uma faccao aprovada precisar de espaco privado, use o modelo opcional de
   categoria por faccao no blueprint.
8. Antes de divulgar, rode o checklist de lancamento no blueprint.

## Observacao sobre automacao

Nao use token de usuario para criar servidor ou canais. Se quiser automatizar
depois, use um bot oficial autorizado no servidor, com permissao de gerenciar
canais/cargos, e aplique somente em um servidor ja criado por voce.
