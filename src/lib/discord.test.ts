import { describe, expect, it } from "vitest";
import {
  DEFAULT_DISCORD_INVITE,
  resolveDiscordInviteCode,
  resolvePublicDiscordInvite
} from "./discord";

describe("resolvePublicDiscordInvite", () => {
  it("uses the safe default when the env invite is absent or malformed", () => {
    expect(resolvePublicDiscordInvite()).toBe(DEFAULT_DISCORD_INVITE);
    expect(resolvePublicDiscordInvite("javascript:alert(1)")).toBe(DEFAULT_DISCORD_INVITE);
    expect(resolvePublicDiscordInvite("https://example.com/invite/astrea")).toBe(DEFAULT_DISCORD_INVITE);
  });

  it("accepts only https Discord invite hosts", () => {
    expect(resolvePublicDiscordInvite(" https://discord.gg/astrea ")).toBe("https://discord.gg/astrea");
    expect(resolvePublicDiscordInvite("https://discord.com/invite/astrea")).toBe(
      "https://discord.com/invite/astrea"
    );
  });
});

describe("resolveDiscordInviteCode", () => {
  it("extracts invite codes from discord.gg and discord.com invite URLs", () => {
    expect(resolveDiscordInviteCode("https://discord.gg/astrea")).toBe("astrea");
    expect(resolveDiscordInviteCode("https://discord.com/invite/astrea")).toBe("astrea");
  });

  it("falls back when the resolved code is not safe for the Discord API path", () => {
    expect(resolveDiscordInviteCode("https://discord.gg/astrea/extra")).toBe("astrea");
    expect(resolveDiscordInviteCode("https://discord.gg/a")).toBe("27pN9eRUFW");
    expect(resolveDiscordInviteCode("https://discord.gg/")).toBe("27pN9eRUFW");
  });
});
