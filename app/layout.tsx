import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { PageLoader } from "@/components/ui/PageLoader";
import { PROFILE } from "@/lib/portfolio-data";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — Business Analysis, ERP & Software Engineering Portfolio`,
  description:
    "Portfolio of Bhagya Adikari, Undergraduate Trainee Software Engineer at IFS and final-year Software Engineering undergraduate at SLIIT. Specializing in ERP workflows, business requirements analysis, and enterprise software solutions.",
  keywords: [
    "Bhagya Adikari",
    "Business Analyst",
    "ERP Functional Consultant",
    "IFS Cloud",
    "Software Engineer",
    "SLIIT",
    "Portfolio",
    "Sri Lanka",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — Enterprise ERP, Business Analysis & Software Engineering`,
    description: PROFILE.centralMessage,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Business Analysis, ERP & Software Engineering`,
    description: PROFILE.centralMessage,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface-0 text-ink-primary selection:bg-ifs-blue/15 selection:text-ifs-blue">
        <MotionConfig reducedMotion="user">
          <PageLoader />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
