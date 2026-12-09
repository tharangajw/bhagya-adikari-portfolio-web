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
          title="Enterprise ERP delivery and software engineering in practice."
          description="Connecting business requirements, ERP functional logic, technical documentation, and production system stability."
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
                <p className="text-xs font-semibold uppercase tracking-wider text-ifs-cyan-light">
                  {exp.period}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                  {exp.company}
                </h3>
                <p className="mt-1 text-base font-medium text-slate-200">
                  {exp.role}
                </p>
                <p className="mt-2 text-xs text-slate-400">{exp.domain}</p>
              </div>

              <div className="lg:col-span-8 space-y-5">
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
                      className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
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
