"use client";

import { useState } from "react";
import { Code2, Headset, Users, Workflow } from "lucide-react";
import { SKILL_CATEGORIES } from "@/lib/portfolio-data";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

const CATEGORY_ICONS = {
  users: Users,
  workflow: Workflow,
  headset: Headset,
  code: Code2,
} as const;

export function ExpertiseSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="expertise"
      className="py-20 lg:py-24 bg-surface-0 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Expertise & Strengths"
            title="People-first capabilities backed by real enterprise engineering."
            description="Leading with stakeholder collaboration, business analysis, customer enablement, and agile delivery—supported by hands-on ERP and software fluency."
          />

          {/* Interactive Capability Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter capabilities by domain"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-navy-900 text-white shadow-xs"
                  : "border border-border-subtle bg-surface-50 text-ink-secondary hover:border-ifs-blue/40 hover:text-navy-900"
              }`}
            >
              All Capabilities
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-ifs-blue text-white shadow-xs"
                      : "border border-border-subtle bg-surface-50 text-ink-secondary hover:border-ifs-blue/40 hover:text-navy-900"
                  }`}
                >
                  {category.filterLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? "md:grid-cols-1 max-w-3xl" : "md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon];
            const isTechnical = category.id === "technical-bi";
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <article className="h-full rounded-2xl border border-border-subtle bg-white p-6 sm:p-7 flex flex-col justify-between gap-5 card-elevated transition-colors hover:border-ifs-blue/35">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                            isTechnical
                              ? "bg-surface-100 text-navy-900"
                              : "bg-ifs-blue-soft text-ifs-blue"
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                            {category.subtitle}
                          </p>
                          <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-navy-900">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-medium text-ink-subtle">
                        {category.index}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                      {category.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <ul className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <li
                          key={skill.name}
                          className={`rounded-full border px-3 py-1.5 text-xs sm:text-sm font-medium ${
                            !isTechnical && skill.context === "Professional"
                              ? "border-ifs-blue/20 bg-ifs-blue-soft/60 text-navy-900"
                              : "border-border-subtle bg-surface-50 text-ink-secondary"
                          }`}
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-ink-subtle border-t border-border-subtle pt-3">
                      {category.contextNote}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
