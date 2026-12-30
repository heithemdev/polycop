// lib/catalogue.ts
// Accès typé à l'index des documents et aux modules.
// Linked files: lib/catalogue.json (généré par scripts/catalogue.mjs), lib/modules.ts, public/docs.

import data from "./catalogue.json";
import { MODULES, type Semestre } from "./modules";

export { azur, canari, MODULES, type Papier, type Semestre } from "./modules";
export type Annee = "2025" | "2026";
export type TypeDoc = "cours" | "td" | "tp" | "interro" | "examen" | "autres" | "pdf";

export interface Doc {
  id: string;
  s: Semestre;
  a: Annee;
  m: ModuleSlug;
  t: TypeDoc;
  titre: string;
  pages: number;
  ratio: number;
  ko: number;
}

export const DOCS = data as Doc[];
export const ANNEES: Annee[] = ["2026", "2025"];
export const TYPES: { id: TypeDoc; nom: string }[] = [
  { id: "cours", nom: "Cours" },
  { id: "td", nom: "TD" },
  { id: "tp", nom: "TP" },
  { id: "interro", nom: "Interros" },
  { id: "examen", nom: "Examens" },
  { id: "pdf", nom: "Version PDF" },
  { id: "autres", nom: "Autres" },
];

export type Module = (typeof MODULES)[number];
export type ModuleSlug = Module["slug"];

/** L'année voulue si la moitié des modules y ont des documents, sinon la plus récente dans ce cas. */
export const anneeDe = (s: Semestre, voulue: Annee = ANNEES[0]!) =>
  [voulue, ...ANNEES].find((a) => new Set(DOCS.filter((d) => d.s === s && d.a === a).map((d) => d.m)).size >= 3) ??
  voulue;

export const moduleDe = (slug: string) => MODULES.find((m) => m.slug === slug);
export const nomType = (t: TypeDoc) => TYPES.find((x) => x.id === t)!.nom;
export const urlDoc = (d: Doc) =>
  `/docs/${d.s}/${d.a}/${d.m}/${d.t}/${encodeURIComponent(d.titre)}.pdf?v=${d.id}`;
export const urlApercu = (d: Doc) => `/thumbs/${d.id}.webp`;
export const lienDoc = (d: Doc) => `/${d.s}/${d.a}/${d.m}#${d.id}`;
export const poids = (ko: number) =>
  ko < 1000 ? `${ko} Ko` : `${(ko / 1024).toFixed(1).replace(".", ",")} Mo`;

export const estCorrige = (d: Doc) => d.titre.includes("corrigé");
export const estFiche = (d: Doc) => d.t === "pdf" && d.titre.startsWith("Fiche");
/** « TD 4 - corrigé » et « TD 4 » ont la même base. */
const base = (d: Doc) => d.titre.replace(/ - corrigé.*/, "").toLowerCase();
/** Énoncé, corrigé et version PDF d'un même document. */
export const freres = (d: Doc) =>
  DOCS.filter((x) => x.s === d.s && x.a === d.a && x.m === d.m && base(x) === base(d));

const plat = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const index = DOCS.map((d) => {
  const m = moduleDe(d.m)!;
  return plat(`${m.nom} ${m.court} ${nomType(d.t)} ${d.t} ${d.titre} ${d.a} ${d.s}`);
});
export function chercher(q: string, max = 40) {
  const mots = plat(q).split(/\s+/).filter(Boolean);
  if (!mots.length) return [];
  const notes = index.map((s) => mots.filter((w) => s.includes(w)).length);
  // Sans document qui contient tous les mots, on montre les plus proches.
  const mieux = Math.max(...notes);
  return mieux ? DOCS.filter((_, i) => notes[i] === mieux).slice(0, max) : [];
}

/** Titre de l'onglet pour une adresse. */
export function titreDe(url: string) {
  const [chemin = "", id] = url.split("#");
  const [s = "", a, slug] = chemin.slice(1).split("/");
  const m = slug && moduleDe(slug);
  const d = id && DOCS.find((x) => x.id === id);
  if (d) return `${d.titre}, ${moduleDe(d.m)!.bref}`;
  if (m) return `${m.nom} ${a}`;
  return { "": "", labo: "Le labo", "mes-docs": "Mes docs" }[s] ?? `Semestre ${s[1]}, ${a}`;
}
