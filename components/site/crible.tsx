"use client";
import { useEffect, useRef, useState } from "react";
import { Titre } from "./titre";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { motion, useInView, useReducedMotion } from "motion/react";
import { BorderBeam } from "@/components/ui/border-beam";
import { Tools } from "./tools";

const OPTIONS = [
  "Toutes les villes et leur nombre de candidats",
  "Les villes de plus de 10 candidats, avec leur nombre",
  "Le nombre total de candidats",
];

// Écran Crible : quand il arrive à l'écran, le chronomètre tourne, la réponse se coche et la progression avance.
function TestScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [secs, setSecs] = useState(38 * 60 + 12);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    const pick = setTimeout(() => setPicked(1), reduce ? 0 : 1600);
    const tick = reduce ? undefined : setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => {
      clearInterval(tick);
      clearTimeout(pick);
    };
  }, [inView, reduce]);

  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");

  return (
    <div ref={ref} className="grid gap-4 rounded-tl-2xl border-t border-l border-paper-ink/15 bg-paper p-5 text-paper-ink sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="text-lg font-medium tracking-tight sm:text-xl">Test SQL · 45 min</p>
        <p className="font-mono text-lg tabular-nums text-paper-accent sm:text-xl" aria-hidden>
          {mm}:{ss}
        </p>
      </div>
      <p className="font-mono text-xs text-paper-muted sm:text-sm">
        Question 3 sur 12 · {picked === null ? "en cours" : "réponse enregistrée"}
      </p>
      <div className="h-1 overflow-hidden rounded-full bg-paper-ink/12">
        <motion.i
          className="block h-full rounded-full bg-paper-accent"
          initial={{ width: "17%" }}
          animate={{ width: picked === null ? "17%" : "25%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <pre className="overflow-x-auto rounded-xl bg-paper-ink/[0.07] p-4 font-mono text-[13px] leading-relaxed sm:text-sm">
        <span className="text-paper-accent">SELECT</span> ville, <span className="text-paper-accent">COUNT</span>(*){"\n"}
        <span className="text-paper-accent">FROM</span> candidats{"\n"}
        <span className="text-paper-accent">GROUP BY</span> ville{"\n"}
        <span className="text-paper-accent">HAVING</span> <span className="text-paper-accent">COUNT</span>(*) &gt; 10;
      </pre>
      <p>Que renvoie cette requête ?</p>
      <ul className="grid gap-2">
        {OPTIONS.map((o, i) => (
          <li
            key={o}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors duration-300 ${
              picked === i ? "border-paper-accent bg-paper-accent/[0.06]" : "border-paper-ink/20"
            }`}
          >
            <span className={`grid size-4 flex-none place-items-center rounded-full border-[1.5px] ${picked === i ? "border-paper-accent" : "border-paper-muted"}`}>
              {picked === i && <motion.span layoutId="dot" className="size-2 rounded-full bg-paper-accent" />}
            </span>
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Crible() {
  return (
    <section id="crible" aria-labelledby="crible-h" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Titre id="crible-h" className="text-[clamp(2.4rem,5vw,4rem)] leading-[1.02]">Crible, un outil de tests de recrutement en ligne</Titre>
          <p className="mt-6 text-lg leading-relaxed">
            Un candidat passe son épreuve chronométrée dans le navigateur, même si sa connexion coupe. L&apos;équipe corrige à l&apos;aveugle,
            puis exporte les résultats en Excel ou en PDF.
          </p>
          <p className="mt-4 leading-relaxed">
            Un assistant IA peut préparer un test ou proposer des notes, et un humain valide toujours. L&apos;hébergement ne coûte rien.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Sous le capot : un serveur MCP, 3 Workers et 2 bases D1 sur Cloudflare, des tests de bout en bout avec Playwright.
          </p>
          <Tools className="mt-6" label="Outils utilisés dans Crible" items={["cloudflare-workers:Cloudflare Workers", "typescript:TypeScript", "playwright:Playwright"]} />
          <a href="#message" data-subject="Démo de Crible" className="mt-8 inline-flex items-center gap-2 font-medium text-cornflower underline-offset-4 hover:underline">
            Demander une démo <span aria-hidden>→</span>
          </a>
        </div>
        <ScrollTilt className="lg:col-span-7">
        <div
          className="relative overflow-hidden rounded-2xl bg-paper-bg pt-8 pl-8 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] sm:pt-12 sm:pl-12"
          role="img"
          aria-label="Une épreuve Crible : test SQL de 45 minutes, question 3 sur 12, le chronomètre tourne et une réponse se coche"
        >
          <TestScreen />
          <BorderBeam size={120} duration={9} colorFrom="#5ab9fc" colorTo="var(--paper-accent)" borderWidth={2} />
        </div>
        </ScrollTilt>
      </div>
    </section>
  );
}
