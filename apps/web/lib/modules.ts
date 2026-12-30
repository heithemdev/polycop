// lib/modules.ts
// Les douze modules et leur papier.
// Linked files: lib/catalogue.ts, packages/atelier/build.mjs.

export type Semestre = "s1" | "s2";

export interface Papier {
  base: string;
  clair: string;
  fonce: string;
}

const papier = (base: string, clair: string, fonce: string): Papier => ({ base, clair, fonce });
const canari = papier("#f6d44b", "#fdeb9a", "#d3a91f");
const azur = papier("#8ec9ec", "#c6e6f8", "#5a9cc6");
const rose = papier("#f29fb4", "#fbd0da", "#cf6d87");
const menthe = papier("#93d3a2", "#c8ecd0", "#5ea672");
const saumon = papier("#f5a67c", "#fbd3bd", "#cf7646");
const lilas = papier("#bdabe4", "#e0d7f5", "#8d78bf");

export const MODULES = [
  { slug: "algo", s: "s1", nom: "Algorithmique et complexité", court: "Algo", papier: canari },
  { slug: "bdd-admin", s: "s1", nom: "Bases de données", court: "BDD", papier: azur },
  { slug: "fia", s: "s1", nom: "Fondements de l'IA", court: "FIA", papier: lilas },
  { slug: "genie-logiciel", s: "s1", nom: "Génie logiciel", court: "GL", papier: rose },
  { slug: "systeme", s: "s1", nom: "Système d'exploitation", court: "SE", papier: menthe },
  { slug: "optimisation", s: "s1", nom: "Techniques d'optimisation", court: "TO", papier: saumon },
  { slug: "analyse-numerique", s: "s2", nom: "Analyse numérique", court: "AN", papier: saumon },
  { slug: "bdd-optimisation", s: "s2", nom: "BDD, optimisation", court: "BDD 2", papier: azur },
  { slug: "compilation", s: "s2", nom: "Compilation", court: "Compil", papier: lilas },
  { slug: "conception", s: "s2", nom: "Conception de logiciels", court: "CL", papier: canari },
  { slug: "securite", s: "s2", nom: "Sécurité informatique", court: "Sécu", papier: rose },
  { slug: "web", s: "s2", nom: "Programmation web", court: "Web", papier: menthe },
] as const satisfies { slug: string; s: Semestre; nom: string; court: string; papier: Papier }[];
