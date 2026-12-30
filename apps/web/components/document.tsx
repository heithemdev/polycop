// components/document.tsx
// Une feuille cliquable : ligne sur mobile, vignette sur bureau.
// Linked files: components/module-vue.tsx, components/mes-docs.tsx, components/viewer.tsx.

"use client";

import { type Doc, estCorrige, lienDoc, poids, urlApercu, urlDoc } from "@/lib/catalogue";
import { useListe } from "@/lib/etat";
import { Lien } from "./ui";

export const Tampon = ({ anime = false, vide = false }: { anime?: boolean; vide?: boolean }) => (
  <span
    className={`inline-block -rotate-12 border-2 px-1.5 font-titre text-xl leading-tight ${vide ? "border-dashed border-gris text-gris" : "border-[#b8261f] bg-[#f7f8fa] text-[#b8261f]"} ${anime ? "animate-tampon" : ""}`}
  >
    Vu
  </span>
);

// survoler une feuille la prépare, mais traverser la page avec la souris ne charge rien
let survol = 0;

export function Feuille({
  doc,
  compact,
  actif,
  legende,
  href = lienDoc(doc),
}: {
  doc: Doc;
  compact?: boolean;
  actif?: boolean;
  legende?: string;
  href?: string;
}) {
  const vu = useListe("vus").includes(doc.id);
  const grand = compact ? "" : "lg:flex-col lg:items-stretch lg:gap-2.5 lg:p-0 lg:hover:bg-transparent";
  return (
    <Lien
      href={href}
      aria-current={actif ? "true" : undefined}
      onPointerEnter={(e) => {
        clearTimeout(survol);
        if (e.pointerType === "mouse")
          survol = window.setTimeout(
            () => void import("@/lib/board").then((m) => m.ouvrir(urlDoc(doc))).catch(() => {}),
            120,
          );
      }}
      onPointerLeave={() => clearTimeout(survol)}
      className={`group flex scroll-my-24 items-center gap-3.5 p-1.5 transition-colors hover:bg-creux aria-[current]:bg-creux ${grand}`}
    >
      <span className={`flex aspect-[1/1.3] w-14 shrink-0 ${compact ? "items-center" : "items-center lg:w-full lg:items-end"}`}>
        <span
          data-vt={doc.id}
          className={`voile relative block max-h-full w-full overflow-clip bg-white shadow-[0_0_0_2px_var(--contour)] transition-transform duration-150 ease-[steps(3)] ${compact ? "" : "lg:group-hover:-translate-y-1.5"}`}
          style={{ aspectRatio: 1 / Math.min(doc.ratio, 1.3) }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- aperçus déjà en webp de 280 px */}
          <img
            src={urlApercu(doc)}
            alt=""
            loading="lazy"
            decoding="async"
            width={280}
            height={Math.round(280 * doc.ratio)}
            className="absolute inset-0 size-full object-cover object-top"
          />
          {vu && (
            <span className={`absolute right-1 bottom-1 origin-bottom-right scale-50 ${compact ? "" : "lg:scale-100"}`}>
              <Tampon />
            </span>
          )}
        </span>
      </span>
      <span className="min-w-0">
        <span className={`line-clamp-2 leading-snug ${compact ? "text-sm" : "text-[15px]"}`}>{doc.titre}</span>
        <span className="mt-0.5 block text-[13px] text-gris tabular-nums">
          {legende ?? `${doc.pages} p. · ${poids(doc.ko)}`}
          {estCorrige(doc) && <span className="text-rouge"> · corrigé</span>}
        </span>
      </span>
    </Lien>
  );
}
