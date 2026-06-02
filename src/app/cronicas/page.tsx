import {
  ArrowRight,
  BookOpenText,
  Feather,
  MessageCircle,
  Newspaper,
  ScrollText
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import {
  chroniclePrinciples,
  chronicles,
  discordInvite,
  mediaSlots,
  pageHeroBackdrops
} from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const typeIcons = [Newspaper, BookOpenText, Feather, ScrollText];

export const metadata = createPageMetadata({
  title: "Notícias do Servidor, Devlogs e Patch Notes",
  description:
    "Área editorial do Astrea Factions para devlogs, guias, patch notes e relatos de temporada.",
  path: "/cronicas"
});

export default function ChroniclesPage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.cronicas} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={Newspaper} tone="gold">
              Crônicas
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Notícias do reino, sem ruído.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Devlogs, guias, patch notes e relatos de temporada ficam aqui. A
              página nasce organizada para SEO e comunicação oficial, mas sem
              inventar notícia antes da primeira janela.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={discordInvite}
                className="button-primary inline-flex gap-3"
                rel="noreferrer"
                target="_blank"
              >
                Ver avisos no Discord
                <MessageCircle size={17} />
              </a>
              <Link href="/referencia" className="button-secondary inline-flex gap-3">
                Abrir referência
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="feature-quote page-reveal">
            <p>Publicação oficial</p>
            <h2 className="display">Cada guerra precisa deixar história.</h2>
            <span>
              Quando a temporada abrir, esta área vira o registro público das
              facções, rivalidades, ajustes e conquistas.
            </span>
          </div>
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          {chronicles.map((entry, index) => {
            const Icon = typeIcons[index] || ScrollText;

            return (
              <article key={entry.title} className="motion-card editorial-card">
                <div className="flex items-center justify-between gap-4">
                  <Icon className="text-[var(--old-gold)]" size={26} strokeWidth={1.7} />
                  <span>{entry.state}</span>
                </div>
                <p className="mt-8 text-[0.68rem] font-bold uppercase text-emerald-200">
                  {entry.type}
                </p>
                <h2 className="display mt-2 text-3xl">{entry.title}</h2>
                <p className="mt-4 text-sm leading-6 text-zinc-400">{entry.text}</p>
              </article>
            );
          })}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl md:text-6xl">Linha editorial</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              O objetivo é usar o site para explicar mudanças com clareza e
              transformar acontecimentos do servidor em memória pública.
            </p>
          </div>
          <div className="checklist-board">
            {chroniclePrinciples.map((principle) => (
              <div key={principle} className="checklist-row">
                <ScrollText size={18} />
                <p>{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl">Acervo visual</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Prints e vídeos reais do servidor devem acompanhar posts de maior
              impacto: guerras, patches, guias e apresentação de sistemas.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {mediaSlots.slice(0, 2).map((slot) => (
              <article key={slot.title} className="motion-card compact-media-note">
                <p>{slot.target}</p>
                <h3 className="display text-2xl">{slot.title}</h3>
                <span>{slot.description}</span>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}
