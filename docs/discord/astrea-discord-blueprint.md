# Astrea Factions Discord Blueprint

## Objetivo

O Discord deve parecer e funcionar como a capital operacional de um servidor de
Factions: jogadores entram, formam facções, recrutam membros, fundam o Nexus,
expandem território, fazem diplomacia, declaram guerra, disputam Fama e usam o
suporte quando algo quebra.

O tema continua medieval-fantasia, mas agora a personalidade principal é
**facções em guerra por território e influência**, não apenas um reino genérico.
O clima pode lembrar jogos de fortaleza e aliança, mas sempre usando os termos
do Astrea Factions.

## Alinhamento com a wiki

Use estes sistemas como base para nomes, permissões e canais:

- Facção: grupo que protege território, gerencia membros, usa diplomacia e opera
  no mercado.
- Nexus: núcleo físico da facção; plantar o Nexus funda a facção e cria a
  `Chunk Zero`.
- Cargos in-game: `LEADER`, `OFFICER`, `MEMBER` e `RECRUIT`.
- Território: claims, Capital, Outposts, Estandartes de Facção e Vanguard
  Standard.
- Guerra: declaração por `LEADER/OFFICER`, custo em IP, cerco ao Nexus inimigo,
  derrota, pilhagem e vassalagem.
- Diplomacia: `NEUTRAL`, `ENEMY` e `VASSAL`.
- Economia: Astrea Market, IP, Fama, Banco da Facção, Upkeep e upgrades.
- Ranking: Fama define quem domina o servidor.

Fontes de referência:

- Wiki Home: https://github.com/Nick11014/Astrea-Factions-Wiki/wiki
- Facções: https://github.com/Nick11014/Astrea-Factions-Wiki/wiki/Faccoes
- Nexus e Território: https://github.com/Nick11014/Astrea-Factions-Wiki/wiki/Nexus-e-Territorio
- Guerra: https://github.com/Nick11014/Astrea-Factions-Wiki/wiki/Guerra
- Diplomacia: https://github.com/Nick11014/Astrea-Factions-Wiki/wiki/Diplomacia
- Economia: https://github.com/Nick11014/Astrea-Factions-Wiki/wiki/Economia
- Ranking: https://github.com/Nick11014/Astrea-Factions-Wiki/wiki/Ranking-e-Leaderboards

## Padrão visual

Use o mesmo padrão em todo o servidor:

- Categorias: `╔════ EMOJI NOME DA ÁREA ════╗`
- Texto/fórum/mídia: `emoji│nome-do-canal`
- Voz: `emoji Nome da sala`
- Cargos: `emoji Nome do Cargo`
- Facção privada opcional: `╔════ 🏴 FACÇÃO [TAG] ════╗`

Evite canais vazios só para enfeite. A organização deve vir das categorias,
emojis, ordem e permissões.

## Configurações iniciais

- Nome: `Astrea Factions`
- Idioma público: `pt-BR`
- Tema: `Hytale Factions medieval-fantasia`
- Região da comunidade: `Brasil / South America`
- Recursos Discord: ativar `Community`, `Rules Screening`, `Onboarding`,
  `AutoMod` e canais de anúncios.
- Verificação: exigir e-mail verificado; subir o nível se houver spam no beta.
- Conteúdo explícito: bloquear mídia NSFW e conteúdo sensível.

## Ordem de cargos

Crie os cargos nessa ordem, de cima para baixo.

### Staff

1. `👑 Soberano de Astrea` - dono do projeto.
2. `⚜️ Conselho Real` - administração, cargos, punições e canais.
3. `🛡️ Marechal da Guarda` - moderação, tickets, timeout e triagem.
4. `📯 Arauto de Suporte` - suporte, dúvidas e encaminhamento de bug.
5. `🔮 Arquimago do Nexus` - desenvolvimento, patch notes e triagem técnica.
6. `🤖 Constructo Arcano` - bots oficiais e integrações.

### Jogadores e facções

7. `⚔️ Vanguarda Beta` - acesso aos canais de beta.
8. `🏴 Líder de Facção` - equivalente social do `LEADER` in-game.
9. `🛡️ Oficial de Facção` - equivalente social do `OFFICER` in-game.
10. `🧱 Membro de Facção` - jogador já ligado a uma facção.
11. `🧭 Recruta de Astrea` - membro verificado da comunidade.
12. `💰 Mercador` - foco em mercado, contratos e economia.
13. `🎭 Bardo Criador` - criadores de conteúdo aprovados.
14. `📖 Cronista de Guerra` - relatos, highlights e crônicas aprovadas.

### Sinos opcionais

15. `🔔 Sino: Anúncios`
16. `🕯️ Sino: Janela de Teste`
17. `⚒️ Sino: Patch Notes`
18. `⚔️ Sino: Guerra e Eventos`
19. `🚩 Sino: Recrutamento`
20. `🏆 Sino: Ranking e Temporada`

## Permissões base

| Cargo | Canais públicos | Comunidade | Fóruns de facção | Beta | Staff | Moderação |
| --- | --- | --- | --- | --- | --- | --- |
| `@everyone` | Parcial | Não | Não | Não | Não | Não |
| `🧭 Recruta de Astrea` | Sim | Sim | Ver/responder onde permitido | Não | Não | Não |
| `🧱 Membro de Facção` | Sim | Sim | Sim | Se tiver beta | Não | Não |
| `🏴 Líder de Facção` | Sim | Sim | Criar posts oficiais | Se tiver beta | Não | Não |
| `🛡️ Oficial de Facção` | Sim | Sim | Criar posts oficiais | Se tiver beta | Não | Não |
| `💰 Mercador` | Sim | Sim | Mercado/contratos | Se tiver beta | Não | Não |
| `⚔️ Vanguarda Beta` | Sim | Sim | Sim | Sim | Não | Não |
| `📯 Arauto de Suporte` | Sim | Sim | Sim | Sim | Tickets | Limitada |
| `🛡️ Marechal da Guarda` | Sim | Sim | Sim | Sim | Sim | Sim |
| `⚜️ Conselho Real` | Sim | Sim | Sim | Sim | Sim | Sim |
| `👑 Soberano de Astrea` | Sim | Sim | Sim | Sim | Sim | Total |
| `🤖 Constructo Arcano` | Conforme função | Conforme função | Conforme função | Conforme função | Logs necessários | Técnica |

Regras de segurança:

- `@everyone` só deve enxergar entrada, regras, alistamento, anúncios e farol do
  beta.
- Canais de regras, guias, anúncios, patch notes e instruções devem ser somente
  leitura para jogadores.
- Fóruns públicos podem permitir respostas, mas criação de tópicos oficiais de
  facção deve ficar com `🏴 Líder de Facção`, `🛡️ Oficial de Facção` e staff.
- Staff deve usar permissões por cargo; evite `Administrator` fora do
  `👑 Soberano de Astrea`.
- Bots devem receber apenas permissões necessárias para tickets, logs,
  onboarding e moderação automatizada.

## Categorias e canais

### ╔════ 🏰 PORTÃO DE ASTREA ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `🏰│portao-de-astrea` | Texto | Todos | Staff |
| `📜│juramento-e-regras` | Texto | Todos | Staff |
| `⚔️│alistamento-beta` | Texto | Todos | Staff |
| `📣│arautos-oficiais` | Anúncios | Todos | Staff |
| `🔥│farol-do-beta` | Texto | Todos | Staff |

### ╔════ 🧭 FUNDAÇÃO DA FACÇÃO ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `🧭│primeiros-passos` | Texto | Todos | Staff |
| `🔷│nexus-e-chunk-zero` | Texto | Todos | Staff |
| `🚩│claims-e-estandartes` | Texto | Todos | Staff |
| `🏯│capital-e-outposts` | Texto | Todos | Staff |
| `📖│pergaminho-de-comandos` | Texto | Todos | Staff |
| `❔│duvidas-de-faccao` | Fórum | Recruta+ | Recruta+ |

### ╔════ 🏴 FACÇÕES E RECRUTAMENTO ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `🏴│mural-de-faccoes` | Fórum | Recruta+ | Líder/Oficial+Staff |
| `🧭│procurando-faccao` | Fórum | Recruta+ | Recruta+ |
| `🚩│recrutamento-de-faccoes` | Fórum | Recruta+ | Líder/Oficial+Staff |
| `🛡️│lideres-e-oficiais` | Fórum | Líder/Oficial+Staff | Líder/Oficial+Staff |
| `📌│convites-tags-e-cargos` | Texto | Recruta+ | Staff |

### ╔════ ⚔️ GUERRA, FAMA E DIPLOMACIA ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `⚔️│declaracoes-de-guerra` | Fórum | Recruta+ | Líder/Oficial+Staff |
| `🩸│inimigos-e-rivalidades` | Fórum | Recruta+ | Líder/Oficial+Staff |
| `🤝│tratados-e-diplomacia` | Fórum | Recruta+ | Líder/Oficial+Staff |
| `👑│vassalagem-e-tributos` | Fórum | Recruta+ | Líder/Oficial+Staff |
| `🏆│ranking-e-fama` | Texto | Recruta+ | Staff |
| `🗺️│mapa-de-conflitos` | Fórum | Recruta+ | Cronista/Líder/Oficial+Staff |

### ╔════ 💰 MERCADO E UPGRADES ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `💰│mercado-astrea` | Texto | Recruta+ | Staff |
| `🏦│banco-da-faccao` | Texto | Recruta+ | Staff |
| `⚒️│arvore-tecnologica` | Texto | Recruta+ | Staff |
| `🧾│trocas-e-contratos` | Fórum | Recruta+ | Recruta+ |

### ╔════ 🛡️ BASTIÃO DO BETA ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `🛡️│preparar-a-vanguarda` | Texto | Vanguarda Beta+Staff | Staff |
| `📯│chamado-de-teste` | Anúncios | Vanguarda Beta+Staff | Staff |
| `⚒️│forja-de-patches` | Anúncios | Vanguarda Beta+Staff | Staff |
| `🗣️│relatos-da-vanguarda` | Fórum | Vanguarda Beta+Staff | Vanguarda Beta+Staff |
| `🧪│mural-de-bugs` | Fórum | Vanguarda Beta+Staff | Vanguarda Beta+Staff |

### ╔════ 🏮 TAVERNA DA CAPITAL ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `🏮│taverna` | Texto | Recruta+ | Recruta+ |
| `❔│duvidas-da-taverna` | Fórum | Recruta+ | Recruta+ |
| `🖼️│galeria-do-reino` | Mídia | Recruta+ | Recruta+ |
| `🎭│bardos-e-cronistas` | Fórum | Recruta+ | Bardo/Cronista+Staff |

### ╔════ ⚖️ TRIBUNAL E SUPORTE ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `🎫│abrir-peticao` | Texto | Recruta+ | Bot/Staff |
| `🧪│reportar-falha` | Texto | Recruta+ | Staff |
| `⚖️│apelacoes-ao-conselho` | Texto | Recruta+ | Staff |

Tickets criados pelo bot devem ser privados para o autor, `📯 Arauto de
Suporte`, `🛡️ Marechal da Guarda`, `⚜️ Conselho Real`, `👑 Soberano de Astrea`
e `🤖 Constructo Arcano`.

### ╔════ 🔊 SALAS DE CERCO ════╗

| Sala | Quem entra | Observação |
| --- | --- | --- |
| `🔊 Portão de Voz` | Recruta+ | Sala pública curta |
| `🏮 Taverna` | Recruta+ | Conversa geral |
| `🚩 Recrutamento` | Recruta+ | Procura de facção |
| `🔷 Defesa do Nexus` | Vanguarda Beta+ | Defesa e preparação |
| `⚔️ Cerco I` | Vanguarda Beta+ | Testes e guerra |
| `🩸 Cerco II` | Vanguarda Beta+ | Testes e guerra |
| `🏴 Conselho de Facção` | Líder/Oficial+Staff | Organização de liderança |
| `🎫 Audiência de Suporte` | Staff move membros | Atendimento |

### ╔════ 🕯️ TORRE DA VIGIA ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `👑│conselho-staff` | Texto | Staff | Staff |
| `🧾│mod-log` | Texto | Staff+Bot | Bot/Staff |
| `🧪│triagem-bugs` | Fórum | Staff | Staff |
| `🎫│peticoes-staff` | Texto | Staff+Bot | Staff+Bot |
| `🗺️│mapa-do-beta` | Texto | Staff | Staff |
| `✒️│scriptorium-site-wiki` | Texto | Staff | Staff |

## Modelo opcional: categoria privada por facção

Use apenas para facções aprovadas ou relevantes no beta, para não criar excesso
de canais.

### ╔════ 🏴 FACÇÃO [TAG] NOME ════╗

| Canal | Tipo | Quem vê | Quem fala |
| --- | --- | --- | --- |
| `📣│avisos-da-faccao` | Texto | Cargo da facção | Líder/Oficial |
| `💬│chat-da-faccao` | Texto | Cargo da facção | Membros |
| `🔷│nexus-e-claims` | Texto | Cargo da facção | Membros |
| `⚔️│planos-de-guerra` | Texto | Cargo da facção | Líder/Oficial |
| `🔊 Sala da Facção` | Voz | Cargo da facção | Cargo da facção |

Permissões:

- Criar um cargo por facção: `🏴 [TAG] Nome`.
- Criar um cargo de liderança opcional: `🛡️ [TAG] Liderança`.
- Bloquear `View Channel` para `@everyone`.
- Liberar `View Channel` para o cargo da facção.
- Liberar `Manage Messages` apenas para staff.

## Onboarding

Perguntas recomendadas:

1. `Qual será sua função na disputa por Astrea?`
   - `Quero fundar uma facção` -> mostrar `🔷│nexus-e-chunk-zero`,
     `🚩│claims-e-estandartes` e `🏴│mural-de-faccoes`.
   - `Procuro uma facção` -> mostrar `🧭│procurando-faccao`.
   - `Quero recrutar` -> cargo `🚩 Sino: Recrutamento`; mostrar
     `🚩│recrutamento-de-faccoes`.
   - `Quero acompanhar guerras` -> cargo `⚔️ Sino: Guerra e Eventos`; mostrar
     `⚔️│declaracoes-de-guerra`.
2. `Quais sinos você quer ouvir?`
   - Anúncios, Janela de Teste, Patch Notes, Guerra e Eventos, Recrutamento,
     Ranking e Temporada.
3. `Você já lidera uma facção no jogo?`
   - Sim -> orientar a abrir `🎫│abrir-peticao` para validar
     `🏴 Líder de Facção`.

## AutoMod

Regras recomendadas:

- Bloquear doxxing, links suspeitos, convites não autorizados e spam.
- Limitar menções massivas.
- Bloquear termos de ódio, assédio, conteúdo adulto, gore e pirataria.
- Bloquear tentativa de venda por dinheiro real, trapaça, macro pago, dupe e
  serviços externos não autorizados.
- Alertar staff em `🧾│mod-log` para reincidência.

## Fluxo de acesso ao beta

1. Jogador entra no Discord.
2. Lê `📜│juramento-e-regras` e `⚔️│alistamento-beta`.
3. Seleciona interesses no onboarding.
4. Entra ou monta uma facção.
5. Acompanha `📯│chamado-de-teste`.
6. Recebe `⚔️ Vanguarda Beta` quando aprovado pela equipe.
7. Usa `/astrea bug report` no jogo para falhas técnicas.

## Fluxo de validação de facção

1. Líder abre `🎫│abrir-peticao`.
2. Staff confere nome, tag, líder, oficiais e objetivo da facção.
3. Staff aplica `🏴 Líder de Facção` ao líder e `🛡️ Oficial de Facção` aos
   oficiais confirmados.
4. Staff orienta a facção a postar em `🏴│mural-de-faccoes` e recrutar em
   `🚩│recrutamento-de-faccoes`.
5. Se necessário, staff cria categoria privada da facção.

## Fluxo de guerra e diplomacia

1. Líder ou oficial publica intenção em `⚔️│declaracoes-de-guerra`, quando for
   comunicação pública.
2. Tratados, rivalidades e vassalagem ficam em canais separados para não virar
   spam na taverna.
3. `🗺️│mapa-de-conflitos` registra conflitos importantes, vitórias, queda de
   Nexus e mudanças de domínio.
4. Regras oficiais de guerra continuam sendo as do mod e da wiki.

## Fluxo de suporte

1. Jogador usa `🎫│abrir-peticao` ou `/astrea help open` no jogo.
2. Suporte coleta contexto mínimo: nick, facção, mundo, coordenadas, horário e
   descrição.
3. Se for bug, pedir `/astrea bug report` e anexar o ID ao ticket.
4. Moderação decide se é dúvida, bug, denúncia ou apelação.
5. Ticket é fechado com resumo curto.

## Checklist de lançamento

- [ ] Servidor criado com nome, ícone e banner oficiais.
- [ ] Community, Rules Screening, Onboarding e AutoMod ativos.
- [ ] Cargos criados na ordem correta, com emojis.
- [ ] Categorias criadas com faixas decorativas.
- [ ] Canais criados com padrão `emoji│nome-do-canal`.
- [ ] Permissões de categoria conferidas antes dos canais individuais.
- [ ] Fóruns de facção aceitam posts apenas dos cargos corretos.
- [ ] `@everyone` sem spam, anexos ou menções massivas.
- [ ] Canais de guias, regras, anúncios e instruções em somente leitura.
- [ ] Bot de ticket configurado, se for usado.
- [ ] Staff testou entrada como usuário novo.
- [ ] Staff testou `⚔️ Vanguarda Beta`.
- [ ] Staff testou `🏴 Líder de Facção` e `🛡️ Oficial de Facção`.
- [ ] Staff testou abertura e fechamento de ticket.
- [ ] Link do Discord no site aponta para o convite final.
