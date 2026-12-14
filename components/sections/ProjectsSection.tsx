import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { PROJECTS } from "@/lib/portfolio-data";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-20 lg:py-24 bg-surface-warm border-b border-border-subtle"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Case Studies & Projects"
          title="Technology shaped around real people and operational workflows."
          description="Explore how each project aligns stakeholders, simplifies everyday decisions, and connects human needs with reliable software."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <article className="group h-full rounded-2xl border border-border-subtle bg-white overflow-hidden flex flex-col card-elevated transition-all duration-200 hover:border-ifs-blue/50 hover:-translate-y-0.5">
                {/* Project Creative Image */}
                <Link
                  href={`/projects/${project.id}`}
                  className="relative block aspect-16/10 w-full overflow-hidden bg-navy-900"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} illustration`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-103"
                  />
                </Link>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-navy-900 leading-snug group-hover:text-ifs-blue transition-colors">
                      <Link href={`/projects/${project.id}`}>
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-ink-muted leading-relaxed line-clamp-3">
                      {project.subtitle}
                    </p>

                    {/* People & Stakeholder Impact snippet */}
                    <div className="mt-4 rounded-xl border border-ifs-blue/15 bg-surface-50 p-3 flex items-start gap-2.5">
                      <Users
                        className="h-4 w-4 text-ifs-blue shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {project.stakeholderValue}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border-subtle bg-surface-50 px-2.5 py-0.5 text-xs font-medium text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 ? (
                        <span className="rounded-full border border-border-subtle bg-surface-50 px-2.5 py-0.5 text-xs text-ink-subtle">
                          +{project.technologies.length - 4}
                        </span>
                      ) : null}
                    </div>

                    <div className="pt-3 border-t border-border-subtle">
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ifs-blue hover:text-ifs-blue-hover transition-colors"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
