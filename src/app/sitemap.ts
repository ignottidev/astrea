import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://astrea.gg";

const routes = [
  "/",
  "/beta",
  "/regras",
  "/temporada",
  "/sistemas",
  "/ferramentas",
  "/cronicas",
  "/guia",
  "/referencia",
  "/avancado",
  "/sobre"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: new URL(route, siteUrl).href,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" || route === "/beta" ? 1 : 0.7
  }));
}
