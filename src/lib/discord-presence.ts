export type DiscordPresence = {
  members: number;
  online: number;
};

// Código do convite oficial. Sobrescrevível derivando de ASTREA_DISCORD_INVITE.
const DEFAULT_INVITE_CODE = "27pN9eRUFW";

function resolveInviteCode() {
  const fromEnv = process.env.ASTREA_DISCORD_INVITE?.trim();

  if (fromEnv) {
    try {
      const code = new URL(fromEnv).pathname.replace(/^\/+/, "");
      if (code) {
        return code;
      }
    } catch {
      // Cai no default abaixo.
    }
  }

  return DEFAULT_INVITE_CODE;
}

// Lê contagem de membros e online via API pública de convites do Discord
// (with_counts). Não exige Widget habilitado. Em qualquer falha retorna null,
// mantendo a UI intacta (nenhum dado falso ou zerado é exibido).
export async function getDiscordPresence(): Promise<DiscordPresence | null> {
  const code = resolveInviteCode();

  if (!/^[A-Za-z0-9-]{2,32}$/.test(code)) {
    return null;
  }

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
