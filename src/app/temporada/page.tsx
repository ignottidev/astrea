import {
  ArrowRight,
  CircleDot,
  Crown,
  Hourglass,
  Lock,
  MessageCircle,
  ScrollText,
  Trophy
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import {
  discordInvite,
  hallOfHouses,
  pageHeroBackdrops,
  seasonPreview,
  seasonRules,
  systemShowcase
} from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const hallIcons = [Trophy, Crown, ScrollText, Hourglass];

export const metadata = createPageMetadata({
  title: "Hall da Fama e Temporadas de Astrea",
  description:
    "Prévia da Temporada 0 do Astrea Factions, com Hall das Facções e rankings marcados como em breve.",
  path: "/temporada"
});

export default function SeasonPage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.temporada} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={Trophy} tone="gold">
              Temporada
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Temporada 0 em breve.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Esta será a página pública de competição: regras, Hall das Facções,
              rankings, crônicas e fechamento da temporada. Por enquanto, tudo
              que depende de dados reais fica marcado como em breve.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={discordInvite}
                className="button-primary inline-flex gap-3"
                rel="noreferrer"
                target="_blank"
              >
                Acompanhar no Discord
                <MessageCircle size={17} />
              </a>
              <Link href="/ferramentas" className="button-secondary inline-flex gap-3">
                Preparar estratégia
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="season-seal page-reveal">
            <Lock size={34} />
            <p>Em breve</p>
            <h2 className="display">Hall das Facções</h2>
            <span>Rankings entram quando a temporada oficial abrir.</span>
          </div>
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {seasonPreview.map((item) => (
            <article key={item.title} className="motion-card step-card">
              <span>{item.state}</span>
              <p className="text-[0.68rem] font-bold uppercase text-amber-200">{item.phase}</p>
              <h2 className="display text-3xl">{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel icon={Crown} tone="green">
                Hall das Facções
              </SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">Rankings em breve</h2>
            </div>
            <p className="max-w-xl leading-7 text-zinc-400">
              A estrutura já está pronta para receber dados reais sem inventar
              placares antes da temporada.
            </p>
          </div>

          <div className="showcase-grid mt-8">
            {hallOfHouses.map((item, index) => {
              const Icon = hallIcons[index] || Trophy;

              return (
                <article key={item.title} className="showcase-card motion-card">
                  <Icon className="text-[var(--old-gold)]" size={30} strokeWidth={1.7} />
                  <p className="mt-6 text-[0.68rem] font-bold uppercase text-amber-200">
                    {item.title}
                  </p>
                  <div className="mt-4 flex items-end gap-3">
                    <span className="display text-4xl text-white">{item.value}</span>
                  </div>
                  <p className="mt-5 text-sm leading-6 text-zinc-400">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl md:text-6xl">Condições de vitória</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              O site prepara a leitura competitiva: pessoas, Nexus, guerra e
              economia. A regra final da temporada será publicada antes da
              abertura oficial.
            </p>
          </div>
          <div className="showcase-grid">
            {systemShowcase.map((item) => (
              <article key={item.title} className="showcase-card motion-card">
                <p className="text-[0.68rem] font-bold uppercase text-amber-200">{item.title}</p>
                <strong className="display mt-4 block text-5xl">{item.value}</strong>
                <p className="mt-4 text-sm leading-6 text-zinc-400">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {seasonRules.map((rule) => (
            <article key={rule} className="motion-card lore-card">
              <CircleDot className="text-emerald-300" size={18} />
              <p className="mt-5 text-sm leading-6 text-zinc-400">{rule}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}
