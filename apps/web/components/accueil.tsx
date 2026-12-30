// components/accueil.tsx
// Première vue : deux ramettes de papier, une par semestre.
// Linked files: components/pixel.tsx, lib/catalogue.ts.

"use client";

import { DOCS, lienDoc, MODULES, moduleDe, type Semestre } from "@/lib/catalogue";
import { basculerTheme, useListe } from "@/lib/etat";
import { Dossier, Icone, Sprite } from "./pixel";
import { BoutonIcone, Lien } from "./ui";

const RAMETTES: { s: Semestre; fond: string }[] = [
  { s: "s1", fond: "#f6d44b" },
  { s: "s2", fond: "#8ec9ec" },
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
    <main className="flex h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      <header className="flex h-16 shrink-0 items-center gap-3 px-4 lg:h-20 lg:px-8">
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
            <BoutonIcone icone="chercher" nom="Chercher" onClick={chercher} />
          </span>
          <BoutonIcone icone="lune" nom="Changer de thème" onClick={basculerTheme} />
        </div>
      </header>
      <div className="grid min-h-0 flex-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1">
        {RAMETTES.map(({ s, fond }) => (
          <Lien
            key={s}
            href={`/${s}/2026`}
            aria-label={`Semestre ${s[1]}`}
            className="group @container-[size] relative overflow-clip border-t-2 border-toner text-toner outline-offset-[-6px] lg:odd:border-r-2"
            style={{ background: fond }}
          >
            <span className="absolute left-4 top-1 font-titre text-[min(46cqh,40cqw)] leading-[0.9] lg:left-8 lg:top-4 lg:text-[min(44cqh,52cqw)]">
              S{s[1]}
            </span>
            <span className="absolute right-0 bottom-0 h-full w-[66%] lg:h-[62%] lg:w-full">
              {MODULES.filter((m) => m.s === s).map((m, i) => (
                <Dossier
                  key={m.slug}
                  papier={m.papier}
                  embleme={m.slug}
                  className={`absolute w-[49%] transition-transform duration-200 ease-[steps(5)] lg:w-[37%] ${EVENTAIL[i]}`}
                />
              ))}
            </span>
          </Lien>
        ))}
      </div>
    </main>
  );
}
