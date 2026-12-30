// app/[[...vue]]/page.tsx
// Une seule page pour toute l'app : chaque adresse est prégénérée, puis la navigation est locale.
// Linked files: components/app.tsx, lib/catalogue.ts.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { App } from "@/components/app";
import { ANNEES, MODULES, moduleDe } from "@/lib/catalogue";

type Props = { params: Promise<{ vue?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { vue: [] },
    { vue: ["labo"] },
    { vue: ["mes-docs"] },
    ...["s1", "s2"].flatMap((s) => ANNEES.map((a) => ({ vue: [s, a] }))),
    ...MODULES.flatMap((m) => ANNEES.map((a) => ({ vue: [m.s, a, m.slug] }))),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { vue = [] } = await params;
  if (vue[0] === "labo") return { title: "Le labo" };
  if (vue[0] === "mes-docs") return { title: "Mes docs" };
  const m = vue[2] && moduleDe(vue[2]);
  if (m) return { title: `${m.nom} ${vue[1]}` };
  return vue[0] ? { title: `Semestre ${vue[0][1]}, ${vue[1]}` } : {};
}

export default async function Page({ params }: Props) {
  const { vue = [] } = await params;
  if (vue[2] && moduleDe(vue[2])?.s !== vue[0]) notFound();
  return <App initial={`/${vue.join("/")}`} />;
}
