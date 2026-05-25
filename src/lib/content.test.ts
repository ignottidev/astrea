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
  mediaSlots,
  nexusLevels,
  nexusCrystalLoops,
  recipeHighlights,
  seasonPreview,
  siegeAssets,
  toolSummaries,
  systemShowcase,
  serverPillars,
  navItems,
  visualGallery
} from "./content";

describe("wiki-backed content model", () => {
  it("exposes a real Astrea onboarding path from bench to Nexus panel", () => {
    expect(firstTenMinutes.map((step) => step.title)).toEqual([
      "Leia os paineis do lobby",
      "Crafte a Astrea Factions Bench",
      "Crafte o Nexus",
      "Plante o Nexus",
      "Confirme a Chunk Zero",
      "Abra o Painel da Faccao"
    ]);
  });

  it("keeps the core systems aligned with the wiki topics", () => {
    expect(factionSystems.map((system) => system.title)).toEqual([
      "Faccoes",
      "Nexus e Territorio",
      "Guerra",
      "Diplomacia",
      "Economia",
      "Arvore Tecnologica",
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
      "Suporte, Discord e Preferencias"
    ]);
  });

  it("reserves real media slots without inventing screenshots", () => {
    expect(mediaSlots).toHaveLength(5);
    expect(mediaSlots.some((slot) => slot.type === "video")).toBe(true);
    expect(mediaSlots.every((slot) => Boolean(slot.src))).toBe(true);
    expect(heroSignals[1].value).toBe("Painel da Faccao");
  });

  it("maps the delivered image and video assets into public content", () => {
    expect(nexusCrystalLoops.map((loop) => loop.level)).toEqual(["L1", "L2", "L3"]);
    expect(nexusCrystalLoops.every((loop) => loop.src.endsWith(".webm"))).toBe(true);
    expect(visualGallery).toHaveLength(4);
    expect(siegeAssets.map((asset) => asset.title)).toEqual([
      "Ariete de campanha",
      "Ariete manual"
    ]);
  });

  it("separates public server overview from advanced reference", () => {
    expect(navItems.map((item) => item.href)).toEqual([
      "/",
      "/beta",
      "/temporada",
      "/sistemas",
      "/ferramentas",
      "/cronicas",
      "/#discord"
    ]);
    expect(serverPillars.map((pillar) => pillar.title)).toEqual([
      "Faccao como reino",
      "Nexus como castelo",
      "Economia como sustentacao",
      "Guerra com consequencia"
    ]);
    expect(advancedSections.map((section) => section.title)).toContain("Receitas avancadas");
  });

  it("keeps beta conversion centered on Discord and faction readiness", () => {
    expect(conquestPath.map((step) => step.title)).toEqual([
      "Entre no Discord",
      "Monte sua casa",
      "Erga o Nexus",
      "Dispute a temporada"
    ]);
    expect(systemShowcase.map((item) => item.title)).toEqual([
      "Casa",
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
      "Tributo de vassalagem",
      "Transferencia P2P",
      "Guerra formal"
    ]);
  });

  it("keeps public copy focused on medieval fantasy instead of space language", () => {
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

    expect(publicCopy).not.toContain("astral");
    expect(publicCopy).not.toContain("estrelas");
    expect(publicCopy).not.toContain("orbital");
    expect(publicCopy).not.toContain("constel");
    expect(publicCopy).not.toContain("portal");
    expect(publicCopy).not.toContain("whitelist");
  });
});
