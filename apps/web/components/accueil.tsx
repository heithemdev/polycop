// components/accueil.tsx
// Première vue : deux ramettes de papier, une par semestre.
// Les classes arr-* la font arriver pendant l'intro.
// Linked files: components/pixel.tsx, components/intro.tsx, app/globals.css, lib/catalogue.ts.

"use client";

import type { CSSProperties } from "react";
import { anneeDe, azur, canari, DOCS, lienDoc, MODULES, moduleDe, type Papier, type Semestre } from "@/lib/catalogue";
import { useListe } from "@/lib/etat";
import { bande, Dossier, Icone, Sprite, teinte } from "./pixel";
import { BoutonIcone, BoutonTheme, Lien } from "./ui";

const RAMETTES: { s: Semestre; papier: Papier }[] = [
  { s: "s1", papier: canari },
  { s: "s2", papier: azur },
];
// L'éventail de dossiers, du fond vers l'avant.
const EVENTAIL = [
  "left-[2%] bottom-[25%] lg:left-[4%] lg:bottom-[26%] group-hover:-translate-y-4",
  "left-[27%] bottom-[31%] lg:left-[36%] lg:bottom-[32%] group-hover:-translate-y-6 delay-50",
  "right-[2%] bottom-[24%] lg:bottom-[25%] group-hover:-translate-y-4 delay-100",
  "left-[-6%] bottom-[-6%] group-hover:-translate-y-2 delay-50",
  "left-[30%] bottom-[-2%] group-hover:-translate-y-3 delay-100",
  "right-[-8%] bottom-[-7%] group-hover:-translate-y-2 delay-150",
];

export function Accueil({ chercher }: { chercher: () => void }) {
  const recents = useListe("recents");
  const dernier = DOCS.find((d) => d.id === recents[0]);
  return (
    <main className="flex h-dvh flex-col overflow-clip pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      <header className="arr-tete flex h-16 shrink-0 items-center gap-3 bg-fond px-4 lg:h-20 lg:px-8">
        <Sprite nom="logo" className="size-9 lg:size-11" />
        <h1 className="font-titre text-3xl leading-none lg:text-4xl">Choisis ton semestre</h1>
        <div className="ml-auto flex items-center gap-1">
          {dernier && (
            <Lien
              href={lienDoc(dernier)}
              className="mr-2 hidden h-9 max-w-72 items-center gap-2 bg-papier px-3 text-sm hover:bg-creux lg:flex"
            >
              <Icone nom="interro" className="size-5" />
              <span className="truncate">
                {moduleDe(dernier.m)!.court}, {dernier.titre}
              </span>
            </Lien>
          )}
          <span className="hidden lg:block">
            <BoutonIcone icone="chercher" nom="Chercher" title="Chercher, Ctrl K" onClick={chercher} />
          </span>
          <BoutonTheme />
        </div>
      </header>
      <div className="arr-choc grid min-h-0 flex-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1">
        {RAMETTES.map(({ s, papier }) => (
          <Lien
            key={s}
            href={`/${s}/${anneeDe(s)}`}
            aria-label={`Semestre ${s[1]}`}
            className={`${bande} arr-${s} group @container-[size] relative overflow-clip border-t-2 border-contour outline-offset-[-6px] lg:odd:border-r-2`}
            style={teinte(papier)}
          >
            <span className="arr-numero absolute left-4 top-1 font-titre text-[min(46cqh,40cqw)] leading-[0.9] lg:left-8 lg:top-4 lg:text-[min(44cqh,52cqw)]">
              S{s[1]}
            </span>
            <span className="absolute right-0 bottom-0 h-full w-[66%] lg:h-[62%] lg:w-full">
              {MODULES.filter((m) => m.s === s).map((m, i) => (
                <Dossier
                  key={m.slug}
                  papier={m.papier}
                  embleme={m.slug}
                  style={{ "--i": i } as CSSProperties}
                  className={`arr-dossier absolute w-[49%] transition-transform duration-200 ease-[steps(5)] lg:w-[37%] ${EVENTAIL[i]}`}
                />
              ))}
            </span>
          </Lien>
        ))}
      </div>
    </main>
  );
}
