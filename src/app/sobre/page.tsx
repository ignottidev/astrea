import { ArrowRight, Banknote, Castle, Crown, MessageCircle, Shield, Swords } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MediaFrame } from "@/components/media-frame";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import {
  coreLoop,
  discordInvite,
  factionSystems,
  loreBeats,
  mediaSlots,
  pageHeroBackdrops,
  serverPillars,
  systemShowcase
} from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const pillarIcons = [Crown, Castle, Banknote, Swords];

export const metadata = createPageMetadata({
  title: "Sobre o Mod Astrea Factions",
  description:
    "Conheça o Astrea Factions, servidor Hytale medieval de facções, Nexus, território, ouro e Fama.",
  path: "/sobre"
});

export default function AboutPage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.sobre} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.54fr)_minmax(0,0.46fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={Castle} tone="gold">
              Sobre o servidor
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Um reino de facções, magia e conquista.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Astrea Factions é um servidor Hytale onde cada facção disputa
              terra, ouro e Fama. O centro de poder é o
              Nexus: ele funda a capital, abre o painel, sustenta claims e vira
              o alvo principal quando a guerra começa.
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
              <Link href="/sistemas" className="button-secondary inline-flex gap-3">
                Ver sistemas
                <Shield size={17} />
              </Link>
            </div>
          </div>

          <div className="hero-console page-reveal">
            <div className="relative z-10">
              <p className="text-[0.68rem] font-bold uppercase text-amber-200">
                Estrutura do servidor
              </p>
              <div className="mt-5 grid gap-3">
                {coreLoop.map((item, index) => (
                  <div key={item.title} className="rounded border border-white/10 bg-black/24 p-4">
                    <p className="text-[0.7rem] font-bold uppercase text-emerald-200">
                      Etapa {index + 1}
                    </p>
                    <h2 className="display mt-2 text-3xl">{item.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          {serverPillars.map((pillar, index) => {
            const Icon = pillarIcons[index] || Shield;

            return (
              <article key={pillar.title} className="motion-card system-card min-h-72 border border-white/10 bg-white/[0.025] p-5">
                <Icon className="text-[var(--old-gold)]" size={34} strokeWidth={1.8} />
                <h2 className="display mt-7 text-3xl">{pillar.title}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{pillar.text}</p>
                <ul className="mt-5 grid gap-2 text-xs font-bold uppercase text-zinc-400">
                  {pillar.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] lg:items-end">
            <div>
              <SectionLabel icon={Crown} tone="green">
                A fantasia jogável
              </SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">
                Vencer exige facção, castelo, cofre e guerra.
              </h2>
            </div>
            <p className="max-w-2xl leading-7 text-zinc-400 lg:justify-self-end">
              O diferencial de Astrea é transformar regras de Factions em
              narrativa de reino. Você não apenas entra para lutar: você organiza
              uma facção, sustenta fronteiras, financia melhorias e decide quando
              vale declarar guerra.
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
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl md:text-6xl">O que torna Astrea diferente</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              A promessa do servidor não depende de frases genéricas. O diferencial
              está nos sistemas: o Nexus é físico, a guerra tem custo, o
              território tem regra e a economia pune facções mal administradas.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {loreBeats.map((beat) => (
              <article key={beat.title} className="motion-card lore-card">
                <h3 className="display text-3xl">{beat.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{beat.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl">Sistemas principais</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Para novos jogadores, esta é a leitura ideal antes do guia. Ela
              mostra a função de cada sistema sem entrar nas fórmulas e exceções.
            </p>
            <Link href="/avancado" className="button-secondary mt-7 inline-flex gap-3">
              Ir para avançado
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {factionSystems.slice(0, 6).map((system) => (
              <article key={system.title} className="motion-card rounded border border-white/10 bg-black/20 p-5">
                <h3 className="display text-2xl">{system.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{system.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {mediaSlots.slice(0, 2).map((slot) => (
            <MediaFrame key={slot.title} {...slot} />
          ))}
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}
