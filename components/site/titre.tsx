"use client";
import { TextAnimate } from "@/components/ui/text-animate";
import { cn } from "@/lib/utils";

// Titres de section : les mots arrivent un à un en sortant du flou (Magic UI Text Animate).
export function Titre({ id, children, className }: { id: string; children: string; className?: string }) {
  return (
    <h2 id={id} className={cn("text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-medium", className)}>
      <TextAnimate as="span" className="whitespace-normal" by="word" animation="blurInUp" duration={0.5} once startOnView>
        {children}
      </TextAnimate>
    </h2>
  );
}
