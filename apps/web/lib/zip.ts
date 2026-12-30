// lib/zip.ts
// Fabrique un zip dans le navigateur, sans serveur.
// Linked files: components/zip-bouton.tsx, lib/catalogue.ts.

import { type Doc, moduleDe, nomType, urlDoc } from "./catalogue";

/** Télécharge les documents un par un dans un zip rangé par année, module et type. */
export async function telechargerZip(
  docs: Doc[],
  nom: string,
  avance: (part: number) => void,
  signal: AbortSignal,
) {
  const { downloadZip } = await import("client-zip");
  const total = docs.reduce((n, d) => n + d.ko, 0);
  async function* fichiers() {
    let fait = 0;
    for (const d of docs) {
      const r = await fetch(urlDoc(d), { signal });
      if (!r.ok) throw new Error(`${d.titre} : ${r.status}`);
      yield {
        name: `Semestre ${d.s[1]}/${d.a}/${moduleDe(d.m)!.nom}/${nomType(d.t)}/${d.titre}.pdf`,
        input: await r.arrayBuffer(),
        lastModified: new Date(2026, 0, 1),
      };
      fait += d.ko;
      avance(fait / total);
    }
  }
  // shortcut: le zip passe par la mémoire (~120 Mo pour un semestre), écrire sur disque si ça grossit
  const blob = await downloadZip(fichiers()).blob();
  signal.throwIfAborted();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${nom}.zip`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
}
