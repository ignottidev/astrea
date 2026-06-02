import { ArrowRight, BookMarked, CircleDot, ScrollText } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import {
  advancedSections,
  economyFacts,
  nexusLevels,
  pageHeroBackdrops,
  recipeHighlights,
  warFacts
} from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Receitas de Crafting e Progressão Avançada",
  description:
    "Receitas avançadas, fórmulas e decisões de líder para território, guerra, economia e Nexus.",
  path: "/avancado"
});

export default function AdvancedPage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.avancado} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={ScrollText} tone="gold">
              Avançado
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Receitas, fórmulas e decisões de líder.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Esta área é para jogadores que já entenderam o básico e precisam
              decidir como crescer sem quebrar o cofre, quando declarar guerra,
              como lidar com vassalagem e quais upgrades priorizar.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/referencia" className="button-primary inline-flex gap-3">
                Ver comandos
                <ArrowRight size={17} />
              </Link>
              <Link href="/guia" className="button-secondary inline-flex gap-3">
                Voltar ao guia
                <BookMarked size={17} />
              </Link>
            </div>
          </div>

          <div className="hero-console page-reveal">
            <div className="relative z-10">
              <p className="text-[0.68rem] font-bold uppercase text-amber-200">
                Índice avançado
              </p>
              <div className="mt-5 grid gap-3">
                {advancedSections.map((section) => (
                  <div key={section.title} className="rounded border border-white/10 bg-black/24 p-4">
                    <h2 className="display text-2xl">{section.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{section.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {advancedSections.map((section) => (
            <article key={section.title} className="motion-card system-card min-h-72 border border-white/10 bg-white/[0.025] p-5">
              <ScrollText className="text-[var(--old-gold)]" size={34} strokeWidth={1.8} />
              <h2 className="display mt-7 text-3xl">{section.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{section.text}</p>
              <ul className="mt-5 grid gap-2 text-sm text-zinc-400">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CircleDot size={12} className="mt-1 shrink-0 text-emerald-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl">Receitas essenciais</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Receitas respondem “como faço isso?” sem tirar o jogador do
              fluxo: aqui ficam os caminhos que mais afetam poder, território e
              risco político.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {recipeHighlights.map((recipe) => (
              <article key={recipe.title} className="motion-card rounded border border-white/10 bg-black/20 p-5">
                <h3 className="display text-2xl">{recipe.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{recipe.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <h2 className="display text-5xl">Tabela de progressão do Nexus</h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-400">
            O L5 é o teto atual. L4 exige uma vitória de guerra; L5 exige Fama,
            ouro, claims mínimas e materiais raros, mas não exige war wins
            adicionais.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="data-table min-w-[760px]">
              <thead>
                <tr>
                  <th>Nivel</th>
                  <th>Titulo</th>
                  <th>Fama</th>
                  <th>Gold</th>
                  <th>Claims mínimas</th>
                  <th>War wins</th>
                  <th>Cap de chunks</th>
                  <th>Materiais consumidos</th>
                </tr>
              </thead>
              <tbody>
                {nexusLevels.map((level) => (
                  <tr key={level.level}>
                    <td>{level.level}</td>
                    <td>{level.title}</td>
                    <td>{level.fame}</td>
                    <td>{level.gold}</td>
                    <td>{level.minChunks}</td>
                    <td>{level.warWins}</td>
                    <td>{level.chunks}</td>
                    <td>{level.materials}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2">
          <CompactFacts title="Economia profunda" facts={economyFacts} />
          <CompactFacts title="Guerra profunda" facts={warFacts} />
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}

function CompactFacts({
  title,
  facts
}: {
  title: string;
  facts: Array<{ label: string; value: string; text: string }>;
}) {
  return (
    <div className="panel p-6 lg:p-8">
      <h2 className="display text-5xl">{title}</h2>
      <div className="mt-6 grid gap-3">
        {facts.map((fact) => (
          <div key={fact.label} className="command-row grid gap-2 rounded border border-white/10 bg-black/20 p-4 sm:grid-cols-[0.26fr_0.22fr_0.52fr]">
            <p className="text-xs font-bold uppercase text-zinc-400">{fact.label}</p>
            <p className="font-bold text-amber-100">{fact.value}</p>
            <p className="text-sm leading-6 text-zinc-400">{fact.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
