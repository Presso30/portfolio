import { asset } from "@/lib/site";

// Liste d'outils avec leur logo. items : "fichier-icone:Nom affiché".
export function Tools({ items, label, className = "" }: { items: string[]; label: string; className?: string }) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-x-5 gap-y-3 ${className}`}>
      {items.map((it) => {
        const [icon, name] = it.split(":");
        return (
          <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/icons/${icon}.svg`)} alt="" width={22} height={22} className="size-[22px]" />
            {name}
          </li>
        );
      })}
    </ul>
  );
}
