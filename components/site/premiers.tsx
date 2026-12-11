import { Titre } from "./titre";

const PROJETS: [string, string, string?][] = [
  ["Analyse de matchs de football", "Tendances dans des historiques de matchs, avec pandas et Matplotlib.", "https://github.com/Presso30/analyse-matchs-football"],
  ["Kaggle, calories brûlées", "Prédire les calories d'une séance, avec Ridge, Random Forest et XGBoost."],
  ["Zindi, fraude énergétique", "Repérer la fraude sur des factures d'énergie, où les fraudeurs sont rares."],
  ["CNN et RNN sur MNIST", "Classer des chiffres manuscrits et comparer les réglages de deux architectures."],
  ["Q-learning", "Apprendre à un agent robot à choisir ses actions par essais et erreurs."],
  ["Chiffre de Hill", "Chiffrer un message avec une clé en matrice, dans une application mobile."],
];

const K = ({ children }: { children: React.ReactNode }) => <span className="text-cornflower">{children}</span>;
const F = ({ children }: { children: React.ReactNode }) => <span className="text-[#c9d6ff]">{children}</span>;

export function Premiers() {
  return (
    <section id="premiers" aria-labelledby="premiers-h" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Titre id="premiers-h" className="text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1]">Premiers projets data</Titre>
          <ul className="mt-10">
            {PROJETS.map(([name, text, href]) => (
              <li key={name} className="border-b border-line py-5 first:pt-0">
                <p className="font-medium">
                  {href ? (
                    <a href={href} className="underline decoration-cornflower/50 underline-offset-4 hover:text-cornflower">
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                </p>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure className="self-center lg:col-span-6 lg:col-start-7">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex items-center gap-4 border-b border-line px-5 py-3 font-mono text-xs text-muted-foreground">
              <span className="text-foreground">q_learning.py</span>
              <span>hill.py</span>
              <span className="ml-auto">épisode 412</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm">
              <code>
                <span className="text-muted-foreground">21 </span><K>for</K> step <K>in</K> <F>range</F>(200):{"\n"}
                <span className="text-muted-foreground">22 </span>    a = <F>choisir</F>(Q[s], epsilon){"\n"}
                <span className="text-muted-foreground">23 </span>    s2, r, fini = env.<F>step</F>(a){"\n"}
                <span className="text-muted-foreground">24 </span>    cible = r + g * Q[s2].<F>max</F>(){"\n"}
                <span className="-mx-5 block bg-cornflower/10 px-5"><span className="text-muted-foreground">25 </span>    Q[s,a] += lr*(cible-Q[s,a])</span>
                <span className="text-muted-foreground">26 </span>    s = s2{"\n"}
                <span className="text-muted-foreground">27 </span>    <K>if</K> fini: <K>break</K>
              </code>
            </pre>
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">Projet Q-learning : la mise à jour de Q après chaque action.</figcaption>
        </figure>
      </div>
    </section>
  );
}
