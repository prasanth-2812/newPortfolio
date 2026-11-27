"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface CinematicSectionProps {
  children: ReactNode;
  className?: string;
}

export default function CinematicSection({
  children,
  className = "",
}: CinematicSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.6,
  });

  // Camera-angle perspective tilt & depth shift as section enters & exits viewport
  const rotateX = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [5, 0, 0, -4]);
  const scale = useTransform(smoothProgress, [0, 0.22, 0.78, 1], [0.96, 1, 1, 0.97]);
  const y = useTransform(smoothProgress, [0, 0.22, 0.78, 1], [36, 0, 0, -24]);
  const opacity = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [0.55, 1, 1, 0.65]);

  return (
    <div style={{ perspective: "1400px" }} className="overflow-x-clip">
      <motion.div
        ref={ref}
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformStyle: "preserve-3d",
          willChange: "transform, opacity",
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
