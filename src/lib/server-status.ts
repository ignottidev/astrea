export type ServerStatus = {
  name: "Astrea";
  phase: string;
  operationalState: "discord" | "online" | "maintenance";
  nextTestWindow: string | null;
  message: string;
  discordInvite: string | null;
  updatedAt: string;
};

type StatusEnv = Partial<
  Record<
    | "ASTREA_BETA_PHASE"
    | "ASTREA_OPERATIONAL_STATE"
    | "ASTREA_NEXT_TEST_WINDOW"
    | "ASTREA_STATUS_MESSAGE"
    | "ASTREA_DISCORD_INVITE",
    string
  >
>;

export function getServerStatus(env?: StatusEnv): ServerStatus {
  const source: StatusEnv =
    env ?? {
      ASTREA_BETA_PHASE: process.env.ASTREA_BETA_PHASE,
      ASTREA_OPERATIONAL_STATE: process.env.ASTREA_OPERATIONAL_STATE,
      ASTREA_NEXT_TEST_WINDOW: process.env.ASTREA_NEXT_TEST_WINDOW,
      ASTREA_STATUS_MESSAGE: process.env.ASTREA_STATUS_MESSAGE,
      ASTREA_DISCORD_INVITE: process.env.ASTREA_DISCORD_INVITE
    };
  const operationalState = source.ASTREA_OPERATIONAL_STATE;

  return {
    name: "Astrea",
    phase: source.ASTREA_BETA_PHASE || "beta-fechado",
    operationalState:
      operationalState === "online" || operationalState === "maintenance"
        ? operationalState
        : "discord",
    nextTestWindow: source.ASTREA_NEXT_TEST_WINDOW || null,
    message:
      source.ASTREA_STATUS_MESSAGE ||
      "Acesso ao beta centralizado no Discord oficial do Astrea.",
    discordInvite: source.ASTREA_DISCORD_INVITE || "https://discord.gg/jxtsFxTC95",
    updatedAt: new Date().toISOString()
  };
}
