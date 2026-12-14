import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/lib/portfolio-data";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 lg:py-24 bg-surface-0 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Education & Certifications"
          title="Combining people management with software engineering."
          description="A rare blend of formal Human Resource Management training, a final-year Software Engineering degree, and continuous Business Intelligence & Cloud learning."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Reveal>
            <div className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-7 card-elevated">
              <div className="flex items-center gap-2.5 pb-4 border-b border-border-subtle">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ifs-blue-soft text-ifs-blue">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Education &amp; Formal Qualifications
                </h3>
              </div>

              <div className="divide-y divide-border-subtle">
                {EDUCATION.map((item) => {
                  const isPeopleTrack = item.focusTag
                    .toLowerCase()
                    .includes("people");
                  return (
                    <div key={item.qualification} className="py-5 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            isPeopleTrack
                              ? "bg-warm-rose-soft text-warm-rose"
                              : "bg-surface-100 text-navy-900"
                          }`}
                        >
                          {item.focusTag}
                        </span>
                        <span className="shrink-0 rounded-full bg-ifs-blue-soft px-2.5 py-0.5 text-xs font-medium text-ifs-blue">
                          {item.status}
                        </span>
                      </div>

                      <h4 className="font-display text-base font-semibold text-navy-900 leading-snug">
                        {item.qualification}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-ink-secondary">
                        {item.institution}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {item.relevanceNote}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-7 card-elevated">
              <div className="flex items-center gap-2.5 pb-4 border-b border-border-subtle">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-ifs-cyan">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Certifications &amp; Courses
                </h3>
              </div>

              <div className="divide-y divide-border-subtle">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-5 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-display text-base font-semibold text-navy-900 leading-snug">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-sm text-ink-muted">
                        Issued by {cert.provider}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-border-subtle bg-surface-50 px-3 py-1 text-xs font-medium text-ink-secondary">
                      {cert.provider}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
