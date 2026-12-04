// Shared helpers for the "thousand eyes" figures: data loading, canvas sizing, visibility-driven animation loops.
export const DATA = '/blog/thousand-eyes';
const RAD = Math.PI / 180;

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const STAR_COLOURS = ['#a9c1ff', '#c4d5ff', '#e6edff', '#ffffff', '#fff3e0', '#ffe3bd', '#ffcf9a', '#ffb877'];
const STAR_RGB = STAR_COLOURS.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
export const starRgb = (c: number) => STAR_RGB[Math.max(0, Math.min(7, Math.round(((c / 60 - 0.5 + 0.3) / 1.9) * 7)))];

export type Sky = { n: number; l: Float32Array; b: Float32Array; mag: Float32Array; col: Uint8Array; grid: Uint8Array };

let skyPromise: Promise<Sky> | null = null;
// skyall.bin: n x (uint16 lon, uint16 lat, uint8 mag, uint8 colour) as planar arrays, then a 360 x 180 density grid.
export function loadSky(): Promise<Sky> {
  skyPromise ??= fetch(`${DATA}/skyall.bin`)
    .then((r) => r.arrayBuffer())
    .then((buf) => {
      const n = Math.floor((buf.byteLength - 64800) / 6);
      const L = new Uint16Array(buf.slice(0, 2 * n)), B = new Uint16Array(buf.slice(2 * n, 4 * n));
      const M = new Uint8Array(buf, 4 * n, n), C = new Uint8Array(buf, 5 * n, n);
      const l = new Float32Array(n), b = new Float32Array(n), mag = new Float32Array(n);
      for (let i = 0; i < n; i++) { l[i] = (L[i] / 65535) * 360; b[i] = (B[i] / 65535) * 180 - 90; mag[i] = M[i] / 18 - 2; }
      return { n, l, b, mag, col: new Uint8Array(C), grid: new Uint8Array(buf, 6 * n, 64800) };
    });
  return skyPromise;
}

const jsonCache = new Map<string, Promise<any>>();
export const loadJson = <T = any>(name: string): Promise<T> => {
  if (!jsonCache.has(name)) jsonCache.set(name, fetch(`${DATA}/${name}`).then((r) => r.json()));
  return jsonCache.get(name)!;
};

// Unit vectors for Galactic (l, b) in degrees.
export function unitVectors(l: ArrayLike<number>, b: ArrayLike<number>) {
  const n = l.length, v = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const cb = Math.cos(b[i] * RAD);
    v[3 * i] = cb * Math.cos(l[i] * RAD); v[3 * i + 1] = cb * Math.sin(l[i] * RAD); v[3 * i + 2] = Math.sin(b[i] * RAD);
  }
  return v;
}

// Keeps a canvas at its CSS size times devicePixelRatio (capped) and reports the CSS size.
export function fitCanvas(cv: HTMLCanvasElement, maxDpr = 2, onResize?: (w: number, h: number, dpr: number) => void) {
  const size = { w: 0, h: 0, dpr: 1 };
  const apply = () => {
    const r = cv.getBoundingClientRect();
    size.dpr = Math.min(window.devicePixelRatio || 1, maxDpr); size.w = r.width; size.h = r.height;
    cv.width = Math.max(1, Math.round(r.width * size.dpr)); cv.height = Math.max(1, Math.round(r.height * size.dpr));
    onResize?.(size.w, size.h, size.dpr);
  };
  new ResizeObserver(apply).observe(cv);
  apply();
  return size;
}

// Runs frame(t, dt) only while the element is on screen and the tab is visible.
export function loopWhenVisible(el: Element, frame: (t: number, dt: number) => void) {
  let raf = 0, visible = false, last = 0, t = 0;
  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; t += dt;
    frame(t, dt); raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(raf); last = 0;
    if (visible && !document.hidden) raf = requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { rootMargin: '100px' }).observe(el);
  document.addEventListener('visibilitychange', sync);
  return { redraw: () => frame(t, 0) };
}

export const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
export const fmt = (n: number, lang: string) => Math.round(n).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US');
