import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, ShieldAlert, Users } from "lucide-react";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { PROFILE, PROJECTS } from "@/lib/portfolio-data";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    return {
      title: `Project Not Found — ${PROFILE.name}`,
    };
  }

  return {
    title: `${project.title} — ${PROFILE.name}`,
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.id === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-surface-0">
        {/* Dark Header Banner */}
        <section className="bg-ifs-midnight text-white pt-28 pb-16 border-b border-white/10">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ifs-cyan-light">
                Project {project.index} · {project.category}
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
                {project.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
                {project.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Project Hero Visual & Case Study Body */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
            {/* Project Visual */}
            <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl border border-border-subtle bg-navy-900 shadow-lg">
              <Image
                src={project.image}
                alt={`${project.title} visual`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>

            {/* Stakeholder & People Impact */}
            <div className="rounded-2xl border border-ifs-blue/20 bg-gradient-to-r from-ifs-blue-soft/75 via-surface-50 to-warm-peach/70 p-6 sm:p-7 flex items-start gap-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-ifs-blue shadow-xs shrink-0">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                  People &amp; Stakeholder Impact
                </h2>
                <p className="mt-1.5 text-base font-medium text-navy-900 leading-relaxed">
                  {project.stakeholderValue}
                </p>
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-xl border border-border-subtle bg-surface-50 p-6 sm:p-7">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-ifs-blue">
                  Problem Statement
                </h2>
                <p className="mt-3 text-base text-ink-secondary leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-50 p-6 sm:p-7">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-ifs-cyan">
                  Solution Overview
                </h2>
                <p className="mt-3 text-base text-ink-secondary leading-relaxed">
                  {project.solutionOverview}
                </p>
              </div>
            </div>

            {/* Key Features & Contributions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900 mb-4">
                  Key Features
                </h2>
                <ul className="space-y-3">
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm sm:text-base text-ink-secondary leading-relaxed"
                    >
                      <span
                        className="mt-2 h-2 w-2 rounded-full bg-ifs-blue shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-navy-900 mb-4">
                  My Contributions
                </h2>
                <ul className="space-y-3">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-ink-secondary leading-relaxed"
                    >
                      <span className="text-ifs-blue font-semibold">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {project.disclaimer ? (
              <div className="flex items-start gap-3 rounded-xl border border-ifs-blue/25 bg-ifs-blue-soft/70 p-4 text-sm text-navy-900">
                <ShieldAlert
                  className="h-5 w-5 text-ifs-blue shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{project.disclaimer}</span>
              </div>
            ) : null}

            {/* Technologies Used */}
            <div className="pt-8 border-t border-border-subtle">
              <h2 className="font-display text-lg font-bold text-navy-900 mb-4">
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-surface-50 px-3 py-1.5 text-sm font-medium text-navy-900"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {(project.githubUrl || project.liveDemoUrl) ? (
              <div className="flex flex-wrap gap-4 pt-2">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ifs-blue transition-colors"
                  >
                    <span>View on GitHub</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border-subtle px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-ifs-blue hover:text-ifs-blue transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}

            {/* Next Project Navigation */}
            <div className="pt-10 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <Link
                href="/#projects"
                className="text-sm font-medium text-ink-muted hover:text-ifs-blue transition-colors"
              >
                ← All Projects
              </Link>

              <Link
                href={`/projects/${nextProject.id}`}
                className="group inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface-50 px-5 py-3 text-sm font-semibold text-navy-900 hover:border-ifs-blue hover:text-ifs-blue transition-colors"
              >
                <span>Next: {nextProject.title}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
