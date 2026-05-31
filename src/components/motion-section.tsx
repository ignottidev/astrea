import type { ReactNode } from "react";

type MotionSectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

// Entrada/scroll das seções é animada via GSAP (.motion-card em PageMotion).
// Este componente é apenas o elemento semântico de seção, mantido como
// ponto único caso a animação por seção volte a ser necessária.
export function MotionSection({ id, className, children }: MotionSectionProps) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}
