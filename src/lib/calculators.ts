export type NexusLevel = {
  level: 1 | 2 | 3 | 4 | 5;
  title: string;
  chunks: number;
};

export type NexusUpgradeRequirement = {
  targetLevel: 2 | 3 | 4 | 5;
  title: string;
  gold: number;
  fame: number;
  minChunks: number;
  warWins: number;
  materials: string[];
};

export const nexusLevels: NexusLevel[] = [
  { level: 1, title: "Fundação", chunks: 9 },
  { level: 2, title: "Vilarejo", chunks: 25 },
  { level: 3, title: "Cidade", chunks: 49 },
  { level: 4, title: "Bastião", chunks: 81 },
  { level: 5, title: "Império", chunks: 121 }
];

export const nexusUpgradeRequirements: NexusUpgradeRequirement[] = [
  {
    targetLevel: 2,
    title: "Vilarejo",
    gold: 5000,
    fame: 5000,
    minChunks: 0,
    warWins: 0,
    materials: ["30x Copper Bar", "20x Iron Bar", "20x Linen Fabric"]
  },
  {
    targetLevel: 3,
    title: "Cidade",
    gold: 25000,
    fame: 30000,
    minChunks: 20,
    warWins: 0,
    materials: ["40x Iron Bar", "25x Gold Bar", "15x Silver Bar"]
  },
  {
    targetLevel: 4,
    title: "Bastião",
    gold: 100000,
    fame: 120000,
    minChunks: 40,
    warWins: 1,
    materials: ["50x Gold Bar", "30x Cobalt Bar", "20x Thorium Bar"]
  },
  {
    targetLevel: 5,
    title: "Império",
    gold: 500000,
    fame: 300000,
    minChunks: 70,
    warWins: 0,
    materials: ["60x Cobalt Bar", "40x Thorium Bar", "25x Mithril Bar"]
  }
];

export const reinforcementTiers = [
  { label: "Sem reforço", multiplier: 1 },
  { label: "T1 x1,2", multiplier: 1.2 },
  { label: "T2 x1,4", multiplier: 1.4 },
  { label: "T3 x1,6", multiplier: 1.6 }
];

export function cleanNumber(value: number) {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

export function clampNexusLevel(value: number): NexusLevel["level"] {
  const level = Math.round(cleanNumber(value));
  if (level <= 1) return 1;
  if (level >= 5) return 5;
  return level as NexusLevel["level"];
}

export function calculateNexusStats(levelValue: number, reinforcementMultiplier = 1) {
  const level = clampNexusLevel(levelValue);
  const selectedLevel = nexusLevels[level - 1];
  const multiplier = cleanNumber(reinforcementMultiplier) || 1;
  const baseHp = level * 500;

  return {
    level,
    title: selectedLevel.title,
    baseHp,
    finalHp: Math.round(baseHp * multiplier),
    chunks: selectedLevel.chunks,
    reinforcementMultiplier: multiplier
  };
}

export function calculateVassalTribute(amountValue: number) {
  const amount = cleanNumber(amountValue);
  const tribute = Math.round(amount * 0.2);

  return {
    amount,
    tribute,
    remaining: amount - tribute
  };
}

export function calculateP2PTransfer(amountValue: number) {
  const amount = cleanNumber(amountValue);
  const fee = Math.round(amount * 0.05);

  return {
    amount,
    fee,
    received: amount,
    totalDebited: amount + fee,
    maxPerTransfer: 10000,
    transfersNeeded: amount === 0 ? 0 : Math.ceil(amount / 10000)
  };
}

export function calculateClaimExpansion({
  totalClaims,
  distanceBlocks
}: {
  totalClaims: number;
  distanceBlocks: number;
}) {
  const claims = cleanNumber(totalClaims);
  const distance = cleanNumber(distanceBlocks);

  return {
    captureSeconds: Math.round(Math.max(2, claims * 2 + distance * 0.5)),
    ipCost: Math.round(100 + 2 * claims ** 1.5)
  };
}

export function calculateGoldUpkeep({
  claims,
  nexusLevel
}: {
  claims: number;
  nexusLevel: number;
}) {
  const level = clampNexusLevel(nexusLevel);
  const cleanClaims = cleanNumber(claims);

  return Math.round(100 * (1 + cleanClaims * 0.05) * (1 + (level - 1) * 0.25));
}

export function calculateSiege({
  level,
  reinforcementMultiplier,
  attackers
}: {
  level: number;
  reinforcementMultiplier: number;
  attackers: number;
}) {
  const { finalHp } = calculateNexusStats(level, reinforcementMultiplier);
  const attackerCount = Math.max(1, Math.round(cleanNumber(attackers)));
  const hitDamage = 10;
  const hitsNeeded = Math.ceil(finalHp / hitDamage);

  return {
    finalHp,
    hitDamage,
    hitsNeeded,
    attackerCount,
    seconds: Math.ceil(hitsNeeded / attackerCount) * 2
  };
}
