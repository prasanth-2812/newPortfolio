"use client";

import { ProjectDeck, type Project } from "@/components/ui/scroll-stacking-cards";

function makeCapabilityCardSvg({
  index,
  eyebrow,
  titleLine1,
  titleLine2,
  desc,
  pills,
  bg,
  fg,
  muted,
  accent,
}: {
  index: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
  pills: string[];
  bg: string;
  fg: string;
  muted: string;
  accent: string;
}) {
  const pillSvg = pills
    .map((pill, i) => {
      const x = 84 + i * 310;
      return `
        <rect x="${x}" y="530" width="290" height="52" rx="26" fill="${fg}" fill-opacity="0.08" stroke="${fg}" stroke-opacity="0.18"/>
        <text x="${x + 145}" y="562" text-anchor="middle" font-family="monospace" font-size="18" fill="${fg}">${pill}</text>
      `;
    })
    .join("");

  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
      <rect width="1280" height="720" fill="${bg}"/>
      <circle cx="1120" cy="140" r="240" fill="${accent}" fill-opacity="0.16"/>
      <line x1="84" y1="120" x2="1196" y2="120" stroke="${fg}" stroke-opacity="0.15"/>
      <text x="84" y="96" font-family="monospace" font-size="20" letter-spacing="3" fill="${accent}">${index} / ${eyebrow}</text>
      <text x="1196" y="96" text-anchor="end" font-family="monospace" font-size="18" fill="${muted}">FREELANCE &amp; TEAMS</text>
      <text x="84" y="255" font-family="Georgia, serif" font-size="76" fill="${fg}">${titleLine1}</text>
      <text x="84" y="340" font-family="Georgia, serif" font-style="italic" font-size="76" fill="${accent}">${titleLine2}</text>
      <text x="84" y="430" font-family="sans-serif" font-size="26" fill="${muted}">${desc}</text>
      ${pillSvg}
    </svg>`
  )}`;
}

const CAPABILITY_DECK: Project[] = [
  {
    name: "AI & LLM Automation",
    summary:
      "Turn LLM capabilities into dependable internal tools, prompt pipelines, and automated business workflows.",
    url: "#contact",
    display: "Book AI Build",
    accent: "#C85A32",
    image: makeCapabilityCardSvg({
      index: "01",
      eyebrow: "AI ENGINEERING",
      titleLine1: "AI &amp; LLM Workflow",
      titleLine2: "Automation",
      desc: "Production prompt pipelines, agentic tools &amp; webhook orchestration.",
      pills: ["LLM API Integrations", "Webhook Pipelines", "Internal AI Tools"],
      bg: "#181816",
      fg: "#FAF8F3",
      muted: "#B0AAA0",
      accent: "#E07048",
    }),
  },
  {
    name: "Full-Stack Products",
    summary:
      "End-to-end product engineering from crisp interfaces to resilient backend APIs and mobile apps.",
    url: "#contact",
    display: "Start a Product",
    accent: "#2B4C3F",
    image: makeCapabilityCardSvg({
      index: "02",
      eyebrow: "PRODUCT ENGINEERING",
      titleLine1: "Full-Stack Web",
      titleLine2: "&amp; Mobile Apps",
      desc: "From Next.js &amp; TypeScript frontends to FastAPI &amp; Flutter apps.",
      pills: ["Next.js &amp; TypeScript", "FastAPI &amp; Node.js", "Flutter &amp; RN"],
      bg: "#2B4C3F",
      fg: "#F4F1EA",
      muted: "#C8D8D0",
      accent: "#F4F1EA",
    }),
  },
  {
    name: "APIs & Cloud Infra",
    summary:
      "Connect your product with WhatsApp Cloud API, third-party services, and containerized cloud deployments.",
    url: "#contact",
    display: "Discuss Architecture",
    accent: "#C85A32",
    image: makeCapabilityCardSvg({
      index: "03",
      eyebrow: "INTEGRATIONS &amp; CLOUD",
      titleLine1: "API Integrations &amp;",
      titleLine2: "Cloud Deployments",
      desc: "WhatsApp Cloud API, Dockerized services, Nginx &amp; AWS S3.",
      pills: ["WhatsApp Cloud API", "Docker &amp; Nginx", "Postgres &amp; Redis"],
      bg: "#ECE7DC",
      fg: "#181816",
      muted: "#5C5952",
      accent: "#C85A32",
    }),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="border-t border-rule pt-20 md:pt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-forest">
              02 / Capabilities &amp; Freelance
            </span>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              What I build for teams &amp; clients
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ink-muted">
            Scroll through the deck to explore services &amp; deliverables.
          </p>
        </div>
      </div>

      <ProjectDeck projects={CAPABILITY_DECK} ground="var(--paper)" />
    </section>
  );
}
