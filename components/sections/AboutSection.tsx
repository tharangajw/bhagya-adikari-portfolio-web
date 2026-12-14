"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Handshake,
  Sparkles,
  Users,
} from "lucide-react";
import { CAREER_FOCUSES, COLLABORATION_PILLARS } from "@/lib/portfolio-data";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

const PILLAR_ICONS = {
  users: Users,
  bridge: Handshake,
  compass: Compass,
} as const;

export function AboutSection() {
  const [activeFocusId, setActiveFocusId] = useState<string>(
    CAREER_FOCUSES[0].id
  );
  const activeFocus =
    CAREER_FOCUSES.find((item) => item.id === activeFocusId) ??
    CAREER_FOCUSES[0];

  return (
    <section
      id="about"
      className="py-20 lg:py-24 bg-surface-warm border-b border-border-subtle"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="About & Direction"
          title="Engineering roots. People-first impact."
          description="Moving from behind-the-scenes coding toward collaborative, client-facing, and delivery roles where communication and technical understanding work hand in hand."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Narrative + Quick Credentials */}
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-ink-secondary">
              The most rewarding part of my engineering journey hasn&apos;t just
              been writing code—it&apos;s been sitting with stakeholders,
              understanding how real teams work, mapping out where friction
              lives, and guiding everyone smoothly to a solution that genuinely
              helps them.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-ink-secondary">
              As an Undergraduate Trainee Software Engineer at{" "}
              <strong className="font-semibold text-navy-900">IFS</strong>, I
              collaborate across business and technical teams on IFS Cloud
              procurement and order management—leading through requirements
              analysis, agile solution demos, UAT validation, and live
              production support. Combined with my internship at{" "}
              <strong className="font-semibold text-navy-900">
                Sri Lankan Airlines
              </strong>
              , my final-year Software Engineering degree at{" "}
              <strong className="font-semibold text-navy-900">SLIIT</strong>,
              and an{" "}
              <strong className="font-semibold text-navy-900">
                Advanced Certification in HRM (CIPM)
              </strong>
              , I bring both people empathy and technical credibility to the
              table.
            </p>

            {/* Clean 3-column summary */}
            <div className="pt-6 mt-6 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                  Technical Base
                </p>
                <p className="mt-1 text-sm font-semibold text-navy-900">
                  IFS Cloud &amp; Enterprise ERP
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Trainee SE · Previously Sri Lankan Airlines
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                  People Qualification
                </p>
                <p className="mt-1 text-sm font-semibold text-navy-900">
                  ACHRM, CIPM Sri Lanka
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Human Resource Management
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                  Degree
                </p>
                <p className="mt-1 text-sm font-semibold text-navy-900">
                  BSc (Hons) IT, SLIIT
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Software Engineering (Final Year)
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Interactive Target People-Oriented Roles Panel */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-7 card-elevated">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                    Target Roles
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
                    Where I&apos;m Growing Next
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-ifs-blue-soft px-3 py-1 text-xs font-semibold text-ifs-blue">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />3 Focus Tracks
                </span>
              </div>

              {/* Interactive Role Track Tabs */}
              <div
                role="tablist"
                aria-label="Target people-oriented role tracks"
                className="mt-5 flex flex-wrap gap-2"
              >
                {CAREER_FOCUSES.map((item) => {
                  const isActive = item.id === activeFocus.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFocusId(item.id)}
                      className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-navy-900 text-white shadow-sm"
                          : "border border-border-subtle bg-surface-50 text-ink-secondary hover:border-ifs-blue/40 hover:text-navy-900"
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Track Spotlight Card */}
              <div
                role="tabpanel"
                className="mt-5 rounded-xl border border-ifs-blue/15 bg-gradient-to-br from-surface-50 via-white to-warm-peach/60 p-5"
              >
                <span className="inline-block rounded-md bg-ifs-blue-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ifs-blue">
                  {activeFocus.tier}
                </span>
                <h4 className="mt-2.5 font-display text-base sm:text-lg font-bold text-navy-900 leading-snug">
                  {activeFocus.role}
                </h4>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  {activeFocus.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeFocus.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3 py-1 text-xs font-medium text-navy-900"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-ifs-blue shrink-0"
                        aria-hidden="true"
                      />
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              {/* Compact overview of all 3 tracks + Engineering Edge note */}
              <div className="mt-5 pt-4 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-ink-muted leading-relaxed">
                  <strong className="font-semibold text-navy-900">
                    My advantage:
                  </strong>{" "}
                  Real ERP engineering depth means I communicate effortlessly
                  with both non-technical clients and developers.
                </p>
                <a
                  href="#contact"
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-ifs-blue hover:text-ifs-blue-hover transition-colors"
                >
                  <span>Discuss a role</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 3-Pillar "How I Bridge People & Technology" Strip */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {COLLABORATION_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <Reveal key={pillar.id} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-border-subtle bg-white p-6 card-elevated transition-colors hover:border-ifs-blue/35">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ifs-blue-soft text-ifs-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
