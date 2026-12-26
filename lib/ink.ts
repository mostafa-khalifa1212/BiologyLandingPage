// A tiny ink-drawing engine: every line on the site is "drawn" with a wobbly brush, from the same few functions.
export type P = [number, number];
export const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const f = (v: number) => String(Math.round(v * 10) / 10);

/** Smooth random wobble between -1 and 1. */
function wob(seed: number) {
  const r = rng(seed * 7919 + 13), v = Array.from({ length: 64 }, () => r() * 2 - 1);
  return (x: number) => { const i = Math.floor(x), t = x - i, k = t * t * (3 - 2 * t); return v[i & 63] * (1 - k) + v[(i + 1) & 63] * k; };
}
/** Catmull-Rom through the points, sampled every few pixels. */
export function curve(p: P[], step = 5, closed = false): P[] {
  const n = p.length, out: P[] = [];
  if (n < 3 && !closed) {
    const [a, b] = p, m = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let i = 0; i <= m; i++) out.push([a[0] + ((b[0] - a[0]) * i) / m, a[1] + ((b[1] - a[1]) * i) / m]);
    return out;
  }
  const at = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], m = Math.max(1, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let j = 0; j < m; j++) {
      const t = j / m, q = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      out.push([q(0), q(1)]);
    }
  }
  out.push(at(closed ? 0 : n - 1));
  if (closed) out.push(...out.slice(1, 1 + Math.max(1, Math.round(out.length * 0.06)))); // the pen overshoots where the loop meets
  return out;
}
/** One brush stroke as a filled shape: thick in the middle, thin at the ends, never quite straight. */
export function brush(line: P[], w: number, seed: number, amp = 1): string {
  const a = wob(seed), b = wob(seed + 31), c = wob(seed + 57), n = line.length, L: string[] = [], R: string[] = [];
  let s = 0;
  for (let i = 0; i < n; i++) {
    const p = line[i], q = line[Math.min(n - 1, i + 1)], o = line[Math.max(0, i - 1)];
    if (i) s += Math.hypot(p[0] - o[0], p[1] - o[1]);
    let tx = q[0] - o[0], ty = q[1] - o[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const d = (a(s / 26) + b(s / 7) * 0.28) * amp, e = i / (n - 1 || 1);
    const h = (w / 2) * (0.72 + 0.42 * c(s / 17) + 0.2 * b(s / 3.5)) * Math.min(1, 0.28 + 5 * Math.min(e, 1 - e));
    const x = p[0] - ty * d, y = p[1] + tx * d;
    L.push(f(x - ty * h) + ' ' + f(y + tx * h)); R.push(f(x + ty * h) + ' ' + f(y - tx * h));
  }
  return 'M' + L.join('L') + 'L' + R.reverse().join('L') + 'Z';
}
export const ring = (x: number, y: number, rx: number, ry = rx, turn = 0, n = 10): P[] =>
  Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + turn; return [x + rx * Math.cos(a), y + ry * Math.sin(a)] as P; });
export const poly = (p: P[]) => 'M' + p.map((q) => f(q[0]) + ' ' + f(q[1])).join('L') + 'Z';
export const spin = (p: P[], deg: number, cx = 0, cy = 0, dx = 0, dy = 0): P[] => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return p.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s + dx, cy + (x - cx) * s + (y - cy) * c + dy]);
};
/** Shading strokes down one side of an ellipse. */
export function hatch(x: number, y: number, rx: number, ry: number, gap: number, from: number, seed: number, w = 1): string {
  const r = rng(seed), d: string[] = [];
  for (let t = -1; t <= 1; t += gap / rx) {
    const half = Math.sqrt(Math.max(0, 1 - t * t)); if (half < 0.15) continue;
    const top = y + ry * Math.max(-half, from + 0.35 * (1 - t) - 0.3 + r() * 0.16), bot = y + ry * (half - 0.05);
    if (bot - top < 3) continue;
    d.push(brush(curve([[x + rx * t + 2.4, top], [x + rx * t - 1.4, bot]], 5), w, seed + d.length, 0.5));
  }
  return d.join('');
}
export function dots(n: number, seed: number, put: (r: () => number) => [number, number, number] | null): string {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) { const q = put(r); if (q) s += `M${f(q[0] - q[2])} ${f(q[1])}a${f(q[2])} ${f(q[2])} 0 1 0 ${f(q[2] * 2)} 0a${f(q[2])} ${f(q[2])} 0 1 0 ${f(-q[2] * 2)} 0`; }
  return s;
}
