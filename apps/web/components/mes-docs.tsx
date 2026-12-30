// components/mes-docs.tsx
// Documents épinglés et ouverts récemment, gardés sur l'appareil.
// Linked files: lib/etat.ts, components/document.tsx.

"use client";

import { type Doc, DOCS, moduleDe } from "@/lib/catalogue";
import { useListe } from "@/lib/etat";
import { Feuille } from "./document";
import { Sprite } from "./pixel";

const trouver = (ids: string[]) =>
  ids.map((id) => DOCS.find((d) => d.id === id)).filter((d): d is Doc => !!d);

export function MesDocs({ compact, actif }: { compact: boolean; actif?: string }) {
  const groupes = [
    { nom: "Épinglés", docs: trouver(useListe("epingles")) },
    { nom: "Récents", docs: trouver(useListe("recents")) },
  ].filter((g) => g.docs.length);
  return (
    <div className={compact ? "p-2" : "px-3 py-5 lg:px-10 lg:py-10"}>
      <h1 className={`px-1.5 font-titre leading-none ${compact ? "py-2 text-2xl" : "text-4xl lg:text-6xl"}`}>
        Mes docs
      </h1>
      {!groupes.length && (
        <div className="grid justify-items-center gap-4 py-24">
          <Sprite nom="logo" className="size-24" />
          <p className="font-titre text-3xl">Ouvre un doc, il t&apos;attendra ici</p>
        </div>
      )}
      {groupes.map((g) => (
        <section key={g.nom} className={compact ? "mt-3" : "mt-8"}>
          <h2 className={`mb-2 px-1.5 font-titre leading-none ${compact ? "text-xl" : "text-3xl"}`}>{g.nom}</h2>
          <ul
            className={
              compact
                ? "grid"
                : "grid gap-0.5 md:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(152px,1fr))] lg:gap-x-7 lg:gap-y-9"
            }
          >
            {g.docs.map((d) => (
              <li key={d.id} className="min-w-0">
                <Feuille
                  doc={d}
                  compact={compact}
                  actif={d.id === actif}
                  legende={`${moduleDe(d.m)!.court} · ${d.a}`}
                  href={`/mes-docs#${d.id}`}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
