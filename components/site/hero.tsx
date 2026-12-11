"use client";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import DecryptedText from "@/components/DecryptedText";
import { asset } from "@/lib/site";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { Spotlight } from "@/components/ui/spotlight-new";

// Le fil de la page : la donnée passe de brute à décidée. Le titre se déchiffre, les pièces du collage se décalent au défilement.
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  // Les cartes suivent un peu la souris, chacune à sa profondeur.
  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const x1 = useTransform(mx, (v) => v * -18);
  const x2 = useTransform(mx, (v) => v * 34);
  const x3 = useTransform(mx, (v) => v * 12);
  const r1 = useTransform(my, (v) => v * -6);
  const r2 = useTransform(my, (v) => v * 8);
  const enter = (i: number) => ({
    initial: { opacity: 0, y: 60, rotate: i === 1 ? 4 : -3 },
    animate: { opacity: 1, y: 0, rotate: 0 },
    transition: { delay: 0.5 + i * 0.18, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section ref={ref} id="top" aria-labelledby="hero-h" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:min-h-[92svh] lg:pb-28" onPointerMove={onMove}>
      <FlickeringGrid
        aria-hidden
        className="absolute inset-0 -z-10 motion-reduce:hidden [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent)]"
        squareSize={3}
        gridGap={7}
        color="#5ab9fc"
        maxOpacity={0.28}
        flickerChance={0.12}
      />
      <div aria-hidden className="absolute inset-0 -z-10 hidden motion-reduce:hidden md:block">
        <Spotlight />
      </div>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:pt-6">
          <h1 id="hero-h" className="text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] font-medium">
            <DecryptedText
              text="Péniel Toton, outils IA et data"
              animateOn="view"
              sequential
              speed={28}
              revealDirection="start"
              characters="01<>{}[]/#=+*ABCDEFabcdef"
              encryptedClassName="text-cornflower"
            />
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            En freelance, j&apos;aide les PME et les particuliers à faire entrer l&apos;IA dans leur quotidien et leur activité. Je conçois
            depuis le Bénin des plateformes web, des automatisations et des outils pour agents IA.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a data-sound href="#message" className="inline-flex h-12 items-center rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-[filter] hover:brightness-110 sm:hidden">
              Envoyer un message
            </a>
            <a data-sound href="https://wa.me/2290147167062" className="inline-flex h-12 items-center gap-2 rounded-lg border border-input px-5 font-medium transition-colors hover:border-cornflower hover:text-cornflower">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/icons/whatsapp.svg")} alt="" width={20} height={20} className="size-5" />
              Écrire sur WhatsApp
            </a>
          </div>
          <a href="#clients" className="mt-6 inline-flex items-center gap-2 font-medium text-cornflower underline-offset-4 hover:underline">
            Voir mes projets <span aria-hidden>→</span>
          </a>
        </div>

        <div
          className="relative h-[380px] [perspective:1200px] sm:h-[460px] lg:col-span-7 lg:h-[560px]"
          role="img"
          aria-label="Trois projets : les résultats d'un test Crible corrigé à l'aveugle, l'inventaire de skilltree et une transcription du fongbe"
        >
          <motion.div {...enter(0)} style={{ x: x1, rotateX: r1 }} className="absolute top-0 left-0 w-[84%] sm:w-[54%]">
          <motion.div style={{ y: y1 }} className="rounded-2xl border border-line bg-surface p-5 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.7)] sm:p-6">
            <p className="font-mono text-xs text-cornflower">Crible</p>
            <p className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">Résultats du test SQL</p>
            <dl className="mt-4 divide-y divide-line text-sm">
              {[
                ["Candidats", "anonymes"],
                ["Correction", "à l'aveugle"],
                ["Export", "Excel, PDF"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-mono text-xs text-cornflower sm:text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
          </motion.div>

          <motion.div {...enter(1)} style={{ x: x2, rotateX: r2 }} className="absolute top-[40%] right-0 hidden w-[54%] sm:block">
          <motion.div style={{ y: y2 }} className="rounded-2xl border border-line bg-surface-2 p-5 font-mono text-[13px] leading-relaxed shadow-[0_24px_48px_-24px_rgb(0_0_0/0.7)]">
            <p className="text-xs text-cornflower">skilltree</p>
            <p className="mt-3 text-muted-foreground">$ /skilltree</p>
            <p><span className="text-foreground">+ Cloudflare Workers</span> <span className="text-muted-foreground">· Crible</span></p>
            <p><span className="text-foreground">+ Playwright</span> <span className="text-muted-foreground">· Crible</span></p>
            <p><span className="text-foreground">+ Transformers</span> <span className="text-muted-foreground">· Zindi fongbe</span></p>
          </motion.div>
          </motion.div>

          <motion.div {...enter(2)} style={{ x: x3 }} className="absolute right-0 bottom-0 w-[52%] sm:right-auto sm:left-[8%] sm:w-[38%]">
          <motion.div style={{ y: y3 }} className="rounded-2xl border border-line bg-surface p-5 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.7)]">
            <p className="font-mono text-xs text-cornflower">Zindi fongbe</p>
            <Wave className="mt-3 h-14" />
            <p className="mt-3 flex justify-between font-mono text-xs text-muted-foreground">
              <span><span className="text-foreground">ɖé</span> bas</span>
              <span><span className="text-foreground">wá</span> haut</span>
            </p>
          </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Wave({ className = "", bars = [30, 55, 80, 45, 95, 60, 35, 70, 50, 85, 40, 65] }: { className?: string; bars?: number[] }) {
  return (
    <div className={`flex items-end gap-1 ${className}`} aria-hidden>
      {bars.map((h, i) => (
        <motion.i
          key={i}
          className="flex-1 rounded-sm bg-cornflower/85"
          style={{ height: `${h}%`, transformOrigin: "bottom" }}
          initial={{ scaleY: 0.2 }}
          whileInView={{ scaleY: [0.2, 1, 0.7, 1] }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04, duration: 1.6, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
