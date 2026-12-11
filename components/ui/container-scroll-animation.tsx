"use client";
/* D'après Aceternity « Container Scroll Animation » : le cadre arrive incliné vers l'arrière
   et se redresse pendant le défilement. Réduit à l'effet seul (sans titre ni hauteur imposée). */
import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export function ScrollTilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  return (
    <div ref={ref} style={{ perspective: "1200px" }} className={className}>
      <motion.div style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 100%" }} className={cn("relative h-full")}>
        {children}
      </motion.div>
    </div>
  );
}
