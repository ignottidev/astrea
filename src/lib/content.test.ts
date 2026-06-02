import { describe, expect, it } from "vitest";
import {
  advancedSections,
  betaPacts,
  commandGroups,
  conquestPath,
  discordChecklist,
  factionSystems,
  firstTenMinutes,
  heroSignals,
  hallOfHouses,
  hytaleMedia,
  mediaSlots,
  nexusLevels,
  nexusCrystalLoops,
  pageHeroBackdrops,
  recipeHighlights,
  seasonPreview,
  siegeAssets,
  toolSummaries,
  systemShowcase,
  serverPillars,
  techCategories,
  navItems,
  secondaryNavItems,
  visualGallery
} from "./content";

describe("wiki-backed content model", () => {
  it("exposes a real Astrea onboarding path from bench to Nexus panel", () => {
    expect(firstTenMinutes.map((step) => step.title)).toEqual([
      "Leia os painéis do lobby",
      "Resgate o kit inicial",
      "Crafte a Astrea Factions Bench",
      "Crafte o Nexus",
      "Plante o Nexus",
      "Confirme a Chunk Zero",
      "Abra o Painel da Facção"
    ]);
  });

  it("keeps the core systems aligned with the wiki topics", () => {
    expect(factionSystems.map((system) => system.title)).toEqual([
      "Facções",
      "Nexus e Território",
      "Guerra",
      "Diplomacia",
      "Economia",
      "Árvore Tecnológica",
      "Kits",
      "Home e Teleporte"
    ]);
  });

  it("uses the documented Nexus levels and chunk caps", () => {
    expect(nexusLevels.map((level) => [level.level, level.chunks])).toEqual([
      ["L1", "9"],
      ["L2", "25"],
      ["L3", "49"],
      ["L4", "81"],
      ["L5", "121"]
    ]);
  });

  it("highlights documented player recipes and command groups", () => {
    expect(recipeHighlights).toHaveLength(6);
    expect(commandGroups.map((group) => group.title)).toEqual([
      "Home e Teleporte",
      "Economia",
      "Ranking",
      "Suporte e Bug Reports",
      "Discord",
      "Preferências",
      "Kits"
    ]);
  });

  it("reserves real media slots without inventing screenshots", () => {
    expect(mediaSlots).toHaveLength(5);
    expect(mediaSlots.some((slot) => slot.type === "video")).toBe(true);
    expect(mediaSlots.every((slot) => Boolean(slot.src))).toBe(true);
    expect(mediaSlots.at(-1)?.src).toBe(hytaleMedia.riverFortress.src);
    expect(heroSignals[1].value).toBe("Painel da Facção");
  });

  it("maps the delivered image and video assets into public content", () => {
    expect(nexusCrystalLoops.map((loop) => loop.level)).toEqual(["L1", "L2", "L3"]);
    expect(nexusCrystalLoops.every((loop) => loop.src.endsWith(".webm"))).toBe(true);
    expect(visualGallery).toHaveLength(7);
    expect(visualGallery.map((asset) => asset.src)).toEqual(
      expect.arrayContaining([
        hytaleMedia.riverFortress.src,
        hytaleMedia.pvpBattle.src,
        hytaleMedia.stoneCircleCrystals.src,
        hytaleMedia.otiumMarket.src,
        hytaleMedia.outlanderCamp.src
      ])
    );
    expect(siegeAssets.map((asset) => asset.title)).toEqual([
      "Duelo armado",
      "Aríete de campanha",
      "Aríete manual"
    ]);
    expect(Object.values(pageHeroBackdrops).every((asset) => asset.src.startsWith("/media/hytale/"))).toBe(true);
  });

  it("separates public server overview from advanced reference", () => {
    expect(navItems.map((item) => item.href)).toEqual([
      "/",
      "/beta",
      "/regras",
      "/temporada",
      "/sistemas",
      "/ferramentas",
      "/cronicas"
    ]);
    expect(secondaryNavItems.map((item) => item.href)).toEqual([
      "/guia",
      "/referencia",
      "/avancado",
      "/sobre"
    ]);
    expect(serverPillars.map((pillar) => pillar.title)).toEqual([
      "Facção como organização",
      "Nexus como castelo",
      "Economia como sustentação",
      "Guerra com consequência"
    ]);
    expect(advancedSections.map((section) => section.title)).toContain("Receitas avançadas");
  });

  it("keeps beta conversion centered on Discord and faction readiness", () => {
    expect(conquestPath.map((step) => step.title)).toEqual([
      "Participe do beta",
      "Monte sua facção",
      "Erga o Nexus",
      "Dispute a temporada"
    ]);
    expect(systemShowcase.map((item) => item.title)).toEqual([
      "Facção",
      "Nexus",
      "Guerra",
      "Economia"
    ]);
    expect(betaPacts.join(" ")).toContain("Discord");
    expect(discordChecklist).toContain("Receber cargo do beta");
  });

  it("adds campaign pages without fabricating unreleased season data", () => {
    expect(seasonPreview.every((item) => item.state === "Em breve")).toBe(true);
    expect(hallOfHouses.every((item) => item.value === "Em breve")).toBe(true);
    expect(toolSummaries.map((tool) => tool.title)).toEqual([
      "Planejador de Nexus",
      "Upgrade do Nexus",
      "Upkeep diário",
      "Claim e captura",
      "Tributo de vassalagem",
      "Transferência P2P",
      "Cerco ao Nexus",
      "Guerra formal"
    ]);
  });

  it("keeps public copy focused on medieval fantasy while preserving official wiki terms", () => {
    const publicCopy = JSON.stringify({
      advancedSections,
      betaPacts,
      commandGroups,
      conquestPath,
      discordChecklist,
      factionSystems,
      firstTenMinutes,
      heroSignals,
      mediaSlots,
      nexusLevels,
      nexusCrystalLoops,
      recipeHighlights,
      serverPillars,
      siegeAssets,
      systemShowcase,
      visualGallery
    }).toLowerCase();

    expect(publicCopy).not.toMatch(/\bcasas?\b/);
    expect(publicCopy).not.toContain("a wiki deixa claro");
    expect(publicCopy).not.toContain("comunicacao do site");
    expect(publicCopy).not.toContain("estrelas");
    expect(publicCopy).not.toContain("orbital");
    expect(publicCopy).not.toContain("constel");
    expect(publicCopy).not.toContain("whitelist");
    expect(techCategories).toContain("Postos & Portais Astrais");
  });

  it("keeps command reference complete with player-facing wiki commands", () => {
    const commands = commandGroups.flatMap((group) =>
      group.commands.map((command) => command.command)
    );

    expect(commands).toContain("/astrea spawn-out");
    expect(commands).toContain("/astrea help status <id>");
    expect(commands).toContain("/astrea help chat enter <id>");
    expect(commands).toContain("/astrea help chat leave");
    expect(commands).toContain("/astrea pref get <chave>");
    expect(commands).toContain("/astrea pref set <chave> <valor>");
    expect(commands).toContain("/kit inicial");
    expect(commands).toContain("/kit apoiador");
  });
});
