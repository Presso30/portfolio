"use client";
import { motion } from "motion/react";

const DOMAINES = [
  {
    name: "Des applications web",
    text: "Une plateforme complète, du back-office au déploiement. Utilisé dans Crible : Cloudflare, TypeScript. Dans une interface de vérification : Django, PostgreSQL.",
  },
  { name: "Des automatisations", text: "Un traitement répété chaque semaine devient un script qui tourne seul. Utilisé : Kestra, Python, Excel et VBA, Playwright." },
  { name: "Des outils pour agents IA", text: "Des assistants IA qui travaillent sur de vrais outils : fichiers, logiciels, sites. Utilisé : serveurs MCP, skills, Claude Code, Hermes." },
  { name: "Des modèles et des analyses", text: "Rapprocher des fichiers, corriger des données, entraîner un modèle. Utilisé : SQL, pandas, PyTorch, Power BI." },
];

export function SavoirFaire() {
  return (
    <section id="savoir-faire" aria-labelledby="sf-h" className="border-y border-line bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="sf-h" className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-medium lg:col-span-7">
            Ce que je construis, et avec quels outils
          </h2>
          <p className="leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9 lg:self-end">
            Pour un site, une boutique en ligne ou une automatisation, je travaille aussi avec PRESSO, mon agence au Bénin.
          </p>
        </div>
        <ol className="mt-12 grid gap-x-8 md:grid-cols-2">
          {DOMAINES.map((d, i) => (
            <motion.li
              key={d.name}
              className="relative border-b border-line py-7"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xl font-medium">{d.name}</p>
              <p className="mt-2 leading-relaxed text-muted-foreground">{d.text}</p>
              <motion.span
                aria-hidden
                className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-cornflower"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
