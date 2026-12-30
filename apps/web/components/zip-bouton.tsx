// components/zip-bouton.tsx
// Télécharge un groupe de documents en zip, avec avancement et annulation.
// Linked files: lib/zip.ts.

"use client";

import { useEffect, useRef, useState } from "react";
import { type Doc, poids } from "@/lib/catalogue";
import { telechargerZip } from "@/lib/zip";
import { Icone } from "./pixel";
import { classeBouton } from "./ui";

export function ZipBouton({ docs, nom, texte = "Zip" }: { docs: Doc[]; nom: string; texte?: string }) {
  const [part, setPart] = useState<number | null>(null);
  const [rate, setRate] = useState(false);
  const stop = useRef<AbortController>(null);
  useEffect(() => () => stop.current?.abort(), []);

  if (!docs.length) return null;
  const clic = async () => {
    if (part !== null) return stop.current?.abort();
    const c = (stop.current = new AbortController());
    setRate(false);
    setPart(0);
    try {
      await telechargerZip(docs, nom, setPart, c.signal);
    } catch {
      if (!c.signal.aborted) setRate(true);
    }
    setPart(null);
  };

  return (
    <button
      type="button"
      onClick={clic}
      title={part === null ? `${docs.length} fichiers, ${poids(docs.reduce((n, d) => n + d.ko, 0))}` : "Annuler"}
      className={`${classeBouton} relative overflow-clip`}
    >
      {part !== null && (
        <span
          className="absolute inset-0 origin-left bg-[#f6d44b] transition-transform duration-200 ease-[steps(4)]"
          style={{ transform: `scaleX(${part})` }}
        />
      )}
      <span className={`relative flex items-center gap-2 ${part !== null ? "text-gris mix-blend-normal" : ""}`} aria-live="polite">
        <Icone nom={part === null ? "zip" : "fermer"} className="size-5" />
        <span className="tabular-nums">
          {rate ? "Réessayer" : part === null ? texte : `${Math.round(part * 100)} %`}
        </span>
      </span>
    </button>
  );
}
