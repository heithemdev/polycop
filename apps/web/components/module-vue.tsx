// components/module-vue.tsx
// Un module : onglets par type, fiche express, feuilles.
// Linked files: components/document.tsx, components/zip-bouton.tsx.

"use client";

import { useState } from "react";
import { type Annee, ANNEES, DOCS, estFiche, lienDoc, type Module, TYPES, type TypeDoc } from "@/lib/catalogue";
import { Feuille } from "./document";
import { bande, Dossier, Icone, Sprite, teinte } from "./pixel";
import { classeBouton, Lien } from "./ui";
import { ZipBouton } from "./zip-bouton";

export function ModuleVue({
  module: m,
  annee,
  actif,
  compact,
}: {
  module: Module;
  annee: Annee;
  actif?: string;
  compact: boolean;
}) {
  const [type, setType] = useState<TypeDoc | null>(); // undefined : pas encore filtré
  const docs = DOCS.filter((d) => d.m === m.slug && d.a === annee);
  // la fiche vaut pour le module entier, quelle que soit l'année affichée
  const fiche = DOCS.find((d) => d.m === m.slug && estFiche(d));
  const groupes = TYPES.map((t) => ({
    ...t,
    docs: docs.filter((d) => d.t === t.id && !estFiche(d)),
  })).filter((g) => g.docs.length);
  const choisi = groupes.some((g) => g.id === type) ? type : null;
  const ailleurs = !docs.length && ANNEES.find((a) => DOCS.some((d) => d.m === m.slug && d.a === a));
  const lienFiche = fiche && (fiche.a === annee ? lienDoc(fiche) : `/${m.s}/${annee}/${m.slug}#${fiche.id}`);
  const montres = choisi ? groupes.filter((g) => g.id === choisi) : groupes;

  return (
    <div style={teinte(m.papier)}>
      <header
        className={`flex items-center gap-2 border-b-2 border-contour px-4 ${bande} ${compact ? "h-14" : "h-16 lg:h-20 lg:gap-4 lg:px-10"}`}
      >
        <Lien href={`/${m.s}/${annee}`} aria-label="Retour aux modules" className={compact ? "" : "lg:hidden"}>
          <Icone nom="gauche" className="size-7" />
        </Lien>
        {!compact && <Dossier papier={m.papier} embleme={m.slug} className="w-12 shrink-0 lg:w-16" />}
        <h1
          className={`min-w-0 font-titre leading-[0.9] ${compact ? "truncate text-2xl" : "text-2xl lg:text-[40px]"}`}
        >
          <span className={compact ? "" : "lg:hidden"}>{m.bref}</span>
          {!compact && <span className="hidden lg:inline">{m.nom}</span>}
        </h1>
        {!compact && (
          <div className="ml-auto flex shrink-0 gap-4">
            {lienFiche && (
              <span className="hidden lg:block">
                <Lien href={lienFiche} className={classeBouton}>
                  <Icone nom="pdf" className="size-5" /> Fiche express
                </Lien>
              </span>
            )}
            <ZipBouton key={`${m.slug}${annee}`} docs={docs} nom={`${m.nom} ${annee}`} />
          </div>
        )}
      </header>

      {!!docs.length && (
        <div
          className={`sans-barre sticky top-0 z-10 flex gap-1 overflow-x-auto border-b-2 border-trait bg-fond px-3 py-2 ${compact ? "flex-wrap" : "lg:px-9 lg:py-3"}`}
          role="group"
          aria-label="Type de document"
        >
          {[{ id: null, nom: "Tout", docs }, ...groupes].map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={g.id === choisi}
              onClick={() => setType(g.id)}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap font-titre leading-none text-gris transition-colors hover:text-encre aria-pressed:bg-encre aria-pressed:text-papier ${compact ? "h-8 px-2 text-lg" : "h-10 px-3 text-2xl lg:h-9 lg:text-xl"}`}
            >
              {g.id && !compact && <Icone nom={g.id} className="size-5" />}
              {g.nom}
              {!compact && <span className="font-texte text-xs tabular-nums opacity-70">{g.docs.length}</span>}
            </button>
          ))}
        </div>
      )}

      <div className={compact ? "p-2 pb-8" : "px-3 pt-4 lg:px-10 lg:pt-8 lg:pb-16"}>
        {fiche && lienFiche && !choisi && (
          <Lien
            href={lienFiche}
            aria-current={fiche.id === actif ? "true" : undefined}
            className={`bord m-0.5 flex items-center gap-3 transition-transform active:translate-y-px active:[--haut:var(--bas)] ${bande} ${compact ? "mb-4 h-11 px-3" : "mb-7 h-14 px-4 lg:hidden"}`}
          >
            <Icone nom="pdf" className={compact ? "size-5" : "size-7"} />
            <span className={`font-titre leading-none ${compact ? "text-xl" : "text-2xl"}`}>
              Fiche express
            </span>
            <span className="ml-auto text-sm tabular-nums">{fiche.pages} p.</span>
          </Lien>
        )}

        {!docs.length && (
          <div className="grid justify-items-center gap-4 py-20 text-center">
            <Sprite nom="boite" className="size-24" />
            <p className="font-titre text-3xl">Rien en {annee} pour l&apos;instant</p>
            {ailleurs && (
              <Lien href={`/${m.s}/${ailleurs}/${m.slug}`} className={classeBouton}>
                Voir {ailleurs}
              </Lien>
            )}
          </div>
        )}

        {montres.map((g) => (
          <section
            key={`${type}${g.id}`}
            className={`${compact ? "mb-4" : "mb-8 lg:mb-12"} ${type === undefined ? "" : "animate-monter"}`}
          >
            {!choisi && (
              <h2
                className={`flex items-center gap-2 font-titre leading-none ${compact ? "mb-1 px-1.5 text-xl" : "mb-2 px-1.5 text-3xl lg:mb-5 lg:px-0"}`}
              >
                {g.nom}
              </h2>
            )}
            <ul
              className={
                compact
                  ? "grid"
                  : "grid gap-0.5 md:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(152px,1fr))] lg:gap-x-7 lg:gap-y-9"
              }
            >
              {g.docs.map((d) => (
                <li key={d.id} className="min-w-0 [contain-intrinsic-size:auto_72px] [content-visibility:auto] lg:[content-visibility:visible]">
                  <Feuille doc={d} compact={compact} actif={d.id === actif} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
