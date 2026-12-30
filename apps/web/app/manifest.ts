// app/manifest.ts
// Permet d'installer Polycop comme une app.
// Linked files: public/icone-192.png, public/icone-512.png.

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Polycop",
    short_name: "Polycop",
    description: "Cours, TD, TP et examens de 3e année ingénieur informatique.",
    lang: "fr",
    start_url: "/",
    display: "standalone",
    background_color: "#dfe2dc",
    theme_color: "#dfe2dc",
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
