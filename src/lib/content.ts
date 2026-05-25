export const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/beta", label: "Beta" },
  { href: "/temporada", label: "Temporada" },
  { href: "/sistemas", label: "Sistemas" },
  { href: "/ferramentas", label: "Ferramentas" },
  { href: "/cronicas", label: "Cronicas" },
  { href: "/#discord", label: "Discord" }
];

export const secondaryNavItems = [
  { href: "/sobre", label: "Sobre" },
  { href: "/guia", label: "Guia" },
  { href: "/avancado", label: "Receitas" },
  { href: "/referencia", label: "Comandos" }
];

export const discordInvite = "https://discord.gg/jxtsFxTC95";

export const heroSignals = [
  {
    label: "Juramento",
    value: "Fundar, guerrear, prosperar",
    detail: "Nexus, territorio, ouro e Fama"
  },
  {
    label: "Trono da casa",
    value: "Painel da Faccao",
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
      "Crafte a Bancada de Faccoes, erga o Nexus e estabeleca a Chunk Zero do seu reino."
  },
  {
    title: "Conquistar",
    text:
      "Expanda terras contiguas com Estandartes, projete outposts e prepare cercos contra rivais."
  },
  {
    title: "Prosperar",
    text:
      "Ganhe IP e Fama, encha o banco de ouro e compre melhorias para manter o dominio."
  }
];

export const conquestPath = [
  {
    title: "Entre no Discord",
    text: "Acesso, regras e comunicados oficiais ficam centralizados la."
  },
  {
    title: "Monte sua casa",
    text: "Organize lider, oficiais, construtores, coletores e linha de frente."
  },
  {
    title: "Erga o Nexus",
    text: "A Chunk Zero vira capital, painel e alvo principal do reino."
  },
  {
    title: "Dispute a temporada",
    text: "Territorio, economia, diplomacia e guerra definem o mapa."
  }
];

export const betaPacts = [
  "Sem formulario no site: acesso somente pelo Discord oficial.",
  "Passos, cargos e janelas de teste ficam fixados nos canais do servidor.",
  "Chegue com uma faccao organizada para acelerar o primeiro Nexus."
];

export const serverPillars = [
  {
    title: "Faccao como reino",
    text:
      "Astrea trata cada faccao como uma casa em ascensao: lider, oficiais, membros e recrutas dividem poder, risco e responsabilidade.",
    facts: ["LEADER/OFFICER/MEMBER/RECRUIT", "Cap base de 10 membros", "Housing expande ate 30"]
  },
  {
    title: "Nexus como castelo",
    text:
      "O Nexus e o nucleo fisico da faccao. Ele funda a capital, abre o painel, sustenta claims e vira o alvo principal de qualquer cerco.",
    facts: ["Chunk Zero protegida", "Painel por clique-direito", "Anti-boxing obrigatorio"]
  },
  {
    title: "Economia como sustentacao",
    text:
      "O mercado, o banco e o upkeep fazem a guerra custar caro. Quem nao alimenta o cofre perde buffs e defesa estrutural.",
    facts: ["Astrea Market AMM", "Banco paga upkeep", "Fama registra o legado"]
  },
  {
    title: "Guerra com consequencia",
    text:
      "Declarar guerra custa IP, exige alvo online e pode terminar em pilhagem, vassalagem e tributo. Vencer muda o mapa politico.",
    facts: ["5.000 IP para declarar", "3h de pilhagem", "7 dias de vassalagem"]
  }
];

export const loreBeats = [
  {
    title: "O Nexus e o coracao",
    text:
      "Toda casa nasce de um bloco fisico. Quem protege o Nexus protege painel, capital, upgrades e destino politico."
  },
  {
    title: "A Fama registra o legado",
    text:
      "IP pode ser gasto, decair ou acabar. Fama guarda o historico vitalicio do esforco e move o ranking do servidor."
  },
  {
    title: "Derrota vira politica",
    text:
      "Perder uma guerra nao e fim de jogo: pilhagem, vassalagem e tributo criam revanche, aliancas e pressao economica."
  }
];

export const firstTenMinutes = [
  {
    title: "Leia os paineis do lobby",
    text:
      "O lobby e safe zone: sem PvP e sem quebra/colocacao de blocos. Ele resume claims, guerra, mercado e suporte."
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
      "Se voce ainda nao tem faccao, o Painel de Criacao abre automaticamente para nome e tag."
  },
  {
    title: "Confirme a Chunk Zero",
    text:
      "A chunk onde o Nexus foi colocado vira a capital inicial e recebe protecao imediatamente."
  },
  {
    title: "Abra o Painel da Faccao",
    text:
      "Clique-direito no Nexus para gerenciar visao geral, membros, buffs, diplomacia, banco e settings."
  }
];

export const warMapNodes = [
  {
    name: "Nexus",
    role: "Castelo da faccao",
    detail:
      "Funda a faccao, abre o painel e sustenta a Chunk Zero. Deve ficar a 128 blocos de outro Nexus.",
    accent: "#C99643",
    x: 52,
    y: 53
  },
  {
    name: "Capital",
    role: "Terras contiguas",
    detail:
      "Chunks conectadas ao Nexus. O cap cresce por nivel: L1 9, L2 25, L3 49, L4 81, L5 121.",
    accent: "#2F6F4E",
    x: 28,
    y: 36
  },
  {
    name: "Outpost",
    role: "Posto avancado",
    detail:
      "Posto avancado fora da capital, sem protecao total de bloco e vulneravel a cerco mesmo fora de guerra.",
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
      "Mercado AMM, banco da faccao, upkeep diario, tributo de vassalagem e ranking por Fama.",
    accent: "#D77A3D",
    x: 78,
    y: 72
  }
];

export const territoryNodes = warMapNodes;

export const factionSystems = [
  {
    title: "Faccoes",
    text:
      "LEADER, OFFICER, MEMBER e RECRUIT organizam comando, defesa interna e recrutamento pelo Painel da Faccao.",
    facts: ["Cap base: 10 membros", "Housing: 15 / 20 / 30", "Convite pelo painel"]
  },
  {
    title: "Nexus e Territorio",
    text:
      "O Nexus cria a Chunk Zero; Faction Standards expandem terras contiguas e Vanguard Standards projetam outposts.",
    facts: ["Distancia: 128 blocos", "Claims por nivel", "Anti-boxing ativo"]
  },
  {
    title: "Guerra",
    text:
      "Conflitos oficiais custam IP, tem protecao anti-offline, grace de 60s e consequencias pesadas para quem perde.",
    facts: ["5.000 IP", "3h de pilhagem", "7d de vassalagem"]
  },
  {
    title: "Diplomacia",
    text:
      "NEUTRAL, ENEMY e VASSAL definem a diplomacia. Marcar inimigo nao inicia guerra; guerra e fluxo separado.",
    facts: ["ENEMY unilateral", "VASSAL automatico", "20% de tributo"]
  },
  {
    title: "Economia",
    text:
      "Astrea Market usa AMM: o servidor compra e vende, os precos mudam por estoque e o banco paga upkeep.",
    facts: ["Spread base 20%", "P2P com taxa 5%", "Circuit breaker"]
  },
  {
    title: "Arvore Tecnologica",
    text:
      "Upgrades de influencia, ouro, outposts, portais, militar, economia e politica mudam o poder da faccao.",
    facts: ["Tiers nao somam", "Buffs pelo painel", "IP + Gold"]
  },
  {
    title: "Home e Teleporte",
    text:
      "Home pessoal e home da faccao tem cast de 10s, cooldown de 60s e invalidacao automatica quando a chunk cai.",
    facts: ["0,5 bloco cancela", "Cooldown separado", "Fallback no Nexus"]
  }
];

export const modFeatures = [
  "Nexus como centro fisico: sem comando remoto para abrir o painel principal.",
  "Territorio com claims contiguas, estandartes, outposts e anti-boxing em tempo real.",
  "Guerra com custo de IP, defesa anti-offline, cerco ao Nexus, pilhagem e vassalagem.",
  "Economia AMM com precos dinamicos, banco da faccao, upkeep e Fama vitalicia.",
  "Arvore tecnologica com upgrades militares, economicos, politicos e de logistica."
];

export const systemShowcase = [
  {
    title: "Casa",
    value: "30",
    label: "membros com Housing",
    text: "Lider, oficiais, membros e recrutas formam uma estrutura politica real, com recrutamento e poder distribuidos."
  },
  {
    title: "Nexus",
    value: "121",
    label: "chunks no L5",
    text: "A capital cresce por nivel, sustenta claims e obriga a faccao a defender um centro fisico no mundo."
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
    text: "Mercado AMM, banco, upkeep e Fama fazem o dominio depender de gestao, nao apenas de PvP."
  }
];

export const relicSystems = [
  {
    name: "Structural Reinforcement",
    type: "Tecnologia Militar",
    accent: "#8F2F3C",
    text:
      "Multiplica HP maximo do Nexus e burn duration dos Standards em x1,2 / x1,4 / x1,6."
  },
  {
    name: "Strong Borders",
    type: "Tecnologia Politica",
    accent: "#2F6F4E",
    text:
      "Aumenta o tempo de captura inimiga em x1,5 / x2,0 / x2,5 conforme o tier comprado."
  },
  {
    name: "Tratados Comerciais",
    type: "Buffs de Ouro",
    accent: "#D77A3D",
    text:
      "Reduz o spread do mercado em 3% / 5% / 10%, melhorando a margem de venda da faccao."
  },
  {
    name: "Housing",
    type: "Tecnologia Politica",
    accent: "#C99643",
    text:
      "Aumenta o cap de membros para 15, 20 ou 30. Apenas o tier mais alto desbloqueado vale."
  }
];

export const nexusLevels = [
  {
    level: "L1",
    title: "Fundacao",
    fame: "Inicial",
    gold: "Craft",
    chunks: "9",
    warWins: "-"
  },
  {
    level: "L2",
    title: "Vilarejo",
    fame: "5.000",
    gold: "5.000",
    chunks: "25",
    warWins: "-"
  },
  {
    level: "L3",
    title: "Cidade",
    fame: "30.000",
    gold: "25.000",
    chunks: "49",
    warWins: "-"
  },
  {
    level: "L4",
    title: "Bastiao",
    fame: "120.000",
    gold: "100.000",
    chunks: "81",
    warWins: "1"
  },
  {
    level: "L5",
    title: "Imperio",
    fame: "300.000",
    gold: "500.000",
    chunks: "121",
    warWins: "-"
  }
];

export const techCategories = [
  "Buffs de Influencia",
  "Buffs de Ouro",
  "Postos e Portoes Magicos",
  "Tecnologia Militar",
  "Tecnologia Economica",
  "Tecnologia Politica"
];

export const recipeHighlights = [
  {
    title: "Subir o Nexus de nivel",
    text:
      "Clique-direito no Nexus, confira materiais, Fama, chunks e War Wins; quando todos os slots ficam verdes, o botao UPGRADE desbloqueia."
  },
  {
    title: "Declarar guerra",
    text:
      "Pelo Painel > Diplomacia. Requer LEADER/OFFICER, 5.000 IP e pelo menos um LEADER/OFFICER inimigo online."
  },
  {
    title: "Queimar territorio inimigo",
    text:
      "Na guerra, chunks inimigas nao trocam direto de dono: primeiro o Standard queima e vira wilderness."
  },
  {
    title: "Sair da vassalagem",
    text:
      "Nao existe botao de liberdade. O vinculo acaba em 7 dias, se o suzerano cair ou se outro conquistador assumir."
  },
  {
    title: "Mover o Nexus",
    text:
      "Nao ha realocacao direta. O workaround e disband para recuperar o item ou quebrar o Nexus e perder o territorio."
  },
  {
    title: "Fazer dinheiro rapido",
    text:
      "Saia para a Wilderness, foque ores como Iron_Ore e venda no Astrea Market enquanto o multiplicador estiver alto."
  }
];

export const advancedSections = [
  {
    title: "Receitas avancadas",
    text:
      "Passo a passo para tarefas que exigem decisao: subir Nexus, declarar guerra, mover a capital, expulsar membros e ganhar ouro no comeco.",
    items: [
      "Upgrade L1-L5 com Fama, ouro, chunks, War Wins e materiais",
      "Declaracao de guerra pelo Painel > Diplomacia",
      "Disband ou quebra do Nexus como workarounds para mover a capital"
    ]
  },
  {
    title: "Territorio e cerco",
    text:
      "Detalhes para lideres que precisam planejar fronteiras, outposts e defesa sem cair em erros como anti-boxing ou upkeep alto.",
    items: [
      "Captura minima de 2s e custo crescente por claims",
      "Outposts fora da capital com regras proprias de risco",
      "Surrender Standard para abandonar chunk fora de guerra"
    ]
  },
  {
    title: "Economia profunda",
    text:
      "A area para entender como o ouro circula: mercado automatico, spread, P2P, banco, juros, upkeep e penalidades.",
    items: [
      "AMM com estoque-alvo e preco dinamico",
      "Circuit breaker contra abuso de mercado",
      "Upkeep de gold e IP como limite natural de imperio"
    ]
  },
  {
    title: "Operacao e suporte",
    text:
      "Comandos de suporte, bug report, preferencias, ranking e Discord para manter a operacao organizada durante o beta.",
    items: [
      "Tickets por /astrea help open",
      "Bug report com snapshot tecnico",
      "Preferencias pessoais como friendly fire"
    ]
  }
];

export const economyFacts = [
  {
    label: "Astrea Market",
    value: "AMM",
    text: "O servidor e sempre a loja; preco sobe quando compram e cai quando vendem."
  },
  {
    label: "Spread base",
    value: "20%",
    text: "Venda padrao paga 80% do preco de compra atual, antes dos upgrades."
  },
  {
    label: "P2P",
    value: "5%",
    text: "Transferencias queimam 5% de taxa e limitam cada envio a 10.000 gold."
  },
  {
    label: "Upkeep",
    value: "Diario",
    text: "Banco zerado desativa buffs no dia 1 e remove protecao estrutural no dia 7."
  }
];

export const warFacts = [
  {
    label: "Declaracao",
    value: "5.000 IP",
    text: "Pago imediatamente pela faccao atacante ao confirmar guerra."
  },
  {
    label: "Grace",
    value: "60s",
    text: "A guerra nao comeca instantaneamente; defensor pode reagir ou adiar."
  },
  {
    label: "Derrota",
    value: "3h + 7d",
    text: "3 horas de pilhagem e 7 dias de vassalagem com 20% de tributo."
  },
  {
    label: "Nexus",
    value: "500 x nivel",
    text: "HP maximo base escala pelo nivel e pode ser multiplicado por upgrades."
  }
];

export const commandGroups = [
  {
    title: "Home e Teleporte",
    commands: [
      {
        command: "/astrea home",
        description: "Teleporta para o home pessoal",
        access: "Membro de faccao",
        limit: "10s cast, 60s cooldown"
      },
      {
        command: "/astrea home faction",
        description: "Teleporta para o home da faccao",
        access: "Membro de faccao",
        limit: "10s cast, cooldown separado"
      },
      {
        command: "/astrea set home",
        description: "Salva home pessoal na posicao atual",
        access: "Membro de faccao",
        limit: "Precisa estar em territorio proprio"
      },
      {
        command: "/astrea set home faction",
        description: "Salva home da faccao",
        access: "Lider de faccao",
        limit: "Precisa estar em territorio proprio"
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
        description: "Abre carteira, saldo, P2P e historico",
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
        description: "Top 10 faccoes por Fama",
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
    title: "Suporte, Discord e Preferencias",
    commands: [
      {
        command: "/astrea help open",
        description: "Abre ticket de ajuda para moderacao",
        access: "Qualquer jogador",
        limit: "120s cooldown"
      },
      {
        command: "/astrea bug report",
        description: "Envia bundle de bug com snapshot do estado do jogador",
        access: "Qualquer jogador",
        limit: "300s cooldown"
      },
      {
        command: "/astrea link <code>",
        description: "Vincula Discord com codigo recebido por DM",
        access: "Qualquer jogador",
        limit: "5 tentativas/hora"
      },
      {
        command: "/astrea pref list",
        description: "Lista preferencias pessoais disponiveis",
        access: "Qualquer jogador",
        limit: "-"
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
    alt: "Nexus do Astrea em uma area fortificada durante a noite"
  },
  {
    type: "image",
    title: "Factions Bench + receita do Nexus",
    description:
      "Mesa de trabalho do mod, usada para introduzir o fluxo de craft da Bancada de Faccoes e do Nexus.",
    target: "Guia",
    src: "/media/astrea/factions-bench.webp",
    alt: "Jogador usando a mesa de trabalho do mod Astrea Factions"
  },
  {
    type: "image",
    title: "Estandarte de Faccao",
    description:
      "Captura do estandarte em uma base, reforcando que claims e expansao acontecem no mundo, nao so em menus.",
    target: "Guia / Sistemas",
    src: "/media/astrea/faction-standard-balcony.webp",
    alt: "Estandarte azul da faccao pendurado em uma varanda fortificada"
  },
  {
    type: "video",
    title: "Estandarte em movimento",
    description:
      "Loop curto do Faction Standard, conectado as regras de claim, queima e controle de territorio.",
    target: "Sistemas",
    src: "/media/astrea/faction-standard-loop.webm",
    mp4Src: "/media/astrea/faction-standard-loop.mp4",
    poster: "/media/astrea/faction-standard-loop-poster.webp",
    alt: "Estandarte de faccao tremulando em uma plantacao a noite"
  },
  {
    type: "image",
    title: "Panorama do Reino",
    description:
      "Visao ampla do territorio para dar escala ao mundo, aos rios, fortalezas e rotas de expansao.",
    target: "Referencia",
    src: "/media/astrea/realm-panorama.webp",
    alt: "Panorama amplo do reino Astrea com rios, montanhas e construcoes medievais"
  }
];

export const nexusCrystalLoops = [
  {
    level: "L1",
    title: "Nexus L1",
    src: "/media/astrea/nexus-crystal-l1.webm",
    mp4Src: "/media/astrea/nexus-crystal-l1.mp4",
    poster: "/media/astrea/nexus-crystal-l1-poster.webp",
    alt: "Cristal vermelho do Nexus nivel 1 girando",
    text:
      "Fundacao da faccao e Chunk Zero. HP base segue a regra da wiki: 500 vezes o nivel do Nexus."
  },
  {
    level: "L2",
    title: "Nexus L2",
    src: "/media/astrea/nexus-crystal-l2.webm",
    mp4Src: "/media/astrea/nexus-crystal-l2.mp4",
    poster: "/media/astrea/nexus-crystal-l2-poster.webp",
    alt: "Cristal vermelho do Nexus nivel 2 sobre base reforcada",
    text:
      "Primeira grande expansao: L2 aumenta o cap da capital para 25 chunks e exige 5.000 Fama e 5.000 Gold."
  },
  {
    level: "L3",
    title: "Nexus L3",
    src: "/media/astrea/nexus-crystal-l3.webm",
    mp4Src: "/media/astrea/nexus-crystal-l3.mp4",
    poster: "/media/astrea/nexus-crystal-l3-poster.webp",
    alt: "Cristal azul do Nexus nivel 3 com aneis arcanos",
    text:
      "No L3, o Nexus muda de escala, chega a 49 chunks de cap e desbloqueia requisitos maiores de progressao."
  }
];

export const visualGallery = [
  {
    title: "Vale da capital",
    src: "/media/astrea/realm-harbor.webp",
    alt: "Vista diurna da capital medieval do Astrea ao lado de um rio",
    text: "Primeira impressao do reino: agua, montanhas, muralhas e rotas naturais para expansao."
  },
  {
    title: "Santuario do Nexus",
    src: "/media/astrea/nexus-shrine-night.webp",
    alt: "Santuario noturno de madeira e tochas no territorio Astrea",
    text: "Ambiente de base e reuniao para faccoes que querem transformar um claim em fortaleza."
  },
  {
    title: "Panorama de guerra",
    src: "/media/astrea/realm-panorama.webp",
    alt: "Mapa amplo do reino com rios, vilas, montanhas e campos",
    text: "Escala territorial para mostrar que rotas, pontes, rios e montanhas importam no jogo politico."
  },
  {
    title: "Estandarte da casa",
    src: "/media/astrea/faction-standard-balcony.webp",
    alt: "Estandarte azul em uma fortificacao de madeira e pedra",
    text: "Identidade visual da faccao no mundo, ligada a claims, defesa e leitura de territorio."
  }
];

export const siegeAssets = [
  {
    title: "Ariete de campanha",
    src: "/media/astrea/siege-ram-cart.webp",
    alt: "Ariete com carroca sob ceu noturno",
    text:
      "Equipamento de cerco para vender a fantasia de guerra organizada, invasao e pressao sobre bases."
  },
  {
    title: "Ariete manual",
    src: "/media/astrea/siege-ram-manual.webp",
    alt: "Jogador carregando ariete em uma muralha destruida",
    text:
      "A imagem reforca o ponto central da guerra: coordenar ataque, abrir caminho e atingir estruturas vitais."
  }
];

export const betaAccessSteps = [
  {
    title: "Entre no Discord",
    text: "Use o convite oficial do Astrea e leia os canais fixados antes de pedir acesso."
  },
  {
    title: "Siga o passo a passo",
    text: "No Discord voce recebe instrucoes do beta, regras, cargos e proximas janelas de teste."
  },
  {
    title: "Prepare sua casa",
    text: "Monte sua faccao, combine funcoes e chegue pronto para craftar o Nexus quando o acesso abrir."
  }
];

export const discordChecklist = [
  "Ler regras e canais fixados",
  "Receber cargo do beta",
  "Acompanhar janelas de teste",
  "Recrutar ou entrar em uma casa",
  "Reportar bugs e feedback"
];

export const betaCommandments = [
  {
    title: "Leia antes de pedir cargo",
    text:
      "O Discord concentra regras, avisos e canais fixados. Quem entende o fluxo entra mais rapido e evita retrabalho."
  },
  {
    title: "Chegue com funcao definida",
    text:
      "Lider, oficiais, construtores, coletores e linha de frente aceleram o primeiro Nexus e reduzem caos no beta."
  },
  {
    title: "Use a wiki como manual",
    text:
      "Guia, sistemas, comandos e receitas do site apontam para mecanicas reais documentadas no mod."
  },
  {
    title: "Reportar bug tambem e progresso",
    text:
      "O beta existe para validar guerra, economia, territorio e UX. Feedback claro ajuda a temporada abrir melhor."
  }
];

export const officialServerProfile = [
  { label: "Modo", value: "Hytale Factions" },
  { label: "Tema", value: "Medieval fantasia" },
  { label: "Idioma", value: "PT-BR" },
  { label: "Regiao", value: "Brasil / South America" },
  { label: "Entrada", value: "Discord oficial" },
  { label: "Estado", value: "Beta fechado" },
  { label: "Dominio", value: "Em preparacao" },
  { label: "Descoberta Hytale", value: "Preparado para perfil oficial" }
];

export const betaReadiness = [
  {
    title: "Jogador solo",
    text: "Aprenda comandos, mercado, home e suporte antes de procurar uma casa.",
    items: ["Ler guia inicial", "Testar economia", "Entrar no Discord"]
  },
  {
    title: "Lider de casa",
    text: "Defina tag, cargos, rota de recursos, posicao do Nexus e estrategia de claim.",
    items: ["Montar equipe", "Planejar Nexus", "Separar ouro e IP"]
  },
  {
    title: "Linha de frente",
    text: "Entenda guerra, pilhagem, vassalagem e defesa estrutural antes do primeiro cerco.",
    items: ["Estudar guerra", "Revisar territorio", "Praticar comunicacao"]
  }
];

export const seasonPreview = [
  {
    phase: "Temporada 0",
    title: "Fundacao",
    state: "Em breve",
    text:
      "Primeira fase publica para validar ritmo de progresso, economia, guerra e formacao das casas."
  },
  {
    phase: "Objetivo",
    title: "Dominar por Fama",
    state: "Em breve",
    text:
      "A Fama deve ser o registro principal de legado, com rankings de faccao, jogador e economia."
  },
  {
    phase: "Fechamento",
    title: "Cronica da temporada",
    state: "Em breve",
    text:
      "Resultados, historias de guerra, casas vencedoras e dados de equilibrio serao publicados depois."
  }
];

export const hallOfHouses = [
  {
    title: "Top Fama",
    value: "Em breve",
    text: "Casas com maior legado acumulado na temporada."
  },
  {
    title: "Top Guerras",
    value: "Em breve",
    text: "Vitorias, derrotas, pilhagens e vassalagens registradas."
  },
  {
    title: "Top Economia",
    value: "Em breve",
    text: "Saldos, mercado, tributos e sustentacao do reino."
  },
  {
    title: "Top Construtores",
    value: "Em breve",
    text: "Bases, rotas, defesas e presenca visual das casas."
  }
];

export const seasonRules = [
  "A temporada oficial ainda nao abriu; as regras finais serao publicadas no Discord.",
  "Rankings reais entram apenas quando a telemetria e os dados da temporada estiverem estaveis.",
  "Nenhum dado exibido nesta pagina e inventado: blocos marcados como em breve aguardam beta/temporada."
];

export const chronicles = [
  {
    type: "Devlog",
    title: "O papel do Nexus na temporada",
    state: "Em breve",
    text:
      "Um texto curto para explicar como capital, painel, HP e progresso criam o centro politico da casa."
  },
  {
    type: "Guia",
    title: "Como montar uma casa eficiente",
    state: "Em breve",
    text:
      "Roteiro editorial para lideres organizarem cargos, recursos, defesa e comunicacao antes do beta."
  },
  {
    type: "Cronica",
    title: "Primeiras guerras do reino",
    state: "Em breve",
    text:
      "Espaco para relatos de guerra, vassalagem, rivalidade e mudancas politicas da primeira temporada."
  },
  {
    type: "Patch notes",
    title: "Equilibrio de economia e territorio",
    state: "Em breve",
    text:
      "Atualizacoes do mod, ajustes de mercado, custos, claims, buffs e regras de guerra."
  }
];

export const chroniclePrinciples = [
  "Publicar apenas informacao real ou marcada como em breve.",
  "Usar screenshots e videos do servidor sempre que possivel.",
  "Transformar mudancas tecnicas em texto claro para jogador e lider."
];

export const toolSummaries = [
  {
    title: "Planejador de Nexus",
    text: "Calcula HP base, reforco estrutural e cap de chunks por nivel."
  },
  {
    title: "Tributo de vassalagem",
    text: "Mostra 20% de tributo e o saldo restante depois da derrota politica."
  },
  {
    title: "Transferencia P2P",
    text: "Aplica a taxa documentada de 5% para entender quanto chega ao alvo."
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
    items: ["Acesso pelo Discord", "Guia de primeiros passos", "Referencia de comandos"]
  },
  {
    phase: "Beta",
    title: "Primeiras guerras",
    state: "Configuravel",
    items: ["Janela de testes", "Economia monitorada", "Feedback via bug report"]
  },
  {
    phase: "Temporada",
    title: "Competicao aberta",
    state: "Futuro",
    items: ["Rankings por Fama", "Historia das faccoes", "Midia e highlights reais"]
  }
];

export const faqItems = [
  {
    question: "Como crio uma faccao?",
    answer:
      "Crafte a Astrea Factions Bench, crafte o Nexus e coloque-o no mundo. Se voce nao tiver faccao, o Painel de Criacao abre automaticamente."
  },
  {
    question: "Por que nao consigo abrir o Painel da Faccao por comando?",
    answer:
      "O design da wiki define o Nexus como centro fisico do poder. O painel abre interagindo diretamente no bloco Nexus."
  },
  {
    question: "Marcar uma faccao como ENEMY inicia guerra?",
    answer:
      "Nao. ENEMY e uma etiqueta unilateral. Guerra formal e outro fluxo, custa 5.000 IP e acontece pela aba Diplomacia."
  },
  {
    question: "O que acontece se perder uma guerra?",
    answer:
      "A derrota dispara 3 horas de pilhagem, 7 dias de vassalagem, 20% de tributo ao vencedor e troca de Fama."
  },
  {
    question: "Como peco suporte?",
    answer:
      "Use /astrea help open para moderacao ou /astrea bug report para enviar snapshot tecnico do problema."
  }
];
