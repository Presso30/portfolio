"use client";
import { MotionConfig } from "motion/react";

// Les animations Motion suivent le réglage « réduire les animations » du système.
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
