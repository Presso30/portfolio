"use client";
import { useEffect, useRef, useState } from "react";
import { Titre } from "./titre";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Phone, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { asset } from "@/lib/site";

// Envoi par EmailJS (formulaire envoyé tel quel, clés publiques du compte de Péniel).
const ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send-form";
const EMAILJS = { service_id: "service_cmts3fi", template_id: "template_3y2rf78", user_id: "MPIGnT1kXc48OD8Kh" };

const FIELDS = {
  from_name: "Écrivez votre nom.",
  from_email: "Écrivez votre email pour que je puisse vous répondre.",
  subject: "Écrivez le sujet en quelques mots.",
  message: "Écrivez votre message.",
} as const;
const EMAIL_FORMAT = "Cette adresse semble incomplète (exemple : nom@domaine.com).";
type Field = keyof typeof FIELDS;

function Logo({ name }: { name: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(`/icons/${name}.svg`)} alt="" width={22} height={22} className="size-[22px] flex-none" />;
}

const ROWS = [
  { icon: <Logo name="gmail" />, label: "Email", value: "penieltoton51@gmail.com", href: "mailto:penieltoton51@gmail.com" },
  { icon: <Logo name="whatsapp" />, label: "WhatsApp", value: "+229 01 47 16 70 62", href: "https://wa.me/2290147167062" },
  { icon: <Phone className="size-[22px] flex-none text-muted-foreground" aria-hidden />, label: "Téléphone", value: "+229 01 53 94 37 51", href: "tel:+2290153943751" },
  { icon: <Logo name="linkedin" />, label: "LinkedIn", value: "peniel-toton", href: "https://www.linkedin.com/in/peniel-toton-423a27295" },
  { icon: <MapPin className="size-[22px] flex-none text-muted-foreground" aria-hidden />, label: "Ville", value: "Abomey-Calavi, Bénin" },
];

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "ok" | "error"; text: string }>({ kind: "idle", text: "" });

  // « Demander une démo » préremplit le sujet.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-subject]");
      const input = form.current?.elements.namedItem("subject") as HTMLInputElement | null;
      if (a && input && !input.value) input.value = a.dataset.subject ?? "";
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    const next: Partial<Record<Field, string>> = {};
    (Object.keys(FIELDS) as Field[]).forEach((k) => {
      const v = String(data.get(k) ?? "").trim();
      if (!v) next[k] = FIELDS[k];
      else if (k === "from_email" && !/^\S+@\S+\.\S+$/.test(v)) next[k] = EMAIL_FORMAT;
    });
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (f.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (data.get("website")) return; // champ piège pour les robots
    Object.entries(EMAILJS).forEach(([k, v]) => data.set(k, v));
    setStatus({ kind: "sending", text: "Envoi en cours…" });
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data });
      if (!res.ok) throw new Error(String(res.status));
      f.reset();
      setStatus({ kind: "ok", text: "Votre message est parti. Je vous réponds dans la journée." });
    } catch {
      setStatus({ kind: "error", text: "Le message n'est pas parti. Réessayez, ou écrivez-moi directement à penieltoton51@gmail.com." });
    }
  }

  const field = (k: Field) => ({
    id: `f-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `f-${k}-err` : undefined,
    className: "h-12 bg-background text-base",
  });
  const err = (k: Field) =>
    errors[k] ? (
      <p id={`f-${k}-err`} className="text-sm text-destructive">
        {errors[k]}
      </p>
    ) : null;

  return (
    <section id="message" aria-labelledby="message-h" className="relative isolate overflow-hidden py-24 sm:py-32">
      <BackgroundBeams className="-z-10 opacity-60 motion-reduce:hidden" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Titre id="message-h">Contact</Titre>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Pour un projet ou une mission, écrivez-moi : je réponds en général le jour même.
          </p>
          <ul className="mt-10">
            {ROWS.map((r) => (
              <li key={r.label} className="flex items-center justify-between gap-4 border-b border-line py-4 first:pt-0">
                <span className="flex items-center gap-3 font-medium">
                  {r.icon}
                  {r.label}
                </span>
                {r.href ? (
                  <a href={r.href} className="text-right text-muted-foreground underline-offset-4 hover:text-cornflower hover:underline">
                    {r.value}
                  </a>
                ) : (
                  <span className="text-right text-muted-foreground">{r.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <form ref={form} onSubmit={onSubmit} noValidate className="grid gap-5 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8 lg:col-span-6 lg:col-start-7">
          <div className="grid gap-2">
            <Label htmlFor="f-from_name">Nom</Label>
            <Input {...field("from_name")} type="text" autoComplete="name" />
            {err("from_name")}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="f-from_email">Email</Label>
            <Input {...field("from_email")} type="email" autoComplete="email" inputMode="email" />
            {err("from_email")}
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="f-subject">Sujet</Label>
            <Input {...field("subject")} type="text" autoComplete="off" />
            {err("subject")}
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="f-message">Message</Label>
            <Textarea {...field("message")} rows={5} className="min-h-32 bg-background text-base" />
            {err("message")}
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
            <p role="status" className={`text-sm ${status.kind === "error" ? "text-destructive" : "text-muted-foreground"}`}>
              {status.text}
            </p>
            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="ml-auto inline-flex h-12 items-center rounded-lg bg-primary px-6 font-medium text-primary-foreground transition-[filter,opacity] hover:brightness-110 disabled:opacity-60"
            >
              Envoyer un message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
