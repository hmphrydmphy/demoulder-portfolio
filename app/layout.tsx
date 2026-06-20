import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ScrollReveal from "@/components/ScrollReveal";
import SmoothScroll from "@/components/SmoothScroll";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // %s is replaced by each page's own title via the template
  title: {
    default: "Humps — Websites, Automations & Project Management",
    template: "%s | Humps",
  },
  description:
    "Demoulder Humphrey Pimentel (Humps) — I build websites, automate workflows, and manage projects end to end for founders, agencies, and growing teams. Remote, structured, and execution-focused.",
  keywords: [
    "Humps",
    "Demoulder Humphrey Pimentel",
    "Demoulder Humphrey",
    "Web Developer Philippines",
    "Landing Page Developer",
    "Automation Specialist",
    "GoHighLevel Specialist",
    "Workflow Automation",
    "Project Manager Philippines",
    "Remote Project Manager Philippines",
    "Technical Project Manager",
    "QA Engineer Philippines",
    "SOP Specialist",
  ],
  authors: [{ name: "Demoulder Humphrey Pimentel" }],
  creator: "Demoulder Humphrey Pimentel",
  // metadataBase is the root URL used to resolve canonical + Open Graph URLs.
  // Override per-environment with NEXT_PUBLIC_SITE_URL if the domain changes.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://humps.pro"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Humps — Websites, Automations & Project Management",
    description:
      "I build websites, automate workflows, and manage projects end to end for founders, agencies, and growing teams.",
    siteName: "Humps — Demoulder Humphrey Pimentel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Humps — Websites, Automations & Project Management",
    description:
      "Websites, automations, and project management — delivered remotely with full accountability.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <body suppressHydrationWarning>
        <SmoothScroll />
        <Navbar />
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
