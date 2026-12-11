import { Nav } from "@/components/site/nav";
import { BandeOutils } from "@/components/site/bande-outils";
import { Hero } from "@/components/site/hero";
import { Clients } from "@/components/site/clients";
import { Crible } from "@/components/site/crible";
import { Projets } from "@/components/site/projets";
import { SavoirFaire } from "@/components/site/savoir-faire";
import { Parcours } from "@/components/site/parcours";
import { Premiers } from "@/components/site/premiers";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Aller au contenu
      </a>
      <Nav />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Hero />
        <BandeOutils />
        <Clients />
        <Crible />
        <Projets />
        <Premiers />
        <SavoirFaire />
        <Parcours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
