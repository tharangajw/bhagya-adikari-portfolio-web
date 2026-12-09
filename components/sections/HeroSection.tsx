"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { PROFILE } from "@/lib/portfolio-data";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[90svh] lg:h-dvh lg:max-h-dvh flex items-center overflow-hidden bg-navy-950 text-white"
    >
      {/* Full-bleed hero-img.png background */}
      <Image
        src="/hero-img.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center sm:object-right opacity-95"
      />

      {/* Left-to-right midnight-violet readability scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a0217]/95 via-[#0a0217]/75 to-[#0a0217]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0a0217] via-transparent to-[#0a0217]/60"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-20 pb-32 lg:pt-16 lg:pb-40">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs sm:text-sm font-medium tracking-wide text-ifs-cyan-light"
          >
            {PROFILE.currentRole} · {PROFILE.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Turning <span className="text-ifs-cyan-light">Business</span>{" "}
            Challenges Into{" "}
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-ifs-blue"
              />
              <span>Practical</span>
            </span>{" "}
            Solutions.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed"
          >
            <strong className="font-semibold text-white">
              ERP, Business Analysis &amp; Software Engineering
            </strong>{" "}
            — I&apos;m Bhagya Adikari, a final-year Software Engineering
            undergraduate at SLIIT with hands-on IFS Cloud experience across
            procurement, order management, PL/SQL business logic, and UAT
            delivery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-ifs-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ifs-blue-hover"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Let&apos;s Connect</span>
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
