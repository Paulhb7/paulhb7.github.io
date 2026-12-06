import { useEffect, useRef } from 'react';

// The real sky (about 58,000 stars brighter than magnitude 8.5, from the catalogue used in the blog figures, plus the
// Milky Way's diffuse light from its density map), drawn with the same point style and colours as the hero scenes.
// It drifts slowly and leans a little towards the cursor.
const VS = `#version 300 es
in vec3 aDir, aCol; in float aMag, aSeed;
uniform mat3 uRot; uniform float uFocal, uDpr, uTime; uniform vec2 uRes;
out vec3 vCol; out float vAlpha;
void main() {
  vec3 v = uRot * aDir;
  if (v.z < 0.05) { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); gl_PointSize = 0.0; vAlpha = 0.0; return; }
  vec2 px = uRes * 0.5 + vec2(v.x, -v.y) / v.z * uFocal;
  float tw = 0.82 + 0.18 * sin(uTime * 1.3 + aSeed * 70.0);
  gl_Position = vec4(px / uRes * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
  gl_PointSize = clamp(3.8 - aMag * 0.32, 1.3, 3.8) * uDpr;
  vCol = aCol * tw;
  vAlpha = clamp(1.5 - aMag * 0.11, 0.42, 1.0);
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

// the Milky Way's glow: large, very faint additive splats, one per bright cell of the density map
const HAZE_VS = `#version 300 es
in vec3 aDir; in float aI;
uniform mat3 uRot; uniform float uFocal, uSize; uniform vec2 uRes;
out float vI;
void main() {
  vec3 v = uRot * aDir;
  if (v.z < 0.05) { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); gl_PointSize = 0.0; vI = 0.0; return; }
  vec2 px = uRes * 0.5 + vec2(v.x, -v.y) / v.z * uFocal;
  gl_Position = vec4(px / uRes * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
  gl_PointSize = uSize / v.z;
  vI = aI;
}`;
const HAZE_FS = `#version 300 es
precision mediump float;
in float vI; out vec4 o;
void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  float a = vI * pow(1.0 - r * 2.0, 2.0) * 0.11;
  o = vec4(vec3(0.78, 0.74, 0.95) * a, a);
}`;

const COLOURS = ['#a9c1ff', '#c4d5ff', '#e6edff', '#ffffff', '#fff3e0', '#ffe3bd', '#ffcf9a', '#ffb877'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));

export default function StarField() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = cv.current!;
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: false });
    if (!gl) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, alive = true, n = 0, t = 0, last = 0, yaw = -1.6, look = [0, 0], target = [0, 0];

    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
    const U = (k: string) => gl.getUniformLocation(prog, k);
    const u = { rot: U('uRot'), focal: U('uFocal'), dpr: U('uDpr'), time: U('uTime'), res: U('uRes') };
    const starVao = gl.createVertexArray()!;
    gl.bindVertexArray(starVao);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    const hprog = gl.createProgram()!;
    gl.attachShader(hprog, sh(gl.VERTEX_SHADER, HAZE_VS)); gl.attachShader(hprog, sh(gl.FRAGMENT_SHADER, HAZE_FS)); gl.linkProgram(hprog);
    const hu = { rot: gl.getUniformLocation(hprog, 'uRot'), focal: gl.getUniformLocation(hprog, 'uFocal'), size: gl.getUniformLocation(hprog, 'uSize'), res: gl.getUniformLocation(hprog, 'uRes') };
    let haze: { n: number; vao: WebGLVertexArrayObject } | null = null;
    const attr = (name: string, data: Float32Array, size: number) => {
      gl.useProgram(prog); gl.bindVertexArray(starVao);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };

    let W = 0, H = 0, dpr = 1;
    const resize = () => { dpr = Math.min(window.devicePixelRatio || 1, 2); W = canvas.clientWidth * dpr; H = canvas.clientHeight * dpr; canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); draw(); };
    window.addEventListener('resize', resize);
    const onMove = (e: PointerEvent) => { target = [(e.clientX / window.innerWidth - 0.5) * 0.06, (e.clientY / window.innerHeight - 0.5) * 0.04]; };
    window.addEventListener('pointermove', onMove, { passive: true });

    // stars.bin: n x uint16 longitude, n x uint16 latitude, n x uint8 magnitude, n x uint8 colour index
    fetch('/data/stars.bin').then((r) => r.arrayBuffer()).then((buf) => {
      if (!alive) return;
      const nReal = (buf.byteLength - 180 * 90) / 6;
      const L = new Uint16Array(buf, 0, nReal), B = new Uint16Array(buf, 2 * nReal, nReal), M = new Uint8Array(buf, 4 * nReal, nReal), C = new Uint8Array(buf, 5 * nReal, nReal);
      const grid0 = new Uint8Array(buf, 6 * nReal, 180 * 90);
      // faint unresolved stars along the Milky Way, scattered in each cell in proportion to its density
      const extra: number[] = [], per = window.innerWidth < 900 ? 120 : 260; // about 160,000 band stars on desktop
      for (let r = 0; r < 90; r++) for (let c = 0; c < 180; c++) {
        const v = grid0[r * 180 + c] / 255, count = Math.floor(v * v * per + (Math.random() < (v * v * per) % 1 ? 1 : 0));
        for (let j = 0; j < count; j++) extra.push(((c + Math.random()) / 180) * 65535, ((90 - (r + Math.random())) / 90) * 65535);
      }
      // and a thin uniform dusting of faint stars over the whole sky
      const uniform = window.innerWidth < 900 ? 6000 : 12000; // a light dusting only: the structure comes from the band
      for (let j = 0; j < uniform; j++) extra.push(Math.random() * 65535, (Math.acos(2 * Math.random() - 1) / Math.PI) * 65535);
      const nExtra = extra.length / 2;
      n = nReal + nExtra;
      const dir = new Float32Array(n * 3), col = new Float32Array(n * 3), mag = new Float32Array(n), seed = new Float32Array(n);
      for (let i = nReal; i < n; i++) {
        const j = i - nReal, l = (extra[2 * j] / 65535) * 2 * Math.PI, b = (extra[2 * j + 1] / 65535 - 0.5) * Math.PI;
        dir[3 * i] = Math.cos(b) * Math.cos(l); dir[3 * i + 1] = Math.sin(b); dir[3 * i + 2] = Math.cos(b) * Math.sin(l);
        col.set(COLOURS[Math.floor(Math.random() * 8)], 3 * i); mag[i] = 8 + Math.random() * 1.5; seed[i] = Math.random();
      }
      for (let i = 0; i < nReal; i++) {
        const l = (L[i] / 65535) * 2 * Math.PI, b = (B[i] / 65535 - 0.5) * Math.PI;
        dir[3 * i] = Math.cos(b) * Math.cos(l); dir[3 * i + 1] = Math.sin(b); dir[3 * i + 2] = Math.cos(b) * Math.sin(l);
        const k = Math.max(0, Math.min(7, Math.round(((C[i] / 60 - 0.5 + 0.3) / 1.9) * 7)));
        col.set(COLOURS[k], 3 * i); mag[i] = M[i] / 18 - 2; seed[i] = Math.random();
      }
      attr('aDir', dir, 3); attr('aCol', col, 3); attr('aMag', mag, 1); attr('aSeed', seed, 1);
      // haze cells: 180 x 90 grid after the stars, row 0 at latitude +90
      const grid = grid0, hd: number[] = [], hi: number[] = [];
      for (let r = 0; r < 90; r++) for (let c = 0; c < 180; c++) {
        const v = grid[r * 180 + c] / 255; if (v < 0.08) continue;
        const l = ((c + 0.5) * 2 * Math.PI) / 180, b = ((89.5 - r * 2 - 0.5) * Math.PI) / 180;
        hd.push(Math.cos(b) * Math.cos(l), Math.sin(b), Math.cos(b) * Math.sin(l)); hi.push(Math.pow(v, 1.3));
      }
      haze = { n: hi.length, vao: gl.createVertexArray()! };
      gl.useProgram(hprog); gl.bindVertexArray(haze.vao);
      for (const [name, data, size] of [['aDir', new Float32Array(hd), 3], ['aI', new Float32Array(hi), 1]] as const) {
        const hb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, hb); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(hprog, name); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      }
      resize(); loop();
    }).catch(() => {});

    function rotation() {
      // looking towards the Galactic centre, the Milky Way crosses the screen at a slant; yaw drifts slowly, the cursor adds a slight lean
      const y = yaw + look[0], p = -0.18 + look[1], r = -0.5;
      const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p), cr = Math.cos(r), sr = Math.sin(r);
      // R = Rz(roll) * Rx(pitch) * Ry(yaw), column-major
      const ry = [cy, 0, -sy, 0, 1, 0, sy, 0, cy], rx = [1, 0, 0, 0, cp, sp, 0, -sp, cp], rz = [cr, sr, 0, -sr, cr, 0, 0, 0, 1];
      const mul = (a: number[], b: number[]) => { const o = new Array(9).fill(0); for (let c = 0; c < 3; c++) for (let rr = 0; rr < 3; rr++) for (let k = 0; k < 3; k++) o[c * 3 + rr] += a[k * 3 + rr] * b[c * 3 + k]; return o; };
      return new Float32Array(mul(rz, mul(rx, ry)));
    }
    function draw() {
      if (!n) return;
      gl!.clearColor(5 / 255, 5 / 255, 10 / 255, 1); gl!.clear(gl!.COLOR_BUFFER_BIT);
      const R = rotation(), F = Math.max(W, H) * 0.75;
      if (haze) {
        gl!.useProgram(hprog); gl!.bindVertexArray(haze.vao);
        gl!.uniformMatrix3fv(hu.rot, false, R); gl!.uniform1f(hu.focal, F); gl!.uniform1f(hu.size, F * 0.09); gl!.uniform2f(hu.res, W, H);
        gl!.drawArrays(gl!.POINTS, 0, haze.n);
      }
      gl!.useProgram(prog); gl!.bindVertexArray(starVao);
      gl!.uniformMatrix3fv(u.rot, false, R);
      gl!.uniform1f(u.focal, F); gl!.uniform1f(u.dpr, dpr); gl!.uniform1f(u.time, t); gl!.uniform2f(u.res, W, H);
      gl!.drawArrays(gl!.POINTS, 0, n);
    }
    function loop() {
      if (still) return;
      const step = (now: number) => {
        raf = 0; if (!alive) return;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; t += dt;
        yaw += dt * 0.004;
        look = [look[0] + (target[0] - look[0]) * Math.min(1, dt * 1.5), look[1] + (target[1] - look[1]) * Math.min(1, dt * 1.5)];
        draw();
        if (!document.hidden) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    const onVis = () => { if (!document.hidden && !raf) { last = 0; loop(); } };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      alive = false; cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  return <canvas ref={cv} className="absolute inset-0 h-full w-full" />;
}
