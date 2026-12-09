"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
}: SectionHeaderProps) {
  return (
    <Reveal className="max-w-2xl">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.16em] ${
          dark ? "text-ifs-cyan-light" : "text-ifs-blue"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.16] ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
            dark ? "text-slate-300" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
