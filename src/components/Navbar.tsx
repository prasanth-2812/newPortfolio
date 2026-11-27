"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [istTime, setIstTime] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme") as "light" | "dark" | null;
    const initial = saved ?? "light";
    setTheme(initial);
    if (initial === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };

    updateClock();
    const interval = setInterval(updateClock, 30000);

    // Real-time scroll-spy using RAF loop + IntersectionObserver-style bounding check
    let rafId: number | null = null;
    const computeActive = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      if (y < 140) {
        setActiveSection("");
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 90;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const vh = window.innerHeight;
      let bestId = "";
      let maxVisible = 0;

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
        if (visible > maxVisible) {
          maxVisible = visible;
          bestId = link.id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        computeActive();
        rafId = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onScroll, { passive: true });
    computeActive();

    return () => {
      clearInterval(interval);
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onScroll);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("portfolio-theme", next);
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-4 left-0 right-0 z-40 px-4 sm:px-6"
    >
      <div
        className={`pointer-events-auto mx-auto flex max-w-4xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "border-rule bg-paper-card/85 shadow-[0_14px_38px_-14px_rgba(24,24,22,0.22)] backdrop-blur-xl"
            : "border-rule/80 bg-paper-card/70 shadow-[0_8px_24px_-12px_rgba(24,24,22,0.12)] backdrop-blur-md"
        }`}
      >
        <a
          href="#"
          className="group flex items-center gap-2.5 pl-1 text-sm font-semibold tracking-tight text-ink"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-50" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-terracotta transition-transform duration-300 group-hover:scale-125" />
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-rule/60 bg-paper/60 p-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                className={`relative rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  isActive ? "text-paper-card" : "text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="floating-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {istTime && (
            <span className="hidden font-mono text-[11px] text-ink-subtle lg:inline-block">
              {istTime}
            </span>
          )}

          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-paper text-ink-muted transition-all duration-300 hover:border-ink hover:text-ink"
          >
            {theme === "light" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-terracotta" />
            )}
          </button>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 rounded-full bg-terracotta px-3.5 py-1.5 text-xs font-medium text-contrast-ink transition-all duration-300 hover:opacity-90 sm:gap-1.5 sm:px-4"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-paper text-ink transition-colors hover:border-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mx-auto mt-2 flex max-w-4xl flex-col gap-1 rounded-2xl border border-rule bg-paper-card/95 p-2 shadow-xl backdrop-blur-xl md:hidden"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveSection(link.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-ink text-paper-card"
                      : "text-ink-muted hover:bg-paper hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
