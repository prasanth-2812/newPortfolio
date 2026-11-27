"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Loader2, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Failed to send message.");
        return;
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <footer id="contact" className="border-t border-rule bg-contrast-bg text-contrast-ink">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left CTA */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-terracotta">
              04 / Get In Touch
            </span>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
              Let&apos;s build something{" "}
              <span className="italic text-terracotta">reliable</span> together.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-contrast-ink/70">
              Hiring for an AI Engineer / Full-Stack role, or planning a freelance product?
              Drop a message or reach out directly.
            </p>

            {/* Quick Copy Email + Phone */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2.5 rounded-full border border-contrast-ink/20 bg-contrast-ink/5 px-5 py-2.5 text-sm transition-colors hover:border-terracotta hover:bg-terracotta hover:text-contrast-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-contrast-ink/20 px-4 py-2.5 font-mono text-xs text-contrast-ink/80 transition-colors hover:border-contrast-ink/60 hover:text-contrast-ink"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-contrast-ink/70">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-contrast-ink"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-contrast-ink"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-contrast-ink"
              >
                <span>Resume PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 rounded-2xl border border-contrast-ink/15 bg-contrast-ink/5 p-6 sm:p-8 lg:col-span-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-contrast-ink/60">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex / Hiring Team"
                  className="w-full rounded-lg border border-contrast-ink/20 bg-transparent px-3.5 py-2.5 text-sm text-contrast-ink placeholder:text-contrast-ink/35 focus:border-terracotta focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-contrast-ink/60">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-contrast-ink/20 bg-transparent px-3.5 py-2.5 text-sm text-contrast-ink placeholder:text-contrast-ink/35 focus:border-terracotta focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-contrast-ink/60">
                Project or Role Details
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, timeline, or product you want to build..."
                className="w-full resize-none rounded-lg border border-contrast-ink/20 bg-transparent px-3.5 py-2.5 text-sm text-contrast-ink placeholder:text-contrast-ink/35 focus:border-terracotta focus:outline-none"
              />
            </div>

            {status === "error" && (
              <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-contrast-ink transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : status === "sent" ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Message sent! I&apos;ll reply soon.</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Inquiry</span>
                </>
              )}
            </button>
          </motion.form>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-contrast-ink/15 pt-8 font-mono text-xs text-contrast-ink/50 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {PROFILE.name}. Crafted with Next.js &amp; Lenis.</span>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
