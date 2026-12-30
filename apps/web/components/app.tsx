// components/app.tsx
// Coquille de l'app : lit l'adresse, choisit la vue, pose la navigation.
// Mobile : une vue à la fois et une barre en bas. Bureau : rail, documents et table lumineuse côte à côte.
// Linked files: app/[[...vue]]/page.tsx et tous les composants de vue.

"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { type Annee, DOCS, moduleDe, type Semestre } from "@/lib/catalogue";
import { aller, useAdresse } from "@/lib/etat";
import { Accueil } from "./accueil";
import { Etagere } from "./etagere";
import { Intro } from "./intro";
import { Labo } from "./labo";
import { MesDocs } from "./mes-docs";
import { ModuleVue } from "./module-vue";
import { BarreBas, Rail } from "./navigation";
import { Trame } from "./pixel";
import { Recherche } from "./recherche";

const Viewer = dynamic(() => import("./viewer").then((m) => m.Viewer), { ssr: false });

export function App({ initial }: { initial: string }) {
  const [chemin = "/", ancre] = useAdresse(initial).split("#");
  const [s, a, slug] = chemin.slice(1).split("/");
  const mod = slug ? moduleDe(slug) : undefined;
  const doc = ancre ? DOCS.find((d) => d.id === ancre) : undefined;
  const [recherche, setRecherche] = useState(false);

  useEffect(() => {
    const clavier = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setRecherche(true);
      }
    };
    addEventListener("keydown", clavier);
    // le moteur PDF arrive pendant que l'étudiant choisit
    const attente = setTimeout(() => {
      void import("./viewer");
      void import("@/lib/board").then((m) => m.chargerMoteur()).catch(() => {});
    }, 2500);
    return () => {
      removeEventListener("keydown", clavier);
      clearTimeout(attente);
    };
  }, []);

  const semestre = s === "s1" || s === "s2";
  const lieu = { s: (semestre ? s : "s1") as Semestre, a: (a ?? "2026") as Annee };

  return (
    <>
      <Trame />
      {chemin === "/" ? (
        <>
          <Intro />
          <Accueil chercher={() => setRecherche(true)} />
        </>
      ) : (
        <div className="lg:grid lg:h-dvh lg:grid-cols-[248px_minmax(0,1fr)] lg:overflow-hidden">
          <Rail chemin={chemin} lieu={lieu} semestre={semestre} chercher={() => setRecherche(true)} />
          <div
            className={
              doc
                ? "lg:grid lg:min-h-0 lg:grid-cols-[264px_minmax(0,1fr)]"
                : "min-h-dvh pb-24 lg:min-h-0 lg:overflow-y-auto lg:pb-0"
            }
          >
            <main className={doc ? "hidden min-h-0 lg:block lg:overflow-y-auto" : undefined}>
              {s === "labo" ? (
                <Labo />
              ) : s === "mes-docs" ? (
                <MesDocs compact={!!doc} actif={doc?.id} />
              ) : mod ? (
                <ModuleVue module={mod} annee={lieu.a} actif={doc?.id} compact={!!doc} />
              ) : (
                <Etagere s={lieu.s} a={lieu.a} />
              )}
            </main>
            {doc && <Viewer key={doc.id} doc={doc} fermer={() => aller(chemin)} />}
          </div>
        </div>
      )}
      {!doc && <BarreBas chemin={chemin} chercher={() => setRecherche(true)} />}
      {recherche && <Recherche fermer={() => setRecherche(false)} />}
    </>
  );
}
