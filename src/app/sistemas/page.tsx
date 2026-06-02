import {
  ArrowRight,
  Banknote,
  Castle,
  CircleDot,
  Compass,
  Crown,
  Gem,
  Handshake,
  MessageCircle,
  Shield,
  Swords
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MediaFrame } from "@/components/media-frame";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { TerritoryMap } from "@/components/territory-map";
import {
  economyFacts,
  factionSystems,
  discordInvite,
  mediaSlots,
  nexusLevels,
  pageHeroBackdrops,
  relicSystems,
  systemShowcase,
  techCategories,
  warFacts
} from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const icons = [Crown, Castle, Swords, Handshake, Banknote, Gem, Compass];

export const metadata = createPageMetadata({
  title: "Sistemas Principais do Mod",
  description:
    "Manual dos sistemas do Astrea Factions: facções, Nexus, território, guerra, economia, diplomacia e tecnologia.",
  path: "/sistemas"
});

export default function SystemsPage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.sistemas} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={Shield} tone="gold">
              Sistemas principais
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              O manual de guerra do reino.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Aqui ficam os pilares que um jogador precisa entender antes de
              reunir uma facção: facções, Nexus, território, guerra, diplomacia,
              economia, tecnologia e teleporte.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={discordInvite}
                className="button-primary inline-flex gap-3"
                rel="noreferrer"
                target="_blank"
              >
                Entrar no Discord
                <MessageCircle size={17} />
              </a>
              <Link href="/avancado" className="button-secondary inline-flex gap-3">
                Abrir aprofundamento
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <TerritoryMap />
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:items-end">
            <div>
              <SectionLabel icon={Crown} tone="gold">
                Condições de domínio
              </SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">
                A temporada é vencida em quatro frentes.
              </h2>
            </div>
            <p className="max-w-2xl leading-7 text-zinc-400 lg:justify-self-end">
              O jogador entende Astrea mais rápido quando vê o ciclo completo:
              organizar pessoas, defender o Nexus, pagar o custo do império e
              transformar guerra em poder político.
            </p>
          </div>
          <div className="showcase-grid mt-8">
            {systemShowcase.map((item) => (
              <article key={item.title} className="showcase-card motion-card">
                <p className="text-[0.68rem] font-bold uppercase text-amber-200">
                  {item.title}
                </p>
                <div className="mt-5 flex items-end gap-3">
                  <span className="display text-5xl text-white">{item.value}</span>
                  <span className="pb-2 text-xs font-bold uppercase text-zinc-400">
                    {item.label}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-6 text-zinc-400">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-3">
          {factionSystems.map((system, index) => {
            const Icon = icons[index] || Shield;

            return (
              <article key={system.title} className="motion-card system-card min-h-72 border border-white/10 bg-white/[0.025] p-5">
                <Icon className="text-[var(--old-gold)]" size={34} strokeWidth={1.8} />
                <h2 className="display mt-7 text-3xl">{system.title}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{system.text}</p>
                <ul className="mt-5 grid gap-2 text-xs font-bold uppercase text-zinc-400">
                  {system.facts.map((fact) => (
                    <li key={fact} className="flex items-center gap-2">
                      <CircleDot size={11} className="text-emerald-300" />
                      {fact}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel icon={Gem} tone="gold">
                Evolução do Nexus
              </SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">Da fundação ao império</h2>
            </div>
            <Shield className="text-amber-200" size={42} strokeWidth={1.5} />
          </div>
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
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)]">
            <div>
              <h2 className="display text-5xl">Outposts não são cofres.</h2>
              <p className="mt-5 leading-7 text-zinc-400">
                Vanguard Standards projetam presença fora da capital, mas
                outposts são zonas de PvP livre, sem proteção de blocos contra
                inimigos e podem ser sitiados a qualquer momento, mesmo fora de
                guerra formal.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                "Não guarde riquezas em outposts como se fossem capital.",
                "Se o standard central cair ou queimar, as chunks sofrem unclaim.",
                "Use outposts como avanço tático, não como base segura."
              ].map((item) => (
                <div key={item} className="rounded border border-white/10 bg-black/20 p-4 text-sm font-bold uppercase leading-6 text-zinc-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2">
          <FactPanel title="Economia" facts={economyFacts} />
          <FactPanel title="Guerra" facts={warFacts} />
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl">Árvore tecnológica</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              As melhorias são compradas na aba Buffs do Painel da Facção.
              Tiers sequenciais não somam: o tier mais alto desbloqueado é o
              que vale mecanicamente.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {techCategories.map((category) => (
                <span key={category} className="rounded border border-white/10 bg-black/24 px-3 py-2 text-xs font-bold uppercase text-zinc-300">
                  {category}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {relicSystems.map((relic) => (
              <article key={relic.name} className="motion-card relic-card" style={{ borderColor: `${relic.accent}44` }}>
                <p className="text-[0.68rem] font-bold uppercase" style={{ color: relic.accent }}>
                  {relic.type}
                </p>
                <h3 className="display mt-2 text-2xl">{relic.name}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{relic.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {mediaSlots.slice(2, 4).map((slot) => (
            <MediaFrame key={slot.title} {...slot} />
          ))}
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}

function FactPanel({
  title,
  facts
}: {
  title: string;
  facts: Array<{ label: string; value: string; text: string }>;
}) {
  return (
    <div className="panel p-6 lg:p-8">
      <h2 className="display text-5xl">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {facts.map((fact) => (
          <article key={fact.label} className="motion-card rounded border border-white/10 bg-black/20 p-5">
            <p className="text-[0.68rem] font-bold uppercase text-zinc-400">{fact.label}</p>
            <p className="display mt-2 text-4xl text-[var(--old-gold)]">{fact.value}</p>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{fact.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
