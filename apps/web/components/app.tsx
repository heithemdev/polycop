// components/app.tsx
// Coquille de l'app : lit l'adresse, choisit la vue, pose la navigation.
// Mobile : une vue à la fois et une barre en bas. Bureau : rail, documents et table lumineuse côte à côte.
// Linked files: app/[[...vue]]/page.tsx et tous les composants de vue.

"use client";

import dynamic from "next/dynamic";
import { useEffect, useLayoutEffect, useState } from "react";
import { type Annee, DOCS, moduleDe, type Semestre, titreDe } from "@/lib/catalogue";
import { fermerDoc, useAdresse } from "@/lib/etat";
import { Accueil } from "./accueil";
import { Etagere } from "./etagere";
import { Intro } from "./intro";
import { Labo } from "./labo";
import { MesDocs } from "./mes-docs";
import { ModuleVue } from "./module-vue";
import { BarreBas, Rail } from "./navigation";
import { Sprite, Trame } from "./pixel";
import { Recherche } from "./recherche";

const Viewer = dynamic(() => import("./viewer").then((m) => m.Viewer), { ssr: false });

export function App({ initial }: { initial: string }) {
  const adresse = useAdresse(initial);
  const [chemin = "/", ancre] = adresse.split("#");
  const [s, a, slug] = chemin.slice(1).split("/");
  const mod = slug ? moduleDe(slug) : undefined;
  const doc = ancre ? DOCS.find((d) => d.id === ancre) : undefined;
  const [recherche, setRecherche] = useState(false);
  const [large, setLarge] = useState(false);
  const fermer = () => {
    setLarge(false);
    fermerDoc();
  };

  useLayoutEffect(() => {
    const titre = titreDe(adresse);
    document.title = titre ? `${titre} · Polycop` : "Polycop";
    // dans la liste réduite, le document ouvert reste sous les yeux
    document.querySelector('main [aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  }, [adresse]);

  useEffect(() => {
    const clavier = (e: KeyboardEvent) => {
      const ecrit = (e.target as Element).closest?.("input");
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !ecrit)) {
        e.preventDefault();
        setRecherche(true);
      }
    };
    addEventListener("keydown", clavier);
    return () => removeEventListener("keydown", clavier);
  }, []);

  // le lecteur arrive pendant que l'étudiant choisit, mais jamais pendant l'intro
  const accueil = chemin === "/";
  useEffect(() => {
    const attente = setTimeout(
      () => {
        void import("./viewer");
        void import("@/lib/board").then((m) => m.chargerMoteur()).catch(() => {});
      },
      accueil ? 4000 : 400,
    );
    return () => clearTimeout(attente);
  }, [accueil]);

  const semestre = s === "s1" || s === "s2";
  const seul = large && !!doc;
  const lieu = { s: (semestre ? s : "s1") as Semestre, a: (a ?? "2026") as Annee };

  return (
    <>
      <Trame />
      {accueil ? (
        <>
          <Intro />
          <Accueil chercher={() => setRecherche(true)} />
        </>
      ) : (
        <div
          className={`lg:grid lg:h-dvh lg:overflow-hidden ${seul ? "lg:grid-cols-1" : "lg:grid-cols-[248px_minmax(0,1fr)]"}`}
        >
          {!seul && (
            <Rail chemin={chemin} lieu={lieu} semestre={semestre} chercher={() => setRecherche(true)} />
          )}
          <div
            id="vue"
            className={
              doc
                ? `lg:grid lg:min-h-0 ${seul ? "lg:grid-cols-1" : "lg:grid-cols-[264px_minmax(0,1fr)]"}`
                : "min-h-dvh pb-24 lg:min-h-0 lg:overflow-y-auto lg:pb-0"
            }
          >
            <main className={doc ? `hidden min-h-0 lg:overflow-y-auto ${seul ? "" : "lg:block"}` : undefined}>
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
            {doc && <Viewer key={doc.id} doc={doc} fermer={fermer} large={large} setLarge={setLarge} />}
          </div>
        </div>
      )}
      {!doc && <BarreBas chemin={chemin} chercher={() => setRecherche(true)} />}
      {recherche && <Recherche fermer={() => setRecherche(false)} />}
      <div className="horizon" aria-hidden>
        <Sprite nom="soleil" className="w-[156px]" />
      </div>
    </>
  );
}
