"use client";
import { motion } from "motion/react";
import { Titre } from "./titre";
import { MagicCard } from "@/components/ui/magic-card";
import { Check, ShoppingBag, PenLine } from "lucide-react";

// Projets livrés à des clients de PRESSO. Faits repris de leurs dossiers (mysanvi/docs/SUIVI.md,
// portefolio_cliente/projet finale /SUIVI_REFONTE_V2.md) et de la fiche profil du CV. Aucun chiffre inventé.

const ease = [0.16, 1, 0.3, 1] as const;

function Shop() {
  return (
    <div className="absolute inset-6 grid content-center gap-3" role="img" aria-label="La boutique MYSANVI : le vendeur publie un article, un acheteur paie par Mobile Money et la commande arrive">
      <div className="flex items-center gap-3 rounded-xl border border-line bg-background p-3">
        <span className="grid size-12 flex-none place-items-center rounded-lg bg-surface-2">
          <ShoppingBag className="size-5 text-cornflower" aria-hidden />
        </span>
        <div className="min-w-0 text-sm">
          <p className="font-medium">Nouvel article publié</p>
          <p className="text-muted-foreground">photos, prix et stock saisis par la boutique</p>
        </div>
      </div>
      {["Paiement Mobile Money ou carte, en FCFA", "Commande reçue par la boutique"].map((t, i) => (
        <motion.div
          key={t}
          className="flex items-center gap-3 rounded-xl border border-line bg-background p-3 text-sm"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.4 + i * 0.5, duration: 0.6, ease }}
        >
          <span className="grid size-6 flex-none place-items-center rounded-full bg-cornflower text-background">
            <Check className="size-3.5" aria-hidden />
          </span>
          {t}
        </motion.div>
      ))}
    </div>
  );
}

function Studio() {
  const items = ["Article du blog", "Prix d'un e-book", "Circuit touristique", "Témoignage"];
  return (
    <div className="absolute inset-6 grid content-center gap-3" role="img" aria-label="The Brand Ateliers : la cliente modifie elle-même ses articles, e-books, circuits et témoignages">
      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <PenLine className="size-4 text-cornflower" aria-hidden />
        Modifié par la cliente, sans développeur
      </div>
      <ul className="grid gap-2">
        {items.map((t, i) => (
          <motion.li
            key={t}
            className="flex items-center justify-between gap-4 rounded-xl border border-line bg-background px-4 py-3 text-sm"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: 0.2 + i * 0.25, duration: 0.5, ease }}
          >
            {t}
            <span className="font-mono text-xs text-cornflower">publié</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function Project({ name, kind, children, visual, status, stack }: { name: string; kind: string; children: React.ReactNode; visual: React.ReactNode; status: string; stack: string }) {
  return (
    <article className="flex flex-col gap-4">
      <MagicCard className="h-[300px] rounded-2xl" gradientSize={260} gradientFrom="#5ab9fc" gradientTo="#2b5277" gradientColor="#1a2030">
        <div className="relative h-[300px]">{visual}</div>
      </MagicCard>
      <p className="mt-2 text-sm text-muted-foreground">{kind}</p>
      <h3 className="text-2xl font-medium">{name}</h3>
      <p className="max-w-[56ch] leading-relaxed">{children}</p>
      <p className="text-sm text-muted-foreground">{status}</p>
      <p className="font-mono text-xs text-muted-foreground">{stack}</p>
    </article>
  );
}

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-h" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Titre id="clients-h" className="max-w-3xl">Un site et une boutique pour des clients de PRESSO</Titre>
        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-8">
          <Project
            name="The Brand Ateliers"
            kind="Agence de communication et de tourisme, Cotonou · 2026"
            visual={<Studio />}
            status="Site construit avec son espace d'administration, mise en ligne à venir. Référencement noté 100 sur 100 au test Lighthouse."
            stack="Next.js, Sanity, PostgreSQL, FedaPay"
          >
            Un site complet où les visiteurs réservent un circuit, achètent un e-book ou en reçoivent un extrait contre leur email. La cliente change
            elle-même ses textes, ses articles, ses prix et ses circuits, sans passer par un développeur.
          </Project>
          <Project
            name="MYSANVI"
            kind="Boutique d'accessoires, Abomey-Calavi · 2026"
            visual={<Shop />}
            status="Pas encore en ligne : ouverture quand la boutique aura ses photos et ses comptes de paiement."
            stack="Next.js, Payload CMS, PostgreSQL, FedaPay"
          >
            Une boutique en ligne où le vendeur publie lui-même ses articles, ses photos, ses prix et son stock. L&apos;acheteur paie par Mobile Money ou par
            carte, et la boutique suit ses ventes depuis un tableau de bord, avec codes promo et avis clients.
          </Project>
        </div>
      </div>
    </section>
  );
}
