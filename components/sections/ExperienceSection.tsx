import { Users } from "lucide-react";
import { EXPERIENCES } from "@/lib/portfolio-data";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 lg:py-24 bg-ifs-midnight text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Stakeholder collaboration and enterprise ERP delivery in practice."
          description="How my engineering roles built hands-on experience in cross-functional demos, requirements alignment, user documentation, UAT validation, and dependable support."
          dark
        />

        <div className="mt-12 divide-y divide-white/10">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal
              key={exp.id}
              delay={idx * 0.06}
              className="py-10 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ifs-cyan-light">
                    {exp.period}
                  </p>
                  {exp.current ? (
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                      Current
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {exp.company}
                </h3>
                <p className="mt-1 text-base font-medium text-slate-200">
                  {exp.role}
                </p>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {exp.domain}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-5">
                {/* People & Stakeholder Impact Callout */}
                <div className="flex items-start gap-3 rounded-xl border border-ifs-cyan-light/25 bg-white/6 px-4 py-3 backdrop-blur-xs">
                  <Users
                    className="h-4 w-4 text-ifs-cyan-light shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ifs-cyan-light">
                      People &amp; Stakeholder Scope
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-white">
                      {exp.peopleHighlight}
                    </p>
                  </div>
                </div>

                <p className="text-base text-slate-200 leading-relaxed">
                  {exp.overview}
                </p>

                <ul className="space-y-2.5">
                  {exp.contributions.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed"
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-ifs-cyan-light shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap gap-2">
                  {exp.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/6 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
