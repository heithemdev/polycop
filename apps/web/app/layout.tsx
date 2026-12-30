// app/layout.tsx
// Root app layout.
// Linked files: app/globals.css and all routes under app/*.
// This file must import globals.css once so Tailwind utilities exist across the app.

import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Jersey_15 } from "next/font/google";
import type { ReactNode } from "react";

const titre = Jersey_15({ weight: "400", subsets: ["latin"], variable: "--f-titre" });
const texte = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--f-texte" });

export const metadata: Metadata = {
  title: { default: "Polycop", template: "%s · Polycop" },
  description: "Cours, TD, TP, interros et examens corrigés de 3e année ingénieur informatique.",
  applicationName: "Polycop",
  appleWebApp: { capable: true, title: "Polycop", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Avant le premier affichage : thème choisi, couleur de la barre du navigateur, intro une seule fois
// par session, et animations allégées sur un téléphone modeste ou en économie de données.
const AVANT = `(()=>{const r=document.documentElement,n=navigator,g=n.deviceMemory;if(g<=2||g&&n.hardwareConcurrency<=4&&matchMedia("(pointer: coarse)").matches||n.connection?.saveData)r.dataset.leger="";try{const t=localStorage.getItem("polycop:theme");r.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"nuit":"jour");if(sessionStorage.getItem("polycop:intro")||location.pathname!=="/")r.dataset.intro="non";sessionStorage.setItem("polycop:intro","1")}catch{r.dataset.theme="jour"}const m=document.createElement("meta");m.name="theme-color";m.content=getComputedStyle(document.body).backgroundColor;document.head.append(m)})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: AVANT }} />
        {children}
      </body>
    </html>
  );
}
