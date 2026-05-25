import { describe, expect, it } from "vitest";
import { getServerStatus } from "./server-status";

describe("getServerStatus", () => {
  it("uses safe beta defaults when env vars are absent", () => {
    const status = getServerStatus({});

    expect(status.phase).toBe("beta-fechado");
    expect(status.operationalState).toBe("discord");
    expect(status.discordInvite).toBe("https://discord.gg/jxtsFxTC95");
  });

  it("reads public status fields from explicit environment", () => {
    const status = getServerStatus({
      ASTREA_BETA_PHASE: "janela-de-teste",
      ASTREA_NEXT_TEST_WINDOW: "2026-06-01 20:00 BRT",
      ASTREA_STATUS_MESSAGE: "Teste tecnico aberto para aprovados.",
      ASTREA_DISCORD_INVITE: "https://discord.gg/astrea"
    });

    expect(status.nextTestWindow).toBe("2026-06-01 20:00 BRT");
    expect(status.discordInvite).toBe("https://discord.gg/astrea");
  });
});
