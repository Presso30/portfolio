"use client";
/* Sons de boutons (button-sounds, Josh W. Comeau, MIT). Volume bas, bouton pour couper, choix gardé.
   Sous 640 px le bouton pour couper est caché : aucun son sur téléphone. */
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { asset } from "@/lib/site";

const KEY = "sons-boutons";

export function SoundToggle() {
  const [on, setOn] = useState(true);
  const btn = useRef<HTMLButtonElement>(null);
  const clic = useRef<HTMLAudioElement | null>(null);
  const inter = useRef<HTMLAudioElement | null>(null);
  const onRef = useRef(on);

  useEffect(() => {
    const saved = localStorage.getItem(KEY) !== "off";
    onRef.current = saved;
    const t = setTimeout(() => setOn(saved), 0);
    clic.current = new Audio(asset("/sons/clic.mp3"));
    inter.current = new Audio(asset("/sons/interrupteur.mp3"));
    clic.current.volume = 0.3;
    inter.current.volume = 0.3;
    const play = (e: MouseEvent) => {
      const visible = btn.current && btn.current.getClientRects().length > 0;
      if (!onRef.current || !visible) return;
      const el = (e.target as HTMLElement).closest("[data-sound], button");
      if (!el || el === btn.current) return;
      const a = clic.current!;
      a.currentTime = 0;
      a.play().catch(() => {});
    };
    document.addEventListener("click", play);
    return () => {
      clearTimeout(t);
      document.removeEventListener("click", play);
    };
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    onRef.current = next;
    localStorage.setItem(KEY, next ? "on" : "off");
    if (next && inter.current) {
      inter.current.currentTime = 0;
      inter.current.play().catch(() => {});
    }
  };

  return (
    <button
      ref={btn}
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label="Sons des boutons"
      className="hidden size-11 place-items-center rounded-md text-muted-foreground transition-colors hover:text-foreground sm:grid"
    >
      {on ? <Volume2 className="size-5" aria-hidden /> : <VolumeX className="size-5" aria-hidden />}
    </button>
  );
}
