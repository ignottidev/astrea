export type DiscordPresence = {
  online: number;
};

// ID do servidor (guild) oficial do Astrea. Sobrescrevível por env var.
const DEFAULT_GUILD_ID = "1499825547566518403";

// Busca a contagem de membros online via widget público do Discord.
// Requer o Widget habilitado no servidor (Configurações do servidor > Widget).
// Em qualquer falha retorna null, mantendo a UI intacta (nenhum dado falso ou
// zerado é exibido).
export async function getDiscordPresence(): Promise<DiscordPresence | null> {
  const guildId = process.env.ASTREA_DISCORD_GUILD_ID?.trim() || DEFAULT_GUILD_ID;

  if (!/^\d{5,25}$/.test(guildId)) {
    return null;
  }

  try {
    const response = await fetch(
      `https://discord.com/api/v10/guilds/${guildId}/widget.json`,
      {
        // Cache no servidor por 2 minutos para não bater na API a cada request.
        next: { revalidate: 120 }
      }
    );

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as { presence_count?: unknown };
    const online = Number(payload.presence_count);

    if (!Number.isFinite(online) || online <= 0) {
      return null;
    }

    return { online: Math.floor(online) };
  } catch {
    return null;
  }
}
