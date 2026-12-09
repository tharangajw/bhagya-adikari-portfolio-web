import { SKILL_CATEGORIES } from "@/lib/portfolio-data";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

const CATEGORY_CONTEXT_NOTE: Record<string, string> = {
  "business-analysis": "Applied professionally at IFS and in academic delivery.",
  "erp-enterprise": "Applied professionally in IFS Cloud production & UAT environments.",
  "software-engineering":
    "Oracle PL/SQL, C#, & ASP.NET applied professionally; Java, React, Node.js & containers in academic projects and coursework.",
  "data-bi":
    "Analytical thinking and validation applied professionally; BI coursework via Udemy.",
};

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="py-20 lg:py-24 bg-surface-0 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Expertise & Skills"
          title="Capabilities across business analysis, ERP systems, and software engineering."
          description="Organized clearly by domain, distinguishing hands-on enterprise experience from academic projects and formal coursework."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.05}>
              <article className="h-full rounded-xl border border-border-subtle bg-white p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                    {category.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-navy-900">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {category.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <ul className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="rounded-md border border-border-subtle bg-surface-50 px-3 py-1.5 text-sm font-medium text-navy-900"
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-ink-subtle border-t border-border-subtle pt-3">
                    {CATEGORY_CONTEXT_NOTE[category.id]}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
