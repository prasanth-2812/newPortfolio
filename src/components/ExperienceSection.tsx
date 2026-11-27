"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Bot, Cloud, Code2, GraduationCap, Layout, Sparkles } from "lucide-react";
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

const SKILL_META = [
  { icon: Bot, badge: "Daily Driver", accent: "terracotta" },
  { icon: Code2, badge: "Production APIs", accent: "forest" },
  { icon: Layout, badge: "Web & Mobile", accent: "terracotta" },
  { icon: Cloud, badge: "Cloud & Data", accent: "forest" },
] as const;

export default function ExperienceSection() {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const [activeSkillCat, setActiveSkillCat] = useState<string>("All");
  const currentExp = EXPERIENCE[selectedRoleIdx];

  const categories = ["All", ...SKILL_GROUPS.map((g) => g.category)];
  const visibleGroups =
    activeSkillCat === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeSkillCat);

  return (
    <section className="border-t border-rule py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Experience Block */}
        <div id="experience" className="scroll-mt-24">
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-terracotta">
                03 / Experience
              </span>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Where I&apos;ve shipped
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              Select a role to inspect shipped features, integrations, and production impact.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 border-y border-rule py-10 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              {EXPERIENCE.map((exp, idx) => {
                const isSelected = selectedRoleIdx === idx;
                return (
                  <button
                    key={`${exp.company}-${exp.role}`}
                    onClick={() => setSelectedRoleIdx(idx)}
                    className={`relative w-full rounded-2xl p-5 text-left transition-colors ${
                      isSelected ? "bg-paper-card" : "hover:bg-paper-elevated/50"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="active-role-bar"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute top-4 bottom-4 left-0 w-1 rounded-full bg-terracotta"
                      />
                    )}
                    <div className="flex items-center justify-between font-mono text-[11px] text-ink-subtle">
                      <span>0{idx + 1} · {exp.type}</span>
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl text-ink">{exp.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-terracotta">
                      {exp.company}
                    </p>
                  </button>
                );
              })}

              <div className="mt-6 flex items-start gap-3 border-t border-rule pt-6 pl-2">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-forest">
                    {EDUCATION.degree} · {EDUCATION.year}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">{EDUCATION.institution}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-rule lg:pl-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRoleIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-3xl text-ink">{currentExp.role}</h3>
                    <span className="font-mono text-xs text-ink-subtle">
                      {currentExp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-terracotta">
                    {currentExp.company}
                  </p>

                  <ul className="mt-6 space-y-4">
                    {currentExp.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex items-start gap-3 border-t border-rule pt-5">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <p className="text-xs leading-relaxed text-ink-subtle">
                      <strong className="font-medium text-ink">Leadership:</strong>{" "}
                      {EDUCATION.leadership}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Cool Interactive Skills Bento Showcase */}
        <div id="skills" className="mt-24 scroll-mt-24">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-forest">
                04 / Technical Arsenal
              </span>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Tools I ship with daily
              </h2>
            </div>

            {/* Interactive Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-rule bg-paper-card p-1.5">
              {categories.map((cat) => {
                const isActive = activeSkillCat === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveSkillCat(cat)}
                    className={`relative rounded-xl px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      isActive ? "text-paper-card" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-ink"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkillCat}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease }}
              className={`grid grid-cols-1 gap-5 ${
                visibleGroups.length === 1 ? "md:grid-cols-1" : "md:grid-cols-2"
              }`}
            >
              {visibleGroups.map((group) => {
                const origIdx = SKILL_GROUPS.findIndex((g) => g.category === group.category);
                const meta = SKILL_META[origIdx % SKILL_META.length];
                const Icon = meta.icon;
                const isTerra = meta.accent === "terracotta";

                return (
                  <motion.div
                    key={group.category}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="group relative overflow-hidden rounded-3xl border border-rule bg-paper-card p-6 transition-colors duration-300 hover:border-ink/35 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-2xl border border-rule bg-paper ${
                            isTerra ? "text-terracotta" : "text-forest"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider ${
                              isTerra ? "text-terracotta" : "text-forest"
                            }`}
                          >
                            {meta.badge}
                          </span>
                          <h3 className="font-serif text-2xl text-ink">
                            {group.category}
                          </h3>
                        </div>
                      </div>
                      <Sparkles className="h-4 w-4 text-ink-subtle transition-colors group-hover:text-terracotta" />
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-rule bg-paper px-3.5 py-2 font-mono text-xs font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
