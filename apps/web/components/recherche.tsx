// components/recherche.tsx
// Recherche instantanée dans tout le catalogue (Ctrl K, ou barre du bas).
// Linked files: lib/catalogue.ts.

"use client";

import { useEffect, useRef, useState } from "react";
import { chercher, type Doc, DOCS, lienDoc, moduleDe, nomType } from "@/lib/catalogue";
import { aller, useListe } from "@/lib/etat";
import { Icone, Sprite, teinte } from "./pixel";
import { BoutonIcone } from "./ui";

export function Recherche({ fermer }: { fermer: () => void }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const boite = useRef<HTMLDialogElement>(null);
  const liste = useRef<HTMLUListElement>(null);
  const recents = useListe("recents");
  // tant que rien n'est tapé, les derniers documents ouverts
  const trouves = q.trim()
    ? chercher(q)
    : recents.map((id) => DOCS.find((d) => d.id === id)).filter((d): d is Doc => !!d);

  useEffect(() => boite.current?.showModal(), []);
  useEffect(() => {
    liste.current?.children[i]?.scrollIntoView({ block: "nearest" });
  }, [i]);

  const ouvrir = (n: number) => {
    const d = trouves[n];
    if (!d) return;
    fermer();
    aller(lienDoc(d));
  };

  return (
    <dialog
      ref={boite}
      onClose={fermer}
      onClick={(e) => e.target === e.currentTarget && fermer()}
      aria-label="Chercher"
      className="m-0 h-dvh max-h-none w-full max-w-none animate-monter bg-papier text-encre backdrop:animate-fondu backdrop:bg-toner/60 lg:bord lg:mx-auto lg:mt-[12vh] lg:h-fit lg:w-[600px]"
    >
      <div className="flex h-full flex-col lg:max-h-[64vh]">
        <div className="flex h-16 shrink-0 items-center gap-3 border-b-2 border-trait pr-2 pl-4">
          <Icone nom="chercher" />
          <input
            autoFocus
            type="search"
            value={q}
            placeholder="td 3 système"
            aria-label="Chercher un document"
            onChange={(e) => {
              setQ(e.target.value);
              setI(0);
            }}
            onKeyDown={(e) => {
              const pas = { ArrowDown: 1, ArrowUp: -1 }[e.key];
              if (pas) {
                e.preventDefault();
                setI((n) => Math.max(0, Math.min(trouves.length - 1, n + pas)));
              } else if (e.key === "Enter") ouvrir(i);
            }}
            className="h-full min-w-0 flex-1 bg-transparent font-titre text-2xl outline-none placeholder:text-gris [&::-webkit-search-cancel-button]:hidden"
          />
          <BoutonIcone icone="fermer" nom="Fermer" onClick={fermer} />
        </div>
        {q.trim() && !trouves.length && <p className="p-6 text-gris">Aucun document</p>}
        <ul ref={liste} className="overflow-y-auto overscroll-contain">
          {trouves.map((d, n) => {
            const m = moduleDe(d.m)!;
            return (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => ouvrir(n)}
                  onPointerMove={() => setI(n)}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left ${n === i ? "bg-creux" : ""}`}
                >
                  <span style={teinte(m.papier)} className="grid size-9 shrink-0 place-items-center bg-(--p)">
                    <Sprite nom={m.slug} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate">{d.titre}</span>
                    <span className="block text-[13px] text-gris">
                      {m.court} · {nomType(d.t)} · {d.a}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
}
