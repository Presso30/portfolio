"use client";
import { forwardRef, useRef } from "react";
import { Titre } from "./titre";
import { MagicCard } from "@/components/ui/magic-card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Bot, Check, FolderOpen } from "lucide-react";
import { Terminal, TypingAnimation, AnimatedSpan } from "@/components/ui/terminal";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { asset } from "@/lib/site";
import { Wave } from "./hero";

function Card({ title, children, visual, stack, foot }: { title: string; children: React.ReactNode; visual: React.ReactNode; stack: string; foot?: React.ReactNode }) {
  return (
    <article className="group flex flex-col gap-4">
      <MagicCard className="h-[260px] rounded-2xl" gradientSize={240} gradientFrom="#5ab9fc" gradientTo="#2b5277" gradientColor="#1a2030">
        <div className="relative h-[260px]">{visual}</div>
      </MagicCard>
      <h3 className="mt-2 text-xl font-medium">{title}</h3>
      <p className="leading-relaxed">{children}</p>
      <p className="text-sm leading-relaxed text-muted-foreground">{stack}</p>
      {foot}
    </article>
  );
}

const Node = forwardRef<HTMLDivElement, { label: string; children: React.ReactNode; center?: boolean }>(function Node({ label, children, center }, ref) {
  return (
    <div className="z-10 flex flex-col items-center gap-1.5">
      <div
        ref={ref}
        className={`grid place-items-center rounded-xl border border-line ${center ? "size-14 bg-cornflower text-background" : "size-11 bg-surface-2"}`}
      >
        {children}
      </div>
      <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
    </div>
  );
});

function Logo({ name }: { name: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(`/icons/${name}.svg`)} alt="" width={22} height={22} className="size-[22px]" />;
}

// Un dossier de skills relié aux assistants qui le lisent : les rayons partent des assistants vers le dossier.
function SkillsHub() {
  const box = useRef<HTMLDivElement>(null);
  const center = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const d = useRef<HTMLDivElement>(null);
  const beam = { containerRef: box, toRef: center, pathColor: "#e9edf3", pathOpacity: 0.12, gradientStartColor: "#5ab9fc", gradientStopColor: "#9fd6ff", duration: 4 };
  return (
    <div
      ref={box}
      className="relative flex h-full items-center justify-between px-8"
      role="img"
      aria-label="Un dossier de skills partagé par Claude Code, Antigravity, Hermes et un Chrome piloté par script"
    >
      <div className="flex flex-col gap-10">
        <Node ref={a} label="Claude Code"><Logo name="claude-code" /></Node>
        <Node ref={b} label="Antigravity"><Logo name="antigravity" /></Node>
      </div>
      <Node ref={center} label="Skills" center><FolderOpen className="size-6" aria-hidden /></Node>
      <div className="flex flex-col gap-10">
        <Node ref={c} label="Hermes"><Bot className="size-5 text-foreground" aria-hidden /></Node>
        <Node ref={d} label="Chrome"><Logo name="chrome" /></Node>
      </div>
      <AnimatedBeam {...beam} fromRef={a} curvature={-30} />
      <AnimatedBeam {...beam} fromRef={b} curvature={30} delay={0.6} />
      <AnimatedBeam {...beam} fromRef={c} curvature={-30} reverse delay={1.2} />
      <AnimatedBeam {...beam} fromRef={d} curvature={30} reverse delay={1.8} />
    </div>
  );
}

export function Projets() {
  return (
    <section id="projets" aria-labelledby="projets-h" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Titre id="projets-h">Trois autres projets</Titre>
        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <Card
            title="L'inventaire des outils d'un projet"
            stack="Plugin pour Claude Code, il lit les dépendances et l'historique git."
            visual={
              <Terminal title="~/projets/crible" className="absolute inset-5 h-auto w-auto max-h-none max-w-none border-line bg-surface-2 font-mono text-[13px]">
                <TypingAnimation duration={40}>$ /skilltree</TypingAnimation>
                <AnimatedSpan className="flex items-center gap-2 text-muted-foreground"><Check className="size-3.5 text-cornflower" aria-hidden />package.json · 14 outils</AnimatedSpan>
                <AnimatedSpan className="flex items-center gap-2 text-muted-foreground"><Check className="size-3.5 text-cornflower" aria-hidden />historique git · 3 outils</AnimatedSpan>
                <AnimatedSpan className="flex items-center gap-2 text-muted-foreground"><Check className="size-3.5 text-cornflower" aria-hidden />mémoire de l&apos;assistant · 2 outils</AnimatedSpan>
                <AnimatedSpan className="text-cornflower">Ajoutés : Drizzle, Zod, D1</AnimatedSpan>
                <AnimatedSpan>inventaire.md à jour</AnimatedSpan>
              </Terminal>
            }
            foot={
              <a href="https://github.com/Presso30/skilltree" className="font-medium text-cornflower underline-offset-4 hover:underline">
                Voir le code sur GitHub <span aria-hidden>→</span>
              </a>
            }
          >
            skilltree retrouve, dans un projet, chaque technologie employée et l&apos;endroit où elle a servi. Un CV se met à jour à partir de preuves. Open source.
          </Card>

          <Card
            title="Un modèle IA qui transcrit le fongbe"
            stack="Challenge Zindi de décembre 2026, modèles w2v-BERT 2.0 et XLS-R affinés."
            visual={
              <div className="absolute inset-6 grid content-center gap-5" role="img" aria-label="Forme d'onde d'une phrase en fongbe, découpée en syllabes avec leur ton">
                <Wave className="h-28" bars={[20, 45, 70, 40, 90, 55, 30, 65, 85, 50, 25, 60, 95, 45, 70, 35]} />
                <div className="grid grid-cols-4 gap-2 font-mono text-xs text-muted-foreground" aria-hidden>
                  {[
                    ["ɖé", "bas"],
                    ["wá", "haut"],
                    ["ví", "ton oublié"],
                    ["ɔ̌", "montant"],
                  ].map(([s, t], i) => (
                    <span key={s} className={`grid gap-1 rounded-lg bg-background p-2 ${i === 2 ? "outline outline-1 outline-cornflower" : ""}`}>
                      <b className="text-lg font-medium text-foreground">{s}</b>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            }
          >
            Un modèle qui écrit ce qu&apos;on dit en fongbe, entraîné sur <NumberTicker value={137} className="text-cornflower tabular-nums" /> heures d&apos;enregistrements. Un tiers de ses erreurs ne portent que sur le ton.
          </Card>

          <Card
            title="Des outils partagés entre assistants IA"
            visual={<SkillsHub />}
            stack="Claude Code, Antigravity et Hermes lisent le même dossier de plus de 70 skills ; chrome-cdp pilote Chrome."
          >
            Mes assistants IA partagent les mêmes savoir-faire, écrits une seule fois. Un script écrit une fois pilote ensuite le navigateur seul,
            sans repasser par l&apos;IA.
          </Card>
        </div>
      </div>
    </section>
  );
}
