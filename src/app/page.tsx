import {
  ArrowRight,
  Banknote,
  BookOpen,
  Calculator,
  Check,
  CircleDot,
  Compass,
  Crown,
  Flag,
  Gem,
  Handshake,
  Hammer,
  Hourglass,
  Images,
  MessageCircle,
  Newspaper,
  Shield,
  Swords
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { HeroTitle } from "@/components/hero-title";
import { HeroVisual } from "@/components/hero-visual";
import { MediaFrame } from "@/components/media-frame";
import { MotionSection } from "@/components/motion-section";
import { PageMotion } from "@/components/page-motion";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { StatusBeacon } from "@/components/status-beacon";
import { TerritoryMap } from "@/components/territory-map";
import {
  betaAccessSteps,
  betaPacts,
  conquestPath,
  discordInvite,
  discordChecklist,
  factionSystems,
  faqItems,
  founderReward,
  heroSignals,
  loreBeats,
  mediaSlots,
  modFeatures,
  nexusCrystalLoops,
  roadmap,
  siegeAssets,
  systemShowcase,
  visualGallery
} from "@/lib/content";
import { getDiscordPresence } from "@/lib/discord-presence";
import { getServerStatus } from "@/lib/server-status";

const ptNumber = new Intl.NumberFormat("pt-BR");
const systemIcons = [Crown, Compass, Swords, Handshake, Banknote, Gem, Shield];
// Ícones por estatística de systemShowcase: Facção, Nexus, Guerra, Economia.
const showcaseIcons = [Crown, Gem, Swords, Banknote];
// Emojis por etapa da rota de conquista (ordem de conquestPath).
const conquestEmoji = ["🤝", "🛡️", "🏰", "⚔️"];
// Ícone + cor por lore beat (Nexus, Fama, Derrota) para dar ritmo ao grid.
const loreBeatStyles = [
  { icon: Gem, color: "text-[var(--old-gold)]" },
  { icon: Crown, color: "text-emerald-300" },
  { icon: Swords, color: "text-[#ee9faa]" }
];
const campaignHubs = [
  {
    href: "/beta",
    title: "Acesso ao beta",
    text: "Passo a passo oficial para entrar, pegar cargo e preparar sua facção.",
    icon: MessageCircle
  },
  {
    href: "/regras",
    title: "Regras",
    text: "Regulamento do Discord e do servidor in-game para a fase beta.",
    icon: Shield
  },
  {
    href: "/temporada",
    title: "Temporada",
    text: "Hall das Facções, regras e rankings preparados com informações em breve.",
    icon: Hourglass
  },
  {
    href: "/ferramentas",
    title: "Ferramentas",
    text: "Planejador de Nexus, tributo, P2P e guerra formal em React.",
    icon: Calculator
  },
  {
    href: "/cronicas",
    title: "Crônicas",
    text: "Devlogs, patch notes e relatos do reino quando o beta avançar.",
    icon: Newspaper
  }
];

export default async function Home() {
  const presence = await getDiscordPresence();
  const status = {
    ...getServerStatus(),
    memberCount: presence?.members ?? null,
    onlineCount: presence?.online ?? null
  };
  const commandSignals = heroSignals.map((signal, index) =>
    index === 2
      ? {
          ...signal,
          value: status.operationalState === "maintenance" ? "Manutenção" : "Discord oficial",
          detail: status.phase
        }
      : signal
  );

  return (
    <main className="site-shell">
      <PageMotion />
      <Header />

      <section
        id="inicio"
        className="hero-section relative min-h-[92svh] overflow-hidden px-5 pb-10 pt-24 lg:min-h-[94svh] lg:px-8 lg:pb-14"
      >
        <HeroVisual />
        <div className="hero-inner hero-inner-center relative z-10 mx-auto flex min-h-[calc(92svh-6rem)] max-w-7xl flex-col items-center justify-center text-center lg:min-h-[calc(94svh-6rem)]">
          <div className="hero-copy hero-copy-centered mx-auto">
            <div className="hero-crest mx-auto" aria-hidden="true">
              <span className="hero-crest-ring" />
              <span className="hero-crest-ring hero-crest-ring-alt" />
              <Image
                alt=""
                className="object-contain"
                fill
                priority
                sizes="160px"
                src="/media/astrea/astrea-logo.png"
              />
            </div>
            <HeroTitle />
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-200 drop-shadow-[0_4px_20px_rgba(0,0,0,.62)] md:text-xl">
              Um Factions medieval de facções rivais, fronteiras vivas e guerras
              com consequência. Participe do beta pelo Discord, organize sua
              facção, erga o Nexus e dispute território com estratégia.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:mt-9">
              <a
                href={discordInvite}
                className="button-primary inline-flex gap-3"
                rel="noreferrer"
                target="_blank"
              >
                Participar do Beta
                <ArrowRight size={17} strokeWidth={2.4} />
              </a>
              <Link href="/sobre" className="button-secondary inline-flex gap-3">
                Conhecer o servidor
                <BookOpen size={17} strokeWidth={2.4} />
              </Link>
            </div>
            <p className="mx-auto mt-3 max-w-2xl text-sm font-bold uppercase tracking-[0.08em] text-amber-100/80">
              Inscrição e liberação de vagas gerenciadas via Discord oficial.
            </p>
            {typeof status.memberCount === "number" && status.memberCount > 0 ? (
              <p className="hero-presence mx-auto mt-4 flex items-center justify-center gap-2.5 text-sm text-zinc-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                </span>
                <span>
                  <strong className="font-bold text-white">
                    {ptNumber.format(status.memberCount)}
                  </strong>{" "}
                  membros
                </span>
                <span className="text-zinc-600">·</span>
                <span>
                  <strong className="font-bold text-emerald-200">
                    {ptNumber.format(status.onlineCount ?? 0)}
                  </strong>{" "}
                  online no Discord
                </span>
              </p>
            ) : null}

            <div className="hero-route mt-8 grid w-full max-w-5xl gap-2 md:grid-cols-4">
              {conquestPath.map((item, index) => (
                <div key={item.title} className="hero-route-step">
                  <span>{index + 1}</span>
                  <div>
                    <p>
                      <span className="hero-route-emoji" aria-hidden="true">
                        {conquestEmoji[index]}
                      </span>
                      {item.title}
                    </p>
                    <small>{item.text}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-signals hero-signals-centered mt-6 grid gap-3 text-sm text-zinc-300 sm:grid-cols-3">
              {commandSignals.map((item) => (
                <div
                  key={item.label}
                  className="signal-card border border-white/10 bg-black/24 px-4 py-3 backdrop-blur"
                >
                  <p className="text-[0.62rem] font-bold uppercase text-zinc-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[0.82rem] font-bold uppercase text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[0.68rem] uppercase text-amber-200/70">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="section-frame px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {loreBeats.map((beat, index) => {
            const lore = loreBeatStyles[index] ?? loreBeatStyles[0];
            const LoreIcon = lore.icon;

            return (
              <article key={beat.title} className="motion-card lore-card">
                <LoreIcon className={lore.color} size={26} strokeWidth={1.8} />
                <h2 className="display mt-4 text-3xl">{beat.title}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{beat.text}</p>
              </article>
            );
          })}
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="oath-strip mx-auto grid max-w-7xl gap-4 p-5 md:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] lg:p-7">
          <div>
            <SectionLabel icon={Handshake} tone="gold">
              Juramento do beta
            </SectionLabel>
            <h2 className="display mt-3 text-4xl leading-none md:text-5xl">
              A entrada é pelo Discord. O campo de batalha vem depois.
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {betaPacts.map((item) => (
              <div key={item} className="oath-item">
                <Check size={16} />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel icon={Compass} tone="green">
                Central da campanha
              </SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">
                Tudo que prepara uma facção.
              </h2>
            </div>
            <p className="max-w-xl leading-7 text-zinc-400">
              O site agora funciona como central de entrada, temporada,
              estratégia e comunicação oficial do Astrea.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {campaignHubs.map((hub) => {
              const Icon = hub.icon;

              return (
                <Link key={hub.href} href={hub.href} className="motion-card hub-card">
                  <Icon size={28} strokeWidth={1.7} />
                  <h3 className="display mt-7 text-2xl">{hub.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{hub.text}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="nexus-cristais" className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:items-end">
            <div>
              <SectionLabel icon={Gem} tone="gold">
                Evolução visual do Nexus
              </SectionLabel>
              <h2 className="display mt-3 text-5xl leading-none md:text-6xl">
              O cristal cresce com a facção.
              </h2>
            </div>
            <p className="max-w-2xl leading-7 text-zinc-400 lg:justify-self-end">
              O Nexus é o núcleo físico da facção. Ele nasce no L1, ganha mais
              HP e aumenta o cap de chunks conforme sobe de nível. Os loops
              abaixo mostram os três primeiros estágios em movimento.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {nexusCrystalLoops.map((loop) => (
              <CrystalLoopCard key={loop.level} loop={loop} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="guerra" className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:p-9">
          <div>
            <SectionLabel icon={Flag} tone="green">
              Cartografia de conquista
            </SectionLabel>
            <h2 className="display mt-3 text-5xl leading-none md:text-6xl">
              O mapa nasce do Nexus.
            </h2>
            <p className="mt-6 max-w-sm leading-7 text-zinc-400">
              Astrea não é apenas PvP: o servidor combina gestão da capital,
              claims de terras contíguas, postos avançados, economia de mercado,
              diplomacia e guerras com consequências reais.
            </p>
            <div className="mt-8 grid gap-4 text-sm text-zinc-300">
              <Legend color="bg-[#C99643]" label="Nexus e capital" />
              <Legend color="bg-[#2F6F4E]" label="Claims e rotas" />
              <Legend color="bg-[#8F2F3C]" label="Cerco e vassalagem" />
            </div>
          </div>

          <TerritoryMap />
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:p-9">
          <div>
            <SectionLabel icon={Swords} tone="wine">
              Cerco, estandarte e presença
            </SectionLabel>
            <h2 className="display mt-3 text-5xl md:text-6xl">A guerra precisa aparecer.</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Estandartes marcam claims e outposts; aríetes de cerco reforçam
              a jogabilidade tática; espadas e linha de frente deixam claro que
              cada avanço precisa ser defendido no campo.
            </p>
            <div className="mt-7 grid gap-3 text-sm text-zinc-300">
              <div className="flex items-center gap-3">
                <Flag size={18} className="text-amber-200" />
                Standards podem ser queimados e derrubam chunks.
              </div>
              <div className="flex items-center gap-3">
                <Hammer size={18} className="text-amber-200" />
                Aríetes reforçam a leitura de cerco e invasão.
              </div>
              <div className="flex items-center gap-3">
                <Swords size={18} className="text-amber-200" />
                Duelo e coordenação decidem quem alcança o Nexus.
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <ImageFeatureCard asset={siegeAssets[0]} />
            <article className="media-feature-card">
              <video
                aria-label="Estandarte de facção tremulando"
                autoPlay
                className="h-full w-full object-cover"
                loop
                muted
                playsInline
                poster="/media/astrea/faction-standard-loop-poster.webp"
                preload="metadata"
              >
                <source src="/media/astrea/faction-standard-loop.webm" type="video/webm" />
                <source src="/media/astrea/faction-standard-loop.mp4" type="video/mp4" />
              </video>
              <div className="media-feature-copy">
                <p className="text-[0.66rem] font-bold uppercase text-amber-200">
                  Faction Standard
                </p>
                <h3 className="display mt-2 text-3xl">Território visível no mundo</h3>
              </div>
            </article>
            {siegeAssets.slice(1).map((asset) => (
              <ImageFeatureCard key={asset.title} asset={asset} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel icon={Images} tone="gold">
                Galeria in-game
              </SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">O reino antes do beta</h2>
            </div>
            <p className="max-w-xl leading-7 text-zinc-400">
              Capturas reais do mundo para dar identidade própria ao site antes
              dos próximos trailers.
            </p>
          </div>
          <div className="gallery-grid">
            {visualGallery.map((asset, index) => (
              <ImageFeatureCard key={asset.title} asset={asset} large={index === 0} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="mod-exclusivo" className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:p-9">
          <div>
            <SectionLabel icon={Crown} tone="gold">
              Factions medieval-fantasia
            </SectionLabel>
            <h2 className="display mt-3 text-5xl md:text-6xl">Sistemas reais da wiki</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Escolha uma facção, erga um Nexus, dispute claims e transforme
              economia, diplomacia e guerra em domínio territorial.
            </p>
            <ul className="mt-8 grid gap-4">
              {modFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-zinc-300">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-amber-300/40 text-amber-200">
                    <Check size={14} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <Link href="/sistemas" className="button-secondary mt-8 inline-flex gap-3">
              Ver sistemas
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {mediaSlots.slice(0, 4).map((slot) => (
              <MediaFrame key={slot.title} {...slot} compact />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel icon={Shield} tone="green">
                Mecânicas centrais
              </SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">Como uma facção vence</h2>
            </div>
            <Link href="/sistemas" className="button-secondary inline-flex gap-3">
              Explorar sistemas
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="showcase-grid mt-8">
            {systemShowcase.map((item, index) => {
              const ShowcaseIcon = showcaseIcons[index] ?? Crown;

              return (
              <article key={item.title} className="showcase-card motion-card">
                <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase text-amber-200">
                  <ShowcaseIcon size={15} strokeWidth={2.2} />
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
              );
            })}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {factionSystems.slice(0, 4).map((system, index) => {
              const Icon = systemIcons[index] || Shield;
              return (
                <article key={system.title} className="motion-card system-card min-h-64 border border-white/10 bg-white/[0.025] p-5">
                  <Icon className="text-[var(--old-gold)]" size={32} strokeWidth={1.8} />
                  <h3 className="display mt-7 text-2xl">{system.title}</h3>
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
        </div>
      </MotionSection>

      <MotionSection id="roadmap" className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto max-w-7xl p-6 lg:p-9">
          <h2 className="display text-5xl md:text-6xl">Roadmap público</h2>
          <div className="reveal-line mt-8 h-px bg-gradient-to-r from-[#2F6F4E] via-[#C99643] to-transparent" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {roadmap.map((phase) => (
              <article key={phase.phase} className="motion-card rounded border border-white/10 bg-black/18 p-5">
                <p className="text-[0.72rem] font-bold uppercase text-[var(--old-gold)]">
                  {phase.phase}
                </p>
                <h3 className="display mt-2 text-3xl">{phase.title}</h3>
                <p className="mt-2 text-xs font-bold uppercase text-emerald-200">
                  {phase.state}
                </p>
                <ul className="mt-5 grid gap-2 text-sm text-zinc-400">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CircleDot size={12} className="text-emerald-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="discord" className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl md:text-6xl">Acesso pelo Discord</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              O beta não usa formulário no site. O jogador entra no Discord
              oficial, segue os canais fixados e recebe por lá todos os passos
              para liberar o acesso.
            </p>
            <div className="mt-8 grid gap-3">
              {betaAccessSteps.map((step, index) => (
                <div key={step.title} className="flex gap-3 rounded border border-white/10 bg-black/24 p-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded border border-amber-300/30 text-sm font-bold text-amber-100">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-bold text-zinc-100">{step.title}</p>
                    <p className="text-sm leading-6 text-zinc-400">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <StatusBeacon initialStatus={status} />
            </div>
            <div className="mt-5 grid gap-2">
              {discordChecklist.map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-bold uppercase text-zinc-400">
                  <CircleDot size={12} className="text-emerald-300" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <article className="discord-access-card motion-card">
            <Image
              alt=""
              className="discord-watermark object-contain"
              height={420}
              src="/media/astrea/astrea-logo.png"
              style={{ height: "auto" }}
              width={382}
            />
            <div className="relative z-10 max-w-2xl">
              <span className="founder-badge inline-flex items-center gap-2 rounded-full border border-amber-300/45 bg-amber-300/10 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-amber-100">
                <Crown size={13} />
                {founderReward.badge}
              </span>
              <div className="mt-4">
                <SectionLabel icon={Flag} tone="gold">
                  Portão do beta
                </SectionLabel>
              </div>
              <h3 className="display mt-4 text-5xl leading-none md:text-7xl">
                Reúna sua facção antes da primeira guerra.
              </h3>
              <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-300">
                O Discord centraliza regras, avisos, acesso ao beta, recrutamento
                e organização das facções. Entre, leia o passo a passo e aguarde
                as instruções da equipe.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded border border-amber-300/30 bg-amber-300/[0.07] p-4">
                <Crown size={20} className="mt-0.5 shrink-0 text-amber-200" />
                <p className="text-sm leading-6 text-amber-100/90">{founderReward.text}</p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={discordInvite}
                  className="button-primary inline-flex gap-3"
                  rel="noreferrer"
                  target="_blank"
                >
                  Entrar no Discord Oficial
                  <MessageCircle size={17} />
                </a>
              </div>
            </div>
          </article>
        </div>
      </MotionSection>

      <MotionSection className="px-5 py-8 lg:px-8">
        <div className="panel mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] lg:p-9">
          <div>
            <h2 className="display text-5xl">FAQ rápido</h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Respostas diretas retiradas dos pontos mais importantes da wiki
              para reduzir fricção antes do primeiro login.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqItems.slice(0, 4).map((item) => (
              <details key={item.question} className="faq-item rounded border border-white/10 bg-white/[0.025] p-4">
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

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`h-3 w-3 rounded-full ${color}`} />
      <span className="text-[0.72rem] font-bold uppercase">{label}</span>
    </div>
  );
}

type CrystalLoop = (typeof nexusCrystalLoops)[number];
type ImageAsset = (typeof visualGallery)[number];

function CrystalLoopCard({ loop }: { loop: CrystalLoop }) {
  return (
    <article className="crystal-card motion-card">
      <div className="relative aspect-square overflow-hidden rounded border border-white/10 bg-black/40">
        <video
          aria-label={loop.alt}
          autoPlay
          className="h-full w-full object-cover"
          loop
          muted
          playsInline
          poster={loop.poster}
          preload="metadata"
        >
          <source src={loop.src} type="video/webm" />
          <source src={loop.mp4Src} type="video/mp4" />
        </video>
      </div>
      <p className="mt-4 text-[0.68rem] font-bold uppercase text-amber-200">
        {loop.level}
      </p>
      <h3 className="display mt-1 text-3xl">{loop.title}</h3>
      <p className="mt-3 text-sm leading-6 text-zinc-400">{loop.text}</p>
    </article>
  );
}

function ImageFeatureCard({
  asset,
  large = false
}: {
  asset: ImageAsset;
  large?: boolean;
}) {
  return (
    <article className={`image-feature-card motion-card ${large ? "image-feature-card-large" : ""}`}>
      <Image
        alt={asset.alt}
        className="object-cover"
        fill
        sizes={large ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
        src={asset.src}
      />
      <div className="image-feature-scrim" />
      <div className="image-feature-copy">
        <h3 className="display text-3xl">{asset.title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-300">{asset.text}</p>
      </div>
    </article>
  );
}
