// lib/etat.ts
// État du navigateur : adresse, thème, documents tamponnés, épinglés et récents.
// Linked files: components/*.tsx.

"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

// --- adresse ---------------------------------------------------------------

const EVT = "polycop:adresse";
const suivreAdresse = (f: () => void) => {
  addEventListener("popstate", f);
  addEventListener(EVT, f);
  return () => {
    removeEventListener("popstate", f);
    removeEventListener(EVT, f);
  };
};

/** Chemin + ancre. `initial` sert au rendu serveur. */
export const useAdresse = (initial: string) =>
  useSyncExternalStore(
    suivreAdresse,
    () => location.pathname + location.hash,
    () => initial,
  );

/** Change de vue sans charger de page, avec une transition si le navigateur sait faire. */
export function aller(url: string, { remplacer = false } = {}) {
  if (url === location.pathname + location.hash) return;
  const changer = () => {
    history[remplacer ? "replaceState" : "pushState"](null, "", url);
    dispatchEvent(new Event(EVT));
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return changer();
  document.startViewTransition(() => flushSync(changer)).finished.catch(() => {});
}

// --- mémoire locale --------------------------------------------------------

type Liste = "vus" | "epingles" | "recents";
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
  const nuit = document.documentElement.dataset.theme !== "nuit";
  document.documentElement.dataset.theme = nuit ? "nuit" : "jour";
  try {
    localStorage.setItem("polycop:theme", nuit ? "nuit" : "jour");
  } catch {
    // sans stockage, le choix vaut pour la session
  }
}
