"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { HERO_ROLE_PILLS, PROFILE } from "@/lib/portfolio-data";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[92svh] lg:min-h-[96svh] flex items-center overflow-hidden bg-navy-950 text-white"
    >
      {/* Full-bleed hero-img.png background */}
      <Image
        src="/hero-img.png"
        alt="Portrait of Bhagya Adikari"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center sm:object-right opacity-95"
      />

      {/* Left-to-right midnight-violet readability scrim with subtle warm glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a0217]/95 via-[#130529]/82 to-[#0a0217]/28"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0a0217] via-transparent to-[#0a0217]/60"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-24 pb-32 lg:pt-24 lg:pb-40">
        <div className="max-w-2xl">
          {/* Availability + Location pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 backdrop-blur-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availabilityBadge}
            </span>
            <span className="text-xs sm:text-sm font-medium text-slate-300">
              {PROFILE.location}
            </span>
          </motion.div>

          {/* Career Transition Context Line */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.04 }}
            className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-ifs-cyan-light"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              From <span className="text-white/95">Software Engineering at IFS</span>{" "}
              <span aria-hidden="true">→</span> Client-Facing, Advisory &amp; Delivery Roles
            </span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Bridging <span className="text-ifs-cyan-light">People</span>,{" "}
            Business Goals, and{" "}
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-gradient-to-tr from-ifs-blue to-ifs-cyan-light"
              />
              <span>Practical</span>
            </span>{" "}
            Technology.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Target People-Oriented Role Chips */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-5 flex flex-wrap gap-2"
            aria-label="Target people-oriented roles"
          >
            {HERO_ROLE_PILLS.map((role) => (
              <a
                key={role}
                href="#about"
                className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-xs transition-colors hover:border-ifs-cyan-light/60 hover:bg-white/15 hover:text-white"
              >
                {role}
              </a>
            ))}
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-ifs-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-ifs-blue/25 transition-all hover:bg-ifs-blue-hover hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Let&apos;s Start a Conversation</span>
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <span>How I Add Value</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvFilename}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-200 hover:text-white transition-colors"
            >
              <span>Download CV</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
