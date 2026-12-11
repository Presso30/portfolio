import { Timeline, type TimelineEntry } from "@/components/ui/timeline";
import { asset } from "@/lib/site";

const exp: [string, string, string?][] = [
  [
    "Depuis avril 2026",
    "Stagiaire Data Scientist, projet WURI · ANIP",
    "Au sein de la direction chargée de la qualité des données du registre d'identité : rapprochement de fichiers d'identité avec des bases partenaires, reconstitution des liens de filiation, contrôle qualité automatisé des nouvelles naissances, correction de données assistée par LLM, contrôle de photos aux normes ICAO, interface de vérification des doublons pour les agents, tri automatique des demandes dans l'outil de tickets. Outils utilisés : Kestra, Soda, SQL, Python, Power BI.",
  ],
  ["Mars 2026, 3 semaines", "Mission d'automatisation · Moov Africa Bénin", "Macros VBA pour automatiser des traitements répétitifs du reporting interne."],
  ["Depuis fin 2025", "Fondateur de PRESSO", "Agence web, data et automatisation pour les particuliers et les petites entreprises du Bénin."],
  [
    "Janvier à avril 2024",
    "Stagiaire en analyse de données · Direction générale du Trésor et de la Comptabilité publique",
    "Traitement de données financières publiques et mise à jour des tableaux statistiques.",
  ],
  ["2019 à 2025", "Data analyst et statisticien indépendant", "Enquêtes, analyses statistiques, rapports et petits outils d'automatisation."],
  ["Depuis 2016", "Commerce familial, suivi des ventes"],
];

const formation: [string, string, string?][] = [
  ["2025, mention Bien", "Master 1 Intelligence artificielle et Big Data · Pigier Bénin"],
  [
    "2024 à 2026",
    "Certifications",
    "En cours : D-CLIC Développement web (OIF), Anthropic Academy (Claude Code, AI Fluency). Obtenues : DataCamp, Kaggle Learn, FreeCodeCamp.",
  ],
  ["2023, mention Très Bien", "Licence Économétrie et Statistiques appliquées · FASEG, UAC, avec l'Université d'Orléans"],
];

export function Parcours() {
  const data: TimelineEntry[] = exp.map(([date, name, text]) => ({
    title: date,
    content: (
      <div className="max-w-[56ch]">
        <h4 className="text-lg font-medium">{name}</h4>
        {text && <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>}
      </div>
    ),
  }));

  return (
    <section id="parcours" aria-labelledby="parcours-h" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="parcours-h" className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-medium">
            Parcours en data et IA
          </h2>
          <a href={asset("/CV-Peniel-Toton-2026.pdf")} className="font-medium text-cornflower underline-offset-4 hover:underline">
            Télécharger mon CV <span aria-hidden>→</span>
          </a>
        </div>
        <h3 className="mt-14 mb-8 text-sm font-medium tracking-wide text-muted-foreground uppercase">Expérience</h3>
        <Timeline data={data} />
        <h3 className="mt-20 mb-6 text-sm font-medium tracking-wide text-muted-foreground uppercase">Formation</h3>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {formation.map(([date, name, text]) => (
            <li key={name} className="bg-background p-6">
              <p className="font-mono text-sm text-muted-foreground">{date}</p>
              <h4 className="mt-2 font-medium">{name}</h4>
              {text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
