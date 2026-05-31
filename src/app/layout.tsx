import type { Metadata, Viewport } from "next";
import { Alegreya_Sans, Cinzel } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://astrea.gg";
const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"]
});
const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700", "800"]
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Astrea Factions | Servidor Hytale de Guerra Territorial e Economia",
  description:
    "Astrea é um servidor Hytale Factions em beta fechado, focado em facções, Nexus, guerra territorial, economia e progressão por Fama.",
  openGraph: {
    title: "Astrea Factions | Guerra territorial, Nexus e economia",
    description:
      "Entre no Discord oficial do Astrea para receber acesso ao beta fechado e preparar sua facção para Nexus, território e guerra.",
    url: siteUrl,
    siteName: "Astrea",
    locale: "pt_BR",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#0A0906",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${cinzel.variable} ${alegreyaSans.variable}`}>{children}</body>
    </html>
  );
}
