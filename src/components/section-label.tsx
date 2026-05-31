import type { LucideIcon } from "lucide-react";

type Tone = "gold" | "green" | "wine";

const toneClass: Record<Tone, string> = {
  gold: "section-label-gold",
  green: "section-label-green",
  wine: "section-label-wine"
};

type SectionLabelProps = {
  icon: LucideIcon;
  children: React.ReactNode;
  tone?: Tone;
};

// Rótulo de seção como sistema de marca: ícone + texto numa cápsula tonal.
// Substitui o eyebrow genérico em maiúsculas, adicionando significado visual.
export function SectionLabel({ icon: Icon, children, tone = "gold" }: SectionLabelProps) {
  return (
    <span className={`section-label ${toneClass[tone]}`}>
      <Icon size={13} strokeWidth={2.4} />
      {children}
    </span>
  );
}
