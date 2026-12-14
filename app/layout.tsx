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
  title: `${PROFILE.name} — Business Analysis, ERP Consulting, Customer Success & Agile Delivery`,
  description:
    "Portfolio of Bhagya Adikari — transitioning from Software Engineering at IFS into people-oriented tech roles including Business Analysis, ERP Functional Consulting, Customer Success, and Agile Delivery.",
  keywords: [
    "Bhagya Adikari",
    "Business Analyst",
    "ERP Functional Consultant",
    "Customer Success",
    "Implementation Consultant",
    "Agile Delivery",
    "Scrum Master",
    "IFS Cloud",
    "SLIIT",
    "CIPM ACHRM",
    "Sri Lanka",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — Bridging People, Business Goals & Practical Technology`,
    description: PROFILE.centralMessage,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Business Analysis, ERP Consulting & People-Oriented Tech Roles`,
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
