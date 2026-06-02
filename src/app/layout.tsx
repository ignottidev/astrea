import type { Metadata, Viewport } from "next";
import { Alegreya_Sans, Cinzel } from "next/font/google";
import { headers } from "next/headers";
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
  applicationName: "Astrea Factions",
  keywords: [
    "Astrea",
    "Hytale",
    "servidor Hytale",
    "Hytale Factions",
    "Factions PT-BR",
    "guerra territorial",
    "Nexus",
    "beta fechado",
    "servidor medieval"
  ],
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    title: "Astrea Factions | Guerra territorial, Nexus e economia",
    description:
      "Entre no Discord oficial do Astrea para receber acesso ao beta fechado e preparar sua facção para Nexus, território e guerra.",
    url: siteUrl,
    siteName: "Astrea",
    locale: "pt_BR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Astrea Factions | Guerra territorial, Nexus e economia",
    description:
      "Servidor Hytale Factions em beta fechado: erga o Nexus, dispute território e leve sua facção à guerra. Acesso pelo Discord oficial."
  }
};

export const viewport: Viewport = {
  themeColor: "#0A0906",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}#organization`,
      name: "Astrea",
      url: siteUrl,
      logo: `${siteUrl}/media/astrea/astrea-logo.png`
    },
    {
      "@type": "VideoGame",
      name: "Astrea Factions",
      url: siteUrl,
      description:
        "Servidor Hytale Factions em beta fechado, focado em facções, Nexus, guerra territorial, economia e progressão por Fama.",
      genre: ["Factions", "PvP", "Estratégia"],
      gamePlatform: "Hytale",
      inLanguage: "pt-BR",
      applicationCategory: "Game",
      publisher: { "@id": `${siteUrl}#organization` }
    }
  ]
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="pt-BR">
      <body className={`${cinzel.variable} ${alegreyaSans.variable}`}>
        <script
          type="application/ld+json"
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
