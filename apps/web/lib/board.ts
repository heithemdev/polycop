// lib/board.ts
// Table lumineuse : affiche un PDF sur un plan qu'on déplace et zoome librement.
// Seules les pages visibles sont dessinées ; un calque « détail » suit la zone regardée,
// donc la mémoire reste bornée même à 800 %.
// Linked files: components/viewer.tsx, public/pdfjs (worker).

import type { PDFDocumentLoadingTask, PDFPageProxy, RenderTask } from "pdfjs-dist";

const LARGEUR = 800;
const BASE_MAX = 1400;
const ZOOM_MAX = 8;

type Pdfjs = typeof import("pdfjs-dist");
let pdfjs: Promise<Pdfjs> | undefined;

/** Charge PDF.js une seule fois. Appelé au repos pour que le premier document s'ouvre vite. */
export const chargerMoteur = () =>
  (pdfjs ??= (import("pdfjs-dist/legacy/build/pdf.mjs") as Promise<Pdfjs>).then((lib) => {
    lib.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
    return lib;
  }).catch((e) => {
    pdfjs = undefined;
    throw e;
  }));

const ouverts = new Map<string, Promise<PDFDocumentLoadingTask>>();
const utilises = new Map<string, number>();

/** Ouvre (ou reprend) un document. Garde les trois derniers en mémoire. */
export function ouvrir(url: string) {
  let t = ouverts.get(url);
  if (t) ouverts.delete(url);
  else {
    t = chargerMoteur().then((lib) =>
      lib.getDocument({
        url,
        disableAutoFetch: true,
        rangeChunkSize: 262144,
        cMapUrl: "/pdfjs/cmaps/",
        standardFontDataUrl: "/pdfjs/standard_fonts/",
        wasmUrl: "/pdfjs/wasm/",
        verbosity: 0,
      }),
    );
    t.then((x) => x.promise).catch(() => ouverts.delete(url));
  }
  ouverts.set(url, t);
  for (const [cle, vieux] of ouverts) {
    if (ouverts.size <= 3) break;
    if (cle === url || utilises.get(cle)) continue;
    ouverts.delete(cle);
    void vieux.then((x) => x.destroy()).catch(() => {});
  }
  return t;
}

interface Page {
  el: HTMLElement;
  base?: HTMLCanvasElement;
  detail?: HTMLCanvasElement;
  net: number; // largeur en pixels du calque de base
  zone: string; // zone et zoom du calque détail
  w: number;
  h: number;
  x: number;
  y: number;
  proxy?: Promise<PDFPageProxy>;
}

export interface Etat {
  page: number;
  pages: number;
  zoom: number;
  planche: boolean;
  erreur: boolean;
}

export class Board {
  private monde = document.createElement("div");
  private pages: Page[] = [];
  private x = 0;
  private y = 0;
  private z = 1;
  private zFit = 1;
  private W = LARGEUR;
  private H = 1;
  private planche = false;
  private vw = 0;
  private vh = 0;
  private raf = 0;
  private anim = 0;
  private repos = 0;
  private taches = new Map<Page, RenderTask>();
  private taille = LARGEUR / 595;
  private mort = false;
  private erreur = false;
  private touche = false;
  private stop = new AbortController();
  private ro: ResizeObserver;
  private dpr = Math.min(window.devicePixelRatio || 1, 3);

  constructor(
    private hote: HTMLElement,
    private doc: { url: string; pages: number; ratio: number; apercu: string },
    private surEtat: (e: Etat) => void,
  ) {
    this.monde.className = "absolute left-0 top-0 origin-top-left will-change-transform";
    hote.append(this.monde);
    for (let i = 0; i < doc.pages; i++) this.creerPage(i);
    this.vw = hote.clientWidth;
    this.vh = hote.clientHeight;
    this.ranger();
    this.cadrer();
    this.ecouter();
    this.ro = new ResizeObserver(() => this.redimensionner());
    this.ro.observe(hote);
    utilises.set(doc.url, (utilises.get(doc.url) ?? 0) + 1);
    void this.charger();
  }

  detruire() {
    this.mort = true;
    this.stop.abort();
    this.ro.disconnect();
    cancelAnimationFrame(this.raf);
    cancelAnimationFrame(this.anim);
    clearTimeout(this.repos);
    for (const t of this.taches.values()) t.cancel();
    for (const p of this.pages) this.vider(p);
    this.monde.remove();
    utilises.set(this.doc.url, (utilises.get(this.doc.url) ?? 1) - 1);
  }

  private creerPage(i: number) {
    const el = document.createElement("div");
    el.className = "feuille absolute bg-white";
    if (i === 0) {
      // l'aperçu grossi en gros pixels, le temps que la vraie page arrive
      el.style.background = `#fff url("${this.doc.apercu}") center / 100% 100%`;
      el.style.imageRendering = "pixelated";
    }
    this.monde.append(el);
    this.pages.push({ el, net: 0, zone: "", w: LARGEUR, h: LARGEUR * this.doc.ratio, x: 0, y: 0 });
  }

  private async charger() {
    try {
      const pdf = await (await ouvrir(this.doc.url)).promise;
      if (this.mort) return;
      const p1 = await pdf.getPage(1);
      if (this.mort) return;
      this.taille = LARGEUR / p1.getViewport({ scale: 1 }).width;
      this.pret = (i) => pdf.getPage(i + 1);
      this.dessiner();
    } catch {
      if (this.mort) return;
      this.erreur = true;
      this.emettre();
    }
  }

  private pret?: (i: number) => Promise<PDFPageProxy>;

  /** Place les pages : une colonne, ou une planche-contact. */
  private ranger() {
    const n = this.pages.length;
    const ecart = this.planche ? 48 : 20;
    if (this.planche) {
      const h = Math.max(...this.pages.map((p) => p.h));
      const cols = Math.max(
        1,
        Math.min(n, Math.round(Math.sqrt((n * (h + ecart) * this.vw) / ((LARGEUR + ecart) * this.vh)))),
      );
      this.pages.forEach((p, i) => {
        p.x = (i % cols) * (LARGEUR + ecart) + (LARGEUR - p.w) / 2;
        p.y = Math.floor(i / cols) * (h + ecart);
      });
      this.W = cols * (LARGEUR + ecart) - ecart;
      this.H = Math.ceil(n / cols) * (h + ecart) - ecart;
    } else {
      let y = 0;
      for (const p of this.pages) {
        p.x = (LARGEUR - p.w) / 2;
        p.y = y;
        y += p.h + ecart;
      }
      this.W = LARGEUR;
      this.H = y - ecart;
    }
    for (const p of this.pages) {
      p.el.style.width = `${p.w}px`;
      p.el.style.height = `${p.h}px`;
      p.el.style.transform = `translate(${p.x}px,${p.y}px)`;
    }
  }

  private marge() {
    return this.vw < 640 ? 8 : 28;
  }

  private calculerFit() {
    const m = this.marge();
    const large = (this.vw - 2 * m) / this.W;
    this.zFit = this.planche
      ? Math.max(Math.min(large, (this.vh - 2 * m) / this.H), 110 / LARGEUR)
      : Math.min(large, 1.25);
  }

  cadrer() {
    this.calculerFit();
    this.z = this.zFit;
    this.x = (this.vw - this.W * this.z) / 2;
    this.y = this.marge();
    this.appliquer();
  }

  private redimensionner() {
    const w = this.hote.clientWidth;
    const h = this.hote.clientHeight;
    if (!w || !h || (w === this.vw && h === this.vh)) return;
    const auPas = Math.abs(this.z - this.zFit) < 0.001;
    const haut = (this.marge() - this.y) / this.z;
    this.vw = w;
    this.vh = h;
    this.calculerFit();
    if (auPas) this.z = this.zFit;
    this.y = this.marge() - haut * this.z;
    this.appliquer();
  }

  private borner() {
    const m = this.marge();
    const w = this.W * this.z;
    const h = this.H * this.z;
    this.x = w + 2 * m <= this.vw ? (this.vw - w) / 2 : Math.min(m, Math.max(this.vw - w - m, this.x));
    this.y = h + 2 * m <= this.vh ? (this.vh - h) / 2 : Math.min(m, Math.max(this.vh - h - m, this.y));
  }

  private appliquer() {
    this.borner();
    if (this.raf) return;
    this.raf = requestAnimationFrame(() => {
      this.raf = 0;
      this.monde.style.transform = `translate3d(${this.x}px,${this.y}px,0) scale(${this.z})`;
      this.emettre();
      this.dessiner();
    });
  }

  private courante() {
    const cy = (this.vh * 0.4 - this.y) / this.z;
    const cx = (this.vw / 2 - this.x) / this.z;
    let best = 0;
    let d = Infinity;
    this.pages.forEach((p, i) => {
      const dy = Math.max(p.y - cy, 0, cy - p.y - p.h);
      const dx = this.planche ? Math.max(p.x - cx, 0, cx - p.x - p.w) : 0;
      if (dx + dy < d) {
        d = dx + dy;
        best = i;
      }
    });
    return best;
  }

  private emettre() {
    this.surEtat({
      page: this.courante() + 1,
      pages: this.pages.length,
      zoom: this.z / (this.planche ? 1 : Math.min(this.zFit, 1)),
      planche: this.planche,
      erreur: this.erreur,
    });
  }

  // --- dessin -------------------------------------------------------------

  private visible(p: Page, marge: number) {
    const m = marge * this.vh;
    const y = this.y + p.y * this.z;
    const x = this.x + p.x * this.z;
    return (
      y < this.vh + m && y + p.h * this.z > -m && x < this.vw + m && x + p.w * this.z > -m
    );
  }

  private dessiner() {
    if (!this.pret || this.mort) return;
    clearTimeout(this.repos);
    const loin = this.dpr > 2 ? 3 : 6;
    for (const p of this.pages) if (p.net && !this.visible(p, loin)) this.vider(p);
    this.suivante();
    this.repos = window.setTimeout(() => this.detailler(), 130);
  }

  /** Dessine le calque de base de la page visible la plus proche du centre. */
  private suivante() {
    if (this.taches.size >= 2 || this.mort) return;
    const milieu = (this.vh / 2 - this.y) / this.z;
    let choix = -1;
    let d = Infinity;
    this.pages.forEach((p, i) => {
      if (this.taches.has(p) || !this.visible(p, 0.8) || p.net >= this.cible(p) * 0.8) return;
      const e = Math.abs(p.y + p.h / 2 - milieu);
      if (e < d) {
        d = e;
        choix = i;
      }
    });
    if (choix < 0) return;
    void this.peindre(choix).finally(() => this.suivante());
    this.suivante();
  }

  private cible(p: Page) {
    return Math.round(Math.min(BASE_MAX, Math.max(240, p.w * this.z * this.dpr)));
  }

  private async peindre(i: number) {
    const p = this.pages[i]!;
    const largeur = this.cible(p);
    const attente = { cancel() {} } as RenderTask;
    this.taches.set(p, attente);
    try {
      const page = await (p.proxy ??= this.pret!(i));
      if (this.mort) return;
      const v1 = page.getViewport({ scale: 1 });
      const w = Math.min(LARGEUR, v1.width * this.taille);
      const h = (w * v1.height) / v1.width;
      if (Math.abs(w - p.w) > 1 || Math.abs(h - p.h) > 1) this.corriger(i, w, h);
      const canvas = document.createElement("canvas");
      const viewport = page.getViewport({ scale: largeur / v1.width });
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      canvas.className = "absolute inset-0 size-full";
      const t = page.render({ canvas, viewport });
      this.taches.set(p, t);
      await t.promise;
      if (this.mort) return;
      p.base?.remove();
      p.el.prepend(canvas);
      p.base = canvas;
      p.net = largeur;
      p.el.dataset.prete = "";
    } catch (e) {
      // une page illisible ne doit pas être retentée en boucle
      if ((e as Error)?.name !== "RenderingCancelledException") p.net = Infinity;
    } finally {
      this.taches.delete(p);
    }
  }

  /** La vraie taille d'une page diffère de l'estimation : on range sans faire sauter la vue. */
  private corriger(i: number, w: number, h: number) {
    const repere = this.pages[this.courante()]!;
    const avant = repere.y;
    this.pages[i]!.w = w;
    this.pages[i]!.h = h;
    this.ranger();
    this.y -= (repere.y - avant) * this.z;
    this.appliquer();
  }

  /** Une fois la vue posée, redessine à la netteté exacte la zone regardée. */
  private detailler() {
    this.pages.forEach((p, i) => {
      const besoin = p.w * this.z * this.dpr;
      if (!this.visible(p, 0) || !p.net || besoin <= p.net * 1.08) {
        if (p.detail && besoin <= p.net * 1.08) {
          p.detail.remove();
          p.detail = undefined;
          p.zone = "";
        }
        return;
      }
      const x0 = Math.max(0, (-this.x - 80) / this.z - p.x);
      const y0 = Math.max(0, (-this.y - 80) / this.z - p.y);
      const x1 = Math.min(p.w, (this.vw + 80 - this.x) / this.z - p.x);
      const y1 = Math.min(p.h, (this.vh + 80 - this.y) / this.z - p.y);
      const zone = [x0, y0, x1, y1, this.z].map((v) => v.toFixed(2)).join();
      if (zone === p.zone) return;
      p.zone = zone;
      void this.pret!(i).then(async (page) => {
        const echelle = (p.w * this.z * this.dpr) / page.getViewport({ scale: 1 }).width;
        const k = this.z * this.dpr;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round((x1 - x0) * k);
        canvas.height = Math.round((y1 - y0) * k);
        if (canvas.width < 1 || canvas.height < 1) return;
        canvas.className = "absolute";
        Object.assign(canvas.style, {
          left: `${x0}px`,
          top: `${y0}px`,
          width: `${x1 - x0}px`,
          height: `${y1 - y0}px`,
        });
        const viewport = page.getViewport({ scale: echelle, offsetX: -x0 * k, offsetY: -y0 * k });
        await page.render({ canvas, viewport }).promise;
        if (this.mort || p.zone !== zone) return;
        p.detail?.remove();
        p.el.append(canvas);
        p.detail = canvas;
      }).catch(() => {});
    });
  }

  private vider(p: Page) {
    this.taches.get(p)?.cancel();
    for (const c of [p.base, p.detail]) {
      if (!c) continue;
      c.width = c.height = 0; // rend la mémoire tout de suite sur iOS
      c.remove();
    }
    p.base = p.detail = undefined;
    p.net = 0;
    p.zone = "";
    delete p.el.dataset.prete;
  }

  // --- commandes ----------------------------------------------------------

  zoomer(facteur: number, cx = this.vw / 2, cy = this.vh / 2) {
    cancelAnimationFrame(this.anim);
    const z = Math.min(ZOOM_MAX, Math.max(Math.min(this.zFit, 1) * 0.5, this.z * facteur));
    this.x = cx - ((cx - this.x) * z) / this.z;
    this.y = cy - ((cy - this.y) * z) / this.z;
    this.z = z;
    this.appliquer();
  }

  /** Même chose, en douceur (boutons, double-clic). */
  glisserZoom(facteur: number, cx = this.vw / 2, cy = this.vh / 2) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return this.zoomer(facteur, cx, cy);
    const debut = performance.now();
    let fait = 0;
    const pas = (t: number) => {
      const k = Math.min(1, (t - debut) / 180);
      const e = 1 - (1 - k) ** 3;
      this.zoomer(facteur ** (e - fait), cx, cy);
      fait = e;
      if (k < 1) this.anim = requestAnimationFrame(pas);
    };
    this.anim = requestAnimationFrame(pas);
  }

  aller(n: number) {
    const p = this.pages[Math.min(this.pages.length, Math.max(1, n)) - 1]!;
    cancelAnimationFrame(this.anim);
    this.x = this.vw / 2 - (p.x + p.w / 2) * this.z;
    this.y = this.marge() - p.y * this.z;
    this.appliquer();
  }

  basculerPlanche() {
    const i = this.courante();
    this.planche = !this.planche;
    this.ranger();
    this.cadrer();
    if (!this.planche) this.aller(i + 1);
  }

  defiler(dx: number, dy: number) {
    cancelAnimationFrame(this.anim);
    this.x -= dx;
    this.y -= dy;
    this.appliquer();
  }

  async copierTexte() {
    const page = await this.pret?.(this.courante());
    if (!page) return false;
    const { items } = await page.getTextContent();
    const texte = items.map((t) => ("str" in t ? t.str + (t.hasEOL ? "\n" : "") : "")).join("").trim();
    if (!texte) return false;
    await navigator.clipboard.writeText(texte);
    return true;
  }

  touchePressee(e: KeyboardEvent) {
    const pas = this.vh * 0.85;
    const actions: Record<string, () => void> = {
      ArrowDown: () => this.defiler(0, 90),
      ArrowUp: () => this.defiler(0, -90),
      ArrowRight: () => this.aller(this.courante() + 2),
      ArrowLeft: () => this.aller(this.courante()),
      PageDown: () => this.defiler(0, pas),
      PageUp: () => this.defiler(0, -pas),
      " ": () => this.defiler(0, e.shiftKey ? -pas : pas),
      Home: () => this.aller(1),
      End: () => this.aller(this.pages.length),
      "+": () => this.glisserZoom(1.3),
      "=": () => this.glisserZoom(1.3),
      "-": () => this.glisserZoom(1 / 1.3),
      "0": () => this.cadrer(),
    };
    const a = actions[e.key];
    if (!a || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    a();
  }

  // --- gestes -------------------------------------------------------------

  private ecouter() {
    const o = { signal: this.stop.signal };
    const h = this.hote;
    const doigts = new Map<number, { x: number; y: number }>();
    let trace: { t: number; x: number; y: number }[] = [];
    let depart = { x: 0, y: 0, t: 0 };
    let dernierTap = { x: 0, y: 0, t: 0 };
    let bouge = false;
    const local = (e: { clientX: number; clientY: number }) => {
      const r = h.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    h.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const u = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? this.vh : 1;
        const p = local(e);
        if (e.ctrlKey || e.metaKey)
          this.zoomer(Math.exp(-Math.max(-30, Math.min(30, e.deltaY * u)) * 0.008), p.x, p.y);
        else if (e.shiftKey && !e.deltaX) this.defiler(e.deltaY * u, 0);
        else this.defiler(e.deltaX * u, e.deltaY * u);
      },
      { ...o, passive: false },
    );

    h.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button > 1 || (e.target as Element).closest("button")) return;
        cancelAnimationFrame(this.anim);
        h.setPointerCapture(e.pointerId);
        const p = local(e);
        doigts.set(e.pointerId, p);
        trace = [{ ...p, t: e.timeStamp }];
        if (doigts.size === 1) {
          depart = { ...p, t: e.timeStamp };
          bouge = false;
        } else bouge = true;
        this.touche = true;
        h.dataset.tenu = "";
      },
      o,
    );

    h.addEventListener(
      "pointermove",
      (e) => {
        const avant = doigts.get(e.pointerId);
        if (!avant) return;
        const p = local(e);
        if (doigts.size === 1) {
          this.x += p.x - avant.x;
          this.y += p.y - avant.y;
          if (Math.hypot(p.x - depart.x, p.y - depart.y) > 6) bouge = true;
          trace.push({ ...p, t: e.timeStamp });
          if (trace.length > 6) trace.shift();
          this.appliquer();
        } else if (doigts.size === 2) {
          const autre = [...doigts].find(([id]) => id !== e.pointerId)![1];
          const d0 = Math.hypot(avant.x - autre.x, avant.y - autre.y) || 1;
          const d1 = Math.hypot(p.x - autre.x, p.y - autre.y) || 1;
          this.x += (p.x - avant.x) / 2;
          this.y += (p.y - avant.y) / 2;
          this.zoomer(d1 / d0, (p.x + autre.x) / 2, (p.y + autre.y) / 2);
        }
        doigts.set(e.pointerId, p);
      },
      o,
    );

    const fin = (e: PointerEvent) => {
      if (!doigts.delete(e.pointerId)) return;
      if (doigts.size) {
        trace = [];
        return;
      }
      this.touche = false;
      delete h.dataset.tenu;
      const p = local(e);
      if (!bouge && e.type === "pointerup" && e.timeStamp - depart.t < 300) {
        if (e.timeStamp - dernierTap.t < 320 && Math.hypot(p.x - dernierTap.x, p.y - dernierTap.y) < 30) {
          const pres = this.z > this.zFit * 1.4;
          this.glisserZoom(pres ? this.zFit / this.z : 2.2, p.x, p.y);
          dernierTap.t = 0;
        } else dernierTap = { ...p, t: e.timeStamp };
        return;
      }
      const a = trace[0];
      const b = trace.at(-1);
      if (a && b && b.t > a.t && e.timeStamp - b.t < 60)
        this.lancer((b.x - a.x) / (b.t - a.t), (b.y - a.y) / (b.t - a.t));
    };
    h.addEventListener("pointerup", fin, o);
    h.addEventListener("pointercancel", fin, o);
  }

  /** Inertie après un glissé, en px/ms. */
  private lancer(vx: number, vy: number) {
    let t0 = performance.now();
    const pas = (t: number) => {
      const dt = Math.min(40, t - t0);
      t0 = t;
      this.x += vx * dt;
      this.y += vy * dt;
      const f = Math.exp(-dt / 325);
      vx *= f;
      vy *= f;
      this.appliquer();
      if (Math.hypot(vx, vy) > 0.02 && !this.touche) this.anim = requestAnimationFrame(pas);
    };
    if (Math.hypot(vx, vy) > 0.08) this.anim = requestAnimationFrame(pas);
  }
}
