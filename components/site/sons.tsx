"use client";
/* Sons de boutons (button-sounds, Josh W. Comeau, MIT). Volume bas, choix gardé dans le navigateur.
   Aucun son sous 640 px (téléphone) : le bouton y est caché. Le bouton montre un petit égaliseur
   qui bouge quand le son est actif, comme les barres du projet fongbe. */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";

const KEY = "sons-boutons";
const Ctx = createContext<{ on: boolean; toggle: () => void }>({ on: false, toggle: () => {} });

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const onRef = useRef(false);
  const clic = useRef<HTMLAudioElement | null>(null);
  const inter = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(KEY) !== "off";
    onRef.current = saved;
    const t = setTimeout(() => setOn(saved), 0);
    clic.current = new Audio(asset("/sons/clic.mp3"));
    inter.current = new Audio(asset("/sons/interrupteur.mp3"));
    clic.current.volume = 0.3;
    inter.current.volume = 0.3;
    const wide = window.matchMedia("(min-width: 640px)");
    const play = (e: MouseEvent) => {
      if (!onRef.current || !wide.matches) return;
      const el = (e.target as HTMLElement).closest("[data-sound], button");
      if (!el || el.hasAttribute("data-sound-toggle")) return;
      clic.current!.currentTime = 0;
      clic.current!.play().catch(() => {});
    };
    document.addEventListener("click", play);
    return () => {
      clearTimeout(t);
      document.removeEventListener("click", play);
    };
  }, []);

  const toggle = useCallback(() => {
    const next = !onRef.current;
    onRef.current = next;
    setOn(next);
    localStorage.setItem(KEY, next ? "on" : "off");
    if (next && inter.current) {
      inter.current.currentTime = 0;
      inter.current.play().catch(() => {});
    }
  }, []);

  return <Ctx.Provider value={{ on, toggle }}>{children}</Ctx.Provider>;
}

const BARS = [0.55, 1, 0.7, 0.9];

export function SoundToggle({ className, label = true }: { className?: string; label?: boolean }) {
  const { on, toggle } = useContext(Ctx);
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      data-sound-toggle
      onClick={toggle}
      aria-pressed={on}
      aria-label="Sons de l'interface"
      title={on ? "Couper les sons" : "Activer les sons"}
      className={cn(
        "hidden h-10 items-center gap-2 rounded-lg px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex",
        className,
      )}
    >
      <span aria-hidden className="flex h-4 items-end gap-[3px]">
        {BARS.map((h, i) => (
          <motion.span
            key={i}
            className={cn("h-full w-[3px] origin-bottom rounded-sm", on ? "bg-cornflower" : "bg-current")}
            initial={false}
            animate={on && !reduce ? { scaleY: [h * 0.35, h, h * 0.5, h * 0.85, h * 0.35] } : { scaleY: on ? h : 0.2 }}
            transition={on && !reduce ? { duration: 1 + i * 0.17, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
          />
        ))}
      </span>
      {label && <span aria-hidden>{on ? "son" : "muet"}</span>}
    </button>
  );
}
