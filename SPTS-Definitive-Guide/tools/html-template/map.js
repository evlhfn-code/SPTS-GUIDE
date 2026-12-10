/* The Definitive SPTS Encyclopedia: 3D world map. WebGL 1, no libraries, works offline.
   Positions are approximate (see research/map-layout.md); nothing is to scale. */
(function () {
  'use strict';
  const doc = document;
  const root = doc.documentElement;
  const $ = (s, r) => (r || doc).querySelector(s);
  const $$ = (s, r) => Array.from((r || doc).querySelectorAll(s));
  const DATA = JSON.parse($('#map-data').textContent);
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } },
  };
  // "Pause motion" (WCAG 2.2.2): the water, clouds and spinning things stop and the camera jumps
  // instead of flying. On by default when the device asks for reduced motion; the choice is kept.
  const savedStill = store.get('spts-map-still');
  let still = savedStill === null ? REDUCED : savedStill === '1';

  /* ---------- Theme (shared with the guide) ---------- */
  let theme = root.getAttribute('data-theme') ||
    (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);
  $('#theme-btn').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    store.set('spts-theme', theme);
  });

  /* ---------- Places list (works without WebGL too) ---------- */
  const PLACES = DATA.places.concat(DATA.landmarks.filter(l => l.pos));
  const BY_ID = new Map(PLACES.map(p => [p.id, p]));
  const details = new Map($$('details.place').map(d => [d.dataset.id, d]));
  const live = $('#map-live');
  const say = msg => { live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 30); };

  /* ---------- Math ---------- */
  const DEG = Math.PI / 180;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const scl = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
  function perspective(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
  }
  function lookAt(eye, at, up) {
    const z = norm(sub(eye, at)), x = norm(cross(up, z)), y = cross(z, x);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
  }
  function mul4(a, b) {
    const o = new Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  }
  function inv4(m) {
    const a = m, o = new Array(16);
    o[0] = a[5] * a[10] * a[15] - a[5] * a[11] * a[14] - a[9] * a[6] * a[15] + a[9] * a[7] * a[14] + a[13] * a[6] * a[11] - a[13] * a[7] * a[10];
    o[4] = -a[4] * a[10] * a[15] + a[4] * a[11] * a[14] + a[8] * a[6] * a[15] - a[8] * a[7] * a[14] - a[12] * a[6] * a[11] + a[12] * a[7] * a[10];
    o[8] = a[4] * a[9] * a[15] - a[4] * a[11] * a[13] - a[8] * a[5] * a[15] + a[8] * a[7] * a[13] + a[12] * a[5] * a[11] - a[12] * a[7] * a[9];
    o[12] = -a[4] * a[9] * a[14] + a[4] * a[10] * a[13] + a[8] * a[5] * a[14] - a[8] * a[6] * a[13] - a[12] * a[5] * a[10] + a[12] * a[6] * a[9];
    o[1] = -a[1] * a[10] * a[15] + a[1] * a[11] * a[14] + a[9] * a[2] * a[15] - a[9] * a[3] * a[14] - a[13] * a[2] * a[11] + a[13] * a[3] * a[10];
    o[5] = a[0] * a[10] * a[15] - a[0] * a[11] * a[14] - a[8] * a[2] * a[15] + a[8] * a[3] * a[14] + a[12] * a[2] * a[11] - a[12] * a[3] * a[10];
    o[9] = -a[0] * a[9] * a[15] + a[0] * a[11] * a[13] + a[8] * a[1] * a[15] - a[8] * a[3] * a[13] - a[12] * a[1] * a[11] + a[12] * a[3] * a[9];
    o[13] = a[0] * a[9] * a[14] - a[0] * a[10] * a[13] - a[8] * a[1] * a[14] + a[8] * a[2] * a[13] + a[12] * a[1] * a[10] - a[12] * a[2] * a[9];
    o[2] = a[1] * a[6] * a[15] - a[1] * a[7] * a[14] - a[5] * a[2] * a[15] + a[5] * a[3] * a[14] + a[13] * a[2] * a[7] - a[13] * a[3] * a[6];
    o[6] = -a[0] * a[6] * a[15] + a[0] * a[7] * a[14] + a[4] * a[2] * a[15] - a[4] * a[3] * a[14] - a[12] * a[2] * a[7] + a[12] * a[3] * a[6];
    o[10] = a[0] * a[5] * a[15] - a[0] * a[7] * a[13] - a[4] * a[1] * a[15] + a[4] * a[3] * a[13] + a[12] * a[1] * a[7] - a[12] * a[3] * a[5];
    o[14] = -a[0] * a[5] * a[14] + a[0] * a[6] * a[13] + a[4] * a[1] * a[14] - a[4] * a[2] * a[13] - a[12] * a[1] * a[6] + a[12] * a[2] * a[5];
    o[3] = -a[1] * a[6] * a[11] + a[1] * a[7] * a[10] + a[5] * a[2] * a[11] - a[5] * a[3] * a[10] - a[9] * a[2] * a[7] + a[9] * a[3] * a[6];
    o[7] = a[0] * a[6] * a[11] - a[0] * a[7] * a[10] - a[4] * a[2] * a[11] + a[4] * a[3] * a[10] + a[8] * a[2] * a[7] - a[8] * a[3] * a[6];
    o[11] = -a[0] * a[5] * a[11] + a[0] * a[7] * a[9] + a[4] * a[1] * a[11] - a[4] * a[3] * a[9] - a[8] * a[1] * a[7] + a[8] * a[3] * a[5];
    o[15] = a[0] * a[5] * a[10] - a[0] * a[6] * a[9] - a[4] * a[1] * a[10] + a[4] * a[2] * a[9] + a[8] * a[1] * a[6] - a[8] * a[2] * a[5];
    const det = a[0] * o[0] + a[1] * o[4] + a[2] * o[8] + a[3] * o[12];
    if (!det) return null;
    for (let i = 0; i < 16; i++) o[i] /= det;
    return o;
  }
  const xform = (m, p) => [
    m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12] * p[3], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13] * p[3],
    m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14] * p[3], m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15] * p[3]];
  const model = (t, yaw, s) => {
    const c = Math.cos(yaw || 0), si = Math.sin(yaw || 0), k = s || 1;
    return [c * k, 0, -si * k, 0, 0, k, 0, 0, si * k, 0, c * k, 0, t[0], t[1], t[2], 1];
  };
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const col = (hex, e) => [parseInt(hex.slice(1, 3), 16) / 255, parseInt(hex.slice(3, 5), 16) / 255, parseInt(hex.slice(5, 7), 16) / 255, e || 0];
  const shade = (c, k) => [c[0] * k, c[1] * k, c[2] * k, c[3]];

  /* ---------- Polygons ---------- */
  const W = DATA.world;
  function inPoly(x, z, P) {
    let inside = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[i], b = P[j];
      if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
    }
    return inside;
  }
  function centroid(P) {
    let A = 0, cx = 0, cz = 0;
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], f = a[0] * b[1] - b[0] * a[1];
      A += f; cx += (a[0] + b[0]) * f; cz += (a[1] + b[1]) * f;
    }
    return [cx / (3 * A), cz / (3 * A)];
  }
  const scalePoly = (P, k) => { const c = centroid(P); return P.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]); };
  function triangulate(P) { // ear clipping; returns index triples
    const n = P.length; let area = 0;
    for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
    const idx = []; for (let i = 0; i < n; i++) idx.push(i);
    if (area < 0) idx.reverse();
    const out = []; let guard = 0;
    const inTri = (p, a, b, c) => {
      const d1 = (p[0] - b[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (p[1] - b[1]);
      const d2 = (p[0] - c[0]) * (b[1] - c[1]) - (b[0] - c[0]) * (p[1] - c[1]);
      const d3 = (p[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (p[1] - a[1]);
      return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
    };
    while (idx.length > 3 && guard++ < 10000) {
      let cut = false;
      for (let i = 0; i < idx.length; i++) {
        const i0 = idx[(i + idx.length - 1) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length];
        const a = P[i0], b = P[i1], c = P[i2];
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) <= 0) continue;
        if (idx.some(j => j !== i0 && j !== i1 && j !== i2 && inTri(P[j], a, b, c))) continue;
        out.push([i0, i1, i2]); idx.splice(i, 1); cut = true; break;
      }
      if (!cut) break;
    }
    if (idx.length === 3) out.push(idx.slice());
    return out;
  }
  function blob(cx, cz, r, n, seed, wob) { // an irregular round outline
    const R = rng(seed), out = [];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = 1 + (R() - 0.5) * (wob || 0.35); out.push([cx + Math.cos(a) * r * k, cz + Math.sin(a) * r * k]); }
    return out;
  }

  /* ---------- Mesh building ---------- */
  class Mesh {
    constructor(occ = true) { this.v = []; this.occ = occ ? [] : null; }
    solid(min, max) { if (this.occ && max[1] - min[1] > 2.5) this.occ.push([min, max]); }
    tri(a, b, c, k) {
      const n = norm(cross(sub(b, a), sub(c, a)));
      this.v.push(a[0], a[1], a[2], n[0], n[1], n[2], k[0], k[1], k[2], k[3],
        b[0], b[1], b[2], n[0], n[1], n[2], k[0], k[1], k[2], k[3],
        c[0], c[1], c[2], n[0], n[1], n[2], k[0], k[1], k[2], k[3]);
    }
    quad(a, b, c, d, k) { this.tri(a, b, c, k); this.tri(a, c, d, k); }
    box(cx, y0, cz, w, h, d, k, yaw, top) {
      const c = Math.cos(yaw || 0), s = Math.sin(yaw || 0), hw = w / 2, hd = d / 2;
      const P = (x, y, z) => [cx + x * c + z * s, y, cz - x * s + z * c];
      const y1 = y0 + h;
      const p = [P(-hw, y0, -hd), P(hw, y0, -hd), P(hw, y0, hd), P(-hw, y0, hd), P(-hw, y1, -hd), P(hw, y1, -hd), P(hw, y1, hd), P(-hw, y1, hd)];
      if (this.occ) { const xs = p.map(q => q[0]), zs = p.map(q => q[2]); this.solid([Math.min(...xs), y0, Math.min(...zs)], [Math.max(...xs), y1, Math.max(...zs)]); }
      this.quad(p[4], p[5], p[6], p[7], top || k);
      this.quad(p[0], p[1], p[5], p[4], k); this.quad(p[1], p[2], p[6], p[5], shade(k, 0.94));
      this.quad(p[2], p[3], p[7], p[6], k); this.quad(p[3], p[0], p[4], p[7], shade(k, 0.94));
      this.quad(p[0], p[3], p[2], p[1], shade(k, 0.7));
    }
    beam(a, b, t, k) { // a square bar from a to b
      const d = sub(b, a), L = Math.hypot(d[0], d[1], d[2]); if (!L) return;
      const f = scl(d, 1 / L), up = Math.abs(f[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      const r = scl(norm(cross(f, up)), t / 2), u = scl(norm(cross(r, f)), t / 2);
      const c = [add(add(a, r), u), add(sub(a, r), u), sub(sub(a, r), u), sub(add(a, r), u)];
      const e = c.map(p => add(p, d));
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(c[i], c[j], e[j], e[i], k); }
    }
    prism(P, y0, y1, top, side) {
      for (const [i, j, l] of triangulate(P)) this.tri([P[i][0], y1, P[i][1]], [P[j][0], y1, P[j][1]], [P[l][0], y1, P[l][1]], top);
      if (side) for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[(i + 1) % P.length];
        this.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], side);
      }
    }
    frustum(cx, y0, cz, r0, r1, h, n, k, topK, seed, wob) {
      const R = seed ? rng(seed) : null, ring0 = [], ring1 = [];
      if (this.occ) { const r = Math.max(r0, r1) * 0.72; this.solid([cx - r, Math.min(y0, y0 + h), cz - r], [cx + r, Math.max(y0, y0 + h), cz + r]); }
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2, j0 = R ? 1 + (R() - 0.5) * wob : 1, j1 = R ? 1 + (R() - 0.5) * wob : 1;
        ring0.push([cx + Math.cos(a) * r0 * j0, y0, cz + Math.sin(a) * r0 * j0]);
        ring1.push([cx + Math.cos(a) * r1 * j1, y0 + h, cz + Math.sin(a) * r1 * j1]);
      }
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, kk = i % 2 ? k : shade(k, 0.93);
        if (r1 > 0) this.quad(ring0[i], ring0[j], ring1[j], ring1[i], kk); else this.tri(ring0[i], ring0[j], ring1[i], kk);
        if (topK && r1 > 0) this.tri([cx, y0 + h, cz], ring1[i], ring1[j], topK);
      }
      return ring1;
    }
    sphere(cx, cy, cz, sx, sy, sz, k, detail, seed, wob) {
      const t = (1 + Math.sqrt(5)) / 2;
      let V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(norm);
      let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
      for (let d = 0; d < (detail || 0); d++) {
        const cache = new Map(), NF = [];
        const mid = (i, j) => { const key = i < j ? i + '_' + j : j + '_' + i; if (!cache.has(key)) { V.push(norm(scl(add(V[i], V[j]), 0.5))); cache.set(key, V.length - 1); } return cache.get(key); };
        for (const [a, b, c] of F) { const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a); NF.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); }
        F = NF;
      }
      const R = seed ? rng(seed) : null;
      if (this.occ) this.solid([cx - sx * 0.8, cy - sy * 0.8, cz - sz * 0.8], [cx + sx * 0.8, cy + sy * 0.8, cz + sz * 0.8]);
      const P = V.map(v => { const j = R ? 1 + (R() - 0.5) * wob : 1; return [cx + v[0] * sx * j, cy + v[1] * sy * j, cz + v[2] * sz * j]; });
      for (const [a, b, c] of F) this.tri(P[a], P[b], P[c], typeof k === 'function' ? k(V[a]) : k);
    }
    ring(cx, cy, cz, r0, r1, n, k, tx, tz, arc) {
      const pts = (r, a) => { let x = Math.cos(a) * r, y = 0, z = Math.sin(a) * r;
        const y1 = y * Math.cos(tx) - z * Math.sin(tx), z1 = y * Math.sin(tx) + z * Math.cos(tx); y = y1; z = z1;
        const x2 = x * Math.cos(tz) - y * Math.sin(tz), y2 = x * Math.sin(tz) + y * Math.cos(tz);
        return [cx + x2, cy + y2, cz + z]; };
      const end = (arc || 1) * Math.PI * 2;
      for (let i = 0; i < n; i++) {
        const a = i / n * end, b = (i + 1) / n * end;
        this.quad(pts(r0, a), pts(r1, a), pts(r1, b), pts(r0, b), k);
      }
    }
    tree(x, y, z, s, leaf, trunk, R, kind) {
      this.box(x, y, z, 1.6 * s, 4 * s, 1.6 * s, trunk);
      if (kind === 'pine') {
        this.frustum(x, y + 3 * s, z, 5.5 * s, 0, 7 * s, 6, leaf);
        this.frustum(x, y + 7 * s, z, 4 * s, 0, 6 * s, 6, shade(leaf, 1.08));
      } else {
        const r = (4.2 + R() * 1.6) * s;
        this.sphere(x, y + 4 * s + r * 0.7, z, r, r * 0.85, r, leaf, 0, R() * 1e9, 0.25);
      }
    }
    cloud(cx, cy, cz, r, k, R, puffs) {
      for (let i = 0; i < (puffs || 7); i++) {
        const a = R() * Math.PI * 2, d = R() * r * 0.55, pr = r * (0.38 + R() * 0.3);
        this.sphere(cx + Math.cos(a) * d, cy + (R() - 0.3) * pr * 0.3, cz + Math.sin(a) * d, pr, pr * 0.45, pr, k, 1, R() * 1e9, 0.15);
      }
    }
  }

  /* ---------- Colours ---------- */
  const K = {
    grass: col('#5f9d3f'), grassDark: col('#4b8434'), rockSide: col('#77705f'), asphalt: col('#5d6168'), walk: col('#a9aba6'),
    sand: col('#e6d3a3'), sandDark: col('#d6bf88'), leaf: col('#3f8a3a'), leafDark: col('#2c5e2e'), trunk: col('#6b4a2e'),
    brick: col('#9c5a43'), brick2: col('#b46c4f'), beige: col('#d8c7a6'), grey: col('#9ea3a8'), roof: col('#575c63'),
    white: col('#f2f4f6'), black: col('#1d2024'), steel: col('#26292e'), orange: col('#e07b28'), red: col('#c8342f'),
    window: col('#ffd98a', 0.6), glass: col('#8fa6b8', 0.12), green: col('#4fe08a', 0.9), lava: col('#ff6a1a', 1), lavaDark: col('#5a1c17'),
    ice: col('#ccc3da'), iceDark: col('#5a5470'), snow: col('#eef2f6'), cloud: col('#f4f6fa'), storm: col('#5c6068'),
    pillar: col('#6a4b33'), moss: col('#4f6d2f'), cyan: col('#7ff3ff', 0.95), temple: col('#2f5a54'), templeDark: col('#244641'),
    gold: col('#f4c542', 0.7), purple: col('#b479ff', 0.8), water: col('#9ff3ff', 0.85), torii: col('#d23b2a'),
  };

  /* ---------- WebGL ---------- */
  function fail(err) {
    if (err) console.error(err);
    root.classList.remove('has-webgl');
    root.classList.add('no-webgl');
    $('#fallback').hidden = false;
    $('#ctrl').hidden = true;
    $('#map-hint').hidden = true;
    $$('.pl-go').forEach(b => { b.hidden = true; });
    $('#pl-tip').textContent = 'Open a place to see its details.';
  }
  try { start(); } catch (err) { fail(err); }

  function start() {
  const canvas = $('#gl');
  const view = $('#view');
  let gl = null;
  try { gl = canvas.getContext('webgl', { antialias: true, alpha: false }) || canvas.getContext('experimental-webgl'); } catch (e) { gl = null; }
  if (!gl) { fail(); return; }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fail(); });
  root.classList.add('has-webgl');
  $('#ctrl').hidden = false;
  $$('.pl-go').forEach(b => { b.hidden = false; });
  $('#pl-tip').textContent = 'Open a place to see its details; it is also shown on the map.';

  const HI = 'precision ' + (gl.getShaderPrecisionFormat && gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT).precision > 0 ? 'highp' : 'mediump') + ' float;\n';
  const VS_LIT = `attribute vec3 aP; attribute vec3 aN; attribute vec4 aC;
uniform mat4 uVP; uniform mat4 uM; varying vec3 vW; varying vec3 vN; varying vec4 vC;
void main(){ vec4 w = uM * vec4(aP, 1.0); vW = w.xyz; vN = (uM * vec4(aN, 0.0)).xyz; vC = aC; gl_Position = uVP * w; }`;
  const FS_LIT = HI + `varying vec3 vW; varying vec3 vN; varying vec4 vC;
uniform vec3 uEye; uniform vec3 uSun; uniform vec3 uSunC; uniform vec3 uSkyC; uniform vec3 uGndC; uniform vec3 uFogC; uniform vec3 uTint;
uniform float uFog; uniform float uAlpha; uniform float uGlow; uniform float uHi;
void main(){
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float d = max(dot(n, uSun), 0.0);
  vec3 base = vC.rgb * uTint;
  vec3 c = base * (mix(uGndC, uSkyC, n.y * 0.5 + 0.5) + uSunC * d);
  float e = clamp(vC.a * uGlow, 0.0, 1.0);
  c = mix(c, base * 1.25, e);
  c += uHi * vec3(0.16, 0.2, 0.3);
  vec3 dv = (vW - uEye) * 0.001; float dist = length(dv) * 1000.0;
  float f = 1.0 - exp(-dist * uFog * exp(-max(vW.y, 0.0) / 700.0));
  c = mix(c, uFogC, clamp(f, 0.0, 1.0) * (1.0 - 0.7 * e));
  gl_FragColor = vec4(c, uAlpha);
}`;
  const VS_SKY = `attribute vec2 aQ; varying vec2 vQ; void main(){ vQ = aQ; gl_Position = vec4(aQ, 0.99999, 1.0); }`;
  const FS_SKY = HI + `varying vec2 vQ;
uniform vec3 uF; uniform vec3 uR; uniform vec3 uU; uniform vec2 uTan; uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uSun; uniform float uNight; uniform float uT;
void main(){
  vec3 dir = normalize(uF + vQ.x * uTan.x * uR + vQ.y * uTan.y * uU);
  float h = dir.y;
  vec3 c = h > 0.0 ? mix(uHor, uZen, pow(clamp(h, 0.0, 1.0), 0.6)) : mix(uHor, uHor * 0.9, clamp(-h * 4.0, 0.0, 1.0));
  float s = max(dot(dir, uSun), 0.0);
  c += (1.0 - uNight) * (pow(s, 800.0) * vec3(1.0, 0.95, 0.8) * 1.4 + pow(s, 10.0) * vec3(0.18, 0.15, 0.08));
  c += uNight * (smoothstep(0.9993, 0.9996, s) * vec3(0.85, 0.88, 0.95) + pow(s, 40.0) * vec3(0.05, 0.07, 0.12));
  if (uNight > 0.5 && h > 0.0) {
    vec3 q = dir * 150.0; vec3 cell = floor(q); vec3 fr = fract(q) - 0.5;
    float r = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    float tw = 0.7 + 0.3 * sin(uT * 1.7 + r * 40.0);
    c += step(0.993, r) * smoothstep(0.28, 0.0, length(fr)) * tw * smoothstep(0.0, 0.2, h) * vec3(0.95, 0.95, 1.0);
  }
  gl_FragColor = vec4(c, 1.0);
}`;
  const VS_WATER = `attribute vec3 aP; uniform mat4 uVP; varying vec3 vW; void main(){ vW = aP; gl_Position = uVP * vec4(aP, 1.0); }`;
  const FS_WATER = HI + `varying vec3 vW;
uniform vec3 uEye; uniform vec3 uSun; uniform vec3 uDeep; uniform vec3 uShal; uniform vec3 uSkyRef; uniform vec3 uFogC; uniform float uT; uniform float uFog; uniform float uSpec;
void main(){
  vec2 p = vW.xz;
  vec3 v = (uEye - vW) * 0.001; float dist = length(v) * 1000.0; v = normalize(v);
  vec2 d1 = vec2(0.8, 0.6), d2 = vec2(-0.45, 0.89), d3 = vec2(0.96, -0.28), d4 = vec2(-0.7, -0.71);
  float w1 = dot(p, d1) * 0.019 + uT * 0.7, w2 = dot(p, d2) * 0.031 - uT * 0.55;
  float w3 = dot(p, d3) * 0.053 + uT * 1.05, w4 = dot(p, d4) * 0.087 + uT * 1.4;
  float fade = clamp(1.0 - dist / 5200.0, 0.0, 1.0);
  vec2 g = (d1 * cos(w1) * 0.03 + d2 * cos(w2) * 0.024 + d3 * cos(w3) * 0.016 + d4 * cos(w4) * 0.01) * fade;
  vec3 n = normalize(vec3(g.x, 1.0, g.y));
  float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  float big = sin(p.x * 0.0021 + 1.3) * cos(p.y * 0.0027 - 0.4);
  vec3 c = mix(uShal, uDeep, 0.5 + 0.22 * big + 0.05 * (sin(w1) + sin(w2)) * fade);
  c = mix(c, uSkyRef, fres * 0.6);
  c += pow(max(dot(n, normalize(uSun + v)), 0.0), 220.0) * uSpec;
  float f = 1.0 - exp(-dist * uFog);
  gl_FragColor = vec4(mix(c, uFogC, clamp(f, 0.0, 1.0)), 1.0);
}`;
  const FS_PICK = `precision mediump float; uniform vec3 uId; void main(){ gl_FragColor = vec4(uId, 1.0); }`;

  function program(vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
    const a = {}, m = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES);
    for (let i = 0; i < m; i++) { const info = gl.getActiveAttrib(p, i); a[info.name] = gl.getAttribLocation(p, info.name); }
    return { p, u, a };
  }
  let LIT, SKY, WATER, PICK;
  try {
    LIT = program(VS_LIT, FS_LIT); SKY = program(VS_SKY, FS_SKY); WATER = program(VS_WATER, FS_WATER); PICK = program(VS_LIT, FS_PICK);
  } catch (e) { fail(); return; }

  /* ---------- Scene ---------- */
  const objects = []; // {id, buf, count, m, alpha, glow, tint, anim, sky, hi}
  function upload(mesh) {
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.v), gl.STATIC_DRAW);
    return { buf, count: mesh.v.length / 10 };
  }
  const OCC = []; // boxes that hide names in street view: {id, min, max}
  function addObj(mesh, opt) {
    if (!mesh.v.length) return null;
    const o = Object.assign({ id: null, m: model([0, 0, 0]), alpha: 1, tint: [1, 1, 1], sky: false, pickIndex: 0 }, opt, upload(mesh));
    objects.push(o);
    if (mesh.occ && o.alpha >= 1) { const t = [o.m[12], o.m[13], o.m[14]]; for (const [a, b] of mesh.occ) OCC.push({ id: o.id, min: add(a, t), max: add(b, t) }); }
    return o;
  }
  const anchors = new Map(); // place id -> label anchor [x, y, z]
  const subLabels = []; // smaller names shown close up: {text, pos, rank, id}

  function islandMesh(P, top, side, y1, shoal) {
    const m = new Mesh();
    m.prism(P, -8, y1, top, side);
    if (shoal) { const s = new Mesh(false); s.prism(scalePoly(P, shoal), 0, 0.8, col('#7fe3dc'), null); addObj(s, { alpha: 0.38 }); }
    return m;
  }

  function buildCity() {
    const P = W.city, R = rng(7), m = islandMesh(P, K.grass, K.rockSide, 4, 1.07);
    const inner = scalePoly(P, 0.84);
    m.prism(inner, 4, 4.3, K.asphalt, null);
    const ang = Math.atan2(W.bridge[1][0] - W.bridge[0][0], W.bridge[1][1] - W.bridge[0][1]);
    const ca = Math.cos(ang), sa = Math.sin(ang), c = centroid(P), step = 46;
    const keep = id => { const p = BY_ID.get(id); return p ? p.pos : null; };
    const reserved = ['park', 'rock', 'safe-zone', 'sath', 'leaderboards', 'gym', 'shop', 'diamond-motor', 'dst'].map(keep).filter(Boolean);
    for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) {
      const lx = i * step, lz = j * step, x = c[0] + lx * ca + lz * sa, z = c[1] - lx * sa + lz * ca;
      if (!inPoly(x, z, scalePoly(P, 0.78))) continue;
      const near = reserved.some(q => Math.hypot(q[0] - x, q[2] - z) < 34);
      m.box(x, 4.3, z, step - 12, 0.5, step - 12, K.walk, ang);
      if (near) continue;
      const n = 1 + Math.floor(R() * 3);
      for (let b = 0; b < n; b++) {
        const w = 10 + R() * 12, d = 10 + R() * 12, h = 10 + R() * (R() < 0.15 ? 40 : 22);
        const ox = (R() - 0.5) * (step - 14 - w), oz = (R() - 0.5) * (step - 14 - d);
        const bx = x + ox * ca + oz * sa, bz = z - ox * sa + oz * ca;
        const kk = [K.brick, K.brick2, K.beige, K.grey, col('#c99a6b'), col('#8d8f94')][Math.floor(R() * 6)];
        m.box(bx, 4.8, bz, w, h, d, kk, ang, K.roof);
        for (let y = 8.5; y < h - 2; y += 7) m.box(bx, 4.8 + y, bz, w + 0.3, 1.5, d + 0.3, R() < 0.35 ? K.window : K.glass, ang);
      }
    }
    const trees = new Mesh();
    for (let t = 0; t < 520; t++) {
      const x = c[0] + (R() - 0.5) * 560, z = c[1] + (R() - 0.5) * 460;
      if (!inPoly(x, z, P) || inPoly(x, z, scalePoly(P, 0.8))) continue;
      trees.tree(x, 4, z, 1 + R() * 0.5, R() < 0.5 ? K.leaf : K.leafDark, K.trunk, R);
    }
    addObj(m, {}); addObj(trees, {});
    anchors.set('city', [c[0], 70, c[1]]);
  }

  function buildIsland2() {
    const P = W.island2, R = rng(11), m = islandMesh(P, K.grass, K.rockSide, 4, 1.08);
    const [h0, h1] = W.harbour, hang = Math.atan2(h1[0] - h0[0], h1[1] - h0[1]);
    const hl = Math.hypot(h1[0] - h0[0], h1[1] - h0[1]), mid = [(h0[0] + h1[0]) / 2, (h0[1] + h1[1]) / 2];
    const nx = -Math.cos(hang), nz = Math.sin(hang); // across the quay, toward the island
    m.box(mid[0] + nx * 14, 4, mid[1] + nz * 14, 34, 1.2, hl, K.walk, hang);
    for (let i = 0; i < 3; i++) { // piers
      const t = (i + 0.5) / 3, px = h0[0] + (h1[0] - h0[0]) * t - nx * 26, pz = h0[1] + (h1[1] - h0[1]) * t - nz * 26;
      m.box(px, 1, pz, 30, 2.5, 8, K.grey, hang + Math.PI / 2);
    }
    for (let i = 0; i < 3; i++) { // gantry cranes
      const t = (i + 0.7) / 3.4, x = h0[0] + (h1[0] - h0[0]) * t, z = h0[1] + (h1[1] - h0[1]) * t;
      const k = i === 1 ? K.red : K.orange;
      for (const s of [-1, 1]) m.box(x + nx * 8 * s, 5, z + nz * 8 * s, 2.2, 34, 2.2, k);
      m.beam([x + nx * 12, 39, z + nz * 12], [x - nx * 34, 39, z - nz * 34], 2.4, k);
      m.box(x, 37, z, 4, 4, 4, k);
    }
    for (let i = 0; i < 4; i++) { const t = (i + 0.5) / 4, x = h0[0] + (h1[0] - h0[0]) * t + nx * 36, z = h0[1] + (h1[1] - h0[1]) * t + nz * 36;
      m.box(x, 4, z, 18, 9 + R() * 6, 28, [K.beige, K.grey, K.brick][i % 3], hang, K.roof); }
    const loop = [-930, -585], lw = 120, ld = 70, a2 = Math.atan2(W.bridge[1][0] - W.bridge[0][0], W.bridge[1][1] - W.bridge[0][1]);
    for (const [ox, oz, w, d] of [[0, -ld / 2, lw, 7], [0, ld / 2, lw, 7], [-lw / 2, 0, 7, ld], [lw / 2, 0, 7, ld]]) {
      m.box(loop[0] + ox * Math.cos(a2) + oz * Math.sin(a2), 4, loop[1] - ox * Math.sin(a2) + oz * Math.cos(a2), w, 0.5, d, K.asphalt, a2);
    }
    const trees = new Mesh(), c = centroid(P);
    for (let t = 0; t < 160; t++) {
      const x = c[0] + (R() - 0.5) * 340, z = c[1] + (R() - 0.5) * 280;
      if (!inPoly(x, z, scalePoly(P, 0.92)) || Math.hypot(x - mid[0], z - mid[1]) < 70 || Math.hypot(x + 884, z + 668) < 30) continue;
      trees.tree(x, 4, z, 1 + R() * 0.4, R() < 0.5 ? K.leaf : K.leafDark, K.trunk, R);
    }
    addObj(m, { id: 'island2' }); addObj(trees, { id: 'island2' });
    RINGS.set('island2', { x: c[0], y: 5.4, z: c[1], r: reach(m, c[0], c[1]) * 0.98 });
    anchors.set('island2', [c[0] - 40, 40, c[1] + 20]);
  }

  function buildBridge() {
    const [a, b] = W.bridge, m = new Mesh(), dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
    const at = t => [a[0] + dx * t, a[1] + dz * t], deck = 22;
    const mid = at(0.5);
    m.box(mid[0], deck - 2, mid[1], 14, 2.5, L + 10, K.grey, ang, K.asphalt);
    const ox = Math.cos(ang) * 6, oz = -Math.sin(ang) * 6, towers = [0.2, 0.8];
    for (const t of towers) {
      const p = at(t);
      for (const s of [-1, 1]) m.box(p[0] + ox * s * 1.15, 0, p[1] + oz * s * 1.15, 4.5, 78, 6, col('#b9a98e'));
      m.box(p[0], 62, p[1], 18, 5, 6, col('#b9a98e'), ang);
      m.box(p[0], 40, p[1], 18, 4, 6, col('#b9a98e'), ang);
    }
    for (const s of [-1, 1]) { // main cables
      const pts = [];
      for (let i = 0; i <= 20; i++) {
        const t = i / 20, p = at(t);
        let y;
        if (t < 0.2) y = lerp(deck + 1, 78, t / 0.2); else if (t > 0.8) y = lerp(78, deck + 1, (t - 0.8) / 0.2);
        else { const u = (t - 0.2) / 0.6; y = 78 - 50 * 4 * u * (1 - u); }
        pts.push([p[0] + ox * s, y, p[1] + oz * s]);
      }
      for (let i = 0; i < 20; i++) { m.beam(pts[i], pts[i + 1], 0.9, K.steel); if (i % 2 === 0 && i > 0 && i < 20) m.beam([pts[i][0], deck, pts[i][2]], pts[i], 0.35, K.steel); }
    }
    addObj(m, { id: 'bridge' });
    RINGS.set('bridge', { x: mid[0], y: 23.5, z: mid[1], r: L / 2 + 12 });
    anchors.set('bridge', [mid[0], 95, mid[1]]);
  }

  /* Place models. Each returns the height of its name label above the place's base. */
  const MODELS = {
    spawn(m, p) { pin(m, '#3fbf74'); return 26; },
    sath(m) { m.box(0, 4, 0, 3, 7, 2, col('#3a5f9a')); m.sphere(0, 13, 0, 2.4, 2.4, 2.4, col('#f0c59a'), 1); pin(m, '#f4c542', 22); return 36; },
    rock(m) { m.sphere(0, 9, 0, 16, 12, 14, col('#eceae4'), 1, 41, 0.3); return 30; },
    port(m) { m.box(0, 4, 0, 64, 16, 18, K.brick, 0.55, K.roof); for (let i = -2; i <= 2; i++) m.box(Math.cos(0.55) * i * 12, 4, -Math.sin(0.55) * i * 12, 7, 8, 18.6, K.grey, 0.55); m.box(0, 4, 0, 6, 12, 22, K.black, 0.55); return 32; },
    gym(m) { m.box(0, 4, 0, 34, 20, 26, col('#c9cdd2'), 0.3, col('#e9ecef')); m.box(0, 19, 0, 14, 3, 10, col('#9fd3ff', 0.4), 0.3); return 36; },
    shop(m) { m.box(0, 4, 0, 24, 26, 20, K.brick, 0.2, K.roof); m.box(Math.sin(0.2) * 10.3, 6, Math.cos(0.2) * 10.3, 18, 9, 0.6, K.green, 0.2); return 38; },
    park(m, p, R) {
      m.box(0, 4, 0, 40, 0.8, 40, K.grassDark);
      for (let i = 0; i < 15; i++) { const a = i / 15 * Math.PI * 2 + R() * 0.3, d = 9 + R() * 9; m.tree(Math.cos(a) * d, 4.8, Math.sin(a) * d, 1.05, R() < 0.5 ? K.leaf : K.leafDark, K.trunk, R); }
      m.box(0, 4.8, 0, 3, 3.4, 3, col('#8a5cff', 0.6)); // the Shard Collector's stand, drawn as a plain block
      return 28;
    },
    dealer(m) { m.box(0, 4, 0, 30, 10, 20, col('#bfe6f5', 0.15), 0.2, col('#e8eef2')); for (let i = -1; i <= 1; i++) m.box(i * 9, 4.3, 14, 6, 2.6, 3.2, [K.red, col('#2f55d4'), K.white][i + 1]); return 26; },
    frame(m) {
      const k = K.steel;
      for (const x of [-12, 0, 12]) for (const z of [-9, 9]) m.box(x, 4, z, 1.6, 64, 1.6, k);
      for (const y of [18, 32, 46, 60, 68]) { m.box(0, y, -9, 26, 1.4, 1.6, k); m.box(0, y, 9, 26, 1.4, 1.6, k); for (const x of [-12, 0, 12]) m.box(x, y, 0, 1.6, 1.4, 20, k); }
      m.beam([-12, 4, -9], [0, 32, -9], 1, k); m.beam([12, 32, 9], [0, 60, 9], 1, k);
      return 80;
    },
    door(m) { m.box(0, 4, 0, 16, 12, 14, K.brick, 0.9, col('#5b3a2a')); m.box(Math.sin(0.9) * 7.2, 4, Math.cos(0.9) * 7.2, 3, 6, 0.5, col('#2f9e4f'), 0.9); m.box(Math.sin(0.9) * 9, 10, Math.cos(0.9) * 9, 7, 0.8, 4, col('#8b6a46'), 0.9); m.sphere(Math.sin(0.9) * 9.5, 9.6, Math.cos(0.9) * 9.5, 0.8, 0.8, 0.8, K.window); return 26; },
    boards(m) {
      m.frustum(0, 4, 0, 9, 9, 1.4, 12, col('#c9d6de'), col('#8fd0ff', 0.2)); m.box(0, 5, 0, 2.4, 8, 2.4, col('#d9d4c7')); m.sphere(0, 15, 0, 2.4, 3, 2.4, col('#e8d38a', 0.3), 1);
      const ks = [col('#ffd54a', 0.55), col('#b06bff', 0.55), col('#ff5b5b', 0.55), col('#4aa3ff', 0.55), col('#4fd68a', 0.55)];
      for (let i = 0; i < 5; i++) { const a = Math.PI / 2 - 0.9 + i * 0.45, r = 22; m.box(Math.sin(a) * r, 4, -Math.cos(a) * r, 11, 13, 1.4, ks[i], -a, col('#e0dcd2')); m.box(Math.sin(a) * r, 4, -Math.cos(a) * r, 13, 1.2, 3, col('#d8d2c4'), -a); }
      return 32;
    },
    campfire(m, p, R) {
      m.prism(blob(0, 0, 44, 12, 5, 0.3), -8, 3, K.sand, K.sandDark); m.prism(blob(0, 0, 30, 10, 6, 0.3), 3, 4, K.grass, null);
      m.frustum(0, 4, 0, 3.5, 0, 6, 5, K.lava); for (let i = 0; i < 4; i++) m.box(Math.cos(i) * 3, 4, Math.sin(i) * 3, 7, 1.2, 1.2, K.trunk, i);
      for (let i = 0; i < 6; i++) { const a = (i % 2 ? 0 : Math.PI) + (R() - 0.5) * 1.2, d = 12 + R() * 12; m.tree(Math.cos(a) * d, 4, Math.sin(a) * d, 1.1, K.leafDark, K.trunk, R, 'pine'); }
      return 26;
    },
    islet(m, p, R) { m.prism(blob(0, 0, 48, 12, 9, 0.35), -8, 4, K.grassDark, K.rockSide); for (let i = 0; i < 10; i++) { const a = 0.25 + R() * 2.6, d = 14 + R() * 24; m.tree(Math.cos(a) * d, 4, Math.sin(a) * d, 1.2, K.leafDark, K.trunk, R, 'pine'); } return 28; },
    runic(m, p, R) { m.prism(blob(0, 0, 54, 12, 13, 0.35), -8, 4, col('#2f6b66'), col('#3a4a48')); for (let i = 0; i < 12; i++) { const a = Math.PI + 0.25 + R() * 2.6, d = 14 + R() * 28; m.tree(Math.cos(a) * d, 4, Math.sin(a) * d, 1.2, col('#1f4f4a'), K.trunk, R, 'pine'); } return 28; },
    iceberg(m) {
      m.prism(blob(0, 0, 105, 14, 3, 0.3), -6, 3, col('#ddd6e6'), col('#b9b0c8'));
      m.frustum(0, 3, 0, 80, 0, 125, 7, K.ice, null, 23, 0.25);
      m.frustum(28, 3, 18, 38, 0, 60, 5, shade(K.ice, 0.95), null, 24, 0.3);
      m.tri([-16, 3.2, -62], [16, 3.2, -62], [0, 30, -55], K.iceDark);
      return 132;
    },
    tornado(m) {
      m.frustum(0, 0, 0, 44, 30, 26, 9, K.moss, null, 31, 0.3);
      m.frustum(0, 26, 0, 28, 20, 150, 8, K.pillar, null, 32, 0.25);
      m.frustum(0, 176, 0, 20, 16, 124, 8, shade(K.pillar, 1.08), K.pillar, 33, 0.2);
      return 490;
    },
    volcano(m) {
      m.prism(blob(0, 0, 175, 14, 17, 0.2), -6, 2, col('#3b2a24'), col('#2c1f1a'));
      m.frustum(0, 2, 0, 162, 46, 168, 11, col('#4a2320'), null, 18, 0.18);
      m.frustum(0, 170, 0, 46, 36, -12, 11, K.lavaDark);
      m.prism(blob(0, 0, 37, 11, 19, 0.15), 156, 159, K.lava, null);
      m.box(0, 2, 150, 26, 22, 16, K.black, 0);
      return 192;
    },
    fireice(m, p, R) {
      m.prism(blob(0, 0, 92, 16, 29, 0.25), -6, 4, col('#f2efe6'), col('#cfc9b8'));
      m.prism(blob(38, 0, 46, 10, 30, 0.3), 4, 4.6, col('#7b2a1f'), null);
      m.prism(blob(-38, 0, 46, 10, 31, 0.3), 4, 4.6, K.snow, null);
      for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = R() * 34; m.tree(38 + Math.cos(a) * d, 4.6, Math.sin(a) * d, 1.3, col('#d8452b', 0.25), col('#3b2418'), R); }
      for (let i = 0; i < 4; i++) m.frustum(38 + (R() - 0.5) * 50, 4.6, (R() - 0.5) * 50, 4, 0, 5, 5, K.lava);
      for (let i = 0; i < 11; i++) { const a = R() * 6.28, d = R() * 36; m.frustum(-38 + Math.cos(a) * d, 4.6, Math.sin(a) * d, 3 + R() * 3, 0, 12 + R() * 16, 5, col('#bfe9ff', 0.15)); }
      subLabels.push({ text: 'Tier 8 Slayer: fire side (R)', pos: [p.pos[0] + 40, 34, p.pos[2]], id: p.id });
      subLabels.push({ text: 'Tier 7 Rogue: ice side (R)', pos: [p.pos[0] - 40, 34, p.pos[2]], id: p.id });
      return 44;
    },
    hideout(m, p, R) { m.cloud(0, 0, 0, 90, K.cloud, R, 8); m.prism(blob(0, 0, 32, 10, 37, 0.3), 8, 14, K.grass, K.rockSide); for (let i = 0; i < 5; i++) m.tree((R() - 0.5) * 40, 14, -6 - R() * 16, 1.1, K.leaf, K.trunk, R); return 60; },
    zen(m, p, R) {
      // a tall floating island of rock: grass on top and on ledges up its front, a glowing waterfall
      // down the middle, a red bridge across it and a red gate at the top (Chapter 7's spot table)
      const H = 380, n = 12, rockA = col('#717f74'), rockB = col('#606d64'), grassK = col('#62a345');
      const radii = [48, 54, 53, 51, 50, 49, 50];
      const rings = radii.map((r, k) => {
        const RR = rng(300 + k), y = H * k / (radii.length - 1), out = [];
        for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, j = 1 + (RR() - 0.5) * 0.16; out.push([Math.cos(a) * r * 1.3 * j, y, Math.sin(a) * r * 0.78 * j]); }
        return out;
      });
      for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
        const j = (i + 1) % n; m.quad(rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i], (i + k) % 2 ? rockA : rockB);
      }
      const topR = rings[rings.length - 1];
      for (let i = 0; i < n; i++) m.tri([0, H, 0], topR[i], topR[(i + 1) % n], grassK);
      for (let i = 0; i < n; i++) m.tri(rings[0][i], rings[0][(i + 1) % n], [6, -160, 4], i % 2 ? rockB : col('#4c5750'));
      m.frustum(-44, 0, 8, 20, 0, -80, 6, rockB, null, 51, 0.3); m.frustum(46, 0, -6, 17, 0, -60, 6, rockB, null, 52, 0.3);
      m.solid([-58, 0, -36], [58, H, 36]);
      const fz = Math.min(...rings.map(r => r[9][2])); // the front face, toward -z
      m.box(0, 26, fz - 1.2, 16, H - 74, 2, K.water);
      m.box(0, 22, fz - 10, 30, 4, 18, rockB, 0, col('#9ff3ff', 0.6)); // the pool at the bottom of the fall
      const ledge = (side, y, top) => { const x = side * 36; m.box(x, y - 5, fz - 8, 40, 5, 20, rockB, 0, top || grassK); return [x, y, fz - 10]; };
      const at = [];
      at[0] = ledge(-1, 52); // 1 First Lawn: right of the waterfall (the right is -x, facing the front)
      at[1] = ledge(1, 98); // 2 Second Lawn: left of the waterfall
      m.box(0, 168, fz - 7, 54, 3, 10, col('#c8452d')); m.box(0, 173, fz - 12, 54, 1.2, 1.2, col('#c8452d')); // 3 the bridge
      at[2] = [0, 172, fz - 9];
      at[3] = [0, 120, fz - 3]; // 4 in the waterfall
      at[4] = ledge(-1, 214); m.box(-36, 214, fz - 10, 4, 9, 4, col('#ff8a3d', 0.85)); // 5 Spirit Lantern
      at[5] = ledge(1, 244, col('#e9e9e9')); m.ring(36, 244.2, fz - 10, 0, 7, 14, K.black, 0, 0, 0.5); // 6 Yin Yang Lawn
      at[6] = ledge(-1, 292); m.box(-36, 292, fz - 10, 2.2, 11, 2.2, K.trunk); m.sphere(-36, 309, fz - 10, 10, 7, 10, K.gold, 1, 61, 0.3); // 7 Life Tree
      at[7] = ledge(1, 326); m.box(36, 326, fz - 10, 8, 14, 7, col('#8d8a84')); m.box(36, 333, fz - 14, 6, 3, 1, K.purple); // 8 Mind Moai
      const gz = fz * 0.5; // 9 Spirit Gate at the top
      for (const sx of [-1, 1]) m.box(sx * 13, H, gz, 2.8, 24, 2.8, K.torii);
      m.box(0, H + 22, gz, 38, 2.6, 3.4, K.torii); m.box(0, H + 16, gz, 30, 1.8, 2.4, K.torii);
      at[8] = [0, H + 30, gz];
      at.forEach((q, i) => {
        const SP = p.spots && p.spots[i];
        if (SP) subLabels.push({ text: SP.n + ' ' + SP.name + ' · ' + SP.req, pos: [p.pos[0] + q[0] * 1.08, p.pos[1] + q[1] + 12, p.pos[2] + q[2] - 12], id: p.id });
      });
      for (let i = 0; i < 6; i++) { const sx = i % 2 ? 1 : -1, x = sx * (26 + R() * 30), z = -12 + R() * 34; if ((x / 62) ** 2 + (z / 36) ** 2 < 0.85) m.tree(x, H, z, 1.4, K.leafDark, K.trunk, R, 'pine'); }
      return H + 44;
    },
    crystal(m, p, R) {
      m.cloud(0, -10, 0, 70, K.cloud, R, 7); m.prism(blob(0, 0, 22, 9, 44, 0.2), 4, 6, col('#53c7c0', 0.3), null);
      m.sphere(0, 22, 0, 9, 18, 9, K.cyan, 0); return 56;
    },
    'star-blue'(m) { m.sphere(0, 0, 0, 30, 30, 30, col('#9feaff', 1), 2); m.ring(0, 0, 0, 46, 49, 48, col('#9feaff', 1), 0.5, 0.3, 0.8); return 54; },
    'star-green'(m) { m.sphere(0, 0, 0, 40, 40, 40, col('#45ff3a', 1), 2); m.ring(0, 0, 0, 60, 66, 48, col('#fff3b8', 1), 1.2, 0.2, 0.72); return 76; },
    'star-red'(m) {
      m.sphere(0, 0, 0, 58, 58, 58, v => (v[1] > 0.6 ? col('#ff8a2a', 1) : col('#ff4a1f', 1)), 2);
      for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, e = (i % 2 ? 0.35 : -0.25); const dir = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)]; m.beam(scl(dir, 55), scl(dir, 92), 4, col('#ffb347', 1)); }
      return 100;
    },
    moon(m) {
      const pts = [];
      for (let i = 0; i <= 16; i++) { const a = -1.9 + i / 16 * 3.8; pts.push([Math.cos(a) * 34, Math.sin(a) * 34]); }
      for (let i = 16; i >= 0; i--) { const a = -1.5 + i / 16 * 3.0; pts.push([Math.cos(a) * 26 + 12, Math.sin(a) * 26]); }
      for (const [i, j, l] of triangulate(pts)) { m.tri([pts[i][0], pts[i][1], -3], [pts[j][0], pts[j][1], -3], [pts[l][0], pts[l][1], -3], col('#fbf6e8', 1)); m.tri([pts[i][0], pts[i][1], 3], [pts[l][0], pts[l][1], 3], [pts[j][0], pts[j][1], 3], col('#fbf6e8', 1)); }
      for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; m.quad([a[0], a[1], -3], [b[0], b[1], -3], [b[0], b[1], 3], [a[0], a[1], 3], col('#efe6cc', 1)); }
      return 46;
    },
    sandbank() { return 16; },
    bridge() { return 95; },
    island2() { return 40; },
  };
  function sandbank(m, R) {
    const P = W.sandbank;
    m.prism(scalePoly(P, 1.012), -6, 1.6, col('#cdb47f'), col('#c2a978'));
    m.prism(P, -6, 3, K.sand, K.sandDark);
    const xs = P.map(q => q[0]), zs = P.map(q => q[1]), inner = scalePoly(P, 0.93);
    const tones = [col('#efdcae'), col('#dcc391'), col('#ead7a8'), col('#d9c08c')];
    for (let i = 0; i < 70; i++) {
      const x = lerp(Math.min(...xs), Math.max(...xs), R()), z = lerp(Math.min(...zs), Math.max(...zs), R());
      const r = 30 + R() * 90;
      if (!inPoly(x, z, inner)) continue;
      const blobP = blob(x, z, r, 10, R() * 1e9, 0.5).map(q => [q[0], z + (q[1] - z) * 0.45]);
      if (!blobP.every(q => inPoly(q[0], q[1], P))) continue;
      m.prism(blobP, 3, 3.2 + R() * 0.6, tones[i % 4], null);
    }
  }
  function pin(m, hex, y0) { const k = col(hex, 0.35), b = y0 || 4; m.frustum(0, b, 0, 0.5, 4, 12, 8, k); m.sphere(0, b + 16, 0, 5, 5, 5, k, 1); }

  const RINGS = new Map(); // place id -> {x, y, z, r, top}
  function reach(mesh, cx, cz) { let r = 0; for (let i = 0; i < mesh.v.length; i += 10) r = Math.max(r, Math.hypot(mesh.v[i] - (cx || 0), mesh.v[i + 2] - (cz || 0))); return r; }
  function buildPlaces() {
    let pickIndex = 1;
    for (const p of PLACES) {
      if (p.kind === 'bridge' || p.kind === 'island2' || p.kind === 'none') continue;
      const m = new Mesh(), R = rng(p.id.length * 977 + p.id.charCodeAt(0));
      if (p.kind === 'sandbank') { sandbank(m, R); anchors.set(p.id, [p.pos[0], 16, p.pos[2]]); addObj(m, { id: p.id }); continue; }
      const fn = MODELS[p.kind];
      const h = fn ? fn(m, p, R) : 24;
      anchors.set(p.id, [p.pos[0], p.pos[1] + h, p.pos[2]]);
      const r = Math.min(reach(m), p.kind === 'tornado' ? 60 : 400) + 10;
      RINGS.set(p.id, p.layer === 'sky' ? { x: p.pos[0], y: 1.5, z: p.pos[2], r, top: p.pos[1] } : { x: p.pos[0], y: 5.4, z: p.pos[2], r });
      const o = addObj(m, { id: p.id, m: model(p.pos), sky: p.layer === 'sky' });
      if (!o) continue;
      if (p.kind === 'tornado') {
        const funnel = new Mesh(false);
        const rings = [[300, 20], [330, 32], [360, 52], [390, 80], [420, 112]];
        for (let i = 0; i < rings.length - 1; i++) funnel.frustum(0, rings[i][0] - 300, 0, rings[i][1], rings[i + 1][1], rings[i + 1][0] - rings[i][0], 10, shade(K.storm, 1 + i * 0.06), null, 70 + i, 0.25);
        const disc = new Mesh(false); disc.frustum(0, 0, 0, 72, 72, 4, 18, col('#8f97a3'), col('#8f97a3'));
        addObj(disc, { id: p.id, m: model(add(p.pos, [0, 300, 0])), alpha: 0.42 });
        addObj(funnel, { id: p.id, m: model(add(p.pos, [0, 300, 0])), alpha: 0.6, spin: 0.35, base: add(p.pos, [0, 300, 0]) });
        const cl = new Mesh(); cl.cloud(0, 0, 0, 160, col('#4d525b'), rng(5), 10);
        addObj(cl, { id: p.id, m: model(add(p.pos, [0, 452, 0])), spin: 0.03, base: add(p.pos, [0, 452, 0]) });
      }
      if (p.kind.startsWith('star-') || p.kind === 'moon') {
        o.star = p.kind; o.base = p.pos;
        const halo = new Mesh(false), r = p.kind === 'star-red' ? 78 : p.kind === 'star-green' ? 54 : p.kind === 'moon' ? 42 : 40;
        halo.sphere(0, 0, 0, r, r, r, col(p.kind === 'star-red' ? '#ff9a4a' : p.kind === 'star-green' ? '#9bff8a' : '#bff4ff', 1), 2);
        addObj(halo, { id: p.id, m: model(p.pos), alpha: 0.16, halo: true, sky: true, star: p.kind });
      }
      if (p.kind === 'zen' || p.kind === 'moon') o.bob = 1;
      o.pickIndex = pickIndex++;
    }
    objects.forEach(o => { if (o.id && !o.pickIndex) { const owner = objects.find(q => q.id === o.id && q.pickIndex); o.pickIndex = owner ? owner.pickIndex : 0; } });
    // landmarks get their own pick colours
    for (const id of ['bridge', 'island2', 'sandbank']) { const idx = pickIndex++; objects.filter(o => o.id === id).forEach(o => { o.pickIndex = idx; }); }
  }

  function buildSea() {
    const s = W.sea, pad = 0;
    const v = [s[0] - pad, 0, s[1] - pad, s[2] + pad, 0, s[1] - pad, s[2] + pad, 0, s[3] + pad, s[0] - pad, 0, s[1] - pad, s[2] + pad, 0, s[3] + pad, s[0] - pad, 0, s[3] + pad];
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    const edge = new Mesh(false); // a thin wall under the sea's edge, so it reads as an edge from above
    const c = [[s[0], s[1]], [s[2], s[1]], [s[2], s[3]], [s[0], s[3]]];
    for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; edge.quad([a[0], -40, a[1]], [b[0], -40, b[1]], [b[0], 0, b[1]], [a[0], 0, a[1]], col('#2a8a95')); }
    addObj(edge, {});
    const pm = new Mesh(false);
    pm.quad([s[0], 0, s[1]], [s[2], 0, s[1]], [s[2], 0, s[3]], [s[0], 0, s[3]], col('#000000'));
    return { buf, count: 6, pick: upload(pm) };
  }

  const skyBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  buildCity(); buildIsland2(); buildBridge(); buildPlaces();
  const sea = buildSea();
  const ringGeo = (() => { const m = new Mesh(false); m.ring(0, 0, 0, 0.84, 1, 64, col('#4f7bff', 1), 0, 0); return upload(m); })();
  const beamGeo = (() => { const m = new Mesh(false); m.frustum(0, 0, 0, 1, 1, 1, 8, col('#4f7bff', 1)); return upload(m); })();

  /* ---------- Camera ---------- */
  const S = {
    mode: 'map', night: false, labels: true, sky: true, sel: null,
    // map camera: target, distance, bearing (0 = up the map), pitch (90 = straight down)
    t: [-400, 0, -260], dist: 3900, bearing: 0, pitch: 90,
    // street view
    node: null, eye: [0, 0, 0], yaw: 0, look: 0, fov: 70,
  };
  const HOME = { t: [-400, 0, -260], dist: 3900, bearing: 0, pitch: 90 };
  const MAP_FOV = 34, VIEW_K = 2 * Math.tan(MAP_FOV / 2 * DEG); // height of the view at distance 1
  let anim = null; // {from, to, t0, dur, kind}
  let Wpx = 1, Hpx = 1, dpr = 1, VP = null, IVP = null, eyeNow = [0, 0, 0], camBasis = null;

  function mapEye(st) {
    const b = st.bearing * DEG, p = st.pitch * DEG;
    const f = [Math.sin(b) * Math.cos(p), -Math.sin(p), -Math.cos(b) * Math.cos(p)];
    const up = [Math.sin(b) * Math.sin(p), Math.cos(p), -Math.cos(b) * Math.sin(p)];
    return { eye: sub(st.t, scl(f, st.dist)), f, up };
  }
  function computeCamera() {
    const aspect = Wpx / Hpx;
    let eye, at, up, fovy, near;
    if (S.mode === 'map') {
      const c = mapEye(S); eye = c.eye; at = S.t; up = c.up; fovy = MAP_FOV * DEG; near = clamp(S.dist * 0.02, 1, 80);
    } else {
      const y = S.yaw * DEG, l = S.look * DEG;
      const f = [Math.sin(y) * Math.cos(l), Math.sin(l), -Math.cos(y) * Math.cos(l)];
      eye = S.eye; at = add(eye, f); up = [0, 1, 0]; fovy = S.fov * DEG; near = 1.5;
    }
    const P = perspective(fovy, aspect, near, 40000), Vm = lookAt(eye, at, up);
    VP = mul4(P, Vm); IVP = inv4(VP); eyeNow = eye;
    const fw = norm(sub(at, eye)), rt = norm(cross(fw, up)), uu = cross(rt, fw);
    camBasis = { f: fw, r: rt, u: uu, tan: [Math.tan(fovy / 2) * aspect, Math.tan(fovy / 2)] };
  }
  function project(p) {
    const c = xform(VP, [p[0], p[1], p[2], 1]);
    if (c[3] <= 0.1) return null;
    return [(c[0] / c[3] * 0.5 + 0.5) * Wpx, (0.5 - c[1] / c[3] * 0.5) * Hpx, c[3]];
  }
  function ray(sx, sy) {
    const x = sx / Wpx * 2 - 1, y = 1 - sy / Hpx * 2;
    const a = xform(IVP, [x, y, -1, 1]), b = xform(IVP, [x, y, 1, 1]);
    const o = [a[0] / a[3], a[1] / a[3], a[2] / a[3]], e = [b[0] / b[3], b[1] / b[3], b[2] / b[3]];
    return { o, d: norm(sub(e, o)) };
  }
  function hitY(r, y) { if (Math.abs(r.d[1]) < 1e-5) return null; const t = (y - r.o[1]) / r.d[1]; return t > 0 ? add(r.o, scl(r.d, t)) : null; }
  function clampTarget() {
    const s = W.sea, m = 600;
    S.t[0] = clamp(S.t[0], s[0] - m, s[2] + m); S.t[2] = clamp(S.t[2], s[1] - m, s[3] + m);
    S.dist = clamp(S.dist, 90, 9500); S.pitch = clamp(S.pitch, 14, 90);
  }

  /* ---------- Rendering ---------- */
  const DAY = {
    zen: [0.45, 0.7, 0.93], hor: [0.82, 0.91, 0.96], sun: norm([0.45, 0.82, 0.36]), sunC: [0.7, 0.67, 0.6],
    sky: [0.38, 0.43, 0.52], gnd: [0.3, 0.28, 0.25], deep: [0.1, 0.6, 0.66], shal: [0.3, 0.84, 0.82], spec: 0.8, glow: 0.45,
  };
  const NIGHT = {
    zen: [0.02, 0.035, 0.09], hor: [0.1, 0.15, 0.26], sun: norm([-0.35, 0.8, -0.45]), sunC: [0.24, 0.27, 0.38],
    sky: [0.14, 0.17, 0.27], gnd: [0.05, 0.06, 0.09], deep: [0.02, 0.17, 0.23], shal: [0.04, 0.29, 0.33], spec: 0.35, glow: 1,
  };
  let lastT = performance.now(), clock = 0, dirty = true;
  function setLit(L) {
    gl.useProgram(LIT.p); const u = LIT.u;
    gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniform3fv(u.uEye, eyeNow); gl.uniform3fv(u.uSun, L.sun); gl.uniform3fv(u.uSunC, L.sunC);
    gl.uniform3fv(u.uSkyC, L.sky); gl.uniform3fv(u.uGndC, L.gnd); gl.uniform3fv(u.uFogC, L.hor);
    gl.uniform1f(u.uFog, 0.00011 * Math.exp(-Math.max(eyeNow[1], 0) / 1600)); gl.uniform1f(u.uGlow, L.glow);
  }
  function bindLit(prog, buf) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const a = prog.a, st = 40;
    gl.enableVertexAttribArray(a.aP); gl.vertexAttribPointer(a.aP, 3, gl.FLOAT, false, st, 0);
    if (a.aN !== undefined && a.aN >= 0) { gl.enableVertexAttribArray(a.aN); gl.vertexAttribPointer(a.aN, 3, gl.FLOAT, false, st, 12); }
    if (a.aC !== undefined && a.aC >= 0) { gl.enableVertexAttribArray(a.aC); gl.vertexAttribPointer(a.aC, 4, gl.FLOAT, false, st, 24); }
  }
  function objModel(o) {
    // the clock stands still while motion is paused, so everything stops where it is
    if (o.spin) { const yaw = clock * o.spin; return model(o.base, yaw); }
    if (o.bob) { const b = o.m.slice(); b[13] += Math.sin(clock * 0.6) * 3; return b; }
    if (o.halo) { const k = 1 + Math.sin(clock * 1.6) * 0.06; return model(o.base || [o.m[12], o.m[13], o.m[14]], 0, k); }
    return o.m;
  }
  function visible(o) { return S.sky || !o.sky; }
  function draw() {
    computeCamera();
    const L = S.night ? NIGHT : DAY;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(L.hor[0], L.hor[1], L.hor[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    // sky
    gl.depthMask(false); gl.useProgram(SKY.p);
    gl.uniform3fv(SKY.u.uF, camBasis.f); gl.uniform3fv(SKY.u.uR, camBasis.r); gl.uniform3fv(SKY.u.uU, camBasis.u); gl.uniform2fv(SKY.u.uTan, camBasis.tan);
    gl.uniform3fv(SKY.u.uZen, L.zen); gl.uniform3fv(SKY.u.uHor, L.hor); gl.uniform3fv(SKY.u.uSun, L.sun); gl.uniform1f(SKY.u.uNight, S.night ? 1 : 0); gl.uniform1f(SKY.u.uT, clock);
    gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf); gl.enableVertexAttribArray(SKY.a.aQ); gl.vertexAttribPointer(SKY.a.aQ, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disableVertexAttribArray(SKY.a.aQ);
    gl.depthMask(true);
    // water
    gl.useProgram(WATER.p); const wu = WATER.u;
    gl.uniformMatrix4fv(wu.uVP, false, VP); gl.uniform3fv(wu.uEye, eyeNow); gl.uniform3fv(wu.uSun, L.sun); gl.uniform3fv(wu.uDeep, L.deep); gl.uniform3fv(wu.uShal, L.shal);
    gl.uniform3fv(wu.uSkyRef, L.hor); gl.uniform3fv(wu.uFogC, L.hor); gl.uniform1f(wu.uT, clock); gl.uniform1f(wu.uFog, 0.00011 * Math.exp(-Math.max(eyeNow[1], 0) / 1600)); gl.uniform1f(wu.uSpec, L.spec);
    gl.bindBuffer(gl.ARRAY_BUFFER, sea.buf); gl.enableVertexAttribArray(WATER.a.aP); gl.vertexAttribPointer(WATER.a.aP, 3, gl.FLOAT, false, 0, 0);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1);
    gl.drawArrays(gl.TRIANGLES, 0, sea.count);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.disableVertexAttribArray(WATER.a.aP);
    // opaque, then see-through
    setLit(L);
    const pulse = still ? 0.6 : 0.45 + 0.35 * Math.sin(clock * 3.2);
    const trans = [];
    for (const o of objects) {
      if (!visible(o)) continue;
      if (effAlpha(o) < 1) { trans.push(o); continue; }
      drawObj(o, L, pulse);
    }
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    trans.sort((a, b) => dist2(b) - dist2(a));
    for (const o of trans) drawObj(o, L, pulse);
    const ring = S.sel && S.mode === 'map' && RINGS.get(S.sel);
    if (ring) {
      const k = ring.r * (still ? 1 : 1 + 0.06 * Math.sin(clock * 3));
      gl.uniform3fv(LIT.u.uTint, [1, 1, 1]); gl.uniform1f(LIT.u.uHi, 0);
      gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -4);
      bindLit(LIT, ringGeo.buf); gl.uniform1f(LIT.u.uAlpha, 0.9);
      gl.uniformMatrix4fv(LIT.u.uM, false, [k, 0, 0, 0, 0, 1, 0, 0, 0, 0, k, 0, ring.x, ring.y, ring.z, 1]);
      gl.drawArrays(gl.TRIANGLES, 0, ringGeo.count);
      gl.disable(gl.POLYGON_OFFSET_FILL);
      if (ring.top) {
        bindLit(LIT, beamGeo.buf); gl.uniform1f(LIT.u.uAlpha, 0.55);
        gl.uniformMatrix4fv(LIT.u.uM, false, [1.6, 0, 0, 0, 0, ring.top - ring.y, 0, 0, 0, 0, 1.6, 0, ring.x, ring.y, ring.z, 1]);
        gl.drawArrays(gl.TRIANGLES, 0, beamGeo.count);
      }
    }
    gl.depthMask(true); gl.disable(gl.BLEND);
  }
  function effAlpha(o) {
    if (o.halo) return S.night ? 0.22 : 0.1;
    if (o.star === 'star-blue') return S.night ? 1 : 0.55; // the colour of the sky by day, glowing blue at night (Chapter 7)
    return o.alpha;
  }
  function dist2(o) { const d = sub([o.m[12], o.m[13], o.m[14]], eyeNow); return dot(d, d); }
  function drawObj(o, L, pulse) {
    bindLit(LIT, o.buf);
    gl.uniformMatrix4fv(LIT.u.uM, false, objModel(o));
    const tint = o.star === 'star-blue' && !S.night ? [0.86, 0.92, 0.98] : o.tint;
    gl.uniform1f(LIT.u.uAlpha, effAlpha(o)); gl.uniform3fv(LIT.u.uTint, tint);
    gl.uniform1f(LIT.u.uHi, o.id && o.id === S.sel && !o.halo ? pulse : 0);
    gl.drawArrays(gl.TRIANGLES, 0, o.count);
  }

  /* ---------- Picking ---------- */
  let pickFB = null, pickTex = null, pickRB = null, pickW = 0, pickH = 0;
  function pickAt(sx, sy) {
    const w = Math.max(1, Math.floor(Wpx / 2)), h = Math.max(1, Math.floor(Hpx / 2));
    if (!pickFB || w !== pickW || h !== pickH) {
      if (pickFB) { gl.deleteFramebuffer(pickFB); gl.deleteTexture(pickTex); gl.deleteRenderbuffer(pickRB); }
      pickW = w; pickH = h;
      pickTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, pickTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      pickRB = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, pickRB); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
      pickFB = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, pickFB);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, pickTex, 0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, pickRB);
    }
    computeCamera();
    gl.bindFramebuffer(gl.FRAMEBUFFER, pickFB); gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.useProgram(PICK.p); gl.uniformMatrix4fv(PICK.u.uVP, false, VP);
    gl.disable(gl.BLEND);
    // the sea hides what is under it
    bindLit(PICK, sea.pick.buf);
    gl.uniformMatrix4fv(PICK.u.uM, false, model([0, 0, 0])); gl.uniform3fv(PICK.u.uId, [0, 0, 0]); gl.drawArrays(gl.TRIANGLES, 0, sea.pick.count);
    for (const o of objects) {
      if (!visible(o) || o.halo) continue;
      bindLit(PICK, o.buf);
      gl.uniformMatrix4fv(PICK.u.uM, false, objModel(o));
      const i = o.pickIndex || 0; gl.uniform3fv(PICK.u.uId, [(i & 255) / 255, 0, 0]);
      gl.drawArrays(gl.TRIANGLES, 0, o.count);
    }
    const px = new Uint8Array(4);
    gl.readPixels(clamp(Math.floor(sx / 2), 0, w - 1), clamp(h - 1 - Math.floor(sy / 2), 0, h - 1), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (!px[0]) return null;
    const o = objects.find(q => q.pickIndex === px[0] && q.id);
    return o ? o.id : null;
  }

  /* ---------- Labels ---------- */
  const labelBox = $('#labels');
  const labels = [];
  for (const p of PLACES) {
    if (!anchors.has(p.id)) continue;
    const el = doc.createElement('div');
    el.className = 'lab lab-' + p.layer + (p.basis === 'unsure' ? ' lab-q' : '') + (p.layer === 'landmark' ? ' lab-lm' : '');
    el.textContent = p.short || p.name;
    el.dataset.id = p.id;
    labelBox.appendChild(el);
    labels.push({ el, p, rank: p.rank || 2, pos: anchors.get(p.id), shown: false });
  }
  for (const s of subLabels) {
    const el = doc.createElement('div'); el.className = 'lab lab-sub'; el.textContent = s.text; el.dataset.id = s.id;
    labelBox.appendChild(el); labels.push({ el, p: BY_ID.get(s.id), rank: 4, pos: s.pos, sub: true, shown: false });
  }
  // each name's size: measured at the start and again when "Larger names" changes it
  function measureLabels() {
    const k = labelBox.classList.contains('big') ? 1.3 : 1;
    labels.forEach(L => { L.el.style.display = 'block'; });
    labels.forEach(L => {
      L.w = L.el.offsetWidth || Math.max(40, L.el.textContent.length * 6.6 * k + 18); L.h = L.el.offsetHeight || 20 * k;
      L.el.style.display = 'none'; L.shown = false;
    });
  }
  measureLabels();
  function blocked(from, to, owner) { // does a solid box cut the line from the eye to a name?
    const d = sub(to, from);
    for (const b of OCC) {
      if (owner && b.id === owner) continue;
      let t0 = 0.002, t1 = 0.985, hit = true;
      for (let k = 0; k < 3 && hit; k++) {
        if (Math.abs(d[k]) < 1e-9) { if (from[k] < b.min[k] || from[k] > b.max[k]) hit = false; continue; }
        let ta = (b.min[k] - from[k]) / d[k], tb = (b.max[k] - from[k]) / d[k];
        if (ta > tb) { const q = ta; ta = tb; tb = q; }
        if (ta > t0) t0 = ta; if (tb < t1) t1 = tb;
        if (t0 > t1) hit = false;
      }
      if (hit) return true;
    }
    return false;
  }
  let occKey = '', occHidden = new Set();
  function hiddenFromEye() {
    const key = S.eye.map(v => v.toFixed(1)).join(',');
    if (key !== occKey) { occKey = key; occHidden = new Set(labels.filter(L => blocked(S.eye, L.pos, L.sub ? null : L.p.id))); }
    return occHidden;
  }
  let shownBoxes = []; // where the names are, so a click or a touch on one selects its place
  function labelAt(x, y) {
    for (let i = shownBoxes.length - 1; i >= 0; i--) { const b = shownBoxes[i].box; if (x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]) return shownBoxes[i].id; }
    return null;
  }
  // the buttons, notes and hints over the map: no name goes under them
  let furn = null, furnT = 0;
  function furniture() {
    const cr = canvas.getBoundingClientRect(), out = [];
    for (const el of doc.querySelectorAll('#ctrl, #find, #find-list, #map-hint, #map-note, .map-sel, #sv-exit, #sv-where, .sv-pick, #sv-mini')) {
      if (el.hidden || !el.offsetParent) continue; // hidden itself, or inside the hidden street view controls
      const r = el.getBoundingClientRect();
      if (r.width && r.height) out.push([r.left - cr.left - 4, r.top - cr.top - 4, r.right - cr.left + 4, r.bottom - cr.top + 4]);
    }
    return out;
  }
  function placeLabels() {
    const now = performance.now();
    if (!furn || now - furnT > 250) { furn = furniture(); furnT = now; }
    const boxes = furn.slice();
    shownBoxes = [];
    const items = [];
    for (const L of labels) {
      let show = S.labels && (S.sky || L.p.layer !== 'sky');
      let s = null;
      if (show) {
        s = project(L.pos);
        if (!s || s[0] < -60 || s[0] > Wpx + 60 || s[1] < -20 || s[1] > Hpx + 30) show = false;
      }
      if (show) {
        const d = s[2], sel = L.p.id === S.sel;
        const lim = S.mode === 'street' ? [1e9, 3400, 900, 300][Math.min(L.rank, 4) - 1] : [1e9, 6200, 1700, 900][Math.min(L.rank, 4) - 1];
        if (d > lim && !(sel && !L.sub)) show = false;
        if (L.sub) show = S.sel === L.p.id ? d < (S.mode === 'street' ? 700 : 2400) : d < (S.mode === 'street' ? 260 : 450);
        if (show && S.mode === 'street' && !(sel && !L.sub) && hiddenFromEye().has(L)) show = false;
        if (show) items.push({ L, s, sel });
      }
      if (!show && L.shown) { L.el.style.display = 'none'; L.shown = false; }
    }
    items.sort((a, b) => (b.sel - a.sel) || (a.L.rank - b.L.rank) || (a.s[2] - b.s[2]));
    for (const it of items) {
      const { L, s } = it;
      const w = L.w, h = L.h;
      const box = [s[0] - w / 2, s[1] - h - 6, s[0] + w / 2, s[1] - 6];
      const cut = box[0] < 2 || box[2] > Wpx - 2 || box[1] < 2; // would be cut off at the edge
      if (!(it.sel && !L.sub) && (cut || boxes.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]))) {
        if (L.shown) { L.el.style.display = 'none'; L.shown = false; }
        continue;
      }
      boxes.push(box);
      shownBoxes.push({ box, id: L.p.id });
      if (!L.shown) { L.el.style.display = 'block'; L.shown = true; }
      L.el.style.transform = `translate3d(${s[0].toFixed(1)}px, ${s[1].toFixed(1)}px, 0) translate(-50%, calc(-100% - 6px))`;
      L.el.classList.toggle('sel', it.sel && !L.sub);
    }
  }

  /* ---------- Street view ---------- */
  const VPS = new Map(DATA.viewpoints.map(v => [v[0], { id: v[0], name: v[1], pos: v[2], yaw: v[3], links: v[4], look: v[5] || 0 }]));
  const arrowsBox = $('#arrows');
  const hud = $('#sv-hud');
  const svSelect = $('#sv-select');
  const mini = $('#sv-mini'), mctx = mini.getContext('2d');
  function enterStreet(id, fromMap) {
    const n = VPS.get(id); if (!n) return;
    const wasMap = S.mode === 'map';
    S.mode = 'street'; view.dataset.mode = 'street';
    hud.hidden = false; $('#ctrl').classList.add('sv'); fitCtrl();
    if (wasMap && !still && fromMap) {
      view.classList.add('fade'); setTimeout(() => view.classList.remove('fade'), 260);
    }
    S.node = n; S.eye = n.pos.slice(); S.yaw = n.yaw; S.look = n.look; S.fov = 70; anim = null;
    $('#map-hint').hidden = true;
    svSelect.value = id; buildArrows(); updateStreetText(); dirty = true;
    say('Street view: ' + n.name + '. Drag or use the arrow keys to look around.');
  }
  function exitStreet() {
    if (S.mode !== 'street') return;
    const n = S.node;
    S.mode = 'map'; view.dataset.mode = 'map'; hud.hidden = true; $('#ctrl').classList.remove('sv'); fitCtrl();
    arrowsBox.innerHTML = '';
    if (n) { S.t = [n.pos[0], 0, n.pos[2]]; S.dist = Math.max(n.pos[1] + 700, 900); S.pitch = 55; S.bearing = S.yaw; clampTarget(); }
    dirty = true; say('Back to the map.');
    canvas.focus({ preventScroll: true });
  }
  function moveTo(id) {
    const n = VPS.get(id); if (!n || !S.node || n === S.node) return;
    const from = S.eye.slice(), to = n.pos.slice();
    const d = sub(to, from), flat = Math.hypot(d[0], d[2]);
    const yaw0 = S.yaw, yaw1 = flat > 1 ? Math.atan2(d[0], -d[2]) / DEG : S.yaw;
    const dur = still ? 0 : clamp(500 + Math.hypot(d[0], d[1], d[2]) * 0.45, 600, 2600);
    S.node = n; svSelect.value = id; arrowsBox.innerHTML = '';
    anim = { kind: 'move', from, to, yaw0, yaw1, end: n.yaw, look0: S.look, look1: n.look, t0: performance.now(), dur, lift: Math.min(240, flat * 0.12) };
    if (!dur) finishMove();
    updateStreetText(); dirty = true;
  }
  function finishMove() { S.eye = S.node.pos.slice(); anim = null; buildArrows(); say(S.node.name); dirty = true; }
  function updateStreetText() { $('#sv-where').textContent = S.node ? S.node.name : ''; }
  function buildArrows() {
    arrowsBox.innerHTML = '';
    if (!S.node) return;
    for (const id of S.node.links) {
      const t = VPS.get(id); if (!t) continue;
      const b = doc.createElement('button');
      b.type = 'button'; b.className = 'sv-arrow'; b.dataset.to = id;
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l7 9h-4v7H9v-7H5z"/></svg><span></span>';
      b.querySelector('span').textContent = t.name;
      b.setAttribute('aria-label', 'Go to ' + t.name);
      b.addEventListener('click', () => moveTo(id));
      arrowsBox.appendChild(b);
    }
  }
  function placeArrows() {
    if (S.mode !== 'street' || !S.node || anim) return;
    const e = S.eye;
    const used = [];
    for (const b of arrowsBox.children) {
      const t = VPS.get(b.dataset.to), d = sub(t.pos, e), flat = Math.hypot(d[0], d[2]) || 1;
      const dir = [d[0] / flat, 0, d[2] / flat];
      const ground = e[1] - 7;
      const a = add([e[0], ground, e[2]], scl(dir, 16)), a2 = add(a, scl(dir, 6));
      const s = project(a), s2 = project(a2);
      if (!s || !s2 || s[1] > Hpx - 10 || s[0] < 10 || s[0] > Wpx - 10) {
        // behind you or off screen: park it at the bottom edge, pointing the way to turn
        const ang = angDiff(S.yaw * DEG, Math.atan2(dir[0], -dir[2])), right = ang > 0;
        const n = used.filter(u => u === right).length;
        b.style.transform = `translate3d(${right ? Wpx - 10 : 10}px, ${Hpx * 0.56 + n * 58}px, 0) translate(${right ? '-100%' : '0'}, -50%)`;
        used.push(right); b.classList.add('off', right ? 'off-r' : 'off-l');
        b.querySelector('svg').style.transform = `rotate(${right ? 90 : -90}deg)`;
        continue;
      }
      b.classList.remove('off', 'off-l', 'off-r');
      const rot = Math.atan2(s2[0] - s[0], -(s2[1] - s[1])) / DEG;
      b.querySelector('svg').style.transform = `rotate(${rot.toFixed(0)}deg)`;
      b.style.transform = `translate3d(${s[0].toFixed(1)}px, ${s[1].toFixed(1)}px, 0) translate(-50%, -50%)`;
    }
  }
  svSelect.addEventListener('change', () => moveTo(svSelect.value));
  $('#sv-exit').addEventListener('click', exitStreet);
  // minimap
  const MS = W.sea, mPad = 8;
  const mScale = Math.min((176 - 2 * mPad) / (MS[2] - MS[0]), (176 - 2 * mPad) / (MS[3] - MS[1]));
  const mx = x => mPad + (x - MS[0]) * mScale, mz = z => mPad + (z - MS[1]) * mScale;
  function drawMini() {
    if (S.mode !== 'street') return;
    const c = mctx; c.clearRect(0, 0, 176, 176);
    c.fillStyle = S.night ? '#0b3b47' : '#3cc7c6'; c.fillRect(mx(MS[0]), mz(MS[1]), (MS[2] - MS[0]) * mScale, (MS[3] - MS[1]) * mScale);
    const poly = (P, fill) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(mx(p[0]), mz(p[1])) : c.moveTo(mx(p[0]), mz(p[1])))); c.closePath(); c.fillStyle = fill; c.fill(); };
    poly(W.sandbank, '#e6d3a3'); poly(W.city, '#5f9d3f'); poly(W.island2, '#5f9d3f');
    for (const p of PLACES) {
      if (!p.pos || p.kind === 'sandbank') continue;
      c.fillStyle = p.layer === 'sky' ? '#7b5cff' : p.layer === 'city' ? '#2b4a1d' : '#1d3557';
      c.beginPath(); c.arc(mx(p.pos[0]), mz(p.pos[2]), p.layer === 'city' ? 1.4 : 2.4, 0, 7); c.fill();
    }
    for (const v of VPS.values()) { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(mx(v.pos[0]), mz(v.pos[2]), 1.6, 0, 7); c.fill(); }
    const x = mx(S.eye[0]), z = mz(S.eye[2]), y = S.yaw * DEG, half = S.fov * DEG * 0.6;
    c.fillStyle = 'rgba(47,85,212,.35)'; c.beginPath(); c.moveTo(x, z);
    c.arc(x, z, 26, y - Math.PI / 2 - half, y - Math.PI / 2 + half); c.closePath(); c.fill();
    c.fillStyle = '#2f55d4'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(x, z, 4.5, 0, 7); c.fill(); c.stroke();
  }
  mini.addEventListener('click', e => {
    const r = mini.getBoundingClientRect(), x = (e.clientX - r.left) * 176 / r.width, z = (e.clientY - r.top) * 176 / r.height;
    const wx = MS[0] + (x - mPad) / mScale, wz = MS[1] + (z - mPad) / mScale;
    let best = null, bd = Infinity;
    for (const v of VPS.values()) { const d = Math.hypot(v.pos[0] - wx, v.pos[2] - wz); if (d < bd) { bd = d; best = v; } }
    if (best) moveTo(best.id);
  });

  /* ---------- Selection ---------- */
  const chip = doc.createElement('div'); chip.className = 'map-sel'; chip.hidden = true; view.appendChild(chip);
  function select(id, opt) {
    opt = opt || {};
    const p = BY_ID.get(id);
    if (!p) { S.sel = null; chip.hidden = true; details.forEach(d => d.classList.remove('sel')); dirty = true; return; }
    S.sel = id; dirty = true;
    details.forEach((d, k) => { d.classList.toggle('sel', k === id); if (k !== id && d.open && opt.from !== 'list') d.open = false; });
    const d = details.get(id);
    if (d && !d.open) { d.dataset.quiet = '1'; d.open = true; }
    if (d && opt.from !== 'list') {
      const side = $('#side');
      const r = d.getBoundingClientRect(), sr = side.getBoundingClientRect();
      if (getComputedStyle(side).overflowY === 'auto' && (r.top < sr.top || r.bottom > sr.bottom)) side.scrollTop += r.top - sr.top - 80;
    }
    chip.hidden = false; $('#map-hint').hidden = true;
    chip.innerHTML = '';
    const name = doc.createElement('strong'); name.textContent = p.name;
    const basis = doc.createElement('span'); basis.className = 'map-sel-basis'; basis.textContent = DATA.basis[p.basis][0];
    const btn = doc.createElement('button'); btn.type = 'button'; btn.className = 'btn'; btn.textContent = 'Details';
    btn.addEventListener('click', () => openDetails(id));
    const x = doc.createElement('button'); x.type = 'button'; x.className = 'map-sel-x'; x.setAttribute('aria-label', 'Clear the selection'); x.textContent = '×';
    x.addEventListener('click', () => { const dd = details.get(id); if (dd) dd.open = false; select(null); });
    chip.append(name, basis, btn, x);
    if (opt.fly) focusPlace(p);
    try { history.replaceState(null, '', '#place-' + id); } catch (e) { /* file: URLs */ }
    say(opt.say || (p.name + '. ' + DATA.basis[p.basis][0] + '.'));
  }
  // a place's card in the list: open, in view and focused
  function openDetails(id) {
    const dd = details.get(id); if (!dd) return;
    if (!dd.open) { dd.dataset.quiet = '1'; dd.open = true; }
    dd.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    const s = dd.querySelector('summary'); if (s) s.focus({ preventScroll: true });
  }
  // every place on the map, in the order of the list: N and Shift+N step through them
  const ORDER = PLACES.filter(p => anchors.has(p.id));
  const WHERE = { city: 'On City Island', sea: 'In the sea', sky: 'In the sky', landmark: 'Landmark' };
  function stepPlace(dir) {
    const i = ORDER.findIndex(p => p.id === S.sel);
    const j = i < 0 ? (dir > 0 ? 0 : ORDER.length - 1) : (i + dir + ORDER.length) % ORDER.length;
    const p = ORDER[j];
    select(p.id, { fly: true, from: 'keys', say: `${p.name}, ${j + 1} of ${ORDER.length}. ${WHERE[p.layer]}. ${DATA.basis[p.basis][0]}. Enter opens its details.` });
  }
  // the place whose name sits nearest the middle of the screen
  function middlePlace() {
    computeCamera();
    let best = null, bd = Infinity;
    for (const p of ORDER) {
      if (!S.sky && p.layer === 'sky') continue;
      const q = project(anchors.get(p.id)); if (!q) continue;
      const d = Math.hypot(q[0] - Wpx / 2, q[1] - Hpx / 2);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }
  // what the map shows, said after a move with the keys or the buttons
  const DIRS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
  const heading = deg => DIRS[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
  function facingLink() {
    let best = null, bd = Infinity;
    if (!S.node) return null;
    for (const id of S.node.links) { const t = VPS.get(id), d = sub(t.pos, S.eye); const a = Math.abs(angDiff(S.yaw * DEG, Math.atan2(d[0], -d[2]))); if (a < bd) { bd = a; best = id; } }
    return best;
  }
  function describeView() {
    if (S.mode === 'street') {
      const to = facingLink();
      return 'Facing ' + heading(S.yaw) + (to ? '. Enter walks to ' + VPS.get(to).name + '.' : '.');
    }
    const p = S.dist >= HOME.dist * 0.92 ? null : middlePlace();
    return (p ? 'Centred near ' + p.name : 'The whole map') + '. Facing ' + heading(S.bearing) + ', ' +
      (S.pitch > 80 ? 'looking straight down.' : 'tilted.');
  }
  let viewSayT = 0;
  function sayViewSoon() {
    clearTimeout(viewSayT);
    viewSayT = setTimeout(() => { if (anim) { sayViewSoon(); return; } say(describeView()); }, 650);
  }
  function focusPlace(p) {
    const a = anchors.get(p.id) || p.pos;
    if (S.mode === 'street') { // turn to face it
      const d = sub(a, S.eye), flat = Math.hypot(d[0], d[2]);
      const yaw1 = Math.atan2(d[0], -d[2]) / DEG, look1 = clamp(Math.atan2(d[1], flat) / DEG, -60, 60);
      anim = still ? null : { kind: 'turn', yaw0: S.yaw, yaw1, look0: S.look, look1, t0: performance.now(), dur: 700 };
      if (still) { S.yaw = yaw1; S.look = look1; }
      dirty = true; return;
    }
    const big = { tornado: 1500, zen: 1300, sandbank: 3200, volcano: 1300, iceberg: 1000, 'star-red': 1400, 'star-green': 1100, 'star-blue': 1000, island2: 1100, bridge: 700, fireice: 900, crystal: 900, moon: 700, hideout: 1000 };
    const dist = big[p.kind] || (p.layer === 'city' ? 520 : 800);
    const ty = p.layer === 'sky' ? (p.pos[1] + (a[1] - p.pos[1]) * 0.5) : Math.min(a[1] * 0.35, 200);
    const to = { t: [a[0], ty, a[2]], dist, bearing: S.bearing, pitch: S.pitch > 80 ? (p.layer === 'sky' ? 30 : 58) : clamp(S.pitch, p.layer === 'sky' ? 16 : 30, 70) };
    flyTo(to);
  }
  function flyTo(to, dur) {
    const from = { t: S.t.slice(), dist: S.dist, bearing: S.bearing, pitch: S.pitch };
    if (still) { Object.assign(S, { t: to.t.slice(), dist: to.dist, bearing: to.bearing, pitch: to.pitch }); clampTarget(); dirty = true; return; }
    const far = Math.hypot(to.t[0] - from.t[0], to.t[2] - from.t[2]);
    anim = { kind: 'fly', from, to, t0: performance.now(), dur: dur || clamp(700 + far * 0.35, 800, 2000), hop: Math.min(far * 0.6, 2500) };
    dirty = true;
  }
  details.forEach((d, id) => {
    d.addEventListener('toggle', () => {
      if (d.dataset.quiet) { delete d.dataset.quiet; return; }
      if (d.open) { if (BY_ID.has(id)) select(id, { fly: true, from: 'list' }); }
      else if (S.sel === id) { S.sel = null; chip.hidden = true; d.classList.remove('sel'); dirty = true; }
    });
  });
  $$('.pl-go').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.go;
    select(id, { fly: true, from: 'list' });
    if (window.innerWidth < 900) $('.map-stage').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  }));

  /* ---------- Input ---------- */
  const pointers = new Map();
  let drag = null, moved = 0;
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
    anim = anim && anim.kind === 'move' ? anim : null;
    moved = 0;
    const rotate = e.button === 2 || e.ctrlKey || e.metaKey || e.shiftKey;
    if (pointers.size === 1) {
      drag = { kind: S.mode === 'street' ? 'look' : rotate ? 'rotate' : 'pan', x: e.offsetX, y: e.offsetY, start: null };
      if (drag.kind === 'pan') { computeCamera(); drag.start = hitY(ray(e.offsetX, e.offsetY), S.t[1]); }
      canvas.classList.add('dragging');
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      drag = { kind: 'pinch', d: Math.hypot(b.x - a.x, b.y - a.y), ang: Math.atan2(b.y - a.y, b.x - a.x), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
    }
  });
  canvas.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) {
      if (e.pointerType === 'mouse') canvas.classList.toggle('over-label', !!labelAt(e.offsetX, e.offsetY));
      return;
    }
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
    if (!drag) return;
    moved += Math.abs(e.offsetX - prev.x) + Math.abs(e.offsetY - prev.y);
    if (drag.kind === 'pinch' && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(b.x - a.x, b.y - a.y), ang = Math.atan2(b.y - a.y, b.x - a.x), mxx = (a.x + b.x) / 2, myy = (a.y + b.y) / 2;
      if (S.mode === 'street') { S.fov = clamp(S.fov * drag.d / Math.max(d, 1), 30, 90); }
      else {
        zoomAt(drag.d / Math.max(d, 1), mxx, myy);
        S.bearing -= angDiff(drag.ang, ang) / DEG;
        S.pitch = clamp(S.pitch + (myy - drag.my) * 0.25, 14, 90);
        panBy(mxx - drag.mx, 0);
      }
      Object.assign(drag, { d, ang, mx: mxx, my: myy }); dirty = true; return;
    }
    const dx = e.offsetX - drag.x, dy = e.offsetY - drag.y;
    drag.x = e.offsetX; drag.y = e.offsetY;
    if (drag.kind === 'look') {
      const k = S.fov / Hpx;
      S.yaw -= dx * k; S.look = clamp(S.look + dy * k, -80, 80); anim = null;
    } else if (drag.kind === 'rotate') {
      S.bearing -= dx * 0.3; S.pitch = clamp(S.pitch + dy * 0.3, 14, 90);
    } else if (drag.kind === 'pan' && drag.start) {
      computeCamera();
      const now = hitY(ray(e.offsetX, e.offsetY), S.t[1]);
      if (now) { S.t[0] += drag.start[0] - now[0]; S.t[2] += drag.start[2] - now[2]; clampTarget(); }
    }
    dirty = true;
  });
  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    canvas.classList.remove('dragging');
    if (pointers.size === 0) {
      const wasClick = drag && drag.kind !== 'pinch' && moved < 6 && e.type === 'pointerup';
      drag = null;
      if (wasClick && e.button !== 2) {
        const named = labelAt(e.offsetX, e.offsetY);
        const id = named || pickAt(e.offsetX, e.offsetY);
        if (id) select(id, { fly: !!named, from: 'map' });
        dirty = true;
      }
    } else if (pointers.size === 1) {
      const [a] = [...pointers.values()];
      drag = { kind: S.mode === 'street' ? 'look' : 'pan', x: a.x, y: a.y, start: null };
      if (drag.kind === 'pan') { computeCamera(); drag.start = hitY(ray(a.x, a.y), S.t[1]); }
    }
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('dblclick', e => { if (S.mode === 'map') { zoomAt(0.5, e.offsetX, e.offsetY, true); } });
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    const k = Math.exp(clamp(e.deltaY * (e.deltaMode === 1 ? 33 : 1), -300, 300) * 0.0018);
    if (S.mode === 'street') S.fov = clamp(S.fov * k, 30, 90);
    else zoomAt(k, e.offsetX, e.offsetY);
    anim = anim && anim.kind === 'move' ? anim : null; dirty = true;
  }, { passive: false });
  function zoomAt(k, sx, sy, smooth) {
    computeCamera();
    const p = hitY(ray(sx, sy), S.t[1]);
    const nd = clamp(S.dist * k, 90, 9500), kk = nd / S.dist;
    if (smooth && !still) {
      const t = p ? [p[0] + (S.t[0] - p[0]) * kk, S.t[1], p[2] + (S.t[2] - p[2]) * kk] : S.t.slice();
      flyTo({ t, dist: nd, bearing: S.bearing, pitch: S.pitch }, 450); return;
    }
    if (p) { S.t[0] = p[0] + (S.t[0] - p[0]) * kk; S.t[2] = p[2] + (S.t[2] - p[2]) * kk; }
    S.dist = nd; clampTarget(); dirty = true;
  }
  function panBy(dx, dy) { // screen pixels
    const k = S.dist * VIEW_K / Hpx, b = S.bearing * DEG;
    S.t[0] += (-dx * Math.cos(b) - dy * Math.sin(b)) * k; S.t[2] += (-dx * Math.sin(b) + dy * Math.cos(b)) * k; clampTarget(); dirty = true;
  }
  canvas.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    const k = e.key;
    let used = true;
    if (S.mode === 'street') {
      if (k === 'ArrowLeft') S.yaw -= 10; else if (k === 'ArrowRight') S.yaw += 10;
      else if (k === 'ArrowUp') S.look = clamp(S.look + 8, -80, 80); else if (k === 'ArrowDown') S.look = clamp(S.look - 8, -80, 80);
      else if (k === '+' || k === '=') S.fov = clamp(S.fov * 0.85, 30, 90); else if (k === '-' || k === '_') S.fov = clamp(S.fov / 0.85, 30, 90);
      else if (k === 'Escape') exitStreet();
      else if (k === 'Enter' || k === ' ') { const best = facingLink(); if (best) moveTo(best); } // go the way you face
      else used = false;
      if (used && k.startsWith('Arrow')) sayViewSoon();
    } else {
      if (k === 'ArrowLeft') panBy(60, 0); else if (k === 'ArrowRight') panBy(-60, 0);
      else if (k === 'ArrowUp') panBy(0, 60); else if (k === 'ArrowDown') panBy(0, -60);
      else if (k === '+' || k === '=') zoomAt(0.8, Wpx / 2, Hpx / 2); else if (k === '-' || k === '_') zoomAt(1.25, Wpx / 2, Hpx / 2);
      else if (k === 'q' || k === 'Q') S.bearing -= 15; else if (k === 'e' || k === 'E') S.bearing += 15;
      else if (k === 'w' || k === 'W') S.pitch = clamp(S.pitch - 8, 14, 90); else if (k === 's' || k === 'S') S.pitch = clamp(S.pitch + 8, 14, 90);
      else if (k === 't' || k === 'T') flyTo({ t: S.t.slice(), dist: S.dist, bearing: 0, pitch: 90 });
      else if (k === 'Home') flyTo(HOME);
      else if (k === 'Escape') { const d = S.sel && details.get(S.sel); if (d) d.open = false; select(null); }
      else if (k === 'n' || k === 'N') stepPlace(e.shiftKey ? -1 : 1);
      else if (k === 'Enter') { if (S.sel) openDetails(S.sel); else { const p = middlePlace(); if (p) select(p.id, { fly: true, from: 'keys' }); } }
      else used = false;
      if (used && VIEW_KEYS.has(k)) sayViewSoon();
    }
    if (!used) {
      if (k === 'l' || k === 'L') toggleLabels(); else if (k === 'f' || k === 'F') toggleFull();
      else if (k === 'p' || k === 'P') setStill(!still, true); else return;
    }
    e.preventDefault(); dirty = true;
  });
  const VIEW_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', '_', 'q', 'Q', 'e', 'E', 'w', 'W', 's', 'S', 't', 'T', 'Home']);

  /* ---------- Buttons ---------- */
  const tiltBtn = $('#tilt-btn'), nightBtn = $('#night-btn'), labelsBtn = $('#labels-btn'), fullBtn = $('#full-btn');
  function toggleLabels() { S.labels = !S.labels; labelsBtn.setAttribute('aria-pressed', String(S.labels)); dirty = true; }
  function setNight(on) { S.night = on; nightBtn.setAttribute('aria-pressed', String(on)); nightBtn.setAttribute('aria-label', 'Night'); view.classList.toggle('night', on); store.set('spts-map-night', on ? '1' : '0'); dirty = true; }
  function toggleFull() {
    const stage = $('.map-stage');
    if (doc.fullscreenElement) doc.exitFullscreen(); else if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
  }
  doc.addEventListener('fullscreenchange', () => { fullBtn.setAttribute('aria-pressed', String(!!doc.fullscreenElement)); });
  if (!(doc.fullscreenEnabled && $('.map-stage').requestFullscreen)) fullBtn.hidden = true;
  $('#ctrl').addEventListener('click', e => {
    const b = e.target.closest('button[data-act]'); if (!b) return;
    const act = b.dataset.act;
    if (S.mode === 'street' && /^(zoom|turn|tilt|north)/.test(act)) {
      if (act === 'zoom-in') S.fov = clamp(S.fov * 0.8, 30, 90); else if (act === 'zoom-out') S.fov = clamp(S.fov / 0.8, 30, 90);
      else if (act === 'turn-left') S.yaw -= 20; else if (act === 'turn-right') S.yaw += 20; else if (act === 'north') { S.yaw = 0; S.look = 0; }
      if (act !== 'zoom-in' && act !== 'zoom-out') sayViewSoon();
      dirty = true; return;
    }
    if (act === 'zoom-in') zoomAt(0.6, Wpx / 2, Hpx / 2, true);
    else if (act === 'zoom-out') zoomAt(1.6, Wpx / 2, Hpx / 2, true);
    else if (act === 'turn-left') flyTo({ t: S.t.slice(), dist: S.dist, bearing: S.bearing - 30, pitch: S.pitch }, 400);
    else if (act === 'turn-right') flyTo({ t: S.t.slice(), dist: S.dist, bearing: S.bearing + 30, pitch: S.pitch }, 400);
    else if (act === 'north') flyTo({ t: S.t.slice(), dist: S.dist, bearing: 0, pitch: 90 }, 600);
    else if (act === 'tilt') flyTo({ t: S.t.slice(), dist: S.dist, bearing: S.bearing, pitch: S.pitch > 75 ? 42 : 90 }, 600);
    else if (act === 'street') { if (!suppressClick) enterStreet(nearestViewpoint(S.t).id, true); }
    else if (act === 'night') setNight(!S.night);
    else if (act === 'labels') toggleLabels();
    else if (act === 'full') toggleFull();
    else if (act === 'help') openHelp();
    if (/^(zoom|turn|tilt|north)/.test(act)) sayViewSoon();
    dirty = true;
  });
  function nearestViewpoint(p) {
    let best = null, bd = Infinity;
    for (const v of VPS.values()) { const d = Math.hypot(v.pos[0] - p[0], v.pos[2] - p[2]) + Math.max(0, v.pos[1] - 40) * 0.6; if (d < bd) { bd = d; best = v; } }
    return best;
  }
  // drag the figure onto the map, as in an online map's street view
  const streetBtn = $('#street-btn');
  let peg = null, suppressClick = false;
  streetBtn.addEventListener('pointerdown', e => {
    if (S.mode !== 'map' || e.button !== 0) return;
    peg = { x0: e.clientX, y0: e.clientY, el: null, dots: [] };
    streetBtn.setPointerCapture(e.pointerId);
  });
  streetBtn.addEventListener('pointermove', e => {
    if (!peg) return;
    if (!peg.el && Math.hypot(e.clientX - peg.x0, e.clientY - peg.y0) > 6) {
      peg.el = doc.createElement('div'); peg.el.className = 'peg'; peg.el.setAttribute('aria-hidden', 'true');
      peg.el.innerHTML = streetBtn.innerHTML; doc.body.appendChild(peg.el);
      view.classList.add('pegging');
      computeCamera();
      for (const v of VPS.values()) {
        const s = project(v.pos); if (!s) continue;
        const d = doc.createElement('div'); d.className = 'peg-dot'; d.style.transform = `translate3d(${s[0]}px, ${s[1]}px, 0) translate(-50%, -50%)`;
        d.title = v.name; labelBox.parentNode.appendChild(d); peg.dots.push({ el: d, v, s });
      }
    }
    if (peg.el) {
      peg.el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -85%)`;
      const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      let best = null, bd = 48;
      for (const d of peg.dots) { const dd = Math.hypot(d.s[0] - x, d.s[1] - y); d.el.classList.remove('hot'); if (dd < bd) { bd = dd; best = d; } }
      if (best) best.el.classList.add('hot');
    }
  });
  streetBtn.addEventListener('pointerup', e => {
    if (!peg) return;
    const p = peg; peg = null;
    if (!p.el) return; // a plain click: the click handler enters street view
    suppressClick = true; setTimeout(() => { suppressClick = false; }, 50);
    p.el.remove(); view.classList.remove('pegging');
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let target = null;
    const hot = p.dots.find(d => d.el.classList.contains('hot'));
    p.dots.forEach(d => d.el.remove());
    if (hot) target = hot.v;
    else if (x >= 0 && y >= 0 && x <= r.width && y <= r.height) { const g = hitY(ray(x, y), 0); if (g) target = nearestViewpoint(g); }
    if (target) enterStreet(target.id, true);
  });

  /* ---------- Settings and help ---------- */
  const helpDlg = $('#map-help'), bigBox = $('#set-big'), stillBox = $('#set-still');
  function setStill(on, announce) {
    still = on; stillBox.checked = on; view.classList.toggle('still', on);
    store.set('spts-map-still', on ? '1' : '0');
    if (on && anim) anim.dur = 0; // a flight under way ends at once
    if (announce) say(on ? 'Motion paused.' : 'Motion on.');
    dirty = true; kick();
  }
  function setBigNames(on) {
    labelBox.classList.toggle('big', on); bigBox.checked = on;
    store.set('spts-map-big', on ? '1' : '0');
    measureLabels(); dirty = true; kick();
  }
  bigBox.addEventListener('change', () => setBigNames(bigBox.checked));
  stillBox.addEventListener('change', () => setStill(stillBox.checked));
  let helpFrom = null;
  function openHelp() {
    if (helpDlg.open) return;
    helpFrom = doc.activeElement;
    if (helpDlg.showModal) helpDlg.showModal(); else helpDlg.setAttribute('open', '');
  }
  function closeHelp() {
    if (helpDlg.close) helpDlg.close();
    else { helpDlg.removeAttribute('open'); helpDlg.dispatchEvent(new Event('close')); }
  }
  helpDlg.addEventListener('close', () => {
    const back = helpFrom; helpFrom = null;
    if (back && back.isConnected && back !== doc.body) back.focus({ preventScroll: true });
  });
  $('#help-x').addEventListener('click', closeHelp);
  helpDlg.addEventListener('click', e => { // a click outside the panel, on the dimmed map, closes it
    if (e.target !== helpDlg) return;
    const r = helpDlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeHelp();
  });
  $('#help-places').addEventListener('click', e => {
    e.preventDefault(); helpFrom = null; closeHelp();
    if (doc.fullscreenElement) doc.exitFullscreen();
    const h = $('#places-h'); h.setAttribute('tabindex', '-1');
    h.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); h.focus({ preventScroll: true });
  });
  // keys that work anywhere on the page: ? for help, / to find a place
  doc.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || helpDlg.open) return;
    const t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, [contenteditable]')) return;
    if (e.key === '?') { e.preventDefault(); openHelp(); }
    else if (e.key === '/' && S.mode === 'map' && !findBox.hidden) { e.preventDefault(); findQ.focus(); findQ.select(); }
  });

  /* ---------- Find a place ---------- */
  const findBox = $('#find'), findQ = $('#find-q'), findList = $('#find-list');
  const plain = t => t.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const parser = new DOMParser();
  const textOf = h => parser.parseFromString('<p>' + h + '</p>', 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
  // the tables write stats short (BT x50) and gangs by tier: a search for the long words finds them too
  const ALIAS = { fs: 'fist strength', bt: 'body toughness', pp: 'psychic power', jf: 'jump force', jp: 'jump force', ms: 'movement speed' };
  const aliases = t => {
    const out = (t.match(/\b(FS|BT|PP|JF|JP|MS)\b/g) || []).map(a => ALIAS[a.toLowerCase()]);
    if (/\bTier \d+ [A-Z]/.test(t)) out.push('gang enemies');
    return out.join(' ');
  };
  // a field counts more when it says what a place is for: what it trains, who is there
  const WEIGHT = { Trains: 3, "Who's there": 3, Look: 4, Where: 4 };
  const words = t => ' ' + t.replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const FINDABLE = PLACES.concat(DATA.unplaced || []).map((p, i) => ({
    p, i, name: words(plain(p.name)), short: words(plain(p.short || '')),
    fields: (p.fields || []).map(([k, v]) => {
      const t = textOf(v), low = plain(t);
      return { k, t, low, words: words(low) + words(aliases(t)), w: WEIGHT[k] || 5 };
    }),
  }));
  function findMatches(q) {
    const ws = plain(q).split(/[^a-z0-9]+/).filter(Boolean);
    if (!ws.length) return [];
    const out = [];
    for (const f of FINDABLE) {
      let score = 0, why = null;
      for (const w of ws) {
        if (f.name.startsWith(' ' + w) || f.short.startsWith(' ' + w)) continue; // the name starts with it
        if (f.name.includes(' ' + w) || f.short.includes(' ' + w)) { score += 1; continue; } // a word of the name does
        if (f.name.includes(w) || f.short.includes(w)) { score += 2; continue; }
        let hit = null;
        for (const x of f.fields) if (x.words.includes(' ' + w) && (!hit || x.w < hit.w)) hit = x;
        if (!hit) { score = -1; break; }
        score += hit.w; if (!why) why = [hit, w];
      }
      if (score >= 0) out.push({ f, score, why });
    }
    return out.sort((a, b) => a.score - b.score || a.f.i - b.f.i);
  }
  function snippet(why) { // the words around the match in a field, for the second line of a result
    const [x, w] = why, m = new RegExp('(^|[^a-z0-9])' + w).exec(x.low), at = m ? m.index + m[1].length : 0;
    const from = Math.max(0, at - 24), to = Math.min(x.t.length, at + w.length + 36);
    return x.k + ': ' + (from ? '…' : '') + x.t.slice(from, to) + (to < x.t.length ? '…' : '');
  }
  let found = [], active = -1, findSayT = 0;
  function renderFind() {
    const q = findQ.value.trim(), all = findMatches(q);
    found = all.slice(0, 8);
    findList.textContent = '';
    found.forEach((m, i) => {
      const p = m.f.p, li = doc.createElement('li');
      li.id = 'find-o-' + i; li.className = 'find-opt'; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      const name = doc.createElement('span'); name.className = 'find-name'; name.textContent = p.name;
      const sub2 = doc.createElement('span'); sub2.className = 'find-sub';
      sub2.textContent = (anchors.has(p.id) ? WHERE[p.layer] : 'Not on the map') + (m.why ? ' · ' + snippet(m.why) : '');
      li.append(name, sub2);
      li.addEventListener('pointerdown', e => e.preventDefault()); // keep the focus in the box
      li.addEventListener('click', () => choose(i));
      findList.appendChild(li);
    });
    active = -1; findQ.removeAttribute('aria-activedescendant');
    const open = found.length > 0;
    findList.hidden = !open; findQ.setAttribute('aria-expanded', String(open));
    furn = null; dirty = true; kick();
    clearTimeout(findSayT);
    findSayT = setTimeout(() => {
      if (!q || findQ.value.trim() !== q) return;
      say(all.length ? (all.length === 1 ? '1 place matches' : all.length + ' places match') +
        (all.length > found.length ? '; the first ' + found.length + ' are listed' : '') + '. Up and down arrows to choose, Enter to go there.'
        : 'No place matches ' + q + '.');
    }, 450);
  }
  function setActive(i) {
    if (!found.length) return;
    active = (i + found.length) % found.length;
    [...findList.children].forEach((li, k) => { li.setAttribute('aria-selected', String(k === active)); li.classList.toggle('active', k === active); });
    const li = findList.children[active];
    findQ.setAttribute('aria-activedescendant', li.id);
    li.scrollIntoView({ block: 'nearest' });
  }
  function closeFind() {
    if (findList.hidden) return;
    findList.hidden = true; findQ.setAttribute('aria-expanded', 'false'); findQ.removeAttribute('aria-activedescendant');
    active = -1; furn = null; dirty = true; kick();
  }
  function choose(i) {
    const m = found[i]; if (!m) return;
    const p = m.f.p;
    findQ.value = p.name; closeFind(); clearTimeout(findSayT);
    if (anchors.has(p.id)) select(p.id, { fly: true, from: 'find' });
    else { openDetails(p.id); say(p.name + ' is not on the map. ' + (p.unplaced || '')); }
    kick();
  }
  findQ.addEventListener('input', renderFind);
  findQ.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (findList.hidden) renderFind();
      setActive(active + (e.key === 'ArrowDown' ? 1 : (active < 0 ? 0 : -1)));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (findList.hidden && findQ.value.trim()) renderFind();
      if (found.length) choose(active < 0 ? 0 : active);
    } else if (e.key === 'Escape') {
      if (!findList.hidden) { e.preventDefault(); closeFind(); }
      else if (findQ.value) { e.preventDefault(); findQ.value = ''; }
    }
  });
  findBox.addEventListener('focusout', e => { if (!findBox.contains(e.relatedTarget)) closeFind(); });

  /* ---------- Size and loop ---------- */
  // the buttons stand in one column, or in two when the map is too short for one
  const ctrlEl = $('#ctrl');
  function fitCtrl() {
    if (ctrlEl.hidden) return;
    ctrlEl.classList.remove('cols');
    if (ctrlEl.offsetTop + ctrlEl.offsetHeight + 12 > view.clientHeight) ctrlEl.classList.add('cols');
    const vr = view.getBoundingClientRect(), cr = ctrlEl.getBoundingClientRect();
    view.style.setProperty('--ctrl-room', Math.round(Math.max(0, vr.right - cr.left)) + 'px');
    furn = null;
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    Wpx = Math.max(1, r.width); Hpx = Math.max(1, r.height);
    canvas.width = Math.round(Wpx * dpr); canvas.height = Math.round(Hpx * dpr);
    fitCtrl();
    dirty = true;
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas); else window.addEventListener('resize', resize);
  resize();
  let onScreen = true;
  if (window.IntersectionObserver) new IntersectionObserver(es => { onScreen = es[0].isIntersecting; if (onScreen) kick(); }).observe(canvas);
  doc.addEventListener('visibilitychange', () => { if (!doc.hidden) kick(); });
  const needle = $('#needle');
  let running = false;
  function kick() { if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(frame); } }
  function step(now) {
    if (!anim) return;
    const t = anim.dur ? clamp((now - anim.t0) / anim.dur, 0, 1) : 1, e = ease(t);
    if (anim.kind === 'fly') {
      const a = anim.from, b = anim.to;
      S.t = [lerp(a.t[0], b.t[0], e), lerp(a.t[1], b.t[1], e), lerp(a.t[2], b.t[2], e)];
      S.dist = lerp(a.dist, b.dist, e) + Math.sin(Math.PI * e) * anim.hop * 0.5;
      S.bearing = a.bearing + angDiff(a.bearing * DEG, b.bearing * DEG) / DEG * e; S.pitch = lerp(a.pitch, b.pitch, e);
    } else if (anim.kind === 'move') {
      S.eye = [lerp(anim.from[0], anim.to[0], e), lerp(anim.from[1], anim.to[1], e) + Math.sin(Math.PI * e) * anim.lift, lerp(anim.from[2], anim.to[2], e)];
      const turn = clamp(t * 3, 0, 1), settle = clamp((t - 0.7) / 0.3, 0, 1);
      const travel = anim.yaw0 + angDiff(anim.yaw0 * DEG, anim.yaw1 * DEG) / DEG * ease(turn);
      S.yaw = travel + angDiff(travel * DEG, anim.end * DEG) / DEG * ease(settle);
      S.look = lerp(anim.look0, anim.look1, e);
    } else if (anim.kind === 'turn') {
      S.yaw = anim.yaw0 + angDiff(anim.yaw0 * DEG, anim.yaw1 * DEG) / DEG * e; S.look = lerp(anim.look0, anim.look1, e);
    }
    if (t >= 1) { if (anim.kind === 'move') finishMove(); else anim = null; }
    dirty = true;
  }
  function frame(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
    if (!still) { clock += dt; dirty = true; }
    step(now);
    if (dirty && onScreen && !doc.hidden) {
      draw(); placeLabels(); placeArrows(); drawMini();
      needle.setAttribute('transform', `rotate(${(-(S.mode === 'street' ? S.yaw : S.bearing)).toFixed(1)} 12 12)`);
      tiltBtn.setAttribute('aria-pressed', String(S.mode === 'map' && S.pitch < 80));
      dirty = false;
    }
    if ((anim || !still) && onScreen && !doc.hidden) requestAnimationFrame(frame);
    else running = false;
  }
  const kickOn = ['pointerdown', 'pointermove', 'wheel', 'keydown'];
  kickOn.forEach(ev => canvas.addEventListener(ev, kick));
  ['click', 'toggle', 'change'].forEach(ev => doc.addEventListener(ev, kick, true));
  window.addEventListener('resize', kick);

  /* ---------- Start ---------- */
  // the whole square of sea, whatever the shape of the window
  const fit = Math.max((W.sea[3] - W.sea[1] + 260) / VIEW_K, (W.sea[2] - W.sea[0] + 260) / (VIEW_K * Wpx / Hpx));
  Object.assign(HOME, { t: [(W.sea[0] + W.sea[2]) / 2, 0, (W.sea[1] + W.sea[3]) / 2], dist: Math.min(fit, 9500) });
  Object.assign(S, { t: HOME.t.slice(), dist: HOME.dist, bearing: 0, pitch: 90 });
  for (let i = 0; i < 30 && Wpx >= Hpx; i++) {
    computeCamera();
    const inside = [...anchors.values()].every(a => { const q = project(a); return q && q[0] > 50 && q[0] < Wpx - 80 && q[1] > 34 && q[1] < Hpx - 30; });
    if (inside) break;
    S.dist *= 1.05; HOME.dist = S.dist;
  }
  const hint = $('#map-hint');
  const coarse = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  hint.textContent = coarse ? 'Drag to move · pinch to zoom · two fingers to turn and tilt · ? for help'
    : 'Drag to move · scroll to zoom · right-drag to turn and tilt · ? for help';
  hint.hidden = false;
  ['pointerdown', 'wheel', 'keydown'].forEach(ev => canvas.addEventListener(ev, () => { hint.hidden = true; furn = null; dirty = true; }, { once: true }));
  const savedNight = store.get('spts-map-night');
  setNight(savedNight ? savedNight === '1' : theme === 'dark');
  stillBox.checked = still; view.classList.toggle('still', still);
  if (store.get('spts-map-big') === '1') setBigNames(true);
  findBox.hidden = false; fitCtrl();
  const m = /^#place-([a-z0-9-]+)$/.exec(location.hash);
  if (m && BY_ID.has(m[1])) { select(m[1], { fly: false }); focusPlace(BY_ID.get(m[1])); if (anim && anim.kind === 'fly') anim.t0 = performance.now() + 300; }
  $('#fallback').hidden = true;
  canvas.setAttribute('aria-label', '3D map of the world, ' + PLACES.length + ' places. Top-down view.');
  window.__sptsMap = {
    state: S, select, enterStreet, exitStreet, moveTo, flyTo, pickAt, project: p => { computeCamera(); return project(p); },
    setStill, setBigNames, openHelp, describeView, still: () => still, order: () => ORDER.map(p => p.id),
  };
  kick();
  }
})();
