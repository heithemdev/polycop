// components/etagere.tsx
// Les six dossiers d'un semestre, pour une année.
// Linked files: components/pixel.tsx, lib/catalogue.ts.

"use client";

import { ANNEES, type Annee, DOCS, MODULES, type Semestre } from "@/lib/catalogue";
import { useListe } from "@/lib/etat";
import { Dossier, Sprite } from "./pixel";
import { Lien, Onglets, Progression } from "./ui";
import { ZipBouton } from "./zip-bouton";

export function Etagere({ s, a }: { s: Semestre; a: Annee }) {
  const vus = useListe("vus");
  const docs = DOCS.filter((d) => d.s === s && d.a === a);
  return (
    // sur bureau, la largeur suit la hauteur de l'écran : les six dossiers tiennent sans défiler
    <div className="mx-auto px-4 lg:max-w-[clamp(40rem,calc((100dvh-20rem)*1.78+11rem),72rem)] lg:px-10 lg:py-7">
      <header className="flex items-center gap-3 py-4 lg:py-0">
        <Lien href="/" aria-label="Accueil" className="lg:hidden">
          <Sprite nom="logo" className="size-9" />
        </Lien>
        <h1 className="font-titre text-4xl leading-none lg:text-5xl">Semestre {s[1]}</h1>
        <div className="ml-auto">
          <ZipBouton key={`${s}${a}`} docs={docs} nom={`Polycop S${s[1]} ${a}`} />
        </div>
      </header>
      <Onglets
        nom="Année"
        valeur={a}
        className="mb-6 lg:hidden"
        options={ANNEES.map((x) => ({ id: x, nom: x, href: `/${s}/${x}` }))}
      />
      <ul className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:mt-6 lg:gap-x-12 lg:gap-y-7">
        {MODULES.filter((m) => m.s === s).map((m, i) => {
          const siens = docs.filter((d) => d.m === m.slug);
          const ailleurs = !siens.length && DOCS.find((d) => d.m === m.slug)?.a;
          return (
            <li
              key={`${a}${m.slug}`}
              className="animate-monter"
              style={{ animationDelay: `${i * 35}ms` }}
            >
              <Lien href={`/${s}/${ailleurs || a}/${m.slug}`} className="group block">
                <Dossier
                  papier={m.papier}
                  embleme={m.slug}
                  plein={siens.length > 0}
                  className={`w-full ${siens.length ? "" : "opacity-45"}`}
                />
                <span className="mt-3 block font-titre text-2xl leading-[0.95]">{m.bref}</span>
                <span className="mt-1.5 flex items-center gap-2 text-sm whitespace-nowrap text-gris lg:gap-3">
                  {siens.length ? `${siens.length} doc${siens.length > 1 ? "s" : ""}` : ailleurs ? `Voir ${ailleurs}` : "Bientôt"}
                  <Progression
                    fait={siens.filter((d) => vus.includes(d.id)).length}
                    total={siens.length}
                  />
                </span>
              </Lien>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
