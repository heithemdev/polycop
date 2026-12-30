// app/not-found.tsx
// Adresse inconnue.
// Linked files: components/pixel.tsx, components/ui.tsx.

"use client";

import { Sprite, Trame } from "@/components/pixel";
import { classeBouton } from "@/components/ui";

export default function Introuvable() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-6 p-6 text-center">
      <Trame />
      <Sprite nom="boite" className="size-28" />
      <h1 className="font-titre text-4xl leading-none lg:text-5xl">Cette page n&apos;existe pas</h1>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- l'app relit l'adresse au chargement */}
      <a href="/" className={classeBouton}>
        Accueil
      </a>
    </main>
  );
}
