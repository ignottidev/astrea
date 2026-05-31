/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) só suporta <img>, não next/image */
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const logo = readFileSync(
    join(process.cwd(), "public/media/astrea/astrea-logo.png")
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0906"
        }}
      >
        <img width={46} height={50} src={logoSrc} alt="" />
      </div>
    ),
    { ...size }
  );
}
