// components/navigation.tsx
// Rail du bureau et barre du bas sur mobile.
// Linked files: components/app.tsx, components/ui.tsx.

"use client";

import { ANNEES, type Annee, DOCS, MODULES, type Semestre } from "@/lib/catalogue";
import { basculerTheme } from "@/lib/etat";
import type { IconeName } from "@/lib/icones";
import { Icone, Sprite, teinte } from "./pixel";
import { BoutonIcone, Lien, Onglets } from "./ui";

const ligne =
  "flex h-9 items-center gap-3 px-2 text-[15px] transition-colors hover:bg-creux aria-[current]:bg-encre aria-[current]:text-papier";

export function Rail({
  chemin,
  lieu,
  semestre,
  chercher,
}: {
  chemin: string;
  lieu: { s: Semestre; a: Annee };
  semestre: boolean;
  chercher: () => void;
}) {
  const suite = chemin.split("/")[3];
  return (
    <aside className="hidden min-h-0 flex-col gap-5 overflow-y-auto border-r-2 border-toner bg-papier p-4 lg:flex nuit:border-black">
      <Lien href="/" className="flex items-center gap-2.5">
        <Sprite nom="logo" className="size-9" />
        <span className="font-titre text-3xl leading-none">Polycop</span>
      </Lien>
      <button
        type="button"
        onClick={chercher}
        className="flex h-9 shrink-0 items-center gap-2 bg-creux px-2.5 text-[15px] text-gris transition-colors hover:text-encre"
      >
        <Icone nom="chercher" className="size-5" /> Chercher
        <kbd className="ml-auto font-texte text-xs">Ctrl K</kbd>
      </button>
      <div className="grid gap-3 p-0.5">
        <Onglets
          nom="Semestre"
          valeur={semestre ? lieu.s : ""}
          options={(["s1", "s2"] as const).map((s) => ({
            id: s,
            nom: `S${s[1]}`,
            href: `/${s}/${lieu.a}`,
          }))}
        />
        {semestre && (
          <Onglets
            nom="Année"
            valeur={lieu.a}
            options={ANNEES.map((a) => ({
              id: a,
              nom: a,
              href: `/${lieu.s}/${a}${suite ? `/${suite}` : ""}`,
            }))}
          />
        )}
      </div>
      <nav aria-label="Modules" className="grid grid-cols-[minmax(0,1fr)] gap-0.5">
        {MODULES.filter((m) => m.s === lieu.s).map((m) => {
          const n = DOCS.filter((d) => d.m === m.slug && d.a === lieu.a).length;
          return (
            <Lien
              key={m.slug}
              href={`/${m.s}/${lieu.a}/${m.slug}`}
              aria-current={semestre && suite === m.slug ? "page" : undefined}
              className={`${ligne} ${n ? "" : "text-gris"}`}
            >
              <span style={teinte(m.papier)} className="grid size-6 shrink-0 place-items-center bg-(--p)">
                <Sprite nom={m.slug} className="size-4" />
              </span>
              <span className="truncate">{m.nom}</span>
              <span className="ml-auto text-xs tabular-nums opacity-70">{n || ""}</span>
            </Lien>
          );
        })}
      </nav>
      <div className="mt-auto grid gap-0.5">
        <Lien href="/mes-docs" aria-current={chemin === "/mes-docs" ? "page" : undefined} className={ligne}>
          <Icone nom="epingle" className="size-5" /> Mes docs
        </Lien>
        <div className="flex items-center gap-1">
          <Lien
            href="/labo"
            aria-current={chemin === "/labo" ? "page" : undefined}
            className={`${ligne} flex-1`}
          >
            <Icone nom="labo" className="size-5" /> Le labo
          </Lien>
          <BoutonIcone icone="lune" nom="Changer de thème" onClick={basculerTheme} />
        </div>
      </div>
    </aside>
  );
}

export function BarreBas({ chemin, chercher }: { chemin: string; chercher: () => void }) {
  const liens: { icone: IconeName; nom: string; href?: string; actif?: boolean }[] = [
    { icone: "maison", nom: "Accueil", href: "/", actif: chemin === "/" || /^\/s[12]/.test(chemin) },
    { icone: "chercher", nom: "Chercher" },
    { icone: "epingle", nom: "Mes docs", href: "/mes-docs", actif: chemin === "/mes-docs" },
    { icone: "labo", nom: "Labo", href: "/labo", actif: chemin === "/labo" },
  ];
  const classe =
    "flex flex-1 flex-col items-center justify-center gap-0.5 text-xs text-gris transition-colors active:bg-creux aria-[current]:text-encre";
  return (
    <nav
      aria-label="Navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex h-[calc(4rem+env(safe-area-inset-bottom))] border-t-2 border-toner bg-papier pb-[env(safe-area-inset-bottom)] lg:hidden nuit:border-black"
    >
      {liens.map(({ icone, nom, href, actif }) => {
        const contenu = (
          <>
            <span className={`grid h-7 w-12 place-items-center ${actif ? "bg-[#f6d44b] text-toner" : ""}`}>
              <Icone nom={icone} />
            </span>
            {nom}
          </>
        );
        return href ? (
          <Lien key={nom} href={href} aria-current={actif ? "page" : undefined} className={classe}>
            {contenu}
          </Lien>
        ) : (
          <button key={nom} type="button" onClick={chercher} className={classe}>
            {contenu}
          </button>
        );
      })}
    </nav>
  );
}
