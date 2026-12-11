"use client";
import { MotionConfig } from "motion/react";
import { SoundProvider } from "./sons";

// Les animations Motion suivent le réglage « réduire les animations » du système.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>{children}</SoundProvider>
    </MotionConfig>
  );
}
