import { ArrowRight, HelpCircle, MessageSquareWarning, Settings } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { MediaFrame } from "@/components/media-frame";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { commandGroups, faqItems, mediaSlots, pageHeroBackdrops } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Comandos e Guia de Referência",
  description:
    "Referência de comandos, suporte, preferências e perguntas frequentes do Astrea Factions.",
  path: "/referencia"
});

export default function ReferencePage() {
  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section className="page-hero px-5 pb-10 pt-28 lg:px-8 lg:pb-14">
        <PageHeroBackdrop {...pageHeroBackdrops.referencia} />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] lg:items-end">
          <div className="page-hero-copy">
            <SectionLabel icon={HelpCircle} tone="gold">
              Referência rápida
            </SectionLabel>
            <h1 className="page-title display mt-4 max-w-4xl leading-[0.9]">
              Comandos, suporte e dúvidas.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              A maior parte do gameplay acontece no Painel da Facção, aberto no
              Nexus. Esta página lista os comandos diretos de chat e respostas
              para problemas comuns antes de chamar a moderação.
            </p>
            <Link href="/avancado" className="button-primary mt-8 inline-flex gap-3">
              Ver área avançada
              <ArrowRight size={17} />
            </Link>
          </div>

          <MediaFrame {...mediaSlots[4]} />
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <h2 className="display text-5xl md:text-6xl">Lista de comandos</h2>
          <div className="mt-8 grid gap-8">
            {commandGroups.map((group) => (
              <section key={group.title}>
                <h3 className="display text-3xl">{group.title}</h3>
                <div className="mt-4 overflow-x-auto">
                  <table className="data-table min-w-[780px]">
                    <thead>
                      <tr>
                        <th>Comando</th>
                        <th>Descrição</th>
                        <th>Quem usa</th>
                        <th>Limite / custo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.commands.map((command) => (
                        <tr key={command.command}>
                          <td>
                            <code>{command.command}</code>
                          </td>
                          <td>{command.description}</td>
                          <td>{command.access}</td>
                          <td>{command.limit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-3">
          <article className="motion-card lore-card">
            <HelpCircle className="text-[var(--old-gold)]" size={32} strokeWidth={1.8} />
            <h2 className="display mt-6 text-3xl">Ticket de ajuda</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Use /astrea help open para abrir atendimento humano. O fluxo tem
              cooldown de 120s e permite chat privado com moderador.
            </p>
          </article>
          <article className="motion-card lore-card">
            <MessageSquareWarning className="text-amber-200" size={32} strokeWidth={1.8} />
            <h2 className="display mt-6 text-3xl">Bug report</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              /astrea bug report envia snapshot técnico com mundo, coordenadas,
              facção, claim, guerras ativas e logs recentes.
            </p>
          </article>
          <article className="motion-card lore-card">
            <Settings className="text-emerald-200" size={32} strokeWidth={1.8} />
            <h2 className="display mt-6 text-3xl">Preferências</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              /astrea pref list mostra toggles pessoais. Friendly fire, por
              exemplo, so funciona quando os dois jogadores ativam a preferencia.
            </p>
          </article>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.28fr)_minmax(0,0.72fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl">FAQ</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Perguntas comuns reorganizadas para consulta rápida.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqItems.map((item) => (
              <details key={item.question} className="rounded border border-white/10 bg-white/[0.025] p-4">
                <summary className="cursor-pointer font-semibold text-zinc-100">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </MotionSection>

      <SiteFooter />
    </main>
  );
}
