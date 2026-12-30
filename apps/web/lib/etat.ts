// lib/etat.ts
// État du navigateur : adresse, thème, documents tamponnés, épinglés et récents.
// Linked files: components/*.tsx.

"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { MODULES } from "./modules";

// --- adresse ---------------------------------------------------------------

const EVT = "polycop:adresse";
/** L'adresse à l'écran. Elle suit celle du navigateur au moment du rendu, pas avant. */
let affichee = typeof location === "undefined" ? "" : location.pathname + location.hash;
const defilements = new Map<string, number>();

const suivreAdresse = (f: () => void) => {
  const retour = (e: PopStateEvent) =>
    afficher(location.pathname + location.hash, { retour: true, anime: !e.hasUAVisualTransition });
  history.scrollRestoration = "manual";
  addEventListener("popstate", retour);
  addEventListener(EVT, f);
  return () => {
    removeEventListener("popstate", retour);
    removeEventListener(EVT, f);
  };
};

/** Chemin + ancre. `initial` sert au rendu serveur. */
export const useAdresse = (initial: string) =>
  useSyncExternalStore(
    suivreAdresse,
    () => affichee,
    () => initial,
  );

/** Transitions de vue : jamais sur un appareil modeste ni si l'étudiant réduit les animations. */
const animable = () =>
  !!document.startViewTransition &&
  document.documentElement.dataset.leger === undefined &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Ce qui défile : la fenêtre sur mobile, la colonne principale sur bureau. */
const cadre = () =>
  (matchMedia("(min-width: 64rem)").matches && document.getElementById("vue")) || document.scrollingElement!;

/** Ce qui se déplace entre deux vues : la feuille, le dossier, ou les six dossiers du semestre. */
function acteurs(a: string, b: string): string[] {
  const [pa = "", da] = a.split("#");
  const [pb = "", db] = b.split("#");
  if (pa === pb) return [db ?? da ?? ""];
  const slugs = [pb, pa].map((p) => p.split("/")[3]).filter((x) => x !== undefined);
  if (slugs.length) return slugs;
  if (pa !== "/" && pb !== "/") return [];
  return MODULES.filter((m) => m.s === (pb + pa).split("/")[1]).map((m) => m.slug);
}

/** Donne un nom de transition au plus grand exemplaire visible de chaque acteur. */
function nommer(cles: string[]) {
  return cles.flatMap((cle) => {
    let choix: HTMLElement | undefined;
    let aire = 0;
    for (const e of document.querySelectorAll<HTMLElement>(`[data-vt="${cle}"]`)) {
      const r = e.getBoundingClientRect();
      if (r.width * r.height <= aire || r.bottom < 0 || r.top > innerHeight) continue;
      aire = r.width * r.height;
      choix = e;
    }
    choix?.style.setProperty("view-transition-name", `v-${cle}`);
    return choix ?? [];
  });
}
const oublier = (es: HTMLElement[]) => es.forEach((e) => e.style.removeProperty("view-transition-name"));

function afficher(url: string, { retour = false, anime = true } = {}) {
  const avant = affichee;
  recule = false;
  defilements.set(avant, cadre().scrollTop);
  const changer = () => {
    affichee = url;
    flushSync(() => dispatchEvent(new Event(EVT)));
    if (retour) cadre().scrollTop = defilements.get(url) ?? 0;
    else if (url.split("#")[0] !== avant.split("#")[0]) cadre().scrollTop = 0;
  };
  if (!anime || !animable()) return changer();
  const cles = acteurs(avant, url);
  let nommes = nommer(cles);
  document
    .startViewTransition(() => {
      oublier(nommes);
      changer();
      nommes = nommer(cles);
    })
    .finished.catch(() => {})
    .finally(() => oublier(nommes));
}

/** Change de vue sans charger de page. */
export function aller(url: string) {
  // l'adresse du navigateur change avant l'écran : un double clic ne compte qu'une fois
  const ici = location.pathname + location.hash;
  if (url === ici) return;
  const [pa, da] = ici.split("#");
  const [pb, db] = url.split("#");
  // d'un document à son voisin, la même étape d'historique : « retour » ramène à la liste
  if (pa === pb && da && db) history.replaceState(history.state, "", url);
  else history.pushState({ dessus: pa === pb && !!db }, "", url);
  afficher(url);
}

/** `history.back` répond plus tard : sans ce drapeau, deux appuis reculeraient de deux pages. */
let recule = false;

export function fermerDoc() {
  if (recule) return;
  if (history.state?.dessus) {
    recule = true;
    return history.back();
  }
  const liste = location.pathname;
  history.replaceState(null, "", liste);
  afficher(liste, { retour: true });
}

// --- mémoire locale --------------------------------------------------------

type Liste = "vus" | "epingles" | "recents" | "reglages";
const VIDE: string[] = [];
const cache = new Map<Liste, string[]>();
const abonnes = new Set<() => void>();

function lire(cle: Liste): string[] {
  let v = cache.get(cle);
  if (!v) {
    try {
      const brut: unknown = JSON.parse(localStorage.getItem(`polycop:${cle}`) ?? "[]");
      v = Array.isArray(brut) ? brut.filter((x) => typeof x === "string") : [];
    } catch {
      v = [];
    }
    cache.set(cle, v);
  }
  return v;
}

function ecrire(cle: Liste, v: string[]) {
  cache.set(cle, v);
  try {
    localStorage.setItem(`polycop:${cle}`, JSON.stringify(v));
  } catch {
    // navigation privée ou stockage plein : l'état reste valable pour la session
  }
  abonnes.forEach((f) => f());
}

const suivreListes = (f: () => void) => {
  const autreOnglet = () => {
    cache.clear();
    f();
  };
  abonnes.add(f);
  addEventListener("storage", autreOnglet);
  return () => {
    abonnes.delete(f);
    removeEventListener("storage", autreOnglet);
  };
};

export const useListe = (cle: Liste) =>
  useSyncExternalStore(
    suivreListes,
    () => lire(cle),
    () => VIDE,
  );

export const basculer = (cle: Liste, id: string) => {
  const v = lire(cle);
  ecrire(cle, v.includes(id) ? v.filter((x) => x !== id) : [id, ...v]);
};

export const noterRecent = (id: string) =>
  ecrire("recents", [id, ...lire("recents").filter((x) => x !== id)].slice(0, 12));

// --- thème -----------------------------------------------------------------

export function basculerTheme() {
  const racine = document.documentElement;
  const theme = racine.dataset.theme === "nuit" ? "jour" : "nuit";
  const changer = () => {
    racine.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", getComputedStyle(document.body).backgroundColor);
  };
  try {
    localStorage.setItem("polycop:theme", theme);
  } catch {
    // sans stockage, le choix vaut pour la session
  }
  if (!animable()) return changer();
  document
    .startViewTransition(() => {
      racine.dataset.bascule = theme;
      changer();
    })
    .finished.catch(() => {})
    .finally(() => delete racine.dataset.bascule);
}
