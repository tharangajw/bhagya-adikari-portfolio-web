import Image from "next/image";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />

        {/* Overlapping Open Source Projects & Volunteering Banner */}
        <div className="relative z-20 flow-root bg-surface-warm">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 -mt-16 sm:-mt-20 lg:-mt-24">
            <a
              href="#contact"
              aria-label="Open Source Projects & Volunteering — Click to go to Contact section"
              className="block overflow-hidden rounded-t-2xl rounded-b-none border border-b-0 border-white/15 bg-navy-950 shadow-2xl"
            >
              <Image
                src="/Open Source Projects & Volunteering.png"
                alt="Open Source Projects and Volunteering — Contribute, Collaborate, Make an Impact. Let's Connect."
                width={1600}
                height={520}
                className="w-full h-auto object-cover"
              />
            </a>
          </div>
        </div>

        <AboutSection />
        <ExpertiseSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
