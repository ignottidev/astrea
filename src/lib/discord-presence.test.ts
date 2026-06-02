import { afterEach, describe, expect, it, vi } from "vitest";
import { getDiscordPresence } from "./discord-presence";

const originalInvite = process.env.ASTREA_DISCORD_INVITE;

describe("getDiscordPresence", () => {
  afterEach(() => {
    process.env.ASTREA_DISCORD_INVITE = originalInvite;
    vi.restoreAllMocks();
  });

  it("extracts invite codes from discord.com invite URLs", async () => {
    process.env.ASTREA_DISCORD_INVITE = "https://discord.com/invite/astrea";
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        approximate_member_count: 42,
        approximate_presence_count: 7
      })
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getDiscordPresence()).resolves.toEqual({
      members: 42,
      online: 7
    });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://discord.com/api/v10/invites/astrea?with_counts=true",
      {
        next: { revalidate: 300 }
      }
    );
  });
});
