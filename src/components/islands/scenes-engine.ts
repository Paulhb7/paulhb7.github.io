// Home hero (raw WebGL2): four particle scenes that morph into each other: the Milky Way with Andromeda and the
// Magellanic Clouds, the exoplanet TOI-2215 c and its star, a brain with EEG electrodes, and a DNA double helix.

export type Label = { el: HTMLElement; scene: number; at: [number, number, number] };
export const SCENES = ['galaxies', 'exoplanet', 'bci', 'dna'] as const;

const VS = `#version 300 es
in vec3 aPosA, aColA, aPosB, aColB; in vec4 aCenA, aCenB; in float aSeed;
uniform mat3 uView; uniform float uFocal, uDist, uScale, uDpr, uTime, uIntro, uMix, uPulse;
uniform vec2 uCenter, uRes;
out vec3 vCol; out float vAlpha;
void main() {
  float delay = fract(aSeed * 7.31) * 0.45;
  float m = clamp((uMix - delay) / 0.55, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  vec3 swirl = vec3(sin(aSeed * 91.0), cos(aSeed * 57.0), sin(aSeed * 33.0)) * 0.7 * sin(3.14159 * m);
  vec3 p = mix(aPosA, aPosB, m) + swirl;
  vec3 v = uView * p;
  vec4 cen = mix(aCenA, aCenB, m);
  float facing = cen.w > 0.5 ? (uView * normalize(p - cen.xyz)).z : 1.0;
  float k = uFocal / (uDist - v.z);
  vec2 px = uCenter + vec2(v.x, -v.y) * k * uScale;
  float tw = 0.82 + 0.18 * sin(uTime * 1.3 + aSeed * 70.0);
  // bands of activity sweeping the brain, front to back
  float wave = pow(0.5 + 0.5 * sin(p.z * 6.0 - uTime * 2.6 + sin(p.y * 4.0 + uTime) * 1.3), 8.0);
  gl_Position = vec4(px / uRes * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
  gl_PointSize = clamp(1.7 * k, 0.8, 3.2) * uDpr;
  vCol = mix(aColA, aColB, m) * tw + vec3(0.55, 0.75, 1.0) * wave * uPulse;
  vAlpha = uIntro * clamp(1.6 * k, 0.35, 1.0) * smoothstep(-0.12, 0.12, facing);
}`;

const FS = `#version 300 es
precision mediump float;
in vec3 vCol; in float vAlpha; out vec4 o;
void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  float a = vAlpha * smoothstep(0.5, 0.0, r);
  o = vec4(vCol * a, a);
}`;

let s = 2024;
const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(6.2832 * rand());
type RGB = [number, number, number];
const lerp = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

type Spiral = { n: number; radius: number; arms: { phase: number; weight: number }[]; pitch: number; bar: number; bulge: number; thick: number; core: RGB; arm: RGB; hii: number; ring?: number };

// Points of a disk galaxy in its own frame (disk in the x-z plane).
function spiral(o: Spiral, out: number[], col: number[]) {
  const tp = Math.tan((o.pitch * Math.PI) / 180), total = o.arms.reduce((a, b) => a + b.weight, 0);
  for (let i = 0; i < o.n; i++) {
    const u = rand();
    let x: number, y: number, z: number, c: RGB;
    if (u < o.bulge) { // bulge and bar
      const alongBar = o.bar > 0 && rand() < 0.55;
      if (alongBar) { x = gauss() * o.bar * 0.5; z = gauss() * o.bar * 0.12; y = gauss() * o.bar * 0.08; }
      else { const r = Math.abs(gauss()) * o.radius * 0.1; const a = rand() * 6.2832, b = Math.acos(2 * rand() - 1); x = r * Math.sin(b) * Math.cos(a); z = r * Math.sin(b) * Math.sin(a); y = r * Math.cos(b) * 0.6; }
      c = lerp([1, 0.93, 0.78], o.core, Math.min(1, Math.hypot(x, z) / (o.radius * 0.18)));
    } else if (u < 0.93) { // arms (or a ring)
      let w = rand() * total, arm = o.arms[0];
      for (const a of o.arms) { if ((w -= a.weight) <= 0) { arm = a; break; } }
      const r0 = Math.max(o.bar, o.radius * 0.12);
      const r = r0 + Math.pow(rand(), 0.8) * (o.radius - r0);
      let th = arm.phase + Math.log(r / r0) / tp;
      if (o.ring && rand() < 0.45) { th = rand() * 6.2832; }
      const rr = o.ring && rand() < 0.45 ? o.ring + gauss() * o.radius * 0.05 : r;
      const spread = (0.02 + 0.06 * rr / o.radius) * o.radius * gauss();
      x = Math.cos(th) * rr + Math.cos(th + 1.5708) * spread;
      z = Math.sin(th) * rr + Math.sin(th + 1.5708) * spread;
      y = gauss() * o.thick * (1.2 - rr / o.radius);
      const t = rr / o.radius;
      c = rand() < o.hii && t > 0.25 ? [1, 0.45, 0.72] : lerp(o.core, o.arm, Math.min(1, t * 1.6));
      const fade = (1 - 0.6 * t) * (0.55 + 0.45 * arm.weight);
      c = [c[0] * fade, c[1] * fade, c[2] * fade];
    } else { // diffuse disk and halo
      const r = Math.abs(gauss()) * o.radius * 0.55, a = rand() * 6.2832;
      x = Math.cos(a) * r; z = Math.sin(a) * r; y = gauss() * o.thick * 3;
      c = [0.28, 0.27, 0.36];
    }
    out.push(x, y, z); col.push(...c);
  }
}

function place(src: number[], from: number, rotX: number, rotZ: number, at: RGB) {
  const cx = Math.cos(rotX), sx = Math.sin(rotX), cz = Math.cos(rotZ), sz = Math.sin(rotZ);
  for (let i = from; i < src.length; i += 3) {
    let x = src[i], y = src[i + 1], z = src[i + 2];
    [y, z] = [y * cx - z * sx, y * sx + z * cx];
    [x, y] = [x * cz - y * sz, x * sz + y * cz];
    src[i] = x + at[0]; src[i + 1] = y + at[1]; src[i + 2] = z + at[2];
  }
}

// Scene layout, in units of the Milky Way's disk radius. Anchors are exported for the labels.
// The Milky Way on its own: a barred spiral with two bright major arms, two fainter ones, dark dust lanes on the inner
// edge of the arms, pink star-forming knots and a golden bar. The Sun is marked.
const SUN: RGB = [0.52, 0.02, 0.16];
const GAL_ANCHORS = { sun: SUN };

function buildGalaxies(scale: number) {
  const pos: number[] = [], col: number[] = [];
  const k = (n: number) => Math.round(n * scale);
  const PITCH = Math.tan((12.5 * Math.PI) / 180), R0 = 0.17;
  const ARMS = [{ phase: 0, w: 1 }, { phase: Math.PI, w: 1 }, { phase: Math.PI / 2, w: 0.5 }, { phase: -Math.PI / 2, w: 0.5 }];
  const armAt = (r: number, phase: number) => phase + Math.log(r / R0) / PITCH;
  // arms
  for (let i = 0; i < k(46000); i++) {
    const a = rand() < 0.68 ? ARMS[rand() < 0.5 ? 0 : 1] : ARMS[rand() < 0.5 ? 2 : 3];
    const r = R0 + Math.pow(rand(), 0.85) * (1.05 - R0), th = armAt(r, a.phase);
    const off = gauss() * (0.025 + 0.05 * r), along = gauss() * 0.04;
    const x = Math.cos(th) * r + Math.cos(th + 1.5708) * off + Math.cos(th) * along, z = Math.sin(th) * r + Math.sin(th + 1.5708) * off + Math.sin(th) * along;
    const y = gauss() * (0.012 + 0.012 * (1 - r)), t = r / 1.05;
    let c = lerp([1, 0.86, 0.66], [0.5, 0.66, 1], Math.min(1, t * 1.8)), f = (0.46 - 0.2 * t) * (0.5 + 0.5 * a.w);
    // dust lane: the inner (trailing) edge of each arm is darker and redder
    if (off < -0.012 && off > -0.045 && r > 0.25) { c = [0.75, 0.5, 0.38]; f *= 0.22; }
    pos.push(x, y, z); col.push(c[0] * f, c[1] * f, c[2] * f);
  }
  // star-forming knots strung along the major arms
  for (let n = 0; n < 70; n++) {
    const a = ARMS[n % 2], r = 0.3 + rand() * 0.7, th = armAt(r, a.phase) + gauss() * 0.04;
    const cx = Math.cos(th) * r, cz = Math.sin(th) * r, size = 0.008 + rand() * 0.014;
    const knot = 0.35 + rand() * 0.55; // uneven brightness so the knots do not look like a string of beads
    for (let i = 0; i < k(40 + rand() * 60); i++) { pos.push(cx + gauss() * size, gauss() * 0.004, cz + gauss() * size); const f = knot * (0.8 + rand() * 0.6); col.push(1 * f, 0.4 * f, 0.72 * f); }
  }
  // the bar and the bulge
  for (let i = 0; i < k(11000); i++) {
    const bar = rand() < 0.5;
    let x: number, y: number, z: number;
    if (bar) { x = gauss() * 0.11; z = gauss() * 0.032; y = gauss() * 0.025; const ba = 0.45; [x, z] = [x * Math.cos(ba) - z * Math.sin(ba), x * Math.sin(ba) + z * Math.cos(ba)]; }
    else { const d = sphereDir(), r = Math.abs(gauss()) * 0.075; x = d[0] * r; y = d[1] * r * 0.7; z = d[2] * r; }
    const rr = Math.hypot(x, z), c = lerp([1, 0.92, 0.78], [1, 0.68, 0.32], Math.min(1, rr / 0.16));
    const f = 0.55; pos.push(x, y, z); col.push(c[0] * f, c[1] * f, c[2] * f);
  }
  // faint inter-arm disk
  for (let i = 0; i < k(9000); i++) {
    const r = Math.abs(gauss()) * 0.5, a = rand() * 6.2832, f = 0.16 + 0.12 * Math.exp(-r * 3);
    pos.push(Math.cos(a) * r, gauss() * 0.02, Math.sin(a) * r); col.push(0.85 * f, 0.82 * f, 0.9 * f);
  }
  return { pos: new Float32Array(pos), col: new Float32Array(col), cen: new Float32Array((pos.length / 3) * 4) };
}

function makeNoise(seed: number) {
  const perm = new Uint8Array(512), g = new Float32Array(256);
  let q = seed;
  const r = () => ((q = (q * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 256; i++) { perm[i] = i; g[i] = r(); }
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < 256; i++) perm[256 + i] = perm[i];
  const h = (x: number, y: number, z: number) => g[perm[(perm[(perm[x & 255] + y) & 255] + z) & 255]];
  const f = (t: number) => t * t * (3 - 2 * t), l = (a: number, b: number, t: number) => a + (b - a) * t;
  const n3 = (x: number, y: number, z: number) => {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = f(x - X), v = f(y - Y), w = f(z - Z);
    return l(l(l(h(X, Y, Z), h(X + 1, Y, Z), u), l(h(X, Y + 1, Z), h(X + 1, Y + 1, Z), u), v),
      l(l(h(X, Y, Z + 1), h(X + 1, Y, Z + 1), u), l(h(X, Y + 1, Z + 1), h(X + 1, Y + 1, Z + 1), u), v), w);
  };
  return (x: number, y: number, z: number, oct = 4) => { let a = 0, amp = 0.5, fr = 1; for (let o = 0; o < oct; o++) { a += amp * n3(x * fr + 11.3, y * fr + 7.7, z * fr + 3.1); amp *= 0.5; fr *= 2.05; } return a; };
}

const sphereDir = (): RGB => { const a = rand() * 6.2832, b = Math.acos(2 * rand() - 1); return [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; };
// faint background stars, used to fill every scene up to the same particle count
function fill(pos: number[], col: number[], n: number, cen?: Float32Array) {
  // padding particles are black, so invisible with additive blending: no stray stars over the page background
  while (pos.length < n * 3) { const d = sphereDir(), r = 0.3 + rand() * 0.9; pos.push(d[0] * r, d[1] * r, d[2] * r); col.push(0, 0, 0); }
  pos.length = n * 3; col.length = n * 3;
  const c = new Float32Array(n * 4);
  if (cen) c.set(cen.subarray(0, Math.min(cen.length, n * 4)));
  return { pos: new Float32Array(pos), col: new Float32Array(col), cen: c };
}

// TOI-2215 c (artist's impression) in front of its K-dwarf star, with a dashed orbit.
const STAR: RGB = [1.45, 0.75, 1.05], PLANET: RGB = [-0.35, -0.25, 0.35];
const EXO_ANCHORS = { star: [STAR[0] + 0.15, STAR[1] - 0.62, STAR[2]] as RGB, planet: [PLANET[0] - 0.35, PLANET[1] - 0.75, PLANET[2]] as RGB };
function buildExo(n: number) {
  const pos: number[] = [], col: number[] = [], noise = makeNoise(31);
  const L = [STAR[0] - PLANET[0], STAR[1] - PLANET[1], STAR[2] - PLANET[2]], ll = Math.hypot(...L); const ld = L.map((v) => v / ll);
  for (let i = 0; i < n * 0.24; i++) { // star: a filled glowing ball, then a fading corona
    const d = sphereDir(), corona = rand() < 0.3, r = corona ? 0.4 * (1 + Math.abs(gauss()) * 1.4) : 0.4 * Math.cbrt(rand());
    pos.push(STAR[0] + d[0] * r, STAR[1] + d[1] * r, STAR[2] + d[2] * r);
    const c: RGB = corona ? [1, 0.62, 0.32] : lerp([1, 0.97, 0.9], [1, 0.72, 0.42], r / 0.4);
    const f = corona ? 1.0 / (1 + (r / 0.4 - 1) * 4) : 3.6; col.push(c[0] * f, c[1] * f, c[2] * f);
  }
  const planetFrom = pos.length / 3;
  for (let i = 0; i < n * 0.52; i++) { // planet, lit from the star
    const d = sphereDir(), e = noise(d[0] * 2.4, d[1] * 2.4, d[2] * 2.4), r = 0.55 * (1 + (e - 0.5) * 0.03);
    pos.push(PLANET[0] + d[0] * r, PLANET[1] + d[1] * r, PLANET[2] + d[2] * r);
    const light = Math.max(0, d[0] * ld[0] + d[1] * ld[1] + d[2] * ld[2]);
    const rock = lerp([0.5, 0.36, 0.3], [1, 0.76, 0.48], Math.min(1, Math.max(0, (e - 0.38) * 4)));
    const crack = Math.pow(1 - Math.abs(noise(d[0] * 6, d[1] * 6, d[2] * 6, 3) * 2 - 1), 12) * Math.pow(1 - light, 3) * 0.65;
    const f = 0.03 + 2.6 * Math.pow(light, 0.7);
    col.push(rock[0] * f + crack, rock[1] * f + crack * 0.35, rock[2] * f + crack * 0.1);
  }
  const planetTo = pos.length / 3;
  const R = Math.hypot(PLANET[0] - STAR[0], PLANET[2] - STAR[2]);
  const a0 = Math.atan2(PLANET[2] - STAR[2], PLANET[0] - STAR[0]);
  for (let i = 0; i < n * 0.05; i++) { // a dashed arc of the orbit on either side of the planet
    let a = (rand() - 0.5) * 1.6; if (Math.sin(a * 60) < 0) a += Math.PI / 60;
    if (Math.abs(a) < 0.33) a += Math.sign(a || 1) * 0.33; // leave a gap where the planet sits
    const fade = Math.max(0, 1 - Math.abs(a) / 0.95);
    pos.push(STAR[0] + Math.cos(a + a0) * R, PLANET[1] + gauss() * 0.004, STAR[2] + Math.sin(a + a0) * R);
    col.push(0.5 * fade, 0.45 * fade, 0.8 * fade);
  }
  const cen = new Float32Array(n * 4);
  for (let i = planetFrom; i < planetTo; i++) cen.set([PLANET[0], PLANET[1], PLANET[2], 1], 4 * i);
  return fill(pos, col, n, cen);
}

// A brain with EEG electrodes and four signal traces leaving the head. With the cortex sample loaded
// (fsLR 32k midthickness surface, 40k points with curvature), the brain is the real cortical surface.
const BCI_ANCHORS = { brain: [-0.15, 0.95, 0] as RGB, signal: [2.0, -0.1, 0] as RGB };
function buildBci(n: number, cortex: DataView | null) {
  const pos: number[] = [], col: number[] = [];
  const S = 1.15, OX = -0.3, OY = 0.05;
  const brainPts: RGB[] = [];
  if (cortex) {
    const m = cortex.byteLength / 7;
    for (let i = 0; i < n * 0.68; i++) {
      const k = i < m ? i : Math.floor(rand() * m), o = k * 7;
      const x = cortex.getInt16(o, true) / 32767, y = cortex.getInt16(o + 2, true) / 32767, z = cortex.getInt16(o + 4, true) / 32767, c = cortex.getInt8(o + 6) / 127;
      const j = i < m ? 0 : 0.006;
      const p: RGB = [x * S + OX + gauss() * j, y * S + OY + gauss() * j, z * S + gauss() * j];
      pos.push(...p); if (i < m) brainPts.push(p);
      // gyral crowns pale and bright, sulcal fundi deep violet
      const g = Math.max(0, Math.min(1, 0.5 - c * 0.5));
      const tint = lerp([0.38, 0.26, 0.72], [0.92, 0.86, 1], g);
      col.push(...tint.map((v) => v * (0.55 + 0.45 * g)));
    }
  } else {
    for (let i = 0; i < n * 0.68; i++) { // placeholder until the cortex loads: a soft brain-shaped cloud
      const d = sphereDir(), p: RGB = [d[0] * 0.62 * S + OX, d[1] * 0.5 * S + OY, d[2] * 0.82 * S];
      pos.push(...p); brainPts.push(p); col.push(0.45, 0.38, 0.8);
    }
  }
  // electrodes: 10-20-like directions, each placed just outside the outermost brain point in that direction
  const centre: RGB = [OX, OY, 0];
  const dirs: RGB[] = [];
  for (const [lat, count] of [[85, 1], [55, 6], [28, 10], [4, 8]] as [number, number][]) for (let k = 0; k < count; k++) {
    const a = (k / count) * 6.2832 + (count === 6 ? 0.5 : 0), b = ((90 - lat) * Math.PI) / 180;
    dirs.push([Math.sin(b) * Math.sin(a), Math.cos(b), Math.sin(b) * Math.cos(a)]);
  }
  const per = Math.floor((n * 0.06) / dirs.length);
  for (const d of dirs) {
    let best = 0;
    for (let i = 0; i < brainPts.length; i += 7) { const p = brainPts[i], v = (p[0] - centre[0]) * d[0] + (p[1] - centre[1]) * d[1] + (p[2] - centre[2]) * d[2]; if (v > best) best = v; }
    const e: RGB = [centre[0] + d[0] * best * 1.08, centre[1] + d[1] * best * 1.08, centre[2] + d[2] * best * 1.08];
    for (let i = 0; i < per; i++) { const r = Math.abs(gauss()) * 0.02, q = sphereDir(); pos.push(e[0] + q[0] * r, e[1] + q[1] * r, e[2] + q[2] * r); col.push(0.5, 0.95, 1); }
  }
  // four EEG channels leaving the head to the right
  for (let i = 0; i < n * 0.12; i++) {
    const ch = Math.floor(rand() * 4), t = rand(), x = 0.72 + t * 1.5, f = [9, 14, 22, 6][ch], amp = [0.05, 0.035, 0.025, 0.07][ch];
    const y = 0.32 - ch * 0.2 + Math.sin(t * f + ch) * amp * (0.6 + 0.4 * Math.sin(t * 3.1 + ch)) + gauss() * 0.004;
    pos.push(x, y, 0.1 * ch - 0.15); const c = [[0.5, 0.95, 1], [0.75, 0.6, 1], [1, 0.55, 0.8], [0.6, 0.8, 1]][ch];
    const fade = 1 - t * 0.6; col.push(c[0] * fade, c[1] * fade, c[2] * fade);
  }
  return fill(pos, col, n);
}

// A DNA double helix with coloured base pairs.
const DNA_ANCHORS = { helix: [0.75, 1.0, 0] as RGB };
function buildDna(n: number) {
  const pos: number[] = [], col: number[] = [];
  const H = 2.5, R = 0.4, turns = 2.6, tilt = 0.38;
  const put = (x: number, y: number, z: number, c: RGB) => {
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    pos.push(x * ct - y * st, x * st + y * ct, z); col.push(...c);
  };
  const BASES: RGB[] = [[1, 0.78, 0.35], [1, 0.45, 0.7], [0.4, 0.95, 0.75], [0.45, 0.65, 1]];
  for (let i = 0; i < n * 0.48; i++) { // backbones (minor groove offset of about 0.8 pi)
    const strand = rand() < 0.5 ? 0 : 1, t = rand(), a = t * turns * 6.2832 + strand * Math.PI * 0.8;
    const y = (t - 0.5) * H, r = R + gauss() * 0.025;
    put(Math.cos(a) * r + gauss() * 0.02, y + gauss() * 0.02, Math.sin(a) * r + gauss() * 0.02, strand ? [0.75, 0.6, 1] : [0.5, 0.8, 1]);
  }
  const rungs = 46;
  for (let i = 0; i < n * 0.3; i++) { // base pairs, each half coloured by its base
    const k = Math.floor(rand() * rungs), t = (k + 0.5) / rungs, a = t * turns * 6.2832, y = (t - 0.5) * H;
    const pair = k % 4, s = rand(), half = s < 0.5 ? 0 : 1, base = half ? [1, 0, 3, 2][pair] : pair;
    const ax = Math.cos(a) * R, az = Math.sin(a) * R, bx = Math.cos(a + Math.PI * 0.8) * R, bz = Math.sin(a + Math.PI * 0.8) * R;
    put(ax + (bx - ax) * s + gauss() * 0.012, y + gauss() * 0.012, az + (bz - az) * s + gauss() * 0.012, BASES[base].map((v) => v * 0.9) as RGB);
  }
  for (let i = 0; i < n * 0.06; i++) { // free nucleotides drifting around
    const d = sphereDir(), r = 0.8 + rand() * 1.2; put(d[0] * r, d[1] * r * 1.4, d[2] * r, BASES[Math.floor(rand() * 4)].map((v) => v * 0.45) as RGB);
  }
  return fill(pos, col, n);
}

export const ANCHORS: Record<string, RGB> = { ...GAL_ANCHORS, exoStar: EXO_ANCHORS.star, exoPlanet: EXO_ANCHORS.planet, brain: BCI_ANCHORS.brain, signal: BCI_ANCHORS.signal, helix: DNA_ANCHORS.helix };
// per scene: resting view and how it moves
const VIEWS = [
  { yaw: -0.3, pitch: 0.72, sway: 0.1, spin: 0.025, zoom: 1.55, dy: -0.06 },
  { yaw: 0.25, pitch: 0.12, sway: 0.25, spin: 0, zoom: 1, dy: 0 },
  { yaw: 0.55, pitch: 0.1, sway: 0.3, spin: 0, zoom: 1, dy: 0 },
  { yaw: 0, pitch: 0.05, sway: 0, spin: 0.22, zoom: 1, dy: 0 },
];

export function mountScenes(stage: HTMLElement, canvas: HTMLCanvasElement, labels: Label[], opts: { onScene?: (i: number) => void; auto?: number } = {}) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return null;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = () => stage.clientWidth < 900;
  const gal = buildGalaxies(small() ? 0.55 : 1);
  const N = gal.pos.length / 3;
  const scenes = [gal, buildExo(N), buildBci(N, null), buildDna(N)];

  const sh = (type: number, src: string) => { const x = gl.createShader(type)!; gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) ?? 'shader'); return x; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
  const U = (k: string) => gl.getUniformLocation(prog, k);
  const u = { view: U('uView'), focal: U('uFocal'), dist: U('uDist'), scale: U('uScale'), dpr: U('uDpr'), time: U('uTime'), intro: U('uIntro'), mix: U('uMix'), pulse: U('uPulse'), center: U('uCenter'), res: U('uRes') };
  gl.bindVertexArray(gl.createVertexArray());
  const attr = (name: string, data: Float32Array, size: number) => {
    const b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    const loc = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return b;
  };
  const bPosA = attr('aPosA', gal.pos, 3), bColA = attr('aColA', gal.col, 3), bPosB = attr('aPosB', gal.pos, 3), bColB = attr('aColB', gal.col, 3);
  const bCenA = attr('aCenA', gal.cen, 4), bCenB = attr('aCenB', gal.cen, 4);
  const seed = new Float32Array(N); for (let i = 0; i < N; i++) seed[i] = rand(); attr('aSeed', seed, 1);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  const upload = (b: WebGLBuffer, d: Float32Array) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d); };

  // the cortex sample is only needed for the BCI scene: fetch it once the page is idle
  const idleCb = (window as any).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1500));
  idleCb(() => fetch('/data/cortex.bin').then((r) => r.arrayBuffer()).then((buf) => {
    scenes[2] = buildBci(N, new DataView(buf));
    if (cur === 2) { upload(bPosB, scenes[2].pos); upload(bColB, scenes[2].col); upload(bCenB, scenes[2].cen); }
  }).catch(() => {}));
  const FOCAL = 4.2, DIST = 5.2, AUTO = opts.auto ?? 9;
  let cur = 0, mix = 1, zoom = VIEWS[0].zoom, dy = VIEWS[0].dy, yaw = VIEWS[0].yaw, pitch = VIEWS[0].pitch, spinA = 0, t = 0, last = 0, raf = 0, visible = true, intro = still ? 1 : 0, idle = 99, since = 0, pulse = 0, auto = !still;
  let W = 0, H = 0, dpr = 1;
  const resize = () => { dpr = Math.min(window.devicePixelRatio || 1, 2); W = stage.clientWidth * dpr; H = stage.clientHeight * dpr; canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); };
  const ro = new ResizeObserver(resize); ro.observe(stage); resize();
  const layout = () => small() ? { cx: W * 0.6, cy: H * 0.22, s: Math.min(W, H) * 0.2 * zoom } : { cx: W * 0.7, cy: H * (0.52 + dy), s: Math.min(W * 0.17, H * 0.27) * zoom };

  const go = (i: number, user = true) => {
    const next = ((i % scenes.length) + scenes.length) % scenes.length;
    if (user) auto = false;
    if (next === cur) return;
    upload(bPosA, scenes[cur].pos); upload(bColA, scenes[cur].col); upload(bCenA, scenes[cur].cen);
    upload(bPosB, scenes[next].pos); upload(bColB, scenes[next].col); upload(bCenB, scenes[next].cen);
    cur = next; mix = still ? 1 : 0; since = 0; spinA = 0;
    opts.onScene?.(cur);
  };

  let drag: { x: number; y: number; yaw: number; pitch: number } | null = null;
  const onDown = (e: PointerEvent) => { if ((e.target as HTMLElement).closest('a,button')) return; const r = stage.getBoundingClientRect(); if (e.clientX - r.left < r.width * (small() ? 0 : 0.45)) return; drag = { x: e.clientX, y: e.clientY, yaw, pitch }; auto = false; };
  const onMove = (e: PointerEvent) => { if (!drag) return; yaw = drag.yaw + (e.clientX - drag.x) * 0.005; pitch = Math.max(-0.4, Math.min(1.2, drag.pitch + (e.clientY - drag.y) * 0.004)); idle = 0; };
  const onUp = () => { drag = null; };
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } });
  io.observe(stage);
  const onVis = () => { if (!document.hidden && !raf) { last = 0; raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', onVis);

  const view = (y: number, p: number) => { const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p); return [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy]; };

  function frame(now: number) {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; t += dt; idle += dt; since += dt;
    intro = Math.min(1, intro + dt * 0.5);
    mix = Math.min(1, mix + dt / 2.4);
    if (auto && since > AUTO && mix >= 1) go(cur + 1, false);
    const V = VIEWS[cur];
    if (!still && !drag && idle > 3) {
      const ease = Math.min(1, dt * 0.9);
      yaw += (V.yaw + V.sway * Math.sin(t * 0.06) - yaw) * ease;
      pitch += (V.pitch + 0.04 * Math.sin(t * 0.08) - pitch) * ease;
    }
    if (!still) spinA += dt * V.spin;
    zoom += (V.zoom - zoom) * Math.min(1, still ? 1 : dt * 1.5);
    dy += (V.dy - dy) * Math.min(1, still ? 1 : dt * 1.5);
    pulse += ((cur === 2 && mix > 0.8 ? 1 : 0) - pulse) * Math.min(1, dt * 2);
    const L = layout(), m = view(yaw + spinA, pitch);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix3fv(u.view, false, new Float32Array(m));
    gl.uniform1f(u.focal, FOCAL); gl.uniform1f(u.dist, DIST); gl.uniform1f(u.scale, L.s); gl.uniform1f(u.dpr, dpr); gl.uniform1f(u.time, t);
    gl.uniform1f(u.intro, (still ? 1 : 1 - Math.pow(1 - intro, 3)) * (small() ? 0.6 : 1)); gl.uniform1f(u.mix, mix); gl.uniform1f(u.pulse, still ? 0 : pulse * 0.8);
    gl.uniform2f(u.center, L.cx, L.cy); gl.uniform2f(u.res, W, H);
    gl.drawArrays(gl.POINTS, 0, N);
    for (const lb of labels) {
      const [x, y, z] = lb.at;
      const vx = m[0] * x + m[3] * y + m[6] * z, vy = m[1] * x + m[4] * y + m[7] * z, vz = m[2] * x + m[5] * y + m[8] * z;
      const k = FOCAL / (DIST - vz);
      lb.el.style.transform = `translate(${(L.cx + vx * k * L.s) / dpr}px, ${(L.cy - vy * k * L.s) / dpr}px)`;
      const on = lb.scene === cur ? Math.max(0, (mix - 0.85) / 0.15) : 0;
      lb.el.style.opacity = String(on * Math.min(1, Math.max(0, (intro - 0.5) * 2)));
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    go,
    dispose() {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      stage.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp);
      document.removeEventListener('visibilitychange', onVis);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
