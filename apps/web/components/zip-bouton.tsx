// components/zip-bouton.tsx
// Télécharge un groupe de documents en zip, avec avancement et annulation.
// Linked files: lib/zip.ts.

"use client";

import { useEffect, useRef, useState } from "react";
import type { Doc } from "@/lib/catalogue";
import { telechargerZip } from "@/lib/zip";
import { Icone } from "./pixel";
import { classeBouton } from "./ui";

export function ZipBouton({ docs, nom }: { docs: Doc[]; nom: string }) {
  const [part, setPart] = useState<number | null>(null);
  const [bilan, setBilan] = useState<"fait" | "rate" | null>(null);
  const stop = useRef<AbortController>(null);
  useEffect(() => () => stop.current?.abort(), []);

  const mo = `${Math.max(1, Math.round(docs.reduce((n, d) => n + d.ko, 0) / 1024))} Mo`;
  if (!docs.length) return null;
  const clic = async () => {
    if (part !== null) return stop.current?.abort();
    const c = (stop.current = new AbortController());
    setBilan(null);
    setPart(0);
    try {
      await telechargerZip(docs, nom, setPart, c.signal);
      setBilan("fait");
    } catch {
      if (!c.signal.aborted) setBilan("rate");
    }
    setPart(null);
  };

  return (
    <button
      type="button"
      onClick={clic}
      title={part === null ? `Tout télécharger, ${docs.length} fichiers` : "Annuler"}
      className={`${classeBouton} relative overflow-clip`}
    >
      {part !== null && (
        <span
          className="absolute inset-x-0 bottom-0 h-1.5 origin-left bg-[#f6d44b] transition-transform duration-200 ease-[steps(4)]"
          style={{ transform: `scaleX(${part})` }}
        />
      )}
      <span className="flex items-center gap-2" aria-live="polite">
        <Icone
          key={bilan}
          nom={part !== null ? "fermer" : bilan === "fait" ? "coche" : "zip"}
          className={`size-5 ${bilan === "fait" ? "animate-saut" : ""}`}
        />
        <span className="tabular-nums">
          {part !== null ? (
            `${Math.round(part * 100)} %`
          ) : bilan === "rate" ? (
            "Réessayer"
          ) : (
            <>
              <span className="sr-only sm:not-sr-only">Zip </span>
              {mo}
            </>
          )}
        </span>
      </span>
    </button>
  );
}
