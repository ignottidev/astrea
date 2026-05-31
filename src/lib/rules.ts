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
      "Trate todos com educação; ataques pessoais, assédio, discurso de ódio, discriminação, doxxing, intrigas e tumultos são proibidos.",
      "Palavrões casuais são tolerados, mas não podem ser usados para ofender diretamente outro membro."
    ]
  },
  {
    title: "Segurança e conteúdo",
    summary: "Conteúdo ilegal, malicioso ou adulto não pertence ao Discord do Astrea.",
    items: [
      "Zero tolerância para conteúdo adulto (NSFW), violência extrema ou gore em qualquer área do servidor.",
      "Links maliciosos, pirataria, ferramentas de hacking ou material que viole leis e os Termos de Serviço do Discord são proibidos."
    ]
  },
  {
    title: "Comunicação: chat e voz",
    summary: "Canais precisam continuar legíveis e seguros para organização do beta.",
    items: [
      "Respeite o tema de cada canal; não faça spam, flood ou abuso de menções à equipe ou cargos.",
      "Divulgação de outros servidores ou projetos comerciais exige autorização prévia da administração.",
      "Em voz, regule o microfone e nunca grave outros membros sem consentimento explícito de todos na sala."
    ]
  },
  {
    title: "Moderação e suporte",
    summary: "A moderação interpreta as regras e centraliza contestações por atendimento privado.",
    items: [
      "A equipe de moderação tem a palavra final sobre a interpretação das diretrizes.",
      "Presenciou infração? Reporte à equipe imediatamente.",
      "Contestações de punição devem ser feitas em Tickets privados e com postura educada."
    ]
  }
];

export const serverRuleGroups: RuleGroup[] = [
  {
    title: "Beta e reporte de bugs",
    summary: "A fase beta depende de reporte rápido e rejeita exploração de falhas.",
    items: [
      "Falhas técnicas são esperadas no beta; jogadores devem reportar bugs imediatamente.",
      "Use sempre /astrea bug report dentro do jogo para notificar a equipe.",
      "Bug Abuse, duplicação de itens, glitches, farms não intencionais ou ocultação de bug crítico podem levar a banimento permanente."
    ]
  },
  {
    title: "Integridade e gameplay honesta",
    summary: "Vantagem injusta fora das regras competitivas não é permitida.",
    items: [
      "Clientes alternativos, hacks, macros de combate e qualquer software de vantagem injusta são proibidos.",
      "Anti-jogo, como spawn kill infinito ou destruição gratuita do mapa, será punido.",
      "Política e traições fazem parte do jogo, mas alt accounts para espionar ou roubar territórios são proibidas."
    ]
  },
  {
    title: "Territórios, construções e raids",
    summary: "Raids legítimas fazem parte do servidor; abuso de território e lag não.",
    items: [
      "O gerenciamento de territórios é responsabilidade dos líderes da facção; a administração não devolve itens perdidos em raids legítimas.",
      "É proibido cercar bases inimigas para travar jogadores sem intenção real de invasão.",
      "Estruturas ou ações criadas para prejudicar a performance do servidor podem resultar em banimento."
    ]
  },
  {
    title: "Conduta no jogo e chat",
    summary: "O chat in-game segue o mesmo padrão de respeito da comunidade.",
    items: [
      "Discriminação, discurso de ódio, assédio e toxicidade excessiva não são tolerados.",
      "Mantenha o chat organizado: sem spam, flood ou links externos não autorizados.",
      "Nomes de usuários ou facções não podem ser ofensivos nem imitar membros da equipe administrativa.",
      "Em voz, evite ruído excessivo e não grave outros membros sem consentimento explícito."
    ]
  },
  {
    title: "Sistema de punições",
    summary: "Punições escalam conforme gravidade, com ban direto para abusos graves.",
    items: [
      "Infrações leves podem gerar Warns e Mutes; condutas moderadas podem gerar banimentos temporários.",
      "Cheats, Bug Abuse, ataques à performance do servidor e toxicidade grave podem gerar banimento permanente."
    ]
  }
];
