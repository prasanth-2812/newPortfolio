import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AmbientBackground from "@/components/AmbientBackground";
import { PROFILE } from "@/data/portfolio";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://prasanthkathi.vercel.app";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#111110" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prasanth Kathi — Web Developer & Software / AI Engineer in Kakinada",
    template: "%s | Prasanth Kathi",
  },
  description:
    "Prasanth Kathi is a full-stack web developer and Software & AI Engineer based in Kakinada, Andhra Pradesh, building production websites, Next.js apps, FastAPI backends, and LLM automation.",
  keywords: [
    "Prasanth Kathi",
    "Kathi Prasanth",
    "Prasanth Kathi Portfolio",
    "Prasanth Kathi Resume",
    "Prasanth Kathi Software Engineer",
    "Prasanth Kathi AI Engineer",
    "Web developers in Kakinada",
    "Web developer in Kakinada",
    "Best web developer in Kakinada",
    "Freelance web developer Kakinada",
    "Website designer in Kakinada",
    "Web development services Kakinada",
    "Software developer in Kakinada",
    "Web developers in Andhra Pradesh",
    "Full-Stack Developer India",
    "AI Engineer India",
    "Next.js React TypeScript Developer",
    "FastAPI Python Developer",
    "LLM Workflow Automation",
    "WhatsApp Cloud API Developer",
    "Technical SEO Developer",
    "2io platform",
    "Best Technologies Kakinada",
  ],
  authors: [{ name: "Prasanth Kathi", url: siteUrl }],
  creator: "Prasanth Kathi",
  publisher: "Prasanth Kathi",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Prasanth Kathi",
    title: "Prasanth Kathi — Web Developer & Software / AI Engineer in Kakinada",
    description:
      "Full-stack web developer & AI Engineer in Kakinada, Andhra Pradesh shipping production websites, web apps, and LLM automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasanth Kathi — Web Developer & AI Engineer in Kakinada",
    description:
      "Official portfolio of Prasanth Kathi — Web Developer & Software/AI Engineer in Kakinada.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: PROFILE.name,
        alternateName: ["prasanthkathi", "Kathi Prasanth"],
        url: siteUrl,
        email: PROFILE.email,
        telephone: PROFILE.phone,
        jobTitle: "Web Developer & Software / AI Engineer",
        description: PROFILE.subBio,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kakinada",
          addressRegion: "Andhra Pradesh",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "Tanasvi Technologies Pvt Ltd",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Kakinada Institute of Technological Sciences Engineering College (JNTUK)",
        },
        sameAs: [PROFILE.linkedin, PROFILE.github],
        knowsAbout: [
          "Web Development",
          "TypeScript",
          "Python",
          "React",
          "Next.js",
          "FastAPI",
          "Node.js",
          "LLM Integrations",
          "WhatsApp Cloud API",
          "Docker",
          "Flutter",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: "Prasanth Kathi — Web Development & AI Engineering",
        url: siteUrl,
        telephone: PROFILE.phone,
        email: PROFILE.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kakinada",
          addressRegion: "Andhra Pradesh",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Kakinada" },
          { "@type": "State", name: "Andhra Pradesh" },
          { "@type": "Country", name: "India" },
        ],
        serviceType: "Web Development, Full-Stack Applications, AI Workflow Automation",
        provider: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Prasanth Kathi — Web Developer & Portfolio",
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-paper text-ink antialiased selection:bg-terracotta selection:text-paper-card">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AmbientBackground />
        <div className="paper-grain" aria-hidden="true" />
        <div className="relative z-10">
          <SmoothScroll>{children}</SmoothScroll>
        </div>
      </body>
    </html>
  );
}
