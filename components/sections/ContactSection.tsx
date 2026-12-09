import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/lib/portfolio-data";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

export function ContactSection() {
  const socialLinks = [
    {
      label: "LinkedIn",
      href: PROFILE.linkedinUrl,
      icon: LinkedInIcon,
      placeholder: "Profile URL configurable in lib/portfolio-data.ts",
    },
    {
      label: "GitHub",
      href: PROFILE.githubUrl,
      icon: GitHubIcon,
      placeholder: "Profile URL configurable in lib/portfolio-data.ts",
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-24 bg-ifs-midnight text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Contact"
              title="Let's turn ideas into meaningful solutions."
              description="Whether you're looking for someone who understands business requirements, supports enterprise systems, or builds reliable software, I'd love to connect."
              dark
            />

            <Reveal delay={0.08} className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-ifs-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ifs-blue-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an Email</span>
              </a>

              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFilename}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-ifs-cyan-light hover:bg-white/10"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </Reveal>

            {/* LinkedIn & GitHub quick buttons */}
            <Reveal delay={0.12} className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                if (social.href) {
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-ifs-cyan-light hover:bg-white/10"
                    >
                      <Icon className="h-4 w-4 text-ifs-cyan-light" aria-hidden="true" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                    </a>
                  );
                }

                return (
                  <a
                    key={social.label}
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `Request for ${social.label} Profile`
                    )}`}
                    title={social.placeholder}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-ifs-cyan-light hover:text-white"
                  >
                    <Icon className="h-4 w-4 text-ifs-cyan-light" aria-hidden="true" />
                    <span>{social.label}</span>
                    <span className="text-xs text-slate-400">· Request link</span>
                  </a>
                );
              })}
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-xl border border-white/15 bg-white/5 divide-y divide-white/10">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between gap-4 p-5 hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail
                    className="h-5 w-5 text-ifs-cyan-light shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm sm:text-base font-medium text-white truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 group-hover:text-ifs-cyan-light transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center justify-between gap-4 p-5 hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Phone
                    className="h-5 w-5 text-ifs-cyan-light shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="text-sm sm:text-base font-medium text-white">
                      {PROFILE.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 group-hover:text-ifs-cyan-light transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center gap-3.5 p-5">
                <MapPin
                  className="h-5 w-5 text-ifs-cyan-light shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm sm:text-base font-medium text-white">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
