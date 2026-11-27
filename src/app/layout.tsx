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
    default: "Prasanth Kathi — Software & AI Engineer | Full-Stack Developer",
    template: "%s | Prasanth Kathi",
  },
  description:
    "Official portfolio of Prasanth Kathi — Software & AI Engineer building production web, mobile, and LLM-powered automation systems using TypeScript, Python, React, Next.js, and FastAPI.",
  keywords: [
    "Prasanth Kathi",
    "Prasanth Kathi Portfolio",
    "Prasanth Kathi Software Engineer",
    "Prasanth Kathi AI Engineer",
    "Full-Stack Developer India",
    "FastAPI React TypeScript Developer",
    "WhatsApp Cloud API Developer",
    "2io platform",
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
    title: "Prasanth Kathi — Software & AI Engineer",
    description:
      "Software & AI Engineer shipping production web, mobile, and LLM automation systems with TypeScript, Python, React, and FastAPI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasanth Kathi — Software & AI Engineer",
    description:
      "Official portfolio of Prasanth Kathi — Software & AI Engineer.",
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
        jobTitle: "Software & AI Engineer",
        description: PROFILE.subBio,
        address: {
          "@type": "PostalAddress",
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
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Prasanth Kathi — Portfolio",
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
