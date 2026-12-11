import { asset } from "@/lib/site";

const COLS = [
  { title: "Projets", links: [["Clients", "#clients"], ["Crible", "#crible"], ["skilltree", "#projets"], ["Premiers projets", "#premiers"]] },
  { title: "Profil", links: [["Savoir-faire", "#savoir-faire"], ["Parcours", "#parcours"], ["CV en PDF", asset("/CV-Peniel-Toton-2026.pdf")]] },
  { title: "Ailleurs", links: [["GitHub", "https://github.com/Presso30"], ["LinkedIn", "https://www.linkedin.com/in/peniel-toton-423a27295"]] },
  { title: "Contact", links: [["Formulaire", "#message"], ["WhatsApp", "https://wa.me/2290147167062"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-12">
          <div>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] leading-tight font-medium">Mon code et mon CV</h2>
            <p className="mt-3 text-muted-foreground">skilltree et une partie de mes projets data sont publics sur GitHub.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a data-sound href="https://github.com/Presso30" className="inline-flex h-12 items-center rounded-lg border border-input px-5 font-medium transition-colors hover:border-cornflower hover:text-cornflower">
              Voir mon GitHub
            </a>
            <a data-sound href={asset("/CV-Peniel-Toton-2026.pdf")} className="inline-flex h-12 items-center rounded-lg border border-input px-5 font-medium transition-colors hover:border-cornflower hover:text-cornflower">
              Télécharger mon CV
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 pt-12 lg:grid-cols-6">
          <div className="col-span-2">
            <p className="font-medium">Péniel Toton</p>
            <p className="mt-2 text-muted-foreground">Applications, automatisations et outils IA, à Abomey-Calavi.</p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm text-muted-foreground">{c.title}</h3>
              <ul className="mt-3 grid gap-2">
                {c.links.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="hover:text-cornflower">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 text-sm text-muted-foreground">
          <span>© 2026 Péniel-Prestige Toton</span>
          <span>Noms et logos de produits : marques de leurs propriétaires. Sons de boutons : button-sounds, Josh W. Comeau (MIT).</span>
        </div>
      </div>
    </footer>
  );
}
