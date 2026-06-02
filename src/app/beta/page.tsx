import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Crown,
  MessageCircle,
  ShieldCheck,
  Users
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import {
  betaAccessSteps,
  betaCommandments,
  betaReadiness,
  discordInvite,
  discordChecklist,
  founderReward,
  officialServerProfile,
  pageHeroBackdrops
} from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const readinessIcons = [Users, Crown, ShieldCheck];

export const metadata = createPageMetadata({
  title: "Acesso ao Beta Fechado",
  description:
    "Como entrar no beta fechado do Astrea Factions pelo Discord oficial e preparar sua facção.",
  path: "/beta"
});

export default function BetaPage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.beta} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={MessageCircle} tone="gold">
              Acesso ao beta
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Entre preparado, não perdido.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              O beta do Astrea acontece pelo Discord. Esta página organiza o
              caminho certo: entrar, ler, receber cargo, montar facção e chegar
              pronto para erguer o primeiro Nexus.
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
              <Link href="/guia" className="button-secondary inline-flex gap-3">
                Ler guia inicial
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="panel page-reveal p-5 lg:p-7">
            <SectionLabel icon={ShieldCheck} tone="gold">
              Perfil oficial do servidor
            </SectionLabel>
            <div className="profile-grid mt-5">
              {officialServerProfile.map((item) => (
                <div key={item.label} className="profile-row">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="px-5 pt-2 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="motion-card flex flex-col items-start gap-4 rounded border border-amber-300/30 bg-amber-300/[0.07] p-5 md:flex-row md:items-center md:gap-5 lg:p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-amber-300/45 bg-amber-300/10 text-amber-100">
              <Crown size={22} />
            </span>
            <div>
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-amber-200">
                {founderReward.badge}
              </p>
              <h2 className="display mt-1 text-2xl md:text-3xl">{founderReward.title}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-amber-100/85">
                {founderReward.text}
              </p>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {betaAccessSteps.map((step, index) => (
            <article key={step.title} className="motion-card step-card">
              <span>{index + 1}</span>
              <h2 className="display text-3xl">{step.title}</h2>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:p-9">
          <div>
            <ClipboardList className="text-[var(--old-gold)]" size={38} strokeWidth={1.6} />
            <h2 className="display mt-5 text-5xl md:text-6xl">
              Checklist antes da janela.
            </h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Prepare sua equipe antes da abertura das janelas: defina os cargos
              de liderança, organize suas rotas e prepare suas claims.
            </p>
          </div>

          <div className="checklist-board">
            {discordChecklist.map((item) => (
              <div key={item} className="checklist-row">
                <CheckCircle2 size={18} />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-3">
          {betaReadiness.map((item, index) => {
            const Icon = readinessIcons[index] || Users;

            return (
              <article key={item.title} className="motion-card system-card min-h-72 border border-white/10 bg-white/[0.025] p-5">
                <Icon className="text-[var(--old-gold)]" size={34} strokeWidth={1.7} />
                <h2 className="display mt-7 text-3xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
                <ul className="mt-5 grid gap-2 text-xs font-bold uppercase text-zinc-400">
                  {item.items.map((entry) => (
                    <li key={entry} className="flex items-center gap-2">
                      <CheckCircle2 size={12} className="text-emerald-300" />
                      {entry}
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
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)]">
            <div>
              <h2 className="display text-5xl md:text-6xl">Pacto do beta</h2>
              <p className="mt-5 leading-7 text-zinc-400">
                Astrea precisa de jogador organizado, feedback claro e facções
                dispostas a testar guerra, economia e território de verdade.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {betaCommandments.map((item) => (
                <article key={item.title} className="motion-card lore-card">
                  <h3 className="display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}
