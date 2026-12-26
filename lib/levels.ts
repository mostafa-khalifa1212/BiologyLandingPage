// The seven microscope views, drawn like a biology student's specimen drawings: ink on cream, stained orange.
import { brush, curve, dots, hatch, poly, ring, rng, spin, type P } from './ink';

const INK = '#16120e', OR = '#ff5a0a', WASH = '#ffc7a3', PALE = '#ece2d4', FIELD = '#f8f2e8';
const fill = (d: string, c = INK, o = 1) => `<path d="${d}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
const wrap = (inner: string) => `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="200" fill="${FIELD}"/>${inner}</svg>`;
const blob = (x: number, y: number, r: number, ry: number, seed: number, k = 0.08, n = 12): P[] => { const q = rng(seed); return ring(x, y, r, ry, q() * 6, n).map(([a, b]) => { const j = 1 + (q() - 0.5) * 2 * k; return [x + (a - x) * j, y + (b - y) * j]; }); };
const loop = (p: P[], w: number, seed: number, amp = 0.7) => brush(curve(p, Math.min(4, Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / 3), true), w, seed, amp);
const line = (p: P[], w: number, seed: number, amp = 0.7) => brush(curve(p, 4), w, seed, amp);
const area = (p: P[]) => poly(curve(p, 5, true));

function tissue() {
  const r = rng(8), C = 9, R = 9, V: P[][] = [];
  for (let j = 0; j <= R * 2 + 2; j++) { V.push([]); for (let i = 0; i <= C + 1; i++) V[j].push([i * 27 - 24 + (((j >> 1) + (j & 1)) & 1 ? 13.5 : 0) + r() * 8 - 4, (j >> 1) * 23 + (j & 1 ? 8 : 0) - 20 + r() * 6 - 3]); }
  let ink = '', wash = '', nuc = '', st = '', k = 0;
  for (let j = 0; j < R * 2; j++) for (let i = 0; i <= C; i++) {
    const a = V[j][i];
    if (j & 1) { ink += line([a, V[j + 1][i]], 2, k++, 0.8); }
    else { const odd = ((j >> 1) & 1) === 1; ink += line([a, V[j + 1][i]], 2, k++, 0.8); const o = V[j + 1][odd ? i + 1 : i - 1]; if (o) ink += line([a, o], 2, k++, 0.8); }
  }
  for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) {
    const odd = j & 1, x = i * 27 - 24 + (odd ? 13.5 : 0) + r() * 4 - 2, y = j * 23 - 20 + 15 + r() * 3, hot = r() < 0.26;
    if (hot) wash += area(blob(x, y, 13, 13, i * 31 + j, 0.07, 6));
    nuc += loop(blob(x, y, 3.8, 3.2, i + j * 9, 0.1, 6), 1.5, k++, 0.3);
    st += dots(5, i * 7 + j, (q) => [x + (q() - 0.5) * 18, y + (q() - 0.5) * 18, 0.45 + q() * 0.45]);
  }
  return wrap(fill(wash, OR, 0.8) + fill(ink) + fill(nuc) + fill(st, INK, 0.7));
}

function mito(x: number, y: number, a: number, s: number, seed: number) {
  const o = spin(ring(x, y, 17 * s, 9 * s), a, x, y), c = spin([[x - 12 * s, y + 3 * s], [x - 9 * s, y - 5 * s], [x - 6 * s, y + 5 * s], [x - 2 * s, y - 5 * s], [x + 2 * s, y + 5 * s], [x + 6 * s, y - 5 * s], [x + 9 * s, y + 4 * s], [x + 12 * s, y - 2 * s]], a, x, y);
  return fill(area(o), WASH) + fill(loop(o, 2.2, seed) + line(c, 1.5, seed + 1, 0.4));
}
function cell() {
  const m = blob(100, 100, 92, 84, 4, 0.045, 14), q = rng(3);
  let s = fill(area(m), '#fffaf2') + fill(loop(m, 4.4, 1, 1.4) + loop(m.map(([x, y]) => [100 + (x - 100) * 0.95, 100 + (y - 100) * 0.945]), 1.3, 2, 0.8));
  let er = '';
  for (let k = 0; k < 4; k++) { const R = 46 + k * 7, a0 = 1.9 + q() * 0.3, a1 = 4.3 - q() * 0.4; er += line(Array.from({ length: 8 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / 7; return [88 + R * Math.cos(a), 98 + R * 0.95 * Math.sin(a)] as P; }), 1.9, 20 + k, 1.3); }
  s += fill(er) + fill(dots(46, 6, (r) => { const a = 1.9 + r() * 2.3, R = 43 + ((r() * 4) | 0) * 7 + r() * 2; return [88 + R * Math.cos(a), 98 + R * 0.95 * Math.sin(a), 1]; }));
  const n = blob(92, 98, 33, 32, 9, 0.03);
  s += fill(area(n), OR) + fill(loop(n, 3, 5, 0.8) + hatch(92, 98, 31, 30, 5, 0.1, 40, 1.3)) + fill(area(ring(99, 90, 9.5)), INK);
  s += mito(150, 62, 24, 1, 61) + mito(44, 146, -32, 0.9, 63) + mito(146, 144, 58, 1.05, 65) + mito(62, 38, -18, 0.85, 67);
  for (let k = 0; k < 4; k++) s += fill(line([[140 + k * 5, 82 + k * 3], [150 + k * 5, 96], [141 + k * 5, 112 - k * 2]], 2.2, 80 + k, 0.8));
  s += fill([[171, 104, 3.6], [112, 166, 5], [92, 172, 3], [122, 30, 4], [30, 112, 3.6], [172, 120, 2.6]].map(([x, y, r], i) => loop(ring(x, y, r, r, 0, 6), 1.5, 90 + i, 0.3)).join(''));
  return wrap(s + fill(dots(110, 12, (r) => { const a = r() * 6.3, R = 40 + r() * 42; return [100 + R * Math.cos(a), 100 + R * 0.9 * Math.sin(a), 0.4 + r() * 0.6]; }), INK, 0.6));
}
function nucleus() {
  const q = rng(5), o = blob(100, 100, 87, 86, 3, 0.02, 14), inn = o.map(([x, y]) => [100 + (x - 100) * 0.92, 100 + (y - 100) * 0.92] as P);
  let s = fill(area(o), WASH) + fill(area(inn), '#fff6ea') + fill(loop(o, 3.4, 1, 1) + loop(inn, 2.4, 2, 0.9));
  for (let i = 0; i < 15; i++) { const a = (i / 15) * 6.283 + 0.1, x = 100 + 83.5 * Math.cos(a), y = 100 + 82.5 * Math.sin(a); s += fill(area(ring(x, y, 5.4, 5.4, 0, 6)), FIELD) + fill(loop(ring(x, y, 4.6, 4.6, 0, 6), 1.6, 20 + i, 0.3)); }
  let c = '';
  for (let k = 0; k < 24; k++) { let a = q() * 6.283; const d = Math.sqrt(q()) * 60; let x = 100 + d * Math.cos(a), y = 100 + d * Math.sin(a); const p: P[] = [[x, y]]; for (let j = 0; j < 7; j++) { a += (q() - 0.5) * 2.6; x += 11 * Math.cos(a); y += 11 * Math.sin(a); const R = Math.hypot(x - 100, y - 100); if (R > 68) { x = 100 + ((x - 100) * 66) / R; y = 100 + ((y - 100) * 66) / R; a += 2; } p.push([x, y]); } c += line(p, 1.8 + q() * 1.6, 50 + k, 0.9); }
  const n = blob(116, 86, 22, 21, 8, 0.05);
  return wrap(s + fill(c, INK, 0.86) + fill(area(n), OR) + fill(loop(n, 2.8, 6, 0.9) + hatch(116, 86, 20, 19, 4.4, 0, 70, 1.3)) + fill(dots(90, 4, (r) => { const a = r() * 6.3, R = Math.sqrt(r()) * 74; return [100 + R * Math.cos(a), 100 + R * Math.sin(a), 0.5 + r() * 0.8]; }), INK, 0.7));
}
function chromosome() {
  let s = '';
  const arm = (d: number, seed: number) => {
    const L: P[] = [[84, 24], [92, 12], [108, 12], [116, 24], [115, 60], [108, 92], [108, 108], [116, 142], [117, 176], [108, 188], [92, 188], [83, 176], [85, 142], [92, 108], [92, 92], [85, 60]];
    const p = spin(L, d, 100, 100); let b = '';
    for (const [y, h] of [[30, 7], [46, 4], [58, 9], [76, 4], [122, 4], [134, 9], [152, 5], [166, 8]]) b += poly(curve(spin([[86, y], [100, y + 2], [114, y], [114, y + h], [100, y + h + 2], [86, y + h]], d, 100, 100), 5, true));
    let c = ''; for (let k = 0; k < 11; k++) { const y = 20 + k * 16; if (Math.abs(y - 100) > 16) c += line(spin([[106, y], [114, y + 7]], d, 100, 100), 1.4, seed + k, 0.4); }
    return fill(area(p), '#fff8ee') + fill(b, OR, 0.92) + fill(loop(p, 3.4, seed, 1.1) + c);
  };
  s += arm(-25, 11) + arm(25, 41) + fill(area(blob(100, 100, 14, 10, 3)), INK);
  return wrap(fill(dots(260, 9, (r) => { const x = r() * 200, y = r() * 200; return [x, y, 0.4 + r() * 0.9]; }), INK, 0.35) + s);
}
function helix() {
  // drawn along x, then tilted
  const A = (x: number) => 100 + 44 * Math.sin(x / 21), B = (x: number) => 100 - 44 * Math.sin(x / 21), T = (p: P[]) => spin(p, -28, 100, 100);
  const rib = (F: (x: number) => number, a: number, b: number): P[] => { const o: P[] = []; for (let x = a; x <= b; x += 4) o.push([x, F(x)]); return o; };
  const band = (F: (x: number) => number, a: number, b: number, c: string, seed: number) => { const t = rib(F, a, b), e = t.map(([x, y]) => [x + 9, y + 1] as P); return fill(poly(T([...t, ...[...e].reverse()])), c) + fill(brush(T(t), 2.4, seed, 0.5) + brush(T(e), 2, seed + 1, 0.5)); };
  let g = '', back = '', front = '', k = 0;
  for (let x = -36; x < 240; x += 9.4) { const y1 = A(x), y2 = B(x); if (Math.abs(y1 - y2) > 12) { const m = (y1 + y2) / 2 + (k % 3 - 1) * 3; g += fill(brush(curve(T([[x + 4, y1], [x + 4, m]]), 5), 4.4, 100 + k, 0.4), k % 2 ? OR : INK) + fill(brush(curve(T([[x + 4, m], [x + 4, y2]]), 5), 4.4, 200 + k, 0.4), k % 2 ? INK : OR); } k++; }
  const h = Math.PI * 21; // half a turn
  for (let i = -1; i < 5; i++) { const a = i * h - h / 2, b = a + h; const up = i & 1; back += band(up ? A : B, a, b, PALE, 300 + i * 4); front += band(up ? B : A, a, b, '#fffaf2', 340 + i * 4); }
  return wrap(fill(dots(160, 2, (r) => [r() * 200, r() * 200, 0.4 + r() * 0.7]), INK, 0.35) + back + g + front);
}
function bases() {
  const L: [string, string][] = [['A', 'T'], ['G', 'C'], ['T', 'A'], ['C', 'G'], ['A', 'T'], ['G', 'C']];
  let s = '';
  for (const [x, k] of [[24, 1], [176, 2]]) s += fill(poly(curve([[x - 8, -8], [x - 6, 60], [x - 9, 140], [x - 7, 208], [x + 7, 208], [x + 9, 140], [x + 6, 60], [x + 8, -8]], 6, true)), PALE) + fill(line([[x - 8, -8], [x - 6, 60], [x - 9, 140], [x - 7, 208]], 3, k, 1) + line([[x + 8, -8], [x + 6, 60], [x + 9, 140], [x + 7, 208]], 3, k + 5, 1));
  L.forEach(([a, b], i) => {
    const y = 6 + i * 33, big = (c: string) => c === 'A' || c === 'G', mid = big(a) ? 110 : 90;
    const side = (c: string, x0: number, x1: number, seed: number) => { const e = x1 > x0 ? 1 : -1, p: P[] = [[x0, y + 1], [x1 - 6 * e, y], [x1, y + 6], [x1 - (big(c) ? 7 : -1) * e, y + 12], [x1, y + 18], [x1 - 6 * e, y + 24], [x0, y + 23]], o = big(c) ? OR : '#fffaf2';
      const edge = p.flatMap((q, j) => (j < p.length - 1 ? [brush(curve([q, p[j + 1]], 4), 2.3, seed + j, 0.5)] : [])).join('');
      return fill(poly(p), o) + fill(edge) + `<text x="${(x0 + x1) / 2 - 2 * e}" y="${y + 19.5}" text-anchor="middle" font-family="var(--hand)" font-size="22" fill="${INK}">${c}</text>`; };
    s += side(a, 32, mid - 5, 10 + i * 20) + side(b, 168, mid + 5, 20 + i * 20);
    for (const t of a === 'A' || a === 'T' ? [7, 17] : [4.5, 12, 19.5]) s += fill(dots(3, i, () => null) + brush(curve([[mid - 5.5, y + t], [mid - 1.5, y + t]], 2), 1.8, i, 0.1) + brush(curve([[mid + 1.5, y + t], [mid + 5.5, y + t]], 2), 1.8, i, 0.1));
  });
  return wrap(s);
}
function atoms() {
  // adenine: six-ring plus five-ring, nitrogens stained
  const H: P[] = ring(80, 112, 33, 33, Math.PI / 6, 6), A = H[5], B = H[0];
  const pts: P[] = [...H, [A[0] + 31, A[1] - 10], [A[0] + 50, (A[1] + B[1]) / 2], [B[0] + 31, B[1] + 10], [H[4][0], H[4][1] - 32], [H[4][0] - 19, H[4][1] - 47], [H[4][0] + 19, H[4][1] - 47]];
  const E = ['C', 'N', 'C', 'N', 'C', 'C', 'N', 'C', 'N', 'N', 'H', 'H'], dbl = new Set(['0-5', '1-2', '3-4', '6-7']);
  const bonds = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 5], [5, 6], [6, 7], [7, 8], [8, 0], [4, 9], [9, 10], [9, 11]];
  let s = fill(dots(200, 21, (r) => [r() * 200, r() * 200, 0.4 + r() * 0.8]), INK, 0.35);
  bonds.forEach(([i, j], k) => { const p = pts[i], q = pts[j], l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (-(q[1] - p[1]) / l) * 3, ny = ((q[0] - p[0]) / l) * 3; s += dbl.has(`${i}-${j}`) ? fill(brush(curve([[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny]], 4), 2.6, k, 0.4) + brush(curve([[p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny]], 4), 2.6, k + 40, 0.4)) : fill(brush(curve([p, q], 4), 3.4, k, 0.5)); });
  pts.forEach((p, i) => { const R = E[i] === 'H' ? 8.5 : 12.5, o = blob(p[0], p[1], R, R, i + 3, 0.03, 8); s += fill(area(o), E[i] === 'N' ? OR : E[i] === 'H' ? '#fffaf2' : PALE) + fill(loop(o, 2.5, 60 + i, 0.5) + hatch(p[0], p[1], R - 1.5, R - 1.5, 3.4, 0.3, 80 + i * 9, 1)) + `<text x="${p[0]}" y="${p[1] + R * 0.42}" text-anchor="middle" font-family="var(--hand)" font-size="${R * 1.45}" fill="${INK}">${E[i]}</text>`; });
  return wrap(s);
}

const DEFS: [string, string, () => string][] = [
  ['Tissue', '×10', tissue], ['Cell', '×100', cell], ['Nucleus', '×1,000', nucleus], ['Chromosome', '×10,000', chromosome],
  ['DNA helix', '×100,000', helix], ['Base pairs', '×1 million', bases], ['Atoms', '×10 million', atoms],
];
const cache: string[] = [];
export const LEVELS = DEFS.map(([n, m]) => ({ n, m }));
export const levelSvg = (i: number) => cache[i] || (cache[i] = DEFS[i][2]());

/** The objective lenses on the turret. */
export const LENS = [
  { s: '×10' }, { s: '×100' }, { s: '×1k' }, { s: '×10k' }, { s: '×100k' }, { s: '×1M' }, { s: '×10M' },
];
/** Points needed to reach each lens. */
export const LENS_MIN = [0, 20, 35, 50, 62, 75, 95];
export const reachOf = (points: number) => LENS_MIN.reduce((r, m, i) => (points >= m ? i : r), 0);
/** Under 20 points the slide never comes into focus. */
export const focusOf = (points: number) => (points >= 20 ? 0 : 6);
