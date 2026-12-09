import { CheckCircle2 } from "lucide-react";
import { CAREER_FOCUSES } from "@/lib/portfolio-data";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 lg:py-24 bg-surface-50 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="About"
          title="Understanding business operations. Building reliable technology."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Clean 2-paragraph narrative + 3-point quick facts */}
          <Reveal className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-ink-secondary">
              I work at the intersection of business operations and software
              engineering. Rather than treating technology as isolated code, I
              start by understanding how a business process runs, where gaps
              occur, and what stakeholders need from a system.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-ink-secondary">
              As an Undergraduate Trainee Software Engineer at{" "}
              <strong className="font-semibold text-navy-900">IFS</strong>, I
              analyze requirements and customize IFS Cloud procurement and order
              management workflows using PL/SQL, alongside UAT validation and
              production support. Previously, I interned at{" "}
              <strong className="font-semibold text-navy-900">
                Sri Lankan Airlines
              </strong>{" "}
              on C# and ASP.NET applications while completing my final-year
              Software Engineering degree at{" "}
              <strong className="font-semibold text-navy-900">SLIIT</strong>.
            </p>

            {/* Clean 3-column summary */}
            <div className="pt-6 mt-6 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                  Current Role
                </p>
                <p className="mt-1 text-sm font-medium text-navy-900">
                  Trainee Software Engineer, IFS
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                  Previous
                </p>
                <p className="mt-1 text-sm font-medium text-navy-900">
                  Intern, Sri Lankan Airlines
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                  Education
                </p>
                <p className="mt-1 text-sm font-medium text-navy-900">
                  BSc (Hons) IT, SLIIT (Final Year)
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Clean, ordered target roles */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-xl border border-border-subtle bg-white p-6">
              <h3 className="font-display text-base font-bold text-navy-900">
                Where I Add Value
              </h3>

              <ul className="mt-4 space-y-4">
                {CAREER_FOCUSES.map((item) => (
                  <li key={item.role} className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-4 w-4 text-ifs-blue shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-navy-900">
                        {item.role}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
