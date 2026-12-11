import { Marquee } from "@/components/ui/marquee";
import { asset } from "@/lib/site";

// Bande de logos qui défile (Magic UI Marquee). « Utilisés dans mes projets », pas « maîtrisés ».
const OUTILS = [
  ["python", "Python"], ["typescript", "TypeScript"], ["cloudflare-workers", "Cloudflare Workers"], ["postgres", "PostgreSQL"],
  ["django", "Django"], ["playwright", "Playwright"], ["pytorch", "PyTorch"], ["hugging-face", "Hugging Face"],
  ["power-bi", "Power BI"], ["claude-code", "Claude Code"], ["antigravity", "Antigravity"], ["chrome", "Chrome"],
];

export function BandeOutils() {
  return (
    <section aria-label="Outils utilisés dans mes projets" className="border-y border-line py-8">
      <p className="mx-auto max-w-6xl px-5 font-mono text-xs text-muted-foreground sm:px-8">Outils utilisés dans mes projets</p>
      <Marquee pauseOnHover className="mt-4 [--duration:38s] [--gap:3rem] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        {OUTILS.map(([f, n]) => (
          <span key={f} className="flex items-center gap-3 text-sm whitespace-nowrap text-muted-foreground">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/icons/${f}.svg`)} alt="" width={24} height={24} className="size-6" />
            {n}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
