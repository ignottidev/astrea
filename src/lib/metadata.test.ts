import { describe, expect, it } from "vitest";
import { createPageMetadata } from "./metadata";

describe("createPageMetadata", () => {
  it("builds page-specific title, description, canonical path, and Open Graph data", () => {
    const metadata = createPageMetadata({
      title: "Regras",
      description: "Regulamento oficial do Astrea Factions.",
      path: "/regras"
    });

    expect(metadata.title).toBe("Regras | Astrea");
    expect(metadata.description).toBe("Regulamento oficial do Astrea Factions.");
    expect(metadata.alternates).toEqual({ canonical: "/regras" });
    expect(metadata.openGraph).toMatchObject({
      title: "Regras | Astrea",
      description: "Regulamento oficial do Astrea Factions.",
      url: "/regras",
      type: "website",
      locale: "pt_BR"
    });
  });
});
