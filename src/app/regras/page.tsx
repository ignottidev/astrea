import { ArrowRight, MessageCircle, Scale, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { discordInvite, pageHeroBackdrops } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { discordRuleGroups, serverRuleGroups } from "@/lib/rules";

export const metadata = createPageMetadata({
  title: "Regras",
  description:
    "Regulamento oficial do Discord e do servidor Astrea Factions para a fase beta.",
  path: "/regras"
});

export default function RulesPage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.regras} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={Scale} tone="gold">
              Regulamento oficial
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Competir forte, jogar limpo.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              As regras abaixo condensam o regulamento do Discord e do servidor
              in-game na fase beta. Elas existem para proteger a comunidade,
              impedir abuso de bugs e manter a guerra competitiva justa.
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
              <Link href="/referencia" className="button-secondary inline-flex gap-3">
                Ver comandos de suporte
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="feature-quote page-reveal">
            <Scale size={34} />
            <h2 className="display">Beta justo depende de reporte claro.</h2>
            <span>
              Explorar falhas, esconder bug critico ou usar vantagem externa
              prejudica o teste e pode encerrar o acesso ao servidor.
            </span>
          </div>
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            "Use /astrea bug report para falhas tecnicas.",
            "Discord e jogo seguem o mesmo padrao de respeito.",
            "Cheats, Bug Abuse e ataques a performance podem gerar ban direto."
          ].map((item) => (
            <article key={item} className="motion-card lore-card">
              <ShieldAlert className="text-[var(--old-gold)]" size={28} strokeWidth={1.7} />
              <p className="mt-5 text-sm leading-6 text-zinc-400">{item}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <RulesPanel
          eyebrow="Discord"
          title="Conduta da comunidade"
          groups={discordRuleGroups}
        />
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <RulesPanel
          eyebrow="Servidor in-game"
          title="Regras da fase beta"
          groups={serverRuleGroups}
        />
      </MotionSection>

      <SiteFooter />
    </main>
  );
}

function RulesPanel({
  eyebrow,
  title,
  groups
}: {
  eyebrow: string;
  title: string;
  groups: typeof discordRuleGroups;
}) {
  return (
    <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionLabel icon={ShieldAlert} tone="gold">
            {eyebrow}
          </SectionLabel>
          <h2 className="display mt-3 text-5xl md:text-6xl">{title}</h2>
        </div>
        <p className="max-w-xl leading-7 text-zinc-400">
          Resumo publico para consulta rapida. A administracao pode atualizar as
          regras e a permanencia no servidor implica concordancia com elas.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <article key={group.title} className="motion-card system-card min-h-72 border border-white/10 bg-white/[0.025] p-5">
            <h3 className="display text-3xl">{group.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{group.summary}</p>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-zinc-300">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-200" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
