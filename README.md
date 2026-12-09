# Bhagya Adikari — Professional Portfolio

An IFS-inspired enterprise technology portfolio for **Bhagya Adikari** (Undergraduate Trainee Software Engineer – IFS | BSc (Hons) in IT specializing in Software Engineering – SLIIT, Final Year), built with Next.js App Router, TypeScript, Tailwind CSS, Motion, and Lucide React.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Motion for React (`motion/react`) with `reducedMotion="user"` support
- **Icons:** Lucide React

## Project Structure

- `app/` — Root layout, metadata, global styles, and main page (`app/page.tsx`)
- `components/ui/` — Shared navigation (`Navbar.tsx`), `Footer.tsx`, and motion primitives (`MotionPrimitives.tsx`)
- `components/sections/` — `HeroSection.tsx`, `AboutSection.tsx`, `ExpertiseSection.tsx`, `ExperienceSection.tsx`, `ProjectsSection.tsx`, `ProjectDiagrams.tsx`, `EducationSection.tsx`, `ContactSection.tsx`
- `lib/portfolio-data.ts` — Centralized, typed profile, experience, skills, projects, and education data
- `public/Bhagya-Adikari-CV.pdf` — Downloadable CV PDF

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Customization

- **LinkedIn & GitHub URLs:** Update `linkedinUrl` and `githubUrl` in `lib/portfolio-data.ts`.
- **CV File:** Replace `public/Bhagya-Adikari-CV.pdf` if updating the downloadable resume.
