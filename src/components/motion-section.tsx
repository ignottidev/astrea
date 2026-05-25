"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type MotionSectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function MotionSection({ id, className, children }: MotionSectionProps) {
  return (
    <motion.section id={id} className={className}>
      {children}
    </motion.section>
  );
}
