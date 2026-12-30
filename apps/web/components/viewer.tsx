// components/viewer.tsx
// Lecteur : table lumineuse, énoncé et corrigé côte à côte, tampon, téléchargement.
// Linked files: lib/board.ts, components/document.tsx.

"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { type Doc, estCorrige, freres, moduleDe, poids, urlApercu, urlDoc } from "@/lib/catalogue";
import { Board, type Etat } from "@/lib/board";
import { aller, basculer, noterRecent, useListe } from "@/lib/etat";
import { Tampon } from "./document";
import { Icone } from "./pixel";
import { BoutonIcone, classeBouton } from "./ui";

const etiquette = (d: Doc) =>
  d.t === "pdf" ? (estCorrige(d) ? "Corrigé PDF" : "Version PDF") : estCorrige(d) ? "Corrigé" : "Original";

function Table({ doc, focus, transition }: { doc: Doc; focus: boolean; transition?: boolean }) {
  const hote = useRef<HTMLDivElement>(null);
  const board = useRef<Board>(null);
  const [etat, setEtat] = useState<Etat>();
  const [sombre, setSombre] = useState(false);
  const [copie, setCopie] = useState<boolean | null>(null);
  const [essai, setEssai] = useState(0);

  useLayoutEffect(() => {
    const b = new Board(
      hote.current!,
      { url: urlDoc(doc), pages: doc.pages, ratio: doc.ratio, apercu: urlApercu(doc) },
      setEtat,
    );
    board.current = b;
    return () => b.detruire();
  }, [doc, essai]);

  useEffect(() => {
    if (!focus) return;
    const f = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.("input,dialog,button,a") && e.key === " ") return;
      if (document.querySelector("dialog[open]")) return;
      board.current?.touchePressee(e);
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, [focus]);

  const b = () => board.current!;
  return (
    <div className="relative min-h-0 min-w-0 flex-1">
      <div
        ref={hote}
        role="document"
        aria-label={doc.titre}
        style={transition ? { viewTransitionName: `d-${doc.id}`, viewTransitionClass: "vignette" } : undefined}
        className={`absolute inset-0 cursor-grab touch-none overflow-clip select-none data-tenu:cursor-grabbing ${sombre ? "[&_.feuille]:bg-black [&_.feuille]:invert [&_.feuille]:hue-rotate-180" : ""}`}
      />
      {etat && !etat.erreur && <Lampe hote={hote} etat={etat} />}
      {etat?.erreur && (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 bg-fond/90">
          <p className="font-titre text-3xl">Bourrage papier</p>
          <button type="button" className={classeBouton} onClick={() => (setEtat(undefined), setEssai((n) => n + 1))}>
            Réessayer
          </button>
        </div>
      )}
      <div className="bord absolute bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 items-center bg-papier [--bord:var(--encre)]">
        <span className="hidden sm:contents">
          <BoutonIcone icone="moins" nom="Dézoomer" onClick={() => b().glisserZoom(1 / 1.4)} />
          <button
            type="button"
            onClick={() => b().cadrer()}
            title="Ajuster à l'écran"
            className="h-11 w-14 text-center text-sm tabular-nums hover:bg-creux lg:h-9"
          >
            {Math.round((etat?.zoom ?? 1) * 100)} %
          </button>
          <BoutonIcone icone="plus" nom="Zoomer" onClick={() => b().glisserZoom(1.4)} />
        </span>
        <span className="min-w-16 px-3 text-center text-sm whitespace-nowrap tabular-nums">
          {etat?.page ?? 1} / {doc.pages}
        </span>
        {doc.pages > 1 && (
          <BoutonIcone
            icone={etat?.planche ? "colonne" : "planche"}
            nom={etat?.planche ? "Page par page" : "Toutes les pages"}
            onClick={() => b().basculerPlanche()}
          />
        )}
        <BoutonIcone icone="lune" nom="Papier sombre" actif={sombre} onClick={() => setSombre((v) => !v)} />
        <BoutonIcone
          icone={copie ? "coche" : copie === false ? "fermer" : "copier"}
          nom="Copier le texte de la page"
          onClick={async () => {
            setCopie(await b().copierTexte().catch(() => false));
            setTimeout(() => setCopie(null), 1200);
          }}
        />
      </div>
    </div>
  );
}

/** Le trait de lumière du copieur, tant que la page regardée n'est pas nette. */
function Lampe({ hote, etat }: { hote: React.RefObject<HTMLDivElement | null>; etat: Etat }) {
  const [attend, setAttend] = useState(true);
  useEffect(() => {
    const regarder = () =>
      setAttend(!hote.current?.querySelectorAll(".feuille")[etat.page - 1]?.hasAttribute("data-prete"));
    regarder();
    const o = new MutationObserver(regarder);
    if (hote.current) o.observe(hote.current, { subtree: true, attributeFilter: ["data-prete"] });
    return () => o.disconnect();
  }, [hote, etat.page]);
  if (!attend) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-clip" role="status" aria-label="Chargement">
      <div className="h-[10%] animate-scan border-b-4 border-[#fdfbd8] bg-[linear-gradient(to_top,rgb(253_251_216/0.75),transparent)]" />
    </div>
  );
}

export function Viewer({ doc, fermer }: { doc: Doc; fermer: () => void }) {
  const [cote, setCote] = useState<Doc | null>(null);
  const [frais, setFrais] = useState(false);
  const vu = useListe("vus").includes(doc.id);
  const epingle = useListe("epingles").includes(doc.id);
  const liens = freres(doc);

  useEffect(() => noterRecent(doc.id), [doc.id]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) fermer();
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, [fermer]);

  return (
    <section className="fixed inset-0 z-40 flex min-h-0 flex-col bg-fond lg:static lg:border-l-2 lg:border-toner nuit:lg:border-black">
      <header className="flex h-14 shrink-0 items-center gap-1 border-b-2 border-toner bg-papier px-1.5 pt-[env(safe-area-inset-top)] nuit:border-black">
        <BoutonIcone icone="gauche" nom="Fermer" onClick={fermer} />
        <h2 className="min-w-0 truncate pr-2 leading-tight">
          <span className="block truncate font-titre text-2xl leading-none lg:text-[26px]">{doc.titre}</span>
          <span className="block truncate text-xs text-gris lg:hidden">{moduleDe(doc.m)!.nom}</span>
        </h2>
        <div className="ml-auto flex items-center">
          <BoutonIcone
            icone="epingle"
            nom="Épingler"
            actif={epingle}
            onClick={() => basculer("epingles", doc.id)}
          />
          <button
            type="button"
            aria-pressed={vu}
            aria-label="Tamponner comme vu"
            title="Tamponner comme vu"
            onClick={() => (setFrais(!vu), basculer("vus", doc.id))}
            className="grid h-11 w-14 place-items-center hover:bg-creux lg:h-9"
          >
            {vu ? <Tampon anime={frais} /> : <Icone nom="coche" className="size-6 lg:size-5" />}
          </button>
          <a
            href={urlDoc(doc)}
            download={`${doc.titre}.pdf`}
            aria-label="Télécharger"
            title={`Télécharger, ${poids(doc.ko)}`}
            className="grid size-11 place-items-center hover:bg-creux lg:size-9"
          >
            <Icone nom="telecharger" className="size-6 lg:size-5" />
          </a>
        </div>
      </header>
      {liens.length > 1 && (
        <div className="sans-barre flex h-11 shrink-0 items-center gap-1 overflow-x-auto border-b-2 border-trait bg-papier px-2" role="group" aria-label="Versions">
          {liens.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={d.id === doc.id}
              onClick={() => aller(`${location.pathname}#${d.id}`, { remplacer: true })}
              className="h-8 shrink-0 px-3 font-titre text-xl leading-none whitespace-nowrap text-gris hover:text-encre aria-pressed:bg-encre aria-pressed:text-papier"
            >
              {etiquette(d)}
            </button>
          ))}
          <span className="ml-auto hidden xl:flex">
            {liens
              .filter((d) => d.id !== doc.id)
              .map((d) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={cote?.id === d.id}
                  onClick={() => setCote(cote?.id === d.id ? null : d)}
                  className="flex h-8 items-center gap-2 px-3 font-titre text-xl leading-none whitespace-nowrap hover:bg-creux aria-pressed:bg-[#f6d44b] aria-pressed:text-toner"
                >
                  <Icone nom="comparer" className="size-5" /> {etiquette(d)} à côté
                </button>
              ))}
          </span>
        </div>
      )}
      <div className="flex min-h-0 flex-1">
        <Table doc={doc} focus transition />
        {cote && (
          <div className="hidden min-w-0 flex-1 border-l-2 border-toner xl:flex">
            <Table key={cote.id} doc={cote} focus={false} />
          </div>
        )}
      </div>
    </section>
  );
}
