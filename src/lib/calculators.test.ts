import { describe, expect, it } from "vitest";
import {
  calculateClaimExpansion,
  calculateGoldUpkeep,
  calculateNexusStats,
  calculateP2PTransfer,
  calculateSiege,
  calculateVassalTribute,
  nexusUpgradeRequirements
} from "./calculators";

describe("Astrea wiki calculators", () => {
  it("calculates Nexus HP and chunk caps from the documented level table", () => {
    expect(calculateNexusStats(4, 1.4)).toEqual({
      level: 4,
      title: "Bastião",
      baseHp: 2000,
      finalHp: 2800,
      chunks: 81,
      reinforcementMultiplier: 1.4
    });
  });

  it("uses the wiki claim timer and IP cost formula", () => {
    expect(calculateClaimExpansion({ totalClaims: 25, distanceBlocks: 60 })).toEqual({
      captureSeconds: 80,
      ipCost: 350
    });
  });

  it("uses the wiki daily gold upkeep formula", () => {
    expect(calculateGoldUpkeep({ claims: 10, nexusLevel: 3 })).toBe(225);
    expect(calculateGoldUpkeep({ claims: 20, nexusLevel: 3 })).toBe(300);
  });

  it("calculates P2P fee and vassal tribute from the documented percentages", () => {
    expect(calculateP2PTransfer(10000)).toEqual({
      amount: 10000,
      fee: 500,
      received: 10000,
      totalDebited: 10500,
      maxPerTransfer: 10000,
      transfersNeeded: 1
    });
    expect(calculateVassalTribute(10000)).toEqual({
      amount: 10000,
      tribute: 2000,
      remaining: 8000
    });
  });

  it("estimates siege duration from Nexus HP, hit damage, and attacker count", () => {
    expect(calculateSiege({ level: 4, reinforcementMultiplier: 1.4, attackers: 1 })).toEqual({
      finalHp: 2800,
      hitDamage: 10,
      hitsNeeded: 280,
      attackerCount: 1,
      seconds: 560
    });
  });

  it("keeps full Nexus upgrade requirements available for public reference", () => {
    expect(nexusUpgradeRequirements.map((entry) => [entry.targetLevel, entry.gold, entry.fame, entry.minChunks])).toEqual([
      [2, 5000, 5000, 0],
      [3, 25000, 30000, 20],
      [4, 100000, 120000, 40],
      [5, 500000, 300000, 70]
    ]);
    expect(nexusUpgradeRequirements[3].materials).toEqual([
      "60x Cobalt Bar",
      "40x Thorium Bar",
      "25x Mithril Bar"
    ]);
  });
});
