// components/intro.tsx
// L'intro : une photocopieuse copie le nom, puis sa feuille devient la page.
// Tout est en CSS, donc elle démarre avant le JavaScript.
// Linked files: app/globals.css (animations), app/layout.tsx (une fois par session).

"use client";

import { Photocopieuse } from "./pixel";

export function Intro() {
  return (
    <div
      className="intro fixed inset-0 z-100 grid place-items-center overflow-hidden bg-[#121317]"
      onClick={() => (document.documentElement.dataset.intro = "non")}
      aria-hidden
    >
      <div className="@container w-[min(88vw,560px)]">
        <div className="relative mx-auto w-[86%]">
          <p className="intro-revele text-center font-titre text-[27cqw] leading-[0.8] text-[#fdfbd8]">
            Polycop
          </p>
          <div className="intro-lueur absolute -inset-y-3 left-0 w-[12%] bg-[linear-gradient(to_top,#fdfbd8,transparent)] opacity-60" />
        </div>
        <Photocopieuse className="w-full" />
      </div>
      <div className="intro-papier absolute inset-0 origin-bottom bg-fond" />
    </div>
  );
}
