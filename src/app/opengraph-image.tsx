/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) só suporta <img>, não next/image */
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const alt =
  "Astrea Factions — servidor Hytale de guerra territorial, Nexus e economia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logo = readFileSync(
    join(process.cwd(), "public/media/astrea/astrea-logo.png")
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          padding: "72px 88px",
          color: "#fff8e8",
          background:
            "radial-gradient(ellipse at 78% 12%, rgba(47,111,78,0.35), transparent 55%), radial-gradient(ellipse at 18% 95%, rgba(143,47,60,0.3), transparent 55%), linear-gradient(135deg, #12100b 0%, #0a0906 60%, #070604 100%)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <img width={92} height={101} src={logoSrc} alt="" />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: "#c99643",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 6,
              textTransform: "uppercase"
            }}
          >
            <span>Servidor Hytale</span>
            <span style={{ color: "rgba(244,234,210,0.7)" }}>Factions PT-BR</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto"
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 132,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -2
            }}
          >
            <span>Astrea</span>
            <span style={{ color: "#c99643", marginLeft: 24 }}>Factions</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              maxWidth: 880,
              fontSize: 34,
              lineHeight: 1.3,
              color: "rgba(244,234,210,0.82)"
            }}
          >
            Erga o Nexus, dispute território e leve sua facção à guerra.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginTop: 40,
            paddingTop: 28,
            borderTop: "1px solid rgba(201,150,67,0.4)",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#f1d18a"
          }}
        >
          <span>Beta fechado</span>
          <span style={{ color: "rgba(244,234,210,0.4)" }}>•</span>
          <span>Acesso pelo Discord oficial</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
