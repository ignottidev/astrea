import { ArrowRight, BookOpen, Check, Compass, Hammer } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MediaFrame } from "@/components/media-frame";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import {
  discordInvite,
  firstTenMinutes,
  mediaSlots,
  pageHeroBackdrops,
  recipeHighlights
} from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Guia de Primeiros Passos",
  description:
    "Guia inicial do Astrea Factions: lobby, bancada, Nexus, Chunk Zero e primeiros passos.",
  path: "/guia"
});

export default function GuidePage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.guia} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={BookOpen} tone="gold">
              Começando em Astrea
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Do lobby ao primeiro Nexus.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Este caminho resume os primeiros minutos no servidor: ler o lobby,
              craftar a Bancada de Facções, criar o Nexus, plantar a Chunk Zero e
              abrir o Painel da Facção para organizar sua facção.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={discordInvite}
                className="button-primary inline-flex gap-3"
                rel="noreferrer"
                target="_blank"
              >
                Entrar no Discord
                <ArrowRight size={17} />
              </a>
              <Link href="/avancado" className="button-secondary inline-flex gap-3">
                Ver receitas avançadas
                <BookOpen size={17} />
              </Link>
            </div>
          </div>

          <MediaFrame {...mediaSlots[1]} />
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel icon={Hammer} tone="green">
                Primeiros 10 minutos
              </SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">Ordem recomendada</h2>
            </div>
            <Hammer className="text-[var(--old-gold)]" size={42} strokeWidth={1.5} />
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {firstTenMinutes.map((step, index) => (
              <article key={step.title} className="motion-card system-card min-h-56 border border-white/10 bg-white/[0.025] p-5">
                <p className="text-[0.7rem] font-bold uppercase text-amber-200">
                  Passo {index + 1}
                </p>
                <h3 className="display mt-3 text-3xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl">Depois da fundação</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              A partir do primeiro Nexus, o jogo deixa de ser tutorial e vira
              estratégia: expandir sem inflar upkeep, escolher quem vira Officer,
              preparar guerra e alimentar o banco.
            </p>
            <Link href="/sistemas" className="button-secondary mt-7 inline-flex gap-3">
              Entender sistemas
              <Compass size={17} />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {recipeHighlights.slice(0, 4).map((item) => (
              <article key={item.title} className="motion-card rounded border border-white/10 bg-black/20 p-5">
                <span className="grid h-9 w-9 place-items-center rounded border border-amber-300/30 text-amber-100">
                  <Check size={16} />
                </span>
                <h3 className="display mt-5 text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {mediaSlots.slice(1, 3).map((slot) => (
            <MediaFrame key={slot.title} {...slot} />
          ))}
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}
