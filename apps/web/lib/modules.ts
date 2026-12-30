// lib/modules.ts
// Les douze modules et leur papier.
// Linked files: lib/catalogue.ts, packages/atelier/build.mjs.

export type Semestre = "s1" | "s2";

export interface Papier {
  base: string;
  clair: string;
  fonce: string;
  /** Fond des grandes surfaces la nuit : la même teinte, éteinte. */
  nuit: string;
}

const papier = (base: string, clair: string, fonce: string, nuit: string): Papier => ({ base, clair, fonce, nuit });
export const canari = papier("#f6d44b", "#fdeb9a", "#d3a91f", "#2e2a20");
export const azur = papier("#8ec9ec", "#c6e6f8", "#5a9cc6", "#1f2a33");
const rose = papier("#f29fb4", "#fbd0da", "#cf6d87", "#33282d");
const menthe = papier("#93d3a2", "#c8ecd0", "#5ea672", "#232e28");
const saumon = papier("#f5a67c", "#fbd3bd", "#cf7646", "#342b26");
const lilas = papier("#bdabe4", "#e0d7f5", "#8d78bf", "#2b2936");

export const MODULES = [
  { slug: "algo", s: "s1", nom: "Algorithmique et complexité", bref: "Algorithmique", court: "Algo", papier: canari },
  { slug: "bdd-admin", s: "s1", nom: "Bases de données", bref: "Bases de données", court: "BDD", papier: azur },
  { slug: "fia", s: "s1", nom: "Fondements de l'IA", bref: "Fondements de l'IA", court: "FIA", papier: lilas },
  { slug: "genie-logiciel", s: "s1", nom: "Génie logiciel", bref: "Génie logiciel", court: "GL", papier: rose },
  { slug: "systeme", s: "s1", nom: "Système d'exploitation", bref: "Système", court: "SE", papier: menthe },
  { slug: "optimisation", s: "s1", nom: "Techniques d'optimisation", bref: "Optimisation", court: "TO", papier: saumon },
  { slug: "analyse-numerique", s: "s2", nom: "Analyse numérique", bref: "Analyse numérique", court: "AN", papier: saumon },
  { slug: "bdd-optimisation", s: "s2", nom: "BDD, optimisation", bref: "BDD, optimisation", court: "BDD 2", papier: azur },
  { slug: "compilation", s: "s2", nom: "Compilation", bref: "Compilation", court: "Compil", papier: lilas },
  { slug: "conception", s: "s2", nom: "Conception de logiciels", bref: "Conception", court: "CL", papier: canari },
  { slug: "securite", s: "s2", nom: "Sécurité informatique", bref: "Sécurité", court: "Sécu", papier: rose },
  { slug: "web", s: "s2", nom: "Programmation web", bref: "Programmation web", court: "Web", papier: menthe },
] as const satisfies { slug: string; s: Semestre; nom: string; bref: string; court: string; papier: Papier }[];
