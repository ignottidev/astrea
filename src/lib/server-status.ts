export type ServerStatus = {
  name: "Astrea";
  phase: string;
  operationalState: "discord" | "online" | "maintenance";
  nextTestWindow: string | null;
  message: string;
  discordInvite: string | null;
  updatedAt: string;
  // Preenchidos pela rota/SSR a partir da API de convite do Discord; null
  // quando indisponível. getServerStatus não define estes campos.
  memberCount?: number | null;
  onlineCount?: number | null;
};

const DEFAULT_DISCORD_INVITE = "https://discord.gg/27pN9eRUFW";
const DEFAULT_STATUS_MESSAGE = "Acesso ao beta centralizado no Discord oficial do Astrea.";
const ALLOWED_DISCORD_HOSTS = new Set([
  "discord.gg",
  "www.discord.gg",
  "discord.com",
  "www.discord.com"
]);

type StatusEnv = Partial<
  Record<
    | "ASTREA_BETA_PHASE"
    | "ASTREA_OPERATIONAL_STATE"
    | "ASTREA_NEXT_TEST_WINDOW"
    | "ASTREA_STATUS_MESSAGE"
    | "ASTREA_DISCORD_INVITE",
    string
  >
>;

function cleanPublicText(value: string | undefined) {
  const cleanValue = value?.trim();
  return cleanValue ? cleanValue : null;
}

function cleanDiscordInvite(value: string | undefined) {
  const cleanValue = cleanPublicText(value);

  if (!cleanValue) {
    return DEFAULT_DISCORD_INVITE;
  }

  try {
    const url = new URL(cleanValue);

    if (url.protocol !== "https:" || !ALLOWED_DISCORD_HOSTS.has(url.hostname)) {
      return DEFAULT_DISCORD_INVITE;
    }

    return url.href;
  } catch {
    return DEFAULT_DISCORD_INVITE;
  }
}

export function getServerStatus(env?: StatusEnv): ServerStatus {
  const source: StatusEnv =
    env ?? {
      ASTREA_BETA_PHASE: process.env.ASTREA_BETA_PHASE,
      ASTREA_OPERATIONAL_STATE: process.env.ASTREA_OPERATIONAL_STATE,
      ASTREA_NEXT_TEST_WINDOW: process.env.ASTREA_NEXT_TEST_WINDOW,
      ASTREA_STATUS_MESSAGE: process.env.ASTREA_STATUS_MESSAGE,
      ASTREA_DISCORD_INVITE: process.env.ASTREA_DISCORD_INVITE
    };
  const operationalState = cleanPublicText(source.ASTREA_OPERATIONAL_STATE);

  return {
    name: "Astrea",
    phase: cleanPublicText(source.ASTREA_BETA_PHASE) || "beta-fechado",
    operationalState:
      operationalState === "online" || operationalState === "maintenance"
        ? operationalState
        : "discord",
    nextTestWindow: cleanPublicText(source.ASTREA_NEXT_TEST_WINDOW),
    message: cleanPublicText(source.ASTREA_STATUS_MESSAGE) || DEFAULT_STATUS_MESSAGE,
    discordInvite: cleanDiscordInvite(source.ASTREA_DISCORD_INVITE),
    updatedAt: new Date().toISOString()
  };
}
