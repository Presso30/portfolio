"use client";
/* Menu flottant, choisi par Péniel le 11/12/2026 parmi quatre essais (flottant, extensible, dock, bandeau).
   Forme reprise d'Aceternity Floating Navbar, avec le surlignage glissant de Fluid Functionalism. */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/site";
import { SoundToggle } from "./sons";

const LINKS = [
  { href: "#clients", label: "Projets", sections: ["clients", "crible", "projets", "premiers"] },
  { href: "#savoir-faire", label: "Savoir-faire", sections: ["savoir-faire"] },
  { href: "#parcours", label: "Parcours", sections: ["parcours"] },
  { href: "#message", label: "Contact", sections: ["message"] },
];

const spring = { type: "spring", stiffness: 380, damping: 34 } as const;

function useActive() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const link = LINKS.find((l) => l.sections.includes(e.target.id));
          setActive(link ? link.href : null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

function Logo({ name = true, onClick }: { name?: boolean; onClick?: () => void }) {
  return (
    <a href="#top" onClick={onClick} className="flex items-center gap-2 font-medium tracking-tight">
      <span aria-hidden className="grid size-7 place-items-center rounded-md bg-cornflower font-mono text-sm text-background">P</span>
      <span className={cn(!name && "sr-only")}>Péniel Toton</span>
    </a>
  );
}

function Cta({ className }: { className?: string }) {
  return (
    <a
      data-sound
      href="#message"
      className={cn(
        "hidden h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-[filter] hover:brightness-110 sm:inline-flex",
        className,
      )}
    >
      Envoyer un message
    </a>
  );
}

/* Liens avec une forme qui glisse sous le lien survolé, ou sous la section en cours. */
function Links({ active, id, pill = true }: { active: string | null; id: string; pill?: boolean }) {
  const [hover, setHover] = useState<string | null>(null);
  const shown = hover ?? active;
  return (
    <ul className="flex items-center" onMouseLeave={() => setHover(null)}>
      {LINKS.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            onMouseEnter={() => setHover(l.href)}
            onFocus={() => setHover(l.href)}
            onBlur={() => setHover(null)}
            aria-current={active === l.href ? "page" : undefined}
            className="relative block px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
          >
            {shown === l.href &&
              (pill ? (
                <motion.span layoutId={`${id}-forme`} transition={spring} className="absolute inset-0 rounded-lg bg-surface-2" />
              ) : (
                <motion.span layoutId={`${id}-forme`} transition={spring} className="absolute inset-x-3 -bottom-px h-0.5 rounded-sm bg-cornflower" />
              ))}
            <span className="relative">{l.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function MenuButton({ open, setOpen, btn }: { open: boolean; setOpen: (o: boolean) => void; btn: React.RefObject<HTMLButtonElement | null> }) {
  return (
    <button
      ref={btn}
      type="button"
      className="relative z-[70] grid size-11 place-items-center rounded-md md:hidden"
      aria-expanded={open}
      aria-controls="menu-mobile"
      aria-label={open ? "Fermer le menu" : "Menu"}
      onClick={() => setOpen(!open)}
    >
      {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
    </button>
  );
}

/* Menu plein écran sur téléphone : les liens montent un à un. */
function MobileMenu({ open, close }: { open: boolean; close: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="menu-mobile"
          aria-label="Sections"
          className="fixed inset-0 z-[60] flex flex-col bg-background px-6 pt-24 pb-10 md:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          <ul className="flex flex-col gap-2">
            {LINKS.map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <a href={l.href} onClick={close} className="flex items-baseline gap-4 py-2 text-4xl font-medium tracking-tight">
                  <span className="font-mono text-sm text-cornflower">0{i + 1}</span>
                  {l.label}
                </a>
              </motion.li>
            ))}
          </ul>
          <motion.div className="mt-auto grid gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
            <a href="https://wa.me/2290147167062" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-input font-medium">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/icons/whatsapp.svg")} alt="" width={20} height={20} className="size-5" />
              Écrire sur WhatsApp
            </a>
            <a href="#message" onClick={close} className="inline-flex h-12 items-center justify-center rounded-lg bg-primary font-medium text-primary-foreground">
              Envoyer un message
            </a>
          </motion.div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

function useMobile() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      btn.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return { open, setOpen, btn, close: () => setOpen(false) };
}

/* A. Flottant : une barre qui flotte au centre, se cache quand on descend, revient quand on remonte. */
function Flottant() {
  const active = useActive();
  const m = useMobile();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 240 && y > prev && !m.open);
  });
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <motion.div
        animate={{ y: hidden ? -96 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-[70] mx-auto flex h-14 max-w-3xl items-center gap-2 rounded-xl border border-line bg-surface/80 pr-2 pl-4 shadow-[0_16px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md"
      >
        <Logo name={false} onClick={m.close} />
        <span className="ml-1 font-medium tracking-tight md:hidden">Péniel Toton</span>
        <nav aria-label="Sections" className="mx-auto hidden md:block">
          <Links active={active} id="flottant" />
        </nav>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <SoundToggle label={false} />
          <Cta />
          <MenuButton {...m} />
        </div>
      </motion.div>
      <MobileMenu open={m.open} close={m.close} />
    </header>
  );
}

export function Nav() {
  return <Flottant />;
}
