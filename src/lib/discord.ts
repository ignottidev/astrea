export const DEFAULT_DISCORD_INVITE = "https://discord.gg/27pN9eRUFW";
export const DEFAULT_DISCORD_INVITE_CODE = "27pN9eRUFW";

const ALLOWED_DISCORD_HOSTS = new Set([
  "discord.gg",
  "www.discord.gg",
  "discord.com",
  "www.discord.com"
]);

const SAFE_INVITE_CODE = /^[A-Za-z0-9-]{2,32}$/;

export function resolvePublicDiscordInvite(value = process.env.ASTREA_DISCORD_INVITE) {
  const cleanValue = value?.trim();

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

export function resolveDiscordInviteCode(invite = resolvePublicDiscordInvite()) {
  try {
    const url = new URL(invite);
    const segments = url.pathname.split("/").filter(Boolean);
    const code = segments[0] === "invite" ? segments[1] : segments[0];

    return code && SAFE_INVITE_CODE.test(code) ? code : DEFAULT_DISCORD_INVITE_CODE;
  } catch {
    return DEFAULT_DISCORD_INVITE_CODE;
  }
}
