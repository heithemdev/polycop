// Transforme src/<semestre>/<année>/<module>/<Titre>.md en PDF dans apps/web/public/docs/.../pdf/.
// Les titres « Fiche ... » sortent en A5 (lisibles au téléphone), le reste en A4.
// Usage : pnpm pdf            tout ce qui a changé
//         pnpm pdf systeme    seulement les chemins qui contiennent « systeme »
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { instance } from "@viz-js/viz";
import hljs from "highlight.js";
import katex from "katex";
import MarkdownIt from "markdown-it";
import puppeteer from "puppeteer-core";
import { MODULES } from "../../apps/web/lib/modules.ts";
import { compile, SPRITES } from "../../apps/web/lib/sprites.ts";

const ici = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(ici, "src");
const docs = path.join(ici, "../../apps/web/public/docs");
const require = createRequire(import.meta.url);
const url = (p) => pathToFileURL(require.resolve(p)).href;
const viz = await instance();

const latex = (tex, displayMode) => katex.renderToString(tex, { displayMode, strict: "ignore" });
const md = new MarkdownIt({
  html: true,
  breaks: true,
  typographer: false,
  highlight(code, lang) {
    if (lang === "dot") {
      const { output: svg, errors } = viz.render(code, {
        format: "svg",
        graphAttributes: { bgcolor: "transparent", fontname: "Atkinson Hyperlegible Next Variable" },
        nodeAttributes: { fontname: "Atkinson Hyperlegible Next Variable", fontsize: 12, penwidth: 1.4 },
        edgeAttributes: { fontname: "Atkinson Hyperlegible Next Variable", fontsize: 11, arrowsize: 0.7, penwidth: 1.2 },
      });
      // Graphviz peut perdre une flèche avec un simple avertissement : on refuse le schéma.
      const grave = errors.find((e) => e.level === "error" || /lost .* edge/.test(e.message));
      if (!svg || grave) throw new Error(`Schéma refusé : ${grave?.message}\n${code}`);
      return `<pre class="fig">${svg.slice(svg.indexOf("<svg"))}</pre>`;
    }
    const html = lang && hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : md.utils.escapeHtml(code);
    return `<pre class="code"><code>${html}</code></pre>`;
  },
});
// $...$ et $$...$$
md.inline.ruler.before("escape", "latex", (st, silencieux) => {
  if (st.src[st.pos] !== "$") return false;
  const bloc = st.src[st.pos + 1] === "$";
  const marque = bloc ? "$$" : "$";
  const debut = st.pos + marque.length;
  const fin = st.src.indexOf(marque, debut);
  if (fin < 0) throw new Error(`Formule non fermée : ${st.src.slice(st.pos, st.pos + 60)}`);
  if (!silencieux) st.push("html_inline", "", 0).content = latex(st.src.slice(debut, fin), bloc);
  st.pos = fin + marque.length;
  return true;
});

// ::: exemple Titre ... :::
const blocs = (t) =>
  t
    .split(/^(```[\s\S]*?^```$)/m)
    .map((m, i) => (i % 2 ? m : m.replace(/(?<=\S) {3}(?=\S)/g, "&emsp;&emsp;"))) // trois espaces = un vrai écart
    .join("")
    .replace(/^::: *(\S+) *(.*)$/gm, (_, genre, titre) =>
      `<div class="bloc ${genre}">\n${titre ? `<p class="bt">${md.renderInline(titre)}</p>\n` : ""}`)
    .replace(/^:::$/gm, "\n</div>\n");

const style = `
* { box-sizing: border-box }
html { -webkit-print-color-adjust: exact }
body { margin: 0; color: #1b1c22; font: 400 var(--corps)/1.46 "Atkinson Hyperlegible Next Variable"; }
header { background: var(--p); border: 2.5px solid #1b1c22; display: flex; align-items: center; gap: 14px; padding: 12px 16px; margin-bottom: 18px }
header svg { width: 44px; flex: none }
header p { margin: 0; font-size: .92em }
h1, h2, h3, h4 { font-family: "Jersey 15"; font-weight: 400; line-height: 1; break-after: avoid }
h1 { font-size: 2.6em; margin: 0 }
h2 { font-size: 1.95em; margin: 1.05em 0 .45em; padding-bottom: 4px; border-bottom: 2.5px solid #1b1c22 }
h3 { font-size: 1.5em; margin: 1em 0 .35em }
h4 { font-size: 1.22em; margin: .9em 0 .3em }
p { margin: .5em 0; orphans: 2; widows: 2 } ul, ol { margin: .4em 0; padding-left: 1.5em } li { margin: .18em 0 }
strong { font-weight: 700 }
table { border-collapse: collapse; margin: .8em auto; font-size: .94em; break-inside: avoid }
th, td { border: 1.3px solid #1b1c22; padding: 3px 9px; text-align: center; vertical-align: middle }
th { background: var(--p-clair); font-weight: 700 }
table.g td, table.g th { text-align: left }
code { font: .9em Consolas, monospace; background: #eceee8; padding: 0 3px }
pre { margin: .7em 0; break-inside: avoid }
pre.code { background: #f3f4ef; border-left: 5px solid var(--p); padding: 8px 12px; white-space: pre-wrap; font: .86em/1.4 Consolas, monospace }
pre.code code { background: none; padding: 0; font: inherit }
pre.fig, .fig { text-align: center; white-space: normal; break-inside: avoid; margin: .8em 0 }
pre.fig svg { max-width: 100%; height: auto }
.cote { display: flex; gap: 14px; align-items: flex-start } .cote > * { flex: 1; min-width: 0 }
thead:not(:has(th:not(:empty))) { display: none }
.bloc { border: 2px solid #1b1c22; padding: 8px 12px; margin: .85em 0; break-inside: avoid }
.bloc.long { break-inside: auto }
.bloc > :first-child { margin-top: 0 } .bloc > :last-child { margin-bottom: 0 }
.bt { font: 400 1.3em/1 "Jersey 15"; margin: 0 0 .4em }
.exemple { background: var(--p-clair) }
.piege { border-color: #b8261f } .piege .bt { color: #b8261f }
.note { border: 0; border-left: 5px solid #b8261f; padding: 2px 12px }
.enonce { border: 0; border-left: 5px solid var(--p-fonce); padding: 2px 12px }
p:has(+ :is(pre, table, ul, ol, .fig, .cote, .katex-display)), p:has(+ p > .katex-display:only-child) { break-after: avoid }
p .katex-html > .base { padding-block: 1.5px }
.katex { font-size: 1.08em } .katex-display { margin: .6em 0 }
.hljs-keyword, .hljs-built_in, .hljs-type { color: #2b3fd0 } .hljs-comment { color: #6b6e75 } .hljs-string { color: #1f7a3d } .hljs-number { color: #a14a12 }
.saut { break-before: page }
`;

async function lister(d) {
  const out = [];
  for (const e of await readdir(d, { withFileTypes: true }))
    if (e.isDirectory()) out.push(...(await lister(path.join(d, e.name))));
    else if (e.name.endsWith(".md")) out.push(path.join(d, e.name));
  return out;
}

const filtre = process.argv[2] ?? "";
const outil = (await stat(fileURLToPath(import.meta.url))).mtimeMs;
const travaux = [];
for (const f of await lister(src)) {
  const [s, a, m, nom] = path.relative(src, f).split(path.sep);
  if (!f.replaceAll("\\", "/").includes(filtre)) continue;
  const sortie = path.join(docs, s, a, m, "pdf", nom.replace(/\.md$/, ".pdf"));
  const frais = existsSync(sortie) && (await stat(sortie)).mtimeMs > Math.max(outil, (await stat(f)).mtimeMs);
  if (!frais || filtre) travaux.push({ f, sortie, a, m, titre: nom.slice(0, -3) });
}

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome introuvable, renseigner CHROME_PATH");

const nav = await puppeteer.launch({ executablePath: chrome, args: ["--allow-file-access-from-files"] });
const soucis = [];
async function fabriquer({ f, sortie, a, m, titre }) {
  const mod = MODULES.find((x) => x.slug === m);
  if (!mod) throw new Error(`Module inconnu : ${m}`);
  const fiche = titre.startsWith("Fiche");
  const [, h1, reste] = (await readFile(f, "utf8")).replaceAll("\r\n", "\n").match(/^# (.+)\n([\s\S]*)$/) ?? [];
  if (!h1) throw new Error(`Le fichier doit commencer par « # Titre » : ${f}`);
  const corps = md.render(blocs(reste));
  const p = compile(SPRITES[m]);
  const teintes = { "#": "#1b1c22", o: "#fff", "+": "var(--p-fonce)", "~": "var(--p-clair)", y: "#f6d44b" };
  const html = `<!doctype html><html lang="fr"><meta charset="utf-8"><title>${titre}</title>
<link rel="stylesheet" href="${url("katex/dist/katex.min.css")}"><link rel="stylesheet" href="${url("@fontsource/jersey-15/index.css")}"><link rel="stylesheet" href="${url("@fontsource-variable/atkinson-hyperlegible-next/index.css")}">
<style>:root{--p:${mod.papier.base};--p-clair:${mod.papier.clair};--p-fonce:${mod.papier.fonce};--corps:${fiche ? "9.6pt" : "11.2pt"}}${style}</style>
<body><header><svg viewBox="0 0 ${p.w} ${p.h}" shape-rendering="crispEdges">${Object.entries(p.paths).map(([c, d]) => `<path d="${d}" fill="${teintes[c]}"/>`).join("")}</svg><div><h1>${md.renderInline(h1)}</h1><p>${mod.nom} · ${fiche ? "l'essentiel avant l'examen" : a}</p></div></header>${corps}</body></html>`;
  const tmp = path.join(ici, `.tmp-${Math.random().toString(36).slice(2)}.html`);
  await writeFile(tmp, html);
  const page = await nav.newPage();
  try {
    const cote = fiche ? 30 : 52;
    const largeur = fiche ? 559 : 794;
    await page.setViewport({ width: largeur - 2 * cote, height: 1000 });
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    // Espace insécable avant « : ; ? ! » », partout sauf dans le code et les formules.
    await page.evaluate(() => {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode())
        if (!w.currentNode.parentElement.closest("pre,code,.katex,svg,style"))
          w.currentNode.data = w.currentNode.data.replace(/ (?=[:;?!»])/g, "\u00a0").replace(/« /g, "«\u00a0");
      // Une ligne toute en gras est un titre : elle reste avec la suite.
      for (const p of document.querySelectorAll("p"))
        if (p.children.length && [...p.childNodes].every((n) => n.nodeName === "STRONG" || !n.textContent.trim())) p.style.breakAfter = "avoid";
    });
    const deborde = await page.evaluate(() => {
      const max = document.body.clientWidth + 1;
      return [...document.querySelectorAll("table,pre,.katex-display>.katex,.fig>svg,img")]
        .filter((e) => (e.querySelector?.(":scope > .katex-html") ?? e).getBoundingClientRect().right > max)
        .map((e) => e.textContent.trim().slice(0, 50));
    });
    if (deborde.length) soucis.push(`${titre} : déborde → ${deborde.join(" | ")}`);
    await mkdir(path.dirname(sortie), { recursive: true });
    const marge = fiche ? "30px" : "44px";
    await page.pdf({
      path: sortie,
      width: `${largeur}px`,
      height: fiche ? "794px" : "1123px",
      printBackground: true,
      margin: { top: marge, bottom: fiche ? "38px" : "50px", left: `${cote}px`, right: `${cote}px` },
      displayHeaderFooter: true,
      headerTemplate: "<i></i>",
      footerTemplate: `<div style="width:100%;padding:0 ${cote * 0.75}px;font:7px Arial;color:#565961;display:flex;justify-content:space-between"><span>Polycop${fiche ? "" : ", version PDF. En cas de doute, l'original fait foi."}</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
    });
  } finally {
    await page.close();
    await rm(tmp, { force: true });
  }
}
try {
  const file = [...travaux];
  await Promise.all(Array.from({ length: 5 }, async () => {
    for (let t; (t = file.shift()); ) await fabriquer(t).catch((e) => { throw new Error(`${t.f}\n${e.message}`); });
  }));
} finally {
  await nav.close();
}
console.log(`${travaux.length} PDF fabriqués`);
if (soucis.length) {
  console.error(soucis.join("\n"));
  process.exitCode = 1;
}
