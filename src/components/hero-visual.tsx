import Image from "next/image";

export function HeroVisual() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        alt=""
        className="hero-background-image object-cover"
        fetchPriority="high"
        fill
        loading="eager"
        sizes="100vw"
        src="/media/astrea/realm-harbor-hero.webp"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(201,150,67,0.2),transparent_28%),radial-gradient(ellipse_at_50%_70%,rgba(47,111,78,0.18),transparent_34%),linear-gradient(90deg,rgba(5,5,10,.95)_0%,rgba(5,5,10,.72)_50%,rgba(5,5,10,.95)_100%)]" />
      <div className="cartography-grid absolute inset-0" />
      <div className="hero-embers absolute inset-0" />
      <div className="ember-lane absolute left-0 top-[58%] h-px w-full" />
      <div className="ember-lane ember-lane-alt absolute left-0 top-[28%] h-px w-full" />
      <div className="rune-veil absolute left-[8%] top-[19%] h-72 w-[30rem]" />
      <div className="rune-veil rune-veil-right absolute right-[6%] top-[18%] h-96 w-[34rem]" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0906] to-transparent" />
    </div>
  );
}
