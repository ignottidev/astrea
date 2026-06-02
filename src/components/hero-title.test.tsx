import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroTitle } from "./hero-title";

describe("HeroTitle", () => {
  it("keeps the visual line break while exposing the readable title text", () => {
    render(<HeroTitle />);

    const heading = screen.getByRole("heading", { level: 1, name: "Astrea Factions" });

    expect(heading).toHaveTextContent("Astrea Factions");
    expect(heading.querySelectorAll("span")).toHaveLength(2);
  });
});
