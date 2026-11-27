"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919652824932?text=Hi%20Prasanth%2C%20I%20checked%20out%20your%20portfolio%20and%20would%20love%20to%20connect.";

function WhatsAppLogo() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-6 w-6 fill-current"
      aria-hidden="true"
    >
      <path d="M16.04 2.67c-7.36 0-13.34 5.98-13.34 13.34 0 2.35.61 4.64 1.78 6.66L2.6 29.33l6.83-1.79a13.28 13.28 0 0 0 6.61 1.76h.01c7.36 0 13.34-5.98 13.34-13.34 0-3.56-1.39-6.91-3.91-9.43a13.24 13.24 0 0 0-9.44-3.86Zm0 24.42h-.01a11.08 11.08 0 0 1-5.65-1.55l-.4-.24-4.05 1.06 1.08-3.95-.26-.41a11.05 11.05 0 0 1-1.7-5.9c0-6.11 4.97-11.08 11.08-11.08 2.96 0 5.74 1.15 7.83 3.25a11 11 0 0 1 3.24 7.84c0 6.11-4.97 11.08-11.08 11.08Zm6.08-8.3c-.33-.17-1.97-.97-2.27-1.08-.31-.11-.53-.17-.75.17-.22.33-.86 1.08-1.06 1.3-.19.22-.39.25-.72.08-.33-.17-1.4-.52-2.67-1.65-.99-.88-1.65-1.97-1.85-2.3-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.55.11-.22.06-.42-.03-.58-.08-.17-.75-1.81-1.03-2.48-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.3.33-1.17 1.14-1.17 2.78s1.2 3.22 1.36 3.44c.17.22 2.35 3.59 5.7 5.04.8.34 1.42.55 1.9.7.8.25 1.53.22 2.11.13.64-.1 1.97-.81 2.25-1.59.28-.78.28-1.45.19-1.59-.08-.14-.3-.22-.64-.39Z" />
    </svg>
  );
}

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 320);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2.5 sm:right-7 sm:bottom-7">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={scrollToTop}
            aria-label="Go to top"
            title="Go to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-paper-card text-ink shadow-lg shadow-ink/10 backdrop-blur-md transition-colors hover:border-terracotta hover:bg-terracotta hover:text-contrast-ink"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp (+91 9652824932)"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-shadow hover:shadow-xl hover:shadow-[#25D366]/45"
      >
        <WhatsAppLogo />
      </motion.a>
    </div>
  );
}
