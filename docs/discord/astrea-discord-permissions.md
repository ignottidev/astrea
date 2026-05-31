# Astrea Discord Permissions

Guia rápido para configurar permissões no Discord depois de criar cargos,
categorias e canais.

## Ordem prática

1. Crie todos os cargos.
2. Crie todas as categorias.
3. Configure permissões nas categorias primeiro.
4. Crie os canais dentro da categoria correta.
5. Ajuste exceções em canais específicos.
6. Teste com uma conta sem staff.

## Cargos com poder administrativo

| Cargo | Permissões recomendadas |
| --- | --- |
| `👑 Soberano de Astrea` | `Administrator` |
| `⚜️ Conselho Real` | `Manage Server`, `Manage Channels`, `Manage Roles`, `Manage Messages`, `Moderate Members`, `View Audit Log` |
| `🛡️ Marechal da Guarda` | `Manage Messages`, `Manage Threads`, `Moderate Members`, `View Audit Log` |
| `📯 Arauto de Suporte` | `Manage Threads`, `Send Messages`, `Read Message History` |
| `🔮 Arquimago do Nexus` | `Send Messages`, `Manage Threads`, `Attach Files`, `Embed Links` |
| `🤖 Constructo Arcano` | Só o necessário para tickets, logs, onboarding e AutoMod |

## Bloqueios globais

No `@everyone`, deixe negado:

- `Mention @everyone, @here, and All Roles`
- `Manage Messages`
- `Manage Threads`
- `Manage Channels`
- `Manage Roles`
- `Administrator`
- `Create Instant Invite`, se quiser controlar convites

## Categorias públicas de entrada

### `╔════ 🏰 PORTÃO DE ASTREA ════╗`

| Cargo | View Channel | Send Messages | Create Threads | Attach Files |
| --- | --- | --- | --- | --- |
| `@everyone` | Sim | Não | Não | Não |
| Staff | Sim | Sim | Sim | Sim |
| `🤖 Constructo Arcano` | Sim | Sim | Sim | Sim |

### `╔════ 🧭 FUNDAÇÃO DA FACÇÃO ════╗`

| Cargo | View Channel | Send Messages | Create Forum Posts | Attach Files |
| --- | --- | --- | --- | --- |
| `@everyone` | Sim | Não | Não | Não |
| `🧭 Recruta de Astrea` | Sim | Apenas em `❔│duvidas-de-faccao` | Sim, apenas dúvidas | Sim, apenas dúvidas |
| Staff | Sim | Sim | Sim | Sim |

## Categorias de facção

### `╔════ 🏴 FACÇÕES E RECRUTAMENTO ════╗`

| Canal | Quem vê | Quem cria posts | Quem responde |
| --- | --- | --- | --- |
| `🏴│mural-de-faccoes` | Recruta+ | `🏴 Líder de Facção`, `🛡️ Oficial de Facção`, staff | Recruta+ |
| `🧭│procurando-faccao` | Recruta+ | Recruta+ | Recruta+ |
| `🚩│recrutamento-de-faccoes` | Recruta+ | `🏴 Líder de Facção`, `🛡️ Oficial de Facção`, staff | Recruta+ |
| `🛡️│lideres-e-oficiais` | Líder/Oficial+Staff | Líder/Oficial+Staff | Líder/Oficial+Staff |
| `📌│convites-tags-e-cargos` | Recruta+ | Staff | Staff |

### `╔════ ⚔️ GUERRA, FAMA E DIPLOMACIA ════╗`

| Canal | Quem vê | Quem cria posts | Quem responde |
| --- | --- | --- | --- |
| `⚔️│declaracoes-de-guerra` | Recruta+ | Líder/Oficial+Staff | Recruta+ |
| `🩸│inimigos-e-rivalidades` | Recruta+ | Líder/Oficial+Staff | Recruta+ |
| `🤝│tratados-e-diplomacia` | Recruta+ | Líder/Oficial+Staff | Recruta+ |
| `👑│vassalagem-e-tributos` | Recruta+ | Líder/Oficial+Staff | Recruta+ |
| `🏆│ranking-e-fama` | Recruta+ | Staff | Recruta+ |
| `🗺️│mapa-de-conflitos` | Recruta+ | `📖 Cronista de Guerra`, Líder/Oficial+Staff | Recruta+ |

Recomendação: não permita `Manage Messages` para líderes de facção. Eles podem
criar posts oficiais, mas moderação continua com staff.

### `╔════ 💰 MERCADO E UPGRADES ════╗`

| Canal | Quem vê | Quem fala/cria posts |
| --- | --- | --- |
| `💰│mercado-astrea` | Recruta+ | Staff |
| `🏦│banco-da-faccao` | Recruta+ | Staff |
| `⚒️│arvore-tecnologica` | Recruta+ | Staff |
| `🧾│trocas-e-contratos` | Recruta+ | Recruta+ |

## Beta

### `╔════ 🛡️ BASTIÃO DO BETA ════╗`

| Cargo | View Channel | Send Messages | Create Forum Posts | Attach Files |
| --- | --- | --- | --- | --- |
| `@everyone` | Não | Não | Não | Não |
| `🧭 Recruta de Astrea` | Não | Não | Não | Não |
| `⚔️ Vanguarda Beta` | Sim | Só fóruns | Sim, em relatos e bugs | Sim |
| Staff | Sim | Sim | Sim | Sim |

## Comunidade

### `╔════ 🏮 TAVERNA DA CAPITAL ════╗`

| Cargo | View Channel | Send Messages | Create Forum Posts | Attach Files |
| --- | --- | --- | --- | --- |
| `@everyone` | Não | Não | Não | Não |
| `🧭 Recruta de Astrea` | Sim | Sim | Sim | Sim |
| `🧱 Membro de Facção` | Sim | Sim | Sim | Sim |
| `🎭 Bardo Criador` | Sim | Sim | Sim, onde permitido | Sim |
| `📖 Cronista de Guerra` | Sim | Sim | Sim, onde permitido | Sim |
| Staff | Sim | Sim | Sim | Sim |

Exceção: em `🎭│bardos-e-cronistas`, criação de posts deve ficar com
`🎭 Bardo Criador`, `📖 Cronista de Guerra` e staff.

## Suporte

### `╔════ ⚖️ TRIBUNAL E SUPORTE ════╗`

| Canal | Permissão |
| --- | --- |
| `🎫│abrir-peticao` | Comunidade vê, só bot/staff envia |
| `🧪│reportar-falha` | Comunidade vê, só staff envia |
| `⚖️│apelacoes-ao-conselho` | Comunidade vê, só staff envia |

Tickets privados devem incluir apenas o autor, `📯 Arauto de Suporte`,
`🛡️ Marechal da Guarda`, `⚜️ Conselho Real`, `👑 Soberano de Astrea` e
`🤖 Constructo Arcano`.

## Voz

### `╔════ 🔊 SALAS DE CERCO ════╗`

| Sala | Quem conecta |
| --- | --- |
| `🔊 Portão de Voz` | `🧭 Recruta de Astrea` e acima |
| `🏮 Taverna` | `🧭 Recruta de Astrea` e acima |
| `🚩 Recrutamento` | `🧭 Recruta de Astrea` e acima |
| `🔷 Defesa do Nexus` | `⚔️ Vanguarda Beta` e staff |
| `⚔️ Cerco I` | `⚔️ Vanguarda Beta` e staff |
| `🩸 Cerco II` | `⚔️ Vanguarda Beta` e staff |
| `🏴 Conselho de Facção` | `🏴 Líder de Facção`, `🛡️ Oficial de Facção`, staff |
| `🎫 Audiência de Suporte` | Staff conecta; staff move o membro |

## Staff

### `╔════ 🕯️ TORRE DA VIGIA ════╗`

| Cargo | View Channel | Send Messages | Attach Files |
| --- | --- | --- | --- |
| `@everyone` | Não | Não | Não |
| Comunidade | Não | Não | Não |
| Staff | Sim | Sim | Sim |
| `🤖 Constructo Arcano` | Sim, onde precisar | Sim, onde precisar | Sim, onde precisar |

## Categoria privada por facção

Use somente quando uma facção realmente precisar de espaço próprio no Discord.

| Canal | Quem vê | Quem fala |
| --- | --- | --- |
| `📣│avisos-da-faccao` | Cargo da facção | Líder/Oficial |
| `💬│chat-da-faccao` | Cargo da facção | Cargo da facção |
| `🔷│nexus-e-claims` | Cargo da facção | Cargo da facção |
| `⚔️│planos-de-guerra` | Cargo da facção | Líder/Oficial |
| `🔊 Sala da Facção` | Cargo da facção | Cargo da facção |

Permissões:

- `@everyone`: negar `View Channel`.
- `🏴 [TAG] Nome`: permitir `View Channel`, `Send Messages`, `Read Message History`.
- `🛡️ [TAG] Liderança`: permitir falar em canais estratégicos.
- Staff: permitir tudo exceto ações desnecessárias como `Administrator`.

## Testes obrigatórios

- Entrar como membro novo e confirmar que só vê entrada, regras, alistamento,
  avisos e farol do beta.
- Aplicar `🧭 Recruta de Astrea` e confirmar acesso à Taverna, Fundação da
  Facção e canais públicos de facção.
- Aplicar `⚔️ Vanguarda Beta` e confirmar acesso ao Bastião.
- Aplicar `🏴 Líder de Facção` e confirmar postagem em recrutamento, mural,
  guerra e diplomacia.
- Aplicar `🛡️ Oficial de Facção` e confirmar as mesmas permissões do líder,
  sem permissões administrativas.
- Testar ticket privado e garantir que outros jogadores não conseguem ver.
