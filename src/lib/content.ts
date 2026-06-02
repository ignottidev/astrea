import { resolvePublicDiscordInvite } from "./discord";

export const navItems = [
  { href: "/", label: "Início" },
  { href: "/beta", label: "Beta" },
  { href: "/regras", label: "Regras" },
  { href: "/temporada", label: "Temporada" },
  { href: "/sistemas", label: "Sistemas" },
  { href: "/ferramentas", label: "Ferramentas" },
  { href: "/cronicas", label: "Crônicas" }
];

export const secondaryNavItems = [
  { href: "/guia", label: "Guia" },
  { href: "/referencia", label: "Comandos" },
  { href: "/avancado", label: "Receitas" },
  { href: "/sobre", label: "Sobre" }
];

export const discordInvite = resolvePublicDiscordInvite();

export const hytaleMedia = {
  heroCastle: {
    src: "/media/hytale/roddan-lonely-castle.webp",
    alt: "Castelo medieval envolto por nevoa em uma montanha"
  },
  nightCastle: {
    src: "/media/hytale/roddan-night-castle.webp",
    alt: "Castelo iluminado durante a noite"
  },
  ruinedCastle: {
    src: "/media/hytale/roddan-castle-ruins.webp",
    alt: "Castelo escuro visto contra um ceu verde de tempestade"
  },
  riverFortress: {
    src: "/media/hytale/river-fortress.webp",
    alt: "Fortaleza de pedra proxima a um rio e floresta"
  },
  pvpBattle: {
    src: "/media/hytale/pvp-battle.webp",
    alt: "Dois jogadores duelando com armas em uma construcao medieval"
  },
  combatPostcard: {
    src: "/media/hytale/combat-postcard.webp",
    alt: "Jogador armado em combate contra outro lutador"
  },
  dungeonCombat: {
    src: "/media/hytale/dungeon-combat.webp",
    alt: "Jogador segurando uma espada em um dungeon com inimigos"
  },
  stoneCircleCrystals: {
    src: "/media/hytale/stone-circle-crystals.webp",
    alt: "Cristais verdes brilhando dentro de um circulo de pedra"
  },
  crystalPanorama: {
    src: "/media/hytale/crystal-panorama.webp",
    alt: "Panorama com cristais verdes em destaque no terreno"
  },
  iceCaveCrystals: {
    src: "/media/hytale/ice-cave-crystals.webp",
    alt: "Caverna gelada iluminada por cristais azuis"
  },
  zone3Outpost: {
    src: "/media/hytale/zone3-outpost.webp",
    alt: "Posto avancado em ruinas sob neve"
  },
  outlanderCamp: {
    src: "/media/hytale/outlander-camp.webp",
    alt: "Acampamento fortificado com tochas e nevoa"
  },
  zone3Encampment: {
    src: "/media/hytale/zone3-encampment.webp",
    alt: "Acampamento noturno com fogueiras e construcoes"
  },
  otiumMarket: {
    src: "/media/hytale/otium-market.webp",
    alt: "Mercado medieval com tendas e predios de pedra"
  },
  scavengerTreasure: {
    src: "/media/hytale/scavenger-treasure.webp",
    alt: "Pilha de ouro e tesouros em uma sala escura"
  },
  mineEntrance: {
    src: "/media/hytale/mine-entrance.webp",
    alt: "Entrada de mina com trilhos, madeira e pedra"
  },
  crafting: {
    src: "/media/hytale/crafting.webp",
    alt: "Personagem em uma bancada de crafting dentro de uma sala"
  },
  autumnForest: {
    src: "/media/hytale/autumn-forest.webp",
    alt: "Floresta outonal vista atraves de uma estrutura de pedra"
  }
} as const;

export const pageHeroBackdrops = {
  beta: { ...hytaleMedia.outlanderCamp, position: "center 48%" },
  regras: { ...hytaleMedia.ruinedCastle, position: "center 38%" },
  temporada: { ...hytaleMedia.nightCastle, position: "center 48%" },
  sistemas: { ...hytaleMedia.riverFortress, position: "center 48%" },
  ferramentas: { ...hytaleMedia.iceCaveCrystals, position: "center 52%" },
  cronicas: { ...hytaleMedia.autumnForest, position: "center 48%" },
  guia: { ...hytaleMedia.mineEntrance, position: "center 48%" },
  referencia: { ...hytaleMedia.crystalPanorama, position: "center 50%" },
  avancado: { ...hytaleMedia.scavengerTreasure, position: "center 46%" },
  sobre: { ...hytaleMedia.heroCastle, position: "center 50%" }
} as const;

export const heroSignals = [
  {
    label: "Juramento",
    value: "Fundar, guerrear, prosperar",
    detail: "Nexus, território, ouro e Fama"
  },
  {
    label: "Trono da facção",
    value: "Painel da Facção",
    detail: "Aberto diretamente no Nexus"
  },
  {
    label: "Beta fechado",
    value: "Acesso pelo Discord",
    detail: "Siga os passos no servidor"
  }
];

export const coreLoop = [
  {
    title: "Fundar",
    text:
      "Crafte a Bancada de Facções, erga o Nexus e estabeleça a Chunk Zero da sua facção."
  },
  {
    title: "Conquistar",
    text:
      "Expanda terras contíguas com Estandartes, projete outposts e prepare cercos contra rivais."
  },
  {
    title: "Prosperar",
    text:
      "Ganhe IP e Fama, encha o banco de ouro e compre melhorias para manter o domínio."
  }
];

export const conquestPath = [
  {
    title: "Participe do beta",
    text: "Inscrição e liberação de vagas acontecem pelo Discord oficial."
  },
  {
    title: "Monte sua facção",
    text: "Organize líder, oficiais, construtores, coletores e linha de frente."
  },
  {
    title: "Erga o Nexus",
    text: "A Chunk Zero vira capital, painel e alvo principal do reino."
  },
  {
    title: "Dispute a temporada",
    text: "Território, economia, diplomacia e guerra definem o mapa."
  }
];

export const betaPacts = [
  "Sem formulário no site: acesso somente pelo Discord oficial.",
  "Passos, cargos e janelas de teste ficam fixados nos canais do servidor.",
  "Chegue com uma facção organizada para acelerar o primeiro Nexus."
];

export const serverPillars = [
  {
    title: "Facção como organização",
    text:
      "Astrea trata cada facção como uma força política: líder, oficiais, membros e recrutas dividem poder, risco e responsabilidade.",
    facts: ["LEADER/OFFICER/MEMBER/RECRUIT", "Cap base de 10 membros", "Housing expande até 30"]
  },
  {
    title: "Nexus como castelo",
    text:
      "O Nexus é o núcleo físico da facção. Ele funda a capital, abre o painel, sustenta claims e vira o alvo principal de qualquer cerco.",
    facts: ["Chunk Zero protegida", "Painel por clique-direito", "Anti-boxing obrigatório"]
  },
  {
    title: "Economia como sustentação",
    text:
      "O mercado, o banco e o upkeep fazem a guerra custar caro. Quem não alimenta o cofre perde buffs e defesa estrutural.",
    facts: ["Astrea Market AMM", "Banco paga upkeep", "Fama registra o legado"]
  },
  {
    title: "Guerra com consequência",
    text:
      "Declarar guerra custa IP, exige alvo online e pode terminar em pilhagem, vassalagem e tributo. Vencer muda o mapa político.",
    facts: ["5.000 IP para declarar", "3h de pilhagem", "7 dias de vassalagem"]
  }
];

export const loreBeats = [
  {
    title: "O Nexus é o coração",
    text:
      "Toda facção nasce de um bloco físico. Quem protege o Nexus protege painel, capital, upgrades e destino político."
  },
  {
    title: "A Fama registra o legado",
    text:
      "IP pode ser gasto, decair ou acabar. Fama guarda o histórico vitalício do esforço e move o ranking do servidor."
  },
  {
    title: "Derrota vira política",
    text:
      "Perder uma guerra não é fim de jogo: pilhagem, vassalagem e tributo criam revanche, alianças e pressão econômica."
  }
];

export const firstTenMinutes = [
  {
    title: "Leia os painéis do lobby",
    text:
      "O lobby é safe zone: sem PvP e sem quebra/colocação de blocos. Ele resume claims, guerra, mercado e suporte."
  },
  {
    title: "Resgate o kit inicial",
    text:
      "Use /kit inicial no começo para receber ferramentas e comidas básicas antes do farm manual primário."
  },
  {
    title: "Crafte a Astrea Factions Bench",
    text: "Na workbench comum: 10x Blackwood Planks + 5x Iron Bar."
  },
  {
    title: "Crafte o Nexus",
    text: "Na Factions Bench: 6x Ruby + 25x Stick + 5x Rope."
  },
  {
    title: "Plante o Nexus",
    text:
      "Se você ainda não tem facção, o Painel de Criação abre automaticamente para nome e tag."
  },
  {
    title: "Confirme a Chunk Zero",
    text:
      "A chunk onde o Nexus foi colocado vira a capital inicial e recebe proteção imediatamente."
  },
  {
    title: "Abra o Painel da Facção",
    text:
      "Clique-direito no Nexus para gerenciar visão geral, membros, buffs, diplomacia, banco e settings."
  }
];

export const warMapNodes = [
  {
    name: "Nexus",
    role: "Castelo da facção",
    detail:
      "Funda a facção, abre o painel e sustenta a Chunk Zero. Deve ficar a 128 blocos de outro Nexus.",
    accent: "#C99643",
    x: 52,
    y: 53
  },
  {
    name: "Capital",
    role: "Terras contíguas",
    detail:
      "Chunks conectadas ao Nexus. O cap cresce por nível: L1 9, L2 25, L3 49, L4 81, L5 121.",
    accent: "#2F6F4E",
    x: 28,
    y: 36
  },
  {
    name: "Outpost",
    role: "Posto avançado",
    detail:
      "Posto avançado fora da capital, sem proteção total de bloco e vulnerável a cerco mesmo fora de guerra.",
    accent: "#C99643",
    x: 74,
    y: 34
  },
  {
    name: "Guerra",
    role: "Cerco ao castelo",
    detail:
      "Declarar custa 5.000 IP, exige LEADER/OFFICER inimigo online e mira zerar o HP do Nexus rival.",
    accent: "#8F2F3C",
    x: 37,
    y: 73
  },
  {
    name: "Economia",
    role: "Astrea Market e banco",
    detail:
      "Mercado AMM, banco da facção, upkeep diário, tributo de vassalagem e ranking por Fama.",
    accent: "#D77A3D",
    x: 78,
    y: 72
  }
];

export const factionSystems = [
  {
    title: "Facções",
    text:
      "LEADER, OFFICER, MEMBER e RECRUIT organizam comando, defesa interna e recrutamento pelo Painel da Facção.",
    facts: ["Cap base: 10 membros", "Housing: 15 / 20 / 30", "Convite pelo painel"]
  },
  {
    title: "Nexus e Território",
    text:
      "O Nexus cria a Chunk Zero; Faction Standards expandem terras contíguas e Vanguard Standards projetam outposts vulneráveis.",
    facts: ["Distância: 128 blocos", "Claims por nível", "Outposts são PvP livre"]
  },
  {
    title: "Guerra",
    text:
      "Conflitos oficiais custam IP, têm proteção anti-offline, grace de 60s e consequências pesadas para quem perde.",
    facts: ["5.000 IP", "3h de pilhagem", "7d de vassalagem"]
  },
  {
    title: "Diplomacia",
    text:
      "NEUTRAL, ENEMY e VASSAL definem a diplomacia. Marcar inimigo não inicia guerra; guerra é fluxo separado.",
    facts: ["ENEMY unilateral", "VASSAL automático", "20% de tributo"]
  },
  {
    title: "Economia",
    text:
      "Astrea Market usa AMM: o servidor compra e vende, os preços mudam por estoque e o banco paga upkeep.",
    facts: ["Spread base 20%", "P2P cobra 5% além do envio", "Kits ajudam no começo"]
  },
  {
    title: "Árvore Tecnológica",
    text:
      "Upgrades de influência, ouro, outposts, portais, militar, economia e política mudam o poder da facção.",
    facts: ["Tiers não somam", "Buffs pelo painel", "IP + Gold"]
  },
  {
    title: "Kits",
    text:
      "Os comandos /kit inicial e /kit apoiador aceleram a preparação sem substituir a progressão de facção.",
    facts: ["/kit inicial", "/kit apoiador", "Cooldowns definidos no servidor"]
  },
  {
    title: "Home e Teleporte",
    text:
      "Home pessoal e home da facção têm cast de 10s, cooldown de 60s e invalidação automática quando a chunk cai.",
    facts: ["0,5 bloco cancela", "Cooldown separado", "Fallback no Nexus"]
  }
];

export const modFeatures = [
  "Nexus como centro físico: sem comando remoto para abrir o painel principal.",
  "Território com claims contíguas, estandartes, outposts vulneráveis e anti-boxing em tempo real.",
  "Guerra com custo de IP, defesa anti-offline, cerco ao Nexus, pilhagem e vassalagem.",
  "Economia AMM com preços dinâmicos, banco da facção, upkeep e Fama vitalícia.",
  "Árvore tecnológica com upgrades militares, econômicos, políticos e de logística."
];

export const systemShowcase = [
  {
    title: "Facção",
    value: "30",
    label: "membros com Housing",
    text: "Líder, oficiais, membros e recrutas formam uma estrutura política real, com recrutamento e poder distribuídos."
  },
  {
    title: "Nexus",
    value: "121",
    label: "chunks no L5",
    text: "A capital cresce por nível, sustenta claims e obriga a facção a defender um centro físico no mundo."
  },
  {
    title: "Guerra",
    value: "5.000",
    label: "IP para declarar",
    text: "Conflito formal custa caro, exige alvo online e transforma derrota em pilhagem, tributo e vassalagem."
  },
  {
    title: "Economia",
    value: "20%",
    label: "tributo de vassalo",
    text: "Mercado AMM, banco, upkeep e Fama fazem o domínio depender de gestão, não apenas de PvP."
  }
];

export const relicSystems = [
  {
    name: "Structural Reinforcement",
    type: "Tecnologia Militar",
    accent: "#8F2F3C",
    text:
      "Multiplica HP máximo do Nexus e burn duration dos Standards em x1,2 / x1,4 / x1,6."
  },
  {
    name: "Strong Borders",
    type: "Tecnologia Política",
    accent: "#2F6F4E",
    text:
      "Aumenta o tempo de captura inimiga em x1,5 / x2,0 / x2,5 conforme o tier comprado."
  },
  {
    name: "Vigor",
    type: "Buffs de Influência",
    accent: "#2F6F4E",
    text:
      "Custa 500 IP, exige Nexus L2 e concede +1 de regeneração de HP a cada 3 segundos em território protegido."
  },
  {
    name: "Sentinel",
    type: "Buffs de Influência",
    accent: "#C99643",
    text:
      "Custa 750 IP, exige Nexus L3 e alerta a facção quando inimigos invadem claims."
  },
  {
    name: "Inspiração Coletiva",
    type: "Buffs de Influência",
    accent: "#D77A3D",
    text:
      "Custa 1.000 IP, exige Nexus L3 e adiciona +15% ao IP passivo total da facção."
  },
  {
    name: "Tratados Comerciais",
    type: "Buffs de Ouro",
    accent: "#D77A3D",
    text:
      "Reduz o spread do mercado em 3% / 5% / 10%, melhorando a margem de venda da facção."
  },
  {
    name: "Logística Ágil",
    type: "Buffs de Ouro",
    accent: "#C99643",
    text:
      "Custa 800g, exige Nexus L3 e reduz o cooldown de teletransportes em 25%."
  },
  {
    name: "Tax Exemption I/II/III",
    type: "Buffs de Ouro",
    accent: "#C99643",
    text:
      "Concede juros semanais ao banco da facção em +2%, +4% ou +10%, conforme o tier desbloqueado."
  },
  {
    name: "Housing",
    type: "Tecnologia Política",
    accent: "#C99643",
    text:
      "Aumenta o cap de membros para 15, 20 ou 30. Apenas o tier mais alto desbloqueado vale."
  },
  {
    name: "Cofre Dimensional I/II/III",
    type: "Tecnologia Econômica",
    accent: "#5BA7C7",
    text:
      "Expande o espaço do cofre coletivo do Nexus conforme a progressão econômica da facção."
  },
  {
    name: "Rotas Comerciais I/II/III",
    type: "Tecnologia Econômica",
    accent: "#D77A3D",
    text:
      "Exige Nexus L3/L4/L5 e aumenta ganhos de venda no Astrea Market em +5%, +10% ou +15%."
  }
];

export const nexusLevels = [
  {
    level: "L1",
    title: "Fundação",
    fame: "Inicial",
    gold: "Craft",
    chunks: "9",
    minChunks: "-",
    warWins: "-",
    materials: "Craft inicial"
  },
  {
    level: "L2",
    title: "Vilarejo",
    fame: "5.000",
    gold: "5.000",
    chunks: "25",
    minChunks: "0",
    warWins: "-",
    materials: "30x Copper Bar · 20x Iron Bar · 20x Linen Fabric"
  },
  {
    level: "L3",
    title: "Cidade",
    fame: "30.000",
    gold: "25.000",
    chunks: "49",
    minChunks: "20",
    warWins: "-",
    materials: "40x Iron Bar · 25x Gold Bar · 15x Silver Bar"
  },
  {
    level: "L4",
    title: "Bastião",
    fame: "120.000",
    gold: "100.000",
    chunks: "81",
    minChunks: "40",
    warWins: "1",
    materials: "50x Gold Bar · 30x Cobalt Bar · 20x Thorium Bar"
  },
  {
    level: "L5",
    title: "Império",
    fame: "300.000",
    gold: "500.000",
    chunks: "121",
    minChunks: "70",
    warWins: "-",
    materials: "60x Cobalt Bar · 40x Thorium Bar · 25x Mithril Bar"
  }
];

export const techCategories = [
  "Buffs de Influência",
  "Buffs de Ouro",
  "Postos & Portais Astrais",
  "Tecnologia Militar",
  "Tecnologia Econômica",
  "Tecnologia Política"
];

export const recipeHighlights = [
  {
    title: "Subir o Nexus de nível",
    text:
      "Clique-direito no Nexus, confira materiais, Fama, claims mínimos e War Wins; quando todos os slots ficam verdes, o botão UPGRADE desbloqueia."
  },
  {
    title: "Declarar guerra",
    text:
      "Pelo Painel > Diplomacia. Requer LEADER/OFFICER, 5.000 IP e pelo menos um LEADER/OFFICER inimigo online."
  },
  {
    title: "Queimar território inimigo",
    text:
      "Na guerra, chunks inimigas não trocam direto de dono: primeiro o Standard queima e vira wilderness."
  },
  {
    title: "Sair da vassalagem",
    text:
      "Não existe botão de liberdade. O vínculo acaba em 7 dias, se o suserano cair ou se outro conquistador assumir."
  },
  {
    title: "Mover o Nexus",
    text:
      "Não há realocação direta. O workaround é disband para recuperar o item ou quebrar o Nexus e perder o território."
  },
  {
    title: "Fazer dinheiro rápido",
    text:
      "Saia para a Wilderness, foque ores como Iron_Ore e venda no Astrea Market enquanto o multiplicador estiver alto."
  }
];

export const advancedSections = [
  {
    title: "Receitas avançadas",
    text:
      "Passo a passo para tarefas que exigem decisão: subir Nexus, declarar guerra, mover a capital, expulsar membros e ganhar ouro no começo.",
    items: [
      "Upgrade L1-L5 com Fama, ouro, chunks, War Wins e materiais",
      "Declaração de guerra pelo Painel > Diplomacia",
      "Disband ou quebra do Nexus como workarounds para mover a capital"
    ]
  },
  {
    title: "Território e cerco",
    text:
      "Detalhes para líderes que precisam planejar fronteiras, outposts e defesa sem cair em erros como anti-boxing ou upkeep alto.",
    items: [
      "Captura mínima de 2s e custo crescente por claims",
      "Outposts são PvP livre, não protegem blocos e podem ser sitiados fora de guerra",
      "Surrender Standard para abandonar chunk fora de guerra"
    ]
  },
  {
    title: "Economia profunda",
    text:
      "A área para entender como o ouro circula: mercado automático, spread, P2P, banco, juros, upkeep e penalidades.",
    items: [
      "AMM com estoque-alvo e preço dinâmico",
      "P2P com taxa exclusiva: destinatário recebe o valor integral e o remetente paga 5% a mais",
      "Circuit breaker contra abuso de mercado",
      "Upkeep de gold e IP como limite natural de império"
    ]
  },
  {
    title: "Operação e suporte",
    text:
      "Comandos de suporte, bug report, preferências, ranking e Discord para manter a operação organizada durante o beta.",
    items: [
      "Tickets por /astrea help open",
      "Bug report com snapshot técnico",
      "Preferências pessoais como friendly fire"
    ]
  }
];

export const economyFacts = [
  {
    label: "Astrea Market",
    value: "AMM",
    text: "O servidor é sempre a loja; preço sobe quando compram e cai quando vendem."
  },
  {
    label: "Spread base",
    value: "20%",
    text: "Venda padrão paga 80% do preço de compra atual, antes dos upgrades."
  },
  {
    label: "P2P",
    value: "5%",
    text: "Transferências debitam 5% além do valor enviado; o destinatário recebe o valor integral."
  },
  {
    label: "Upkeep",
    value: "Diário",
    text: "Banco zerado desativa buffs no dia 1 e remove proteção estrutural no dia 7."
  }
];

export const warFacts = [
  {
    label: "Declaração",
    value: "5.000 IP",
    text: "Pago imediatamente pela facção atacante ao confirmar guerra."
  },
  {
    label: "Grace",
    value: "60s",
    text: "A guerra não começa instantaneamente; defensor pode reagir ou adiar."
  },
  {
    label: "Derrota",
    value: "3h + 7d",
    text: "3 horas de pilhagem e 7 dias de vassalagem com 20% de tributo."
  },
  {
    label: "Nexus",
    value: "500 x nível",
    text: "HP máximo base escala pelo nível e pode ser multiplicado por upgrades."
  }
];

export const commandGroups = [
  {
    title: "Home e Teleporte",
    commands: [
      {
        command: "/astrea home",
        description: "Teleporta para o home pessoal",
        access: "Membro de facção",
        limit: "10s cast, 60s cooldown"
      },
      {
        command: "/astrea home faction",
        description: "Teleporta para o home da facção",
        access: "Membro de facção",
        limit: "10s cast, cooldown separado"
      },
      {
        command: "/astrea set home",
        description: "Salva home pessoal na posição atual",
        access: "Membro de facção",
        limit: "Precisa estar em território próprio"
      },
      {
        command: "/astrea set home faction",
        description: "Salva home da facção",
        access: "Líder de facção",
        limit: "Precisa estar em território próprio"
      },
      {
        command: "/astrea spawn-out",
        description: "Sai do lobby para o ponto de saída configurado",
        access: "Qualquer jogador",
        limit: "Sem cast, sem cooldown"
      }
    ]
  },
  {
    title: "Economia",
    commands: [
      {
        command: "/astrea economia loja",
        description: "Abre o Mercado Astrea",
        access: "Qualquer jogador",
        limit: "-"
      },
      {
        command: "/astrea economia carteira",
        description: "Abre carteira, saldo, P2P e histórico",
        access: "Qualquer jogador",
        limit: "-"
      }
    ]
  },
  {
    title: "Ranking",
    commands: [
      {
        command: "/astrea ranking",
        description: "Top 10 facções por Fama",
        access: "Qualquer jogador",
        limit: "-"
      },
      {
        command: "/astrea ranking jogadores",
        description: "Top 10 jogadores por Fama individual",
        access: "Qualquer jogador",
        limit: "-"
      },
      {
        command: "/astrea ranking economia",
        description: "Top 10 jogadores por saldo de gold",
        access: "Qualquer jogador",
        limit: "-"
      }
    ]
  },
  {
    title: "Suporte e Bug Reports",
    commands: [
      {
        command: "/astrea help open",
        description: "Abre ticket de ajuda para moderação",
        access: "Qualquer jogador",
        limit: "120s cooldown"
      },
      {
        command: "/astrea help status <id>",
        description: "Mostra o estado atual do ticket",
        access: "Qualquer jogador",
        limit: "-"
      },
      {
        command: "/astrea help chat enter <id>",
        description: "Entra no chat privado 1-a-1 do ticket",
        access: "Participante",
        limit: "-"
      },
      {
        command: "/astrea help chat leave",
        description: "Sai do modo de chat privado do ticket",
        access: "Participante",
        limit: "-"
      },
      {
        command: "/astrea bug report",
        description: "Envia bundle de bug com snapshot do estado do jogador",
        access: "Qualquer jogador",
        limit: "300s cooldown"
      }
    ]
  },
  {
    title: "Discord",
    commands: [
      {
        command: "/astrea link <code>",
        description: "Vincula o jogo ao Discord com o código de 6 dígitos recebido após usar /link no bot",
        access: "Qualquer jogador",
        limit: "5 tentativas/hora"
      }
    ]
  },
  {
    title: "Preferências",
    commands: [
      {
        command: "/astrea pref get <chave>",
        description: "Mostra o valor atual de uma preferência",
        access: "Qualquer jogador",
        limit: "-"
      },
      {
        command: "/astrea pref set <chave> <valor>",
        description: "Define o valor de uma preferência",
        access: "Qualquer jogador",
        limit: "-"
      },
      {
        command: "/astrea pref list",
        description: "Lista preferências pessoais disponíveis",
        access: "Qualquer jogador",
        limit: "-"
      }
    ]
  },
  {
    title: "Kits",
    commands: [
      {
        command: "/kit inicial",
        description: "Resgata ferramentas e comidas básicas para começar sem farm manual primário",
        access: "Qualquer jogador",
        limit: "Cooldown e itens exatos definidos no servidor"
      },
      {
        command: "/kit apoiador",
        description: "Resgata o kit de apoiador quando o jogador tiver permissão/cargo correspondente",
        access: "Apoiador autorizado",
        limit: "Cooldown e itens exatos definidos no servidor"
      }
    ]
  }
];

export const mediaSlots = [
  {
    type: "video",
    title: "Trailer do Reino Astrea",
    description:
      "Loop in-game mostrando o Nexus em campo, ideal para apresentar o tom medieval e a promessa de guerra territorial.",
    target: "Hero e primeira dobra",
    src: "/media/astrea/nexus-field-loop.webm",
    mp4Src: "/media/astrea/nexus-field-loop.mp4",
    poster: "/media/astrea/nexus-field-loop-poster.webp",
    alt: "Nexus do Astrea em uma área fortificada durante a noite"
  },
  {
    type: "image",
    title: "Factions Bench + receita do Nexus",
    description:
      "Mesa de trabalho do mod, usada para introduzir o fluxo de craft da Bancada de Facções e do Nexus.",
    target: "Guia",
    src: "/media/astrea/factions-bench.webp",
    alt: "Jogador usando a mesa de trabalho do mod Astrea Factions"
  },
  {
    type: "image",
    title: "Estandarte de Facção",
    description:
      "Captura do estandarte em uma base, reforçando que claims e expansão acontecem no mundo, não só em menus.",
    target: "Guia / Sistemas",
    src: "/media/astrea/faction-standard-balcony.webp",
    alt: "Estandarte azul da facção pendurado em uma varanda fortificada"
  },
  {
    type: "video",
    title: "Estandarte em movimento",
    description:
      "Loop curto do Faction Standard, conectado às regras de claim, queima e controle de território.",
    target: "Sistemas",
    src: "/media/astrea/faction-standard-loop.webm",
    mp4Src: "/media/astrea/faction-standard-loop.mp4",
    poster: "/media/astrea/faction-standard-loop-poster.webp",
    alt: "Estandarte de facção tremulando em uma plantação à noite"
  },
  {
    type: "image",
    title: "Fronteira fortificada",
    description:
      "Fortaleza no rio para explicar rotas, fronteiras, claims e leitura territorial antes da guerra.",
    target: "Referência / Sistemas",
    src: hytaleMedia.riverFortress.src,
    alt: hytaleMedia.riverFortress.alt
  }
];

export const nexusCrystalLoops = [
  {
    level: "L1",
    title: "Nexus L1",
    src: "/media/astrea/nexus-crystal-l1.webm",
    mp4Src: "/media/astrea/nexus-crystal-l1.mp4",
    poster: "/media/astrea/nexus-crystal-l1-poster.webp",
    alt: "Cristal vermelho do Nexus nível 1 girando",
    text:
      "Fundação da facção e Chunk Zero. HP base: 500 vezes o nível do Nexus."
  },
  {
    level: "L2",
    title: "Nexus L2",
    src: "/media/astrea/nexus-crystal-l2.webm",
    mp4Src: "/media/astrea/nexus-crystal-l2.mp4",
    poster: "/media/astrea/nexus-crystal-l2-poster.webp",
    alt: "Cristal vermelho do Nexus nível 2 sobre base reforçada",
    text:
      "Primeira grande expansão: L2 aumenta o cap da capital para 25 chunks e exige 5.000 Fama, 5.000 Gold e materiais."
  },
  {
    level: "L3",
    title: "Nexus L3",
    src: "/media/astrea/nexus-crystal-l3.webm",
    mp4Src: "/media/astrea/nexus-crystal-l3.mp4",
    poster: "/media/astrea/nexus-crystal-l3-poster.webp",
    alt: "Cristal azul do Nexus nível 3 com anéis arcanos",
    text:
      "No L3, o Nexus muda de escala, chega a 49 chunks de cap e exige pelo menos 20 claims ativas."
  }
];

export const visualGallery = [
  {
    title: "Vale da capital",
    src: "/media/astrea/realm-harbor.webp",
    alt: "Vista diurna da capital medieval do Astrea ao lado de um rio",
    text: "Primeira impressão do reino: água, montanhas, muralhas e rotas naturais para expansão."
  },
  {
    title: "Fronteira no rio",
    src: hytaleMedia.riverFortress.src,
    alt: hytaleMedia.riverFortress.alt,
    text: "Fortaleza, rio e floresta reforçam a ideia de claims, rotas e pontos de defesa."
  },
  {
    title: "Duelo pela muralha",
    src: hytaleMedia.pvpBattle.src,
    alt: hytaleMedia.pvpBattle.alt,
    text: "Imagem direta de espada, defesa e conflito para dar peso à promessa de guerra."
  },
  {
    title: "Círculo de cristais",
    src: hytaleMedia.stoneCircleCrystals.src,
    alt: hytaleMedia.stoneCircleCrystals.alt,
    text: "Cristais e rito visual conectam o visitante ao Nexus como coração da facção."
  },
  {
    title: "Mercado do reino",
    src: hytaleMedia.otiumMarket.src,
    alt: hytaleMedia.otiumMarket.alt,
    text: "Comércio, banco e ouro deixam claro que a guerra também é sustentada por economia."
  },
  {
    title: "Acampamento de campanha",
    src: hytaleMedia.outlanderCamp.src,
    alt: hytaleMedia.outlanderCamp.alt,
    text: "Tochas, portões e neblina ajudam a vender a preparação antes da primeira janela."
  },
  {
    title: "Santuário do Nexus",
    src: "/media/astrea/nexus-shrine-night.webp",
    alt: "Santuário noturno de madeira e tochas no território Astrea",
    text: "Ambiente de base e reunião para facções que querem transformar um claim em fortaleza."
  }
];

export const siegeAssets = [
  {
    title: "Duelo armado",
    src: hytaleMedia.pvpBattle.src,
    alt: hytaleMedia.pvpBattle.alt,
    text:
      "Espada, movimento e confronto direto reforçam que a disputa de território termina no campo de batalha."
  },
  {
    title: "Aríete de campanha",
    src: "/media/astrea/siege-ram-cart.webp",
    alt: "Aríete com carroça sob céu noturno",
    text:
      "Equipamento de cerco para reforçar guerra organizada, invasão e pressão sobre bases."
  },
  {
    title: "Aríete manual",
    src: "/media/astrea/siege-ram-manual.webp",
    alt: "Jogador carregando aríete em uma muralha destruída",
    text:
      "A imagem reforça o ponto central da guerra: coordenar ataque, abrir caminho e atingir estruturas vitais."
  }
];

export const founderReward = {
  badge: "Recompensa de fundador",
  title: "Entre no beta e garanta o cargo de Fundador",
  text:
    "Todo jogador que participa do beta fechado recebe o cargo de Fundador no Discord oficial — reconhecimento permanente de quem ergueu o reino antes da Temporada 0."
};

export const betaAccessSteps = [
  {
    title: "Entre no Discord",
    text: "Use o convite oficial do Astrea e leia os canais fixados antes de pedir acesso."
  },
  {
    title: "Siga o passo a passo",
    text: "No Discord você recebe instruções do beta, regras, cargos e próximas janelas de teste."
  },
  {
    title: "Prepare sua facção",
    text: "Monte sua facção, combine funções e chegue pronto para craftar o Nexus quando o acesso abrir."
  }
];

export const discordChecklist = [
  "Ler regras e canais fixados",
  "Receber cargo do beta",
  "Acompanhar janelas de teste",
  "Recrutar ou entrar em uma facção",
  "Reportar bugs e feedback"
];

export const betaCommandments = [
  {
    title: "Leia antes de pedir cargo",
    text:
      "O Discord concentra regras, avisos e canais fixados. Quem entende o fluxo entra mais rápido e evita retrabalho."
  },
  {
    title: "Chegue com função definida",
    text:
      "Líder, oficiais, construtores, coletores e linha de frente aceleram o primeiro Nexus e reduzem caos no beta."
  },
  {
    title: "Use a wiki como manual",
    text:
      "Guia, sistemas, comandos e receitas do site apontam para mecânicas reais documentadas no mod."
  },
  {
    title: "Reportar bug também é progresso",
    text:
      "O beta existe para validar guerra, economia, território e UX. Feedback claro ajuda a temporada abrir melhor."
  }
];

export const officialServerProfile = [
  { label: "Modo", value: "Hytale Factions" },
  { label: "Tema", value: "Medieval fantasia" },
  { label: "Idioma", value: "PT-BR" },
  { label: "Região", value: "Brasil / South America" },
  { label: "Entrada", value: "Discord oficial" },
  { label: "Estado", value: "Beta fechado" },
  { label: "Domínio", value: "Em preparação" },
  { label: "Descoberta Hytale", value: "Preparado para perfil oficial" }
];

export const betaReadiness = [
  {
    title: "Jogador solo",
    text: "Aprenda comandos, mercado, home e suporte antes de procurar uma facção.",
    items: ["Ler guia inicial", "Testar economia", "Entrar no Discord"]
  },
  {
    title: "Líder de facção",
    text: "Defina tag, cargos, rota de recursos, posição do Nexus e estratégia de claim.",
    items: ["Montar equipe", "Planejar Nexus", "Separar ouro e IP"]
  },
  {
    title: "Linha de frente",
    text: "Entenda guerra, pilhagem, vassalagem e defesa estrutural antes do primeiro cerco.",
    items: ["Estudar guerra", "Revisar território", "Praticar comunicação"]
  }
];

export const seasonPreview = [
  {
    phase: "Temporada 0",
    title: "Fundação",
    state: "Em breve",
    text:
      "Primeira fase pública para validar ritmo de progresso, economia, guerra e formação das facções."
  },
  {
    phase: "Objetivo",
    title: "Dominar por Fama",
    state: "Em breve",
    text:
      "A Fama deve ser o registro principal de legado, com rankings de facção, jogador e economia."
  },
  {
    phase: "Fechamento",
    title: "Crônica da temporada",
    state: "Em breve",
    text:
      "Resultados, histórias de guerra, facções vencedoras e dados de equilíbrio serão publicados depois."
  }
];

export const hallOfHouses = [
  {
    title: "Top Fama",
    value: "Em breve",
    text: "Facções com maior legado acumulado na temporada."
  },
  {
    title: "Top Guerras",
    value: "Em breve",
    text: "Vitorias, derrotas, pilhagens e vassalagens registradas."
  },
  {
    title: "Top Economia",
    value: "Em breve",
    text: "Saldos, mercado, tributos e sustentação do reino."
  },
  {
    title: "Top Construtores",
    value: "Em breve",
    text: "Bases, rotas, defesas e presença visual das facções."
  }
];

export const seasonRules = [
  "A temporada oficial ainda não abriu; as regras finais serão publicadas no Discord.",
  "Rankings reais entram apenas quando a telemetria e os dados da temporada estiverem estáveis.",
  "Nenhum dado exibido nesta página é inventado: blocos marcados como em breve aguardam beta/temporada."
];

export const chronicles = [
  {
    type: "Devlog",
    title: "O papel do Nexus na temporada",
    state: "Em breve",
    text:
      "Um texto curto para explicar como capital, painel, HP e progresso criam o centro político da facção."
  },
  {
    type: "Guia",
    title: "Como montar uma facção eficiente",
    state: "Em breve",
    text:
      "Roteiro editorial para líderes organizarem cargos, recursos, defesa e comunicação antes do beta."
  },
  {
    type: "Cronica",
    title: "Primeiras guerras do reino",
    state: "Em breve",
    text:
      "Espaço para relatos de guerra, vassalagem, rivalidade e mudanças políticas da primeira temporada."
  },
  {
    type: "Patch notes",
    title: "Equilíbrio de economia e território",
    state: "Em breve",
    text:
      "Atualizações do mod, ajustes de mercado, custos, claims, buffs e regras de guerra."
  }
];

export const chroniclePrinciples = [
  "Publicar apenas informação real ou marcada como em breve.",
  "Usar screenshots e vídeos do servidor sempre que possível.",
  "Transformar mudanças técnicas em texto claro para jogador e líder."
];

export const toolSummaries = [
  {
    title: "Planejador de Nexus",
    text: "Calcula HP base, reforço estrutural e cap de chunks por nível."
  },
  {
    title: "Upgrade do Nexus",
    text: "Mostra ouro, Fama, claims mínimos, War Wins e materiais para subir de nível."
  },
  {
    title: "Upkeep diário",
    text: "Aplica a fórmula da wiki para custo diário em gold por claims e nível."
  },
  {
    title: "Claim e captura",
    text: "Estima tempo mínimo e custo em IP conforme tamanho do reino e distância."
  },
  {
    title: "Tributo de vassalagem",
    text: "Mostra 20% de tributo e o saldo restante depois da derrota politica."
  },
  {
    title: "Transferência P2P",
    text: "Aplica taxa exclusiva de 5%: quem recebe fica com o valor integral e quem envia paga a taxa."
  },
  {
    title: "Cerco ao Nexus",
    text: "Converte HP, dano por golpe e número de atacantes em tempo estimado."
  },
  {
    title: "Guerra formal",
    text: "Resume custo fixo, grace, pilhagem e vassalagem antes de declarar."
  }
];

export const roadmap = [
  {
    phase: "Agora",
    title: "Discord e guia oficial",
    state: "Ativo",
    items: ["Acesso pelo Discord", "Guia de primeiros passos", "Referência de comandos"]
  },
  {
    phase: "Beta",
    title: "Primeiras guerras",
    state: "Configuravel",
    items: ["Janela de testes", "Economia monitorada", "Feedback via bug report"]
  },
  {
    phase: "Temporada",
    title: "Competição aberta",
    state: "Futuro",
    items: ["Rankings por Fama", "História das facções", "Mídia e highlights reais"]
  }
];

export const faqItems = [
  {
    question: "Como crio uma facção?",
    answer:
      "Crafte a Astrea Factions Bench, crafte o Nexus e coloque-o no mundo. Se você não tiver facção, o Painel de Criação abre automaticamente."
  },
  {
    question: "Por que não consigo abrir o Painel da Facção por comando?",
    answer:
      "O Nexus é o centro físico do poder. O painel abre interagindo diretamente no bloco Nexus."
  },
  {
    question: "Marcar uma facção como ENEMY inicia guerra?",
    answer:
      "Não. ENEMY é uma etiqueta unilateral. Guerra formal é outro fluxo, custa 5.000 IP e acontece pela aba Diplomacia."
  },
  {
    question: "O que acontece se perder uma guerra?",
    answer:
      "A derrota dispara 3 horas de pilhagem, 7 dias de vassalagem, 20% de tributo ao vencedor e troca de Fama."
  },
  {
    question: "Como peço suporte?",
    answer:
      "Use /astrea help open para moderação ou /astrea bug report para enviar snapshot técnico do problema."
  }
];
