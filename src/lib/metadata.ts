import type { Metadata } from "next";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | Astrea`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Astrea",
      locale: "pt_BR",
      type: "website"
    }
  };
}
