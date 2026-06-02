import { resolveDiscordInviteCode } from "./discord";

export type DiscordPresence = {
  members: number;
  online: number;
};

// Le contagem de membros e online via API publica de convites do Discord
// (with_counts). Nao exige Widget habilitado. Em qualquer falha retorna null,
// mantendo a UI intacta (nenhum dado falso ou zerado sera exibido).
export async function getDiscordPresence(): Promise<DiscordPresence | null> {
  const code = resolveDiscordInviteCode();

  try {
    const response = await fetch(
      `https://discord.com/api/v10/invites/${code}?with_counts=true`,
      {
        // Cache no servidor por 5 minutos: evita bater na API a cada request.
        next: { revalidate: 300 }
      }
    );

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as {
      approximate_member_count?: unknown;
      approximate_presence_count?: unknown;
    };

    const members = Number(payload.approximate_member_count);
    const online = Number(payload.approximate_presence_count);

    if (!Number.isFinite(members) || members <= 0) {
      return null;
    }

    return {
      members: Math.floor(members),
      online: Number.isFinite(online) && online > 0 ? Math.floor(online) : 0
    };
  } catch {
    return null;
  }
}
