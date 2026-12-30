// components/intro.tsx
// L'intro : les douze dossiers tournent autour du nom, les deux semestres claquent dessus,
// puis les dossiers tombent à leur place. La fin de l'intro est l'accueil lui-même.
// Tout est en CSS, donc elle démarre avant le JavaScript. Un clic la passe.
// Linked files: app/globals.css (animations), components/accueil.tsx (classes arr-*), app/layout.tsx (une fois par session).

"use client";

import { type CSSProperties, useEffect } from "react";
import { MODULES } from "@/lib/catalogue";
import { Dossier } from "./pixel";

const finir = () => (document.documentElement.dataset.intro = "non");
const rang = (i: number) => ({ "--i": i }) as CSSProperties;

export function Intro() {
  // sans cela elle rejouerait à chaque retour à l'accueil
  useEffect(() => void setTimeout(finir, 3200), []);
  return (
    <div className="intro" aria-hidden>
      <div className="intro-nuit fixed inset-0 -z-10 bg-[#1a1c22]" />
      <div className="intro-scene fixed inset-0 z-100 overflow-clip" onClick={finir}>
        <div className="intro-3d absolute inset-0">
          <p className="intro-nom absolute inset-0 flex items-center justify-center font-titre leading-none text-[#fdfbd8]">
            {[..."Polycop"].map((l, i) => (
              <span key={i} className="intro-lettre" style={rang(i)}>
                {l}
              </span>
            ))}
          </p>
          <div className="intro-plongee intro-3d absolute top-1/2 left-1/2">
            <div className="intro-ronde intro-3d">
              {MODULES.map((m, i) => (
                <div key={m.slug} className="intro-place intro-3d absolute" style={rang(i)}>
                  <div className="intro-face intro-3d">
                    <Dossier papier={m.papier} embleme={m.slug} className="intro-dossier" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
