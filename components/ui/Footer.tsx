import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { NAV_LINKS, PROFILE } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-display text-sm font-bold text-white">
            {PROFILE.name}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            {PROFILE.centralMessage}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 pl-2 border-l border-white/15">
            <a
              href={
                PROFILE.linkedinUrl ||
                `mailto:${PROFILE.email}?subject=${encodeURIComponent("Request for LinkedIn Profile")}`
              }
              target={PROFILE.linkedinUrl ? "_blank" : undefined}
              rel={PROFILE.linkedinUrl ? "noopener noreferrer" : undefined}
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={
                PROFILE.githubUrl ||
                `mailto:${PROFILE.email}?subject=${encodeURIComponent("Request for GitHub Profile")}`
              }
              target={PROFILE.githubUrl ? "_blank" : undefined}
              rel={PROFILE.githubUrl ? "noopener noreferrer" : undefined}
              aria-label="GitHub"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
