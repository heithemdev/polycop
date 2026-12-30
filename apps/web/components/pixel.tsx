// components/pixel.tsx
// Rendu du pixel art : sprites, icônes et dossiers.
// Linked files: lib/sprites.ts, lib/icones.ts, lib/catalogue.ts.

import type { CSSProperties } from "react";
import type { Papier } from "@/lib/catalogue";
import { ICONES, type IconeName } from "@/lib/icones";
import { compile, SPRITES, type SpriteName } from "@/lib/sprites";

const ENCRE = "var(--contour)";
const COULEURS: Record<string, string> = {
  "#": ENCRE,
  o: "#f7f8fa",
  "+": "var(--p-fonce, #c3c7ce)",
  "~": "var(--p-clair, #fdeb9a)",
  y: "#f6d44b",
  b: "#8ec9ec",
  r: "#f29fb4",
};

const compiles = Object.fromEntries(
  Object.entries(SPRITES).map(([k, v]) => [k, compile(v)]),
) as Record<SpriteName, ReturnType<typeof compile>>;

const Traces = ({ nom }: { nom: SpriteName }) =>
  Object.entries(compiles[nom].paths).map(([c, d]) => <path key={c} d={d} fill={COULEURS[c]} />);

export function Sprite({ nom, className }: { nom: SpriteName; className?: string }) {
  const { w, h } = compiles[nom];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" aria-hidden className={className}>
      <Traces nom={nom} />
    </svg>
  );
}

export function Icone({ nom, className = "size-6" }: { nom: IconeName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={`shrink-0 ${className}`}>
      <path d={ICONES[nom]} />
    </svg>
  );
}

export const teinte = (p: Papier) =>
  ({ "--p": p.base, "--p-clair": p.clair, "--p-fonce": p.fonce, "--p-nuit": p.nuit }) as CSSProperties;

/** Grande surface teintée : papier plein le jour, même teinte éteinte la nuit. */
export const bande = "bg-(--p) text-toner nuit:bg-(--p-nuit) nuit:text-(--p-clair)";

/** Rectangle à coins « mordus » d'un pixel, avec contour d'encre. */
const bloc = (x: number, y: number, w: number, h: number) =>
  `M${x + 1} ${y}h${w - 2}v1h1v${h - 2}h-1v1h${2 - w}v-1h-1v${2 - h}h1z`;

/** Un dossier. Ses feuilles sortent quand le parent `group` est survolé ou ciblé. */
export function Dossier({
  papier,
  embleme,
  plein = true,
  className,
  style,
}: {
  papier: Papier;
  embleme: SpriteName;
  plein?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const e = compiles[embleme];
  return (
    <svg
      viewBox="0 -6 64 54"
      shapeRendering="crispEdges"
      aria-hidden
      data-vt={embleme}
      style={{ ...teinte(papier), ...style }}
      className={className}
    >
      <path d={`${bloc(3, 4, 24, 12)}${bloc(3, 8, 58, 36)}`} fill={ENCRE} />
      <path d="M5 5h20v4h35v33H4V6h1z" fill="var(--p-fonce)" />
      {plein && (
        <>
          <g className="transition-transform duration-200 ease-[steps(4)] group-hover:-translate-y-[5px] group-focus-visible:-translate-y-[5px] group-active:-translate-y-[5px]">
            <path d={bloc(12, 6, 42, 26)} fill={ENCRE} />
            <path d="M13 7h40v24H13z" fill="#dfe3e8" />
          </g>
          <g className="transition-transform delay-75 duration-200 ease-[steps(4)] group-hover:-translate-y-[3px] group-focus-visible:-translate-y-[3px] group-active:-translate-y-[3px]">
            <path d={bloc(9, 9, 42, 26)} fill={ENCRE} />
            <path d="M10 10h40v24H10z" fill="#f7f8fa" />
            <path d="M13 13h18v1H13zM13 16h30v1H13z" fill="#a5aab3" />
          </g>
        </>
      )}
      <path d={bloc(1, 18, 62, 29)} fill={ENCRE} />
      <path d="M2 19h60v27H2z" fill="var(--p)" />
      <path d="M2 19h60v1H2zM2 20h1v25H2z" fill="var(--p-clair)" />
      <path d="M2 40h60v6H2z" fill="url(#trame)" />
      <path d="M2 44h60v2H2z" fill="var(--p-fonce)" />
      <g transform={`translate(${32 - Math.round(e.w / 2)} ${24 + Math.round((16 - e.h) / 2)})`}>
        <Traces nom={embleme} />
      </g>
    </svg>
  );
}

/** Trame de photocopie, à placer une seule fois dans la page. */
export const Trame = () => (
  <svg width="0" height="0" className="absolute" aria-hidden>
    <pattern id="trame" width="2" height="2" patternUnits="userSpaceOnUse">
      <path d="M0 0h1v1H0zM1 1h1v1H1z" fill={ENCRE} fillOpacity=".16" />
    </pattern>
  </svg>
);
