// components/labo.tsx
// Annonce du labo étudiant. Le dépôt de cours arrive plus tard.
// Linked files: components/pixel.tsx.

import { Icone, Sprite } from "./pixel";
import { classeBouton } from "./ui";

export function Labo() {
  return (
    <div className="grid min-h-[calc(100dvh-6rem)] place-items-center px-6 lg:min-h-dvh">
      <div className="grid justify-items-center gap-8 text-center">
        <div className="flex items-end gap-6">
          <Sprite nom="fiole" className="w-24 lg:w-40" />
          <Sprite nom="boite" className="w-28 lg:w-44" />
        </div>
        <h1 className="font-titre text-5xl leading-[0.9] lg:text-7xl">
          Le labo
          <br />
          des étudiants
        </h1>
        <button type="button" disabled className={`${classeBouton} text-2xl opacity-60`}>
          <Icone nom="envoyer" className="size-5" /> Déposer un cours, bientôt
        </button>
      </div>
    </div>
  );
}
