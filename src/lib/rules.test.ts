import { describe, expect, it } from "vitest";
import { discordRuleGroups, serverRuleGroups } from "./rules";

describe("official Astrea rules content", () => {
  it("summarizes the Discord regulation from the official PDF", () => {
    expect(discordRuleGroups.map((group) => group.title)).toEqual([
      "Respeito e boa conduta",
      "Segurança e conteúdo",
      "Comunicação: chat e voz",
      "Moderação e suporte"
    ]);

    const allRules = discordRuleGroups.flatMap((group) => group.items).join(" ");
    expect(allRules).toContain("doxxing");
    expect(allRules).toContain("NSFW");
    expect(allRules).toContain("spam");
    expect(allRules).toContain("Tickets");
  });

  it("summarizes the in-game beta regulation from the official PDF", () => {
    expect(serverRuleGroups.map((group) => group.title)).toEqual([
      "Beta e reporte de bugs",
      "Integridade e gameplay honesta",
      "Territórios, construções e raids",
      "Conduta no jogo e chat",
      "Sistema de punições"
    ]);

    const allRules = serverRuleGroups.flatMap((group) => group.items).join(" ");
    expect(allRules).toContain("/astrea bug report");
    expect(allRules).toContain("Bug Abuse");
    expect(allRules).toContain("alt accounts");
    expect(allRules).toContain("performance do servidor");
    expect(allRules).toContain("banimento permanente");
  });
});
