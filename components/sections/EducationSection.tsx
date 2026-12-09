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
          title="Academic foundation and continuous learning."
          description="Software engineering education paired with HRM, cloud DevOps, AI/ML, and business intelligence coursework."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Reveal>
            <div className="rounded-xl border border-border-subtle bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 pb-4 border-b border-border-subtle">
                <GraduationCap
                  className="h-5 w-5 text-ifs-blue"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Education
                </h3>
              </div>

              <div className="divide-y divide-border-subtle">
                {EDUCATION.map((item) => (
                  <div key={item.qualification} className="py-5 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-display text-base font-semibold text-navy-900 leading-snug">
                          {item.qualification}
                        </h4>
                        <p className="mt-1 text-sm text-ink-muted">
                          {item.institution}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md bg-ifs-blue-soft px-2.5 py-1 text-xs font-medium text-ifs-blue">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-xl border border-border-subtle bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 pb-4 border-b border-border-subtle">
                <Award className="h-5 w-5 text-ifs-cyan" aria-hidden="true" />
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
                    <span className="shrink-0 rounded-md border border-border-subtle bg-surface-50 px-2.5 py-1 text-xs font-medium text-ink-secondary">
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
