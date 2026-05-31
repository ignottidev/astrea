import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { StatusBeacon } from "./status-beacon";
import type { ServerStatus } from "@/lib/server-status";

const initialStatus: ServerStatus = {
  name: "Astrea",
  phase: "beta-fechado",
  operationalState: "discord",
  nextTestWindow: null,
  message: "Status inicial pelo Discord.",
  discordInvite: "https://discord.gg/27pN9eRUFW",
  updatedAt: "2026-05-24T00:00:00.000Z"
};

describe("StatusBeacon", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("keeps the initial status visible when the status endpoint fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    render(<StatusBeacon initialStatus={initialStatus} />);

    expect(screen.getByText("Status inicial pelo Discord.")).toBeInTheDocument();
    await waitFor(() => expect(fetch).toHaveBeenCalledWith("/api/server-status", {
      cache: "no-store"
    }));
    expect(screen.getByText("Status inicial pelo Discord.")).toBeInTheDocument();
  });
});
