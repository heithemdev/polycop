// components/ui.tsx
// Petites briques partagées : lien interne, boutons, sélecteur, progression.
// Linked files: components/pixel.tsx, lib/etat.ts.

"use client";

import type { ComponentProps, ReactNode } from "react";
import type { IconeName } from "@/lib/icones";
import { aller, basculerTheme } from "@/lib/etat";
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

const classeIcone =
  "grid size-11 shrink-0 place-items-center text-encre transition-colors hover:bg-creux active:translate-y-px disabled:opacity-35 lg:size-9";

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
      className={`${classeIcone} ${actif ? "bg-encre! text-papier!" : ""} ${className}`}
      {...props}
    >
      <Icone nom={icone} className="size-6 lg:size-5" />
    </button>
  );
}

/** Lune le jour, soleil la nuit : l'icône montre où l'on va. */
export const BoutonTheme = () => (
  <button
    type="button"
    aria-label="Changer de thème"
    title="Jour ou nuit"
    onClick={basculerTheme}
    className={classeIcone}
  >
    <Icone nom="lune" className="size-6 lg:size-5 nuit:hidden" />
    <Icone nom="soleil" className="hidden size-6 lg:size-5 nuit:block" />
  </button>
);

export const classeBouton =
  "bord inline-flex h-11 items-center justify-center gap-2 bg-papier px-3 font-titre text-xl leading-none text-encre transition-colors hover:bg-creux active:translate-y-px active:[--haut:var(--bas)] disabled:pointer-events-none lg:h-10 lg:px-4";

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
  const rang = options.findIndex((o) => o.id === valeur);
  return (
    <nav aria-label={nom} className={`bord relative flex bg-papier ${className}`}>
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 bg-encre transition-[transform,opacity] duration-200 ease-[steps(6)] ${rang < 0 ? "opacity-0" : ""}`}
        style={{ width: `${100 / options.length}%`, transform: `translateX(${Math.max(0, rang) * 100}%)` }}
      />
      {options.map((o) => (
        <Lien
          key={o.id}
          href={o.href}
          aria-current={o.id === valeur ? "page" : undefined}
          className="relative flex h-10 flex-1 items-center justify-center px-4 font-titre text-2xl leading-none text-gris transition-colors duration-200 hover:text-encre aria-[current]:text-papier lg:h-9 lg:text-xl"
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
