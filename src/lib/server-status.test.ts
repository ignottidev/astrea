import { describe, expect, it } from "vitest";
import { getServerStatus } from "./server-status";

describe("getServerStatus", () => {
  it("uses safe beta defaults when env vars are absent", () => {
    const status = getServerStatus({});

    expect(status.phase).toBe("beta-fechado");
    expect(status.operationalState).toBe("discord");
    expect(status.discordInvite).toBe("https://discord.gg/27pN9eRUFW");
  });

  it("reads public status fields from explicit environment", () => {
    const status = getServerStatus({
      ASTREA_BETA_PHASE: " janela-de-teste ",
      ASTREA_OPERATIONAL_STATE: " maintenance ",
      ASTREA_NEXT_TEST_WINDOW: " 2026-06-01 20:00 BRT ",
      ASTREA_STATUS_MESSAGE: " Teste técnico aberto para aprovados. ",
      ASTREA_DISCORD_INVITE: "https://discord.gg/astrea"
    });

    expect(status.phase).toBe("janela-de-teste");
    expect(status.operationalState).toBe("maintenance");
    expect(status.nextTestWindow).toBe("2026-06-01 20:00 BRT");
    expect(status.message).toBe("Teste técnico aberto para aprovados.");
    expect(status.discordInvite).toBe("https://discord.gg/astrea");
  });

  it("falls back from malformed public status values", () => {
    const status = getServerStatus({
      ASTREA_BETA_PHASE: "   ",
      ASTREA_NEXT_TEST_WINDOW: "   ",
      ASTREA_STATUS_MESSAGE: "   ",
      ASTREA_DISCORD_INVITE: "javascript:alert(1)"
    });

    expect(status.phase).toBe("beta-fechado");
    expect(status.nextTestWindow).toBeNull();
    expect(status.message).toBe("Acesso ao beta centralizado no Discord oficial do Astrea.");
    expect(status.discordInvite).toBe("https://discord.gg/27pN9eRUFW");
  });
});
