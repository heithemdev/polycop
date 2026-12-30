// components/ui.tsx
// Petites briques partagées : lien interne, boutons, sélecteur, progression.
// Linked files: components/pixel.tsx, lib/etat.ts.

"use client";

import type { ComponentProps, ReactNode } from "react";
import type { IconeName } from "@/lib/icones";
import { aller } from "@/lib/etat";
import { Icone } from "./pixel";

/** Lien réel (clic du milieu, partage) mais navigation locale au clic simple. */
export function Lien({ href, onClick, ...props }: ComponentProps<"a"> & { href: string }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        aller(href);
      }}
      {...props}
    />
  );
}

export function BoutonIcone({
  icone,
  nom,
  actif,
  className = "",
  ...props
}: ComponentProps<"button"> & { icone: IconeName; nom: string; actif?: boolean }) {
  return (
    <button
      type="button"
      aria-label={nom}
      title={nom}
      aria-pressed={actif}
      className={`grid size-11 shrink-0 place-items-center text-encre transition-colors hover:bg-creux active:translate-y-px disabled:opacity-35 lg:size-9 ${actif ? "bg-encre! text-papier!" : ""} ${className}`}
      {...props}
    >
      <Icone nom={icone} className="size-6 lg:size-5" />
    </button>
  );
}

export const classeBouton =
  "bord inline-flex h-11 items-center justify-center gap-2 bg-papier px-4 font-titre text-xl leading-none text-encre transition-colors [--bord:var(--encre)] hover:bg-creux active:translate-y-px disabled:pointer-events-none lg:h-10";

export function Onglets({
  options,
  valeur,
  nom,
  className = "",
}: {
  options: { id: string; nom: ReactNode; href: string }[];
  valeur: string;
  nom: string;
  className?: string;
}) {
  return (
    <nav aria-label={nom} className={`bord flex bg-papier [--bord:var(--encre)] ${className}`}>
      {options.map((o) => (
        <Lien
          key={o.id}
          href={o.href}
          aria-current={o.id === valeur ? "page" : undefined}
          className="flex h-10 flex-1 items-center justify-center px-4 font-titre text-2xl leading-none text-gris transition-colors hover:bg-creux aria-[current]:bg-encre aria-[current]:text-papier lg:h-9 lg:text-xl"
        >
          {o.nom}
        </Lien>
      ))}
    </nav>
  );
}

/** Progression en pixels : une case par document tamponné, dix cases au plus. */
export function Progression({ fait, total }: { fait: number; total: number }) {
  const cases = Math.min(10, total);
  const pleines = fait === total ? cases : Math.floor((fait / total) * cases);
  if (!total) return null;
  return (
    <span className="flex gap-[2px]" role="img" aria-label={`${fait} sur ${total} vus`}>
      {Array.from({ length: cases }, (_, i) => (
        <span key={i} className={`h-1.5 w-2 ${i < pleines ? "bg-encre" : "bg-trait"}`} />
      ))}
    </span>
  );
}
