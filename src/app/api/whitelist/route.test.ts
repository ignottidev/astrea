import { describe, expect, it } from "vitest";
import { GET, POST } from "./route";

describe("/api/whitelist", () => {
  it("returns a cache-disabled 410 response for legacy GET traffic", async () => {
    const response = GET();
    const payload = await response.json();

    expect(response.status).toBe(410);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(payload).toMatchObject({
      ok: false,
      status: 410,
      message: "O acesso ao beta do Astrea é organizado exclusivamente pelo Discord oficial."
    });
  });

  it("drains POST bodies and returns the same closed beta response", async () => {
    const request = new Request("https://astrea.gg/api/whitelist", {
      body: "legacy form payload",
      method: "POST"
    });

    const response = await POST(request);
    const payload = await response.json();

    expect(response.status).toBe(410);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(payload.discordInvite).toBe("https://discord.gg/27pN9eRUFW");
  });
});
