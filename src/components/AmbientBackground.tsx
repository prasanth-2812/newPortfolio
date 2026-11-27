"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const yShift = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const yShiftReverse = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Precision Architectural Grid with Soft Radial Mask */}
      <div
        className="absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--rule) 1px, transparent 1px), linear-gradient(to bottom, var(--rule) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)",
        }}
      />

      {/* Warm Terracotta Gallery Wash (Top-Right, Scroll-Reactive) */}
      <motion.div
        style={{ y: yShift }}
        className="absolute -top-36 -right-24 h-[520px] w-[520px] rounded-full bg-terracotta/[0.08] blur-[120px]"
      />

      {/* Deep Forest Ambient Wash (Mid-Left, Scroll-Reactive) */}
      <motion.div
        style={{ y: yShiftReverse }}
        className="absolute top-[42%] -left-32 h-[480px] w-[480px] rounded-full bg-forest/[0.08] blur-[120px]"
      />
    </div>
  );
}
