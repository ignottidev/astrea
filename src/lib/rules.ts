export type RuleGroup = {
  title: string;
  summary: string;
  items: string[];
};

export const discordRuleGroups: RuleGroup[] = [
  {
    title: "Respeito e boa conduta",
    summary: "A comunidade deve manter disputa competitiva sem ataque pessoal.",
    items: [
      "Trate todos com educacao; ataques pessoais, assedio, discurso de odio, discriminacao, doxxing, intrigas e tumultos sao proibidos.",
      "Palavroes casuais sao tolerados, mas nao podem ser usados para ofender diretamente outro membro."
    ]
  },
  {
    title: "Seguranca e conteudo",
    summary: "Conteudo ilegal, malicioso ou adulto nao pertence ao Discord do Astrea.",
    items: [
      "Zero tolerancia para conteudo adulto (NSFW), violencia extrema ou gore em qualquer area do servidor.",
      "Links maliciosos, pirataria, ferramentas de hacking ou material que viole leis e os Termos de Servico do Discord sao proibidos."
    ]
  },
  {
    title: "Comunicacao: chat e voz",
    summary: "Canais precisam continuar legiveis e seguros para organizacao do beta.",
    items: [
      "Respeite o tema de cada canal; nao faca spam, flood ou abuso de mencoes a equipe ou cargos.",
      "Divulgacao de outros servidores ou projetos comerciais exige autorizacao previa da administracao.",
      "Em voz, regule o microfone e nunca grave outros membros sem consentimento explicito de todos na sala."
    ]
  },
  {
    title: "Moderacao e suporte",
    summary: "A moderacao interpreta as regras e centraliza contestacoes por atendimento privado.",
    items: [
      "A equipe de moderacao tem a palavra final sobre a interpretacao das diretrizes.",
      "Presenciou infracao? Reporte a equipe imediatamente.",
      "Contestacoes de punicao devem ser feitas em Tickets privados e com postura educada."
    ]
  }
];

export const serverRuleGroups: RuleGroup[] = [
  {
    title: "Beta e reporte de bugs",
    summary: "A fase beta depende de reporte rapido e rejeita exploracao de falhas.",
    items: [
      "Falhas tecnicas sao esperadas no beta; jogadores devem reportar bugs imediatamente.",
      "Use sempre /astrea bug report dentro do jogo para notificar a equipe.",
      "Bug Abuse, duplicacao de itens, glitches, farms nao intencionais ou ocultacao de bug critico podem levar a banimento permanente."
    ]
  },
  {
    title: "Integridade e gameplay honesta",
    summary: "Vantagem injusta fora das regras competitivas nao e permitida.",
    items: [
      "Clientes alternativos, hacks, macros de combate e qualquer software de vantagem injusta sao proibidos.",
      "Anti-jogo, como spawn kill infinito ou destruicao gratuita do mapa, sera punido.",
      "Politica e traicoes fazem parte do jogo, mas alt accounts para espionar ou roubar territorios sao proibidas."
    ]
  },
  {
    title: "Territorios, construcoes e raids",
    summary: "Raids legitimas fazem parte do servidor; abuso de territorio e lag nao.",
    items: [
      "O gerenciamento de territorios e responsabilidade dos lideres da faccao; a administracao nao devolve itens perdidos em raids legitimas.",
      "E proibido cercar bases inimigas para travar jogadores sem intencao real de invasao.",
      "Estruturas ou acoes criadas para prejudicar a performance do servidor podem resultar em banimento."
    ]
  },
  {
    title: "Conduta no jogo e chat",
    summary: "O chat in-game segue o mesmo padrao de respeito da comunidade.",
    items: [
      "Discriminacao, discurso de odio, assedio e toxicidade excessiva nao sao tolerados.",
      "Mantenha o chat organizado: sem spam, flood ou links externos nao autorizados.",
      "Nomes de usuarios ou faccoes nao podem ser ofensivos nem imitar membros da equipe administrativa.",
      "Em voz, evite ruido excessivo e nao grave outros membros sem consentimento explicito."
    ]
  },
  {
    title: "Sistema de punicoes",
    summary: "Punicoes escalam conforme gravidade, com ban direto para abusos graves.",
    items: [
      "Infracoes leves podem gerar Warns e Mutes; condutas moderadas podem gerar banimentos temporarios.",
      "Cheats, Bug Abuse, ataques a performance do servidor e toxicidade grave podem gerar banimento permanente."
    ]
  }
];
