// Lit public/docs/<semestre>/<année>/<module>/<type>/<Titre>.pdf et produit :
//   - lib/catalogue.json  (l'index embarqué dans l'app)
//   - public/thumbs/<id>.webp  (aperçu de la première page)
//   - public/pdfjs/  (worker, polices et décodeurs de PDF.js)
// Ajouter un cours = déposer un PDF dans le bon dossier, puis relancer ce script.
import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docs = path.join(web, "public/docs");
const thumbs = path.join(web, "public/thumbs");
const index = path.join(web, "lib/catalogue.json");
const pdfjs = path.dirname(createRequire(import.meta.url).resolve("pdfjs-dist/package.json"));

const TYPES = ["cours", "td", "tp", "interro", "examen", "autres", "pdf"];
const dirs = async (p) =>
  (await readdir(p, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);

const previous = new Map(
  (await readFile(index, "utf8").then(JSON.parse, () => [])).map((d) => [d.id, d]),
);
const existing = new Set(await readdir(thumbs).catch(() => []));
await mkdir(thumbs, { recursive: true });
await mkdir(path.join(web, "public/pdfjs"), { recursive: true });
await cp(
  path.join(pdfjs, "legacy/build/pdf.worker.min.mjs"),
  path.join(web, "public/pdfjs/pdf.worker.min.mjs"),
);
for (const d of ["standard_fonts", "wasm", "cmaps"])
  await cp(path.join(pdfjs, d), path.join(web, "public/pdfjs", d), { recursive: true });

const files = [];
for (const s of await dirs(docs))
  for (const a of await dirs(path.join(docs, s)))
    for (const m of await dirs(path.join(docs, s, a)))
      for (const t of await dirs(path.join(docs, s, a, m))) {
        if (!TYPES.includes(t)) throw new Error(`Type inconnu : ${s}/${a}/${m}/${t}`);
        for (const f of await readdir(path.join(docs, s, a, m, t)))
          if (f.toLowerCase().endsWith(".pdf")) files.push({ s, a, m, t, titre: f.slice(0, -4) });
          else throw new Error(`Seuls les PDF sont acceptés : ${s}/${a}/${m}/${t}/${f}`);
      }

let engine;
async function preview(bytes, id) {
  engine ??= {
    lib: await import("pdfjs-dist/legacy/build/pdf.mjs"),
    canvas: createRequire(path.join(pdfjs, "package.json"))("@napi-rs/canvas"),
    sharp: createRequire(createRequire(import.meta.url).resolve("next"))("sharp"),
  };
  const { lib, canvas, sharp } = engine;
  const task = lib.getDocument({
    data: new Uint8Array(bytes),
    verbosity: 0,
    standardFontDataUrl: path.join(pdfjs, "standard_fonts").replaceAll("\\", "/") + "/",
    wasmUrl: path.join(pdfjs, "wasm").replaceAll("\\", "/") + "/",
    cMapUrl: path.join(pdfjs, "cmaps").replaceAll("\\", "/") + "/",
  });
  const doc = await task.promise;
  const page = await doc.getPage(1);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: 640 / base.width });
  const c = canvas.createCanvas(Math.round(viewport.width), Math.round(viewport.height));
  await page.render({ canvas: c, canvasContext: c.getContext("2d"), viewport }).promise;
  await sharp(c.toBuffer("image/png"))
    .resize({ width: 280 })
    .webp({ quality: 58, effort: 6 })
    .toFile(path.join(thumbs, `${id}.webp`));
  const out = { pages: doc.numPages, ratio: +(base.height / base.width).toFixed(3) };
  await task.destroy();
  return out;
}

const out = [];
for (const f of files) {
  const file = path.join(docs, f.s, f.a, f.m, f.t, `${f.titre}.pdf`);
  const bytes = await readFile(file);
  // le chemin entre dans l'identifiant : un même PDF peut servir deux années
  const id = createHash("md5").update(`${f.s}/${f.a}/${f.m}/${f.t}/${f.titre}`).update(bytes).digest("hex").slice(0, 8);
  const known = existing.has(`${id}.webp`) && previous.get(id);
  const meta = known
    ? { pages: known.pages, ratio: known.ratio }
    : await preview(bytes, id).catch((e) => {
        throw new Error(`PDF illisible : ${file}`, { cause: e });
      });
  out.push({ id, ...f, ...meta, ko: Math.round((await stat(file)).size / 1024) });
}

const order = new Intl.Collator("fr", { numeric: true });
out.sort(
  (x, y) =>
    order.compare(`${x.s}${x.a}${x.m}`, `${y.s}${y.a}${y.m}`) ||
    TYPES.indexOf(x.t) - TYPES.indexOf(y.t) ||
    order.compare(x.titre, y.titre),
);
const ids = new Set(out.map((d) => `${d.id}.webp`));
if (ids.size !== out.length) throw new Error("Deux documents partagent le même identifiant");
for (const t of existing) if (!ids.has(t)) await rm(path.join(thumbs, t));
await writeFile(index, `[\n${out.map((d) => JSON.stringify(d)).join(",\n")}\n]\n`);
console.log(`${out.length} documents, ${out.reduce((n, d) => n + d.pages, 0)} pages`);
