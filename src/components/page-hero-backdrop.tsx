import type { CSSProperties } from "react";
import Image from "next/image";

type PageHeroBackdropProps = {
  src: string;
  alt?: string;
  position?: string;
};

export function PageHeroBackdrop({
  src,
  position = "center"
}: PageHeroBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="page-hero-backdrop"
      style={{ "--page-hero-position": position } as CSSProperties}
    >
      <Image
        alt=""
        className="object-cover"
        fill
        sizes="100vw"
        src={src}
        style={{ objectPosition: "var(--page-hero-position)" }}
      />
    </div>
  );
}
