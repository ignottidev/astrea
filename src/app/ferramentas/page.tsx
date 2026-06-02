import { ArrowRight, Calculator, MessageCircle, ScrollText } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MotionSection } from "@/components/motion-section";
import { NexusPlanner } from "@/components/nexus-planner";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { discordInvite, pageHeroBackdrops, toolSummaries } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Calculadoras e Planejamento de Estratégia",
  description:
    "Calculadoras do Astrea Factions para Nexus, upgrades, upkeep, claims, tributo, P2P e cerco.",
  path: "/ferramentas"
});

export default function ToolsPage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.ferramentas} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={Calculator} tone="gold">
              Ferramentas
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Planeje antes de marchar.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Calculadoras simples com base nas regras públicas do mod:
              HP do Nexus, upgrade, upkeep, claim, tributo de vassalagem,
              taxa P2P, cerco e resumo de guerra formal.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={discordInvite}
                className="button-primary inline-flex gap-3"
                rel="noreferrer"
                target="_blank"
              >
                Tirar dúvidas no Discord
                <MessageCircle size={17} />
              </a>
              <Link href="/avancado" className="button-secondary inline-flex gap-3">
                Abrir receitas
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="feature-quote page-reveal">
            <Calculator size={34} />
            <h2 className="display">Números mudam decisões.</h2>
            <span>
              Estas ferramentas ajudam líderes a estimar custo, risco e tempo
              antes de gastar recursos da facção.
            </span>
          </div>
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          {toolSummaries.map((tool) => (
            <article key={tool.title} className="motion-card lore-card">
              <ScrollText className="text-[var(--old-gold)]" size={24} />
              <h2 className="display mt-6 text-2xl">{tool.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{tool.text}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <NexusPlanner />
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}
