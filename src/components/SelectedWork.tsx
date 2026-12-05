"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Building2,
  Layers,
  MessageSquareCode,
  ShieldCheck,
  Wallet,
  X,
} from "lucide-react";
import { PROJECTS, Project } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

function ProjectVisualPreview({ projectId }: { projectId: string }) {
  if (projectId === "2io-platform") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-rule bg-contrast-bg p-5 text-contrast-ink">
        <div className="flex items-center justify-between border-b border-contrast-ink/10 pb-3">
          <div className="flex items-center gap-2">
            <MessageSquareCode className="h-4 w-4 text-terracotta" />
            <span className="font-mono text-xs text-contrast-ink/80">2io.live · Campaign Engine</span>
          </div>
          <span className="rounded-full bg-forest/30 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            Webhook Active
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { label: "Delivered", value: "98.4%" },
            { label: "Templates", value: "Active" },
            { label: "Latency", value: "<120ms" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-contrast-ink/10 bg-contrast-ink/5 p-2.5 sm:p-3"
            >
              <p className="font-mono text-[10px] uppercase text-contrast-ink/50">{stat.label}</p>
              <p className="mt-1 font-serif text-base text-contrast-ink sm:text-xl">{stat.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl border border-contrast-ink/10 bg-contrast-ink/5 px-3.5 py-2.5 font-mono text-[11px] text-contrast-ink/75">
          <span>POST /webhooks/whatsapp → 200 OK</span>
          <Activity className="h-3.5 w-3.5 text-terracotta" />
        </div>
      </div>
    );
  }

  if (projectId === "best-technologies") {
    return (
      <div className="rounded-2xl border border-rule bg-paper-elevated/80 p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-forest">
            <Building2 className="h-4 w-4" />
            Best Technologies
          </span>
          <span className="rounded-full bg-forest/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-forest">
            Live Client Site
          </span>
        </div>
        <div className="mt-4 rounded-xl border border-rule bg-paper-card p-3 font-mono text-[11px] text-ink-muted truncate">
          besttechnologies.besttechbazar.com
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-ink-subtle">
          <span>Business Web · SEO</span>
          <span className="text-forest">● Production</span>
        </div>
      </div>
    );
  }

  if (projectId === "phishing-detector") {
    return (
      <div className="rounded-2xl border border-rule bg-paper-elevated/80 p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-forest">
            <ShieldCheck className="h-4 w-4" />
            ML URL Classifier
          </span>
          <span className="rounded-full bg-terracotta/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-terracotta">
            Real-Time Scan
          </span>
        </div>
        <div className="mt-4 rounded-xl border border-rule bg-paper-card p-3 font-mono text-xs text-ink-muted">
          https://secure-login-verify[.]example
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-rule">
            <div className="h-full w-[86%] rounded-full bg-terracotta" />
          </div>
          <span className="font-mono text-xs font-semibold text-terracotta">Risk: High</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-rule bg-paper-elevated/80 p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-terracotta">
          <Wallet className="h-4 w-4" />
          BroNotes · Flutter
        </span>
        <span className="font-mono text-[10px] text-ink-subtle">Mobile-First UX</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-rule bg-paper-card p-3">
          <p className="font-mono text-[10px] text-ink-subtle">Shared Expense</p>
          <p className="mt-1 font-serif text-lg text-ink">₹1,450</p>
        </div>
        <div className="rounded-xl border border-rule bg-paper-card p-3">
          <p className="font-mono text-[10px] text-ink-subtle">Pinned Note</p>
          <p className="mt-1 text-xs font-medium text-forest">Sprint Split ✓</p>
        </div>
      </div>
    </div>
  );
}

export default function SelectedWork() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  const featured = PROJECTS[0];
  const secondary = PROJECTS.slice(1);

  return (
    <section id="work" className="border-t border-rule py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-terracotta">
              01 / Selected Work
            </span>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Products &amp; systems in action
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ink-muted">
            Click any card to open its full architecture &amp; engineering breakdown.
          </p>
        </div>

        {/* Featured Full-Width Card */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          onClick={() => setActiveProject(featured)}
          className="group mb-6 cursor-pointer rounded-3xl border border-rule bg-paper-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-xl hover:shadow-ink/5 sm:p-8 md:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 font-mono text-xs text-ink-subtle">
                <span className="text-terracotta">{featured.index}</span>
                <span>·</span>
                <span>{featured.category}</span>
                <span>·</span>
                <span>{featured.year}</span>
              </div>
              <h3 className="mt-3 font-serif text-3xl text-ink transition-colors group-hover:text-terracotta sm:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {featured.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {featured.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-rule bg-paper px-3 py-1 font-mono text-[11px] text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                <span>Inspect Architecture</span>
                <ArrowUpRight className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProjectVisualPreview projectId={featured.id} />
            </div>
          </div>
        </motion.article>

        {/* Secondary 3-Column Visual Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondary.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease }}
              onClick={() => setActiveProject(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-rule bg-paper-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-xl hover:shadow-ink/5 sm:p-8"
            >
              <div>
                <ProjectVisualPreview projectId={project.id} />

                <div className="mt-6 flex items-center gap-2.5 font-mono text-xs text-ink-subtle">
                  <span className="text-terracotta">{project.index}</span>
                  <span>·</span>
                  <span>{project.category}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl text-ink transition-colors group-hover:text-terracotta sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-rule pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-rule bg-paper px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-terracotta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Centered Case Study Modal (Portaled to body + data-lenis-prevent for smooth internal scroll) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeProject && (
              <div
                data-lenis-prevent
                className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 md:p-10"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => setActiveProject(null)}
                  className="fixed inset-0 bg-ink/55 backdrop-blur-sm"
                />

                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeProject.title}
                  initial={{ opacity: 0, scale: 0.95, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ type: "spring", damping: 28, stiffness: 320 }}
                  className="relative z-10 flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-rule bg-paper shadow-2xl"
                >
                  {/* Sticky Modal Header */}
                  <div className="flex shrink-0 items-center justify-between gap-4 border-b border-rule bg-paper-card px-6 py-4 sm:px-8">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-terracotta/15 px-3 py-1 font-mono text-[11px] font-medium text-terracotta">
                        {activeProject.index} · {activeProject.year}
                      </span>
                      <span className="hidden font-mono text-xs uppercase tracking-wider text-ink-subtle sm:inline">
                        {activeProject.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-paper-card transition-colors hover:bg-terracotta"
                        >
                          <span>Visit Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <button
                        onClick={() => setActiveProject(null)}
                        aria-label="Close case study"
                        className="rounded-full border border-rule bg-paper p-2 text-ink-muted transition-colors hover:border-ink hover:text-ink"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Smooth Scrollable Content */}
                  <div
                    data-lenis-prevent
                    className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8"
                  >
                    <h3 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-ink-muted sm:text-base">
                      {activeProject.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                      {activeProject.summary}
                    </p>

                    {/* Problem & Architecture 2-Column Grid */}
                    <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-rule bg-paper-card p-5">
                        <h4 className="font-mono text-[11px] uppercase tracking-wider text-terracotta">
                          The Problem
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {activeProject.problem}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-rule bg-paper-card p-5">
                        <h4 className="font-mono text-[11px] uppercase tracking-wider text-forest">
                          Architecture &amp; Approach
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {activeProject.architecture}
                        </p>
                      </div>
                    </div>

                    {/* Key Engineering Highlights */}
                    <div className="mt-7">
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                        Key Engineering Highlights
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {activeProject.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div className="mt-7 border-t border-rule pt-5">
                      <h4 className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                        <Layers className="h-3.5 w-3.5" />
                        <span>Tech Stack</span>
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-rule bg-paper-card px-3 py-1 font-mono text-xs text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
