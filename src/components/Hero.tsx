"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, CheckCircle2, Cpu, Globe, Smartphone, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

const WORKBENCH_TABS = [
  {
    id: "ai",
    label: "AI & Webhooks",
    icon: Cpu,
    title: "2io Automation Pipeline",
    status: "LIVE · 200 OK",
    steps: [
      { tag: "TRIGGER", text: "WhatsApp Cloud API Webhook", latency: "14ms" },
      { tag: "PROCESS", text: "FastAPI + LLM Intent Router", latency: "180ms" },
      { tag: "DISPATCH", text: "Template Campaign & Analytics", latency: "42ms" },
    ],
    footer: "Docker · Nginx · PostgreSQL · Redis",
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    icon: Globe,
    title: "Production Web Architecture",
    status: "DEPLOYED",
    steps: [
      { tag: "CLIENT", text: "React + TypeScript + Tailwind", latency: "SSR/CSR" },
      { tag: "GATEWAY", text: "Node.js / FastAPI REST + JWT", latency: "28ms" },
      { tag: "STORAGE", text: "PostgreSQL + AWS S3 Buckets", latency: "99.9%" },
    ],
    footer: "CI/CD · Jenkins · Ubuntu Linux",
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    icon: Smartphone,
    title: "Cross-Platform Craft",
    status: "60 FPS",
    steps: [
      { tag: "UI", text: "Flutter & React Native Views", latency: "Native" },
      { tag: "SYNC", text: "Offline-First State & Notes", latency: "Local" },
      { tag: "API", text: "Socket.io Real-Time Updates", latency: "Live" },
    ],
    footer: "BroNotes · 2io Mobile Features",
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState(WORKBENCH_TABS[0]);

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Editorial Pitch */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-forest/25 bg-forest/10 px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-forest">
                {PROFILE.availability}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease }}
              className="font-serif text-[2.5rem] leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem]"
            >
              <span className="block">
                Building <span className="italic text-terracotta">intelligent</span>
              </span>
              <span className="block">products that actually ship.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              I&apos;m <span className="font-semibold text-ink">{PROFILE.name}</span> — a{" "}
              {PROFILE.title} &amp; Web Developer in Kakinada, crafting full-stack web apps,
              mobile experiences, and LLM-powered automation with TypeScript, Python, React, and
              FastAPI.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper-card transition-all duration-300 hover:bg-terracotta"
              >
                <span>See Live Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper-card px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:border-ink"
              >
                <span>Hire / Freelance</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column — Interactive Engineering Workbench */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-rule bg-paper-card shadow-xl shadow-ink/5">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-rule bg-paper-elevated/60 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-terracotta" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    System Workbench
                  </span>
                </div>
                <span className="rounded-full bg-forest/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-forest">
                  {activeTab.status}
                </span>
              </div>

              {/* Interactive Mode Switcher */}
              <div className="grid grid-cols-3 gap-1 border-b border-rule bg-paper/60 p-1.5">
                {WORKBENCH_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab.id === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab)}
                      className={`relative flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                        isActive ? "text-paper-card" : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="workbench-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-ink"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10 truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Pipeline Visualization */}
              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="font-serif text-2xl text-ink">{activeTab.title}</p>

                    <div className="mt-5 space-y-3">
                      {activeTab.steps.map((step, i) => (
                        <div
                          key={step.tag}
                          className="flex items-center justify-between rounded-2xl border border-rule bg-paper p-3.5"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-terracotta/15 font-mono text-[10px] font-semibold text-terracotta">
                              0{i + 1}
                            </span>
                            <div>
                              <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                                {step.tag}
                              </span>
                              <span className="text-xs font-medium text-ink sm:text-sm">
                                {step.text}
                              </span>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-forest">
                            <CheckCircle2 className="h-3 w-3" />
                            {step.latency}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-rule pt-4 font-mono text-[11px] text-ink-subtle">
                      <span>{activeTab.footer}</span>
                      <span className="text-terracotta">Prasanth.sys</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
