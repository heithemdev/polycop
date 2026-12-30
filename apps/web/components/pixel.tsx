// components/pixel.tsx
// Rendu du pixel art : sprites, icônes, dossiers et photocopieuse.
// Linked files: lib/sprites.ts, lib/icones.ts, lib/catalogue.ts.

import type { CSSProperties } from "react";
import type { Papier } from "@/lib/catalogue";
import { ICONES, type IconeName } from "@/lib/icones";
import { compile, SPRITES, type SpriteName } from "@/lib/sprites";

const ENCRE = "#1b1c22";
const COULEURS: Record<string, string> = {
  "#": ENCRE,
  o: "#fff",
  "+": "var(--p-fonce, #c9ccc4)",
  "~": "var(--p-clair, #fff)",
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
  ({ "--p": p.base, "--p-clair": p.clair, "--p-fonce": p.fonce }) as CSSProperties;

/** Rectangle à coins « mordus » d'un pixel, avec contour d'encre. */
const bloc = (x: number, y: number, w: number, h: number) =>
  `M${x + 1} ${y}h${w - 2}v1h1v${h - 2}h-1v1h${2 - w}v-1h-1v${2 - h}h1z`;

/** Un dossier. Ses feuilles sortent quand le parent `group` est survolé ou ciblé. */
export function Dossier({
  papier,
  embleme,
  plein = true,
  className,
}: {
  papier: Papier;
  embleme: SpriteName;
  plein?: boolean;
  className?: string;
}) {
  const e = compiles[embleme];
  return (
    <svg
      viewBox="0 -6 64 54"
      shapeRendering="crispEdges"
      aria-hidden
      style={teinte(papier)}
      className={className}
    >
      <path d={`${bloc(3, 4, 24, 12)}${bloc(3, 8, 58, 36)}`} fill={ENCRE} />
      <path d="M5 5h20v4h35v33H4V6h1z" fill="var(--p-fonce)" />
      {plein && (
        <>
          <g className="transition-transform duration-200 ease-[steps(4)] group-hover:-translate-y-[5px] group-focus-visible:-translate-y-[5px]">
            <path d={bloc(12, 6, 42, 26)} fill={ENCRE} />
            <path d="M13 7h40v24H13z" fill="#e3e5de" />
          </g>
          <g className="transition-transform delay-75 duration-200 ease-[steps(4)] group-hover:-translate-y-[3px] group-focus-visible:-translate-y-[3px]">
            <path d={bloc(9, 9, 42, 26)} fill={ENCRE} />
            <path d="M10 10h40v24H10z" fill="#fff" />
            <path d="M13 13h18v1H13zM13 16h30v1H13z" fill="#a9aca4" />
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

/** La photocopieuse de l'intro. `faisceau` et `feuille` sont animés par le parent. */
export function Photocopieuse({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 84" shapeRendering="crispEdges" aria-hidden className={className}>
      <path d={bloc(10, 10, 108, 11)} fill="#0b0b0e" />
      <path d="M11 11h106v9H11z" fill="#d5d7cf" />
      <path d="M11 11h106v2H11z" fill="#f2f3ee" />
      <path d="M52 8h24v2H52z" fill="#0b0b0e" />
      <path d="M12 21h104v3H12z" fill="#33353f" />
      <path className="intro-faisceau" d="M12 21h14v3H12z" fill="#fdfbd8" />
      <path d={bloc(6, 24, 116, 58)} fill="#0b0b0e" />
      <path d="M7 25h114v56H7z" fill="#c3c6bd" />
      <path d="M7 25h114v2H7z" fill="#eceee7" />
      <path d="M7 72h114v9H7z" fill="url(#trame)" />
      <path d="M84 30h30v14H84z" fill="#0b0b0e" />
      <path d="M86 32h15v10H86z" fill="#8ec9ec" />
      <path d="M88 34h8v1h-8zM88 37h11v1H88zM88 40h5v1h-5z" fill="#1b1c22" />
      <path d="M104 32h3v3h-3zM109 32h3v3h-3zM104 37h3v3h-3z" fill="#d5d7cf" />
      <path d="M109 37h3v3h-3z" fill="#5fbf7a" />
      <path d="M16 33h58v7H16z" fill="#0b0b0e" />
      <path d="M12 52h104v1H12zM12 66h104v1H12z" fill="#8d9088" />
      <path d="M56 57h16v3H56zM56 70h16v3H56z" fill="#0b0b0e" />
      <clipPath id="bac">
        <path d="M0 37h128v47H0z" />
      </clipPath>
      <g clipPath="url(#bac)">
        {["#f29fb4", "#8ec9ec", "#f6d44b", "#fff"].map((c, i) => (
          <g key={c} className="intro-feuille" style={{ animationDelay: `${1 + i * 0.11}s` }}>
            <path d={`M18 37h54v${22 - i * 3}H18z`} fill="#0b0b0e" />
            <path d={`M19 37h52v${21 - i * 3}H19z`} fill={c} />
          </g>
        ))}
      </g>
      <path d="M16 33h58v4H16z" fill="#0b0b0e" />
    </svg>
  );
}
