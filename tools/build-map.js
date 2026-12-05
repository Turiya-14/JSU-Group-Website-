/* Maharashtra districts GeoJSON -> projected, topology-aware simplified SVG paths.
   Usage: node build-map.js <in.geojson> <out.json> <tolerance>
   - equirectangular projection scaled by cos(lat0), fitted to a 1000-wide viewBox
   - shared borders are split at junctions and simplified once per chain
     (Douglas-Peucker), so neighbouring districts keep identical edges     */
'use strict';
const fs = require('fs');
const [, , IN, OUT, TOL] = process.argv;
const tol = +(TOL || 0.8);
const src = JSON.parse(fs.readFileSync(IN, 'utf8'));

const RENAME = { Ahmadnagar: 'Ahilyanagar', Raigarh: 'Raigad', Bid: 'Beed', Buldana: 'Buldhana', Gondiya: 'Gondia', Osmanabad: 'Dharashiv', Aurangabad: 'Chhatrapati Sambhajinagar' };
const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

// ---- collect rings ----------------------------------------------------------
const districts = src.features.map((f) => {
  const raw = f.properties.dtname;
  const name = RENAME[raw] || raw;
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  return { raw, name, slug: slug(name), polys };
});
let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
districts.forEach((d) => d.polys.forEach((p) => p.forEach((r) => r.forEach(([lo, la]) => {
  minLon = Math.min(minLon, lo); maxLon = Math.max(maxLon, lo); minLat = Math.min(minLat, la); maxLat = Math.max(maxLat, la);
}))));
const lat0 = ((minLat + maxLat) / 2) * Math.PI / 180;
const W = 1000, PAD = 8;
const S = (W - 2 * PAD) / ((maxLon - minLon) * Math.cos(lat0));
const H = Math.ceil((maxLat - minLat) * S + 2 * PAD);
const proj = ([lo, la]) => [PAD + (lo - minLon) * Math.cos(lat0) * S, PAD + (maxLat - la) * S];

const key = (p) => p[0].toFixed(6) + ',' + p[1].toFixed(6);
const rings = []; // {d, poly, hole, pts:[[lon,lat]], keys}
districts.forEach((d, di) => d.polys.forEach((p, pi) => p.forEach((r, ri) => {
  let pts = r.slice();
  if (key(pts[0]) === key(pts[pts.length - 1])) pts.pop();
  // drop consecutive duplicates
  pts = pts.filter((q, i) => i === 0 || key(q) !== key(pts[i - 1]));
  rings.push({ di, pi, hole: ri > 0, pts, keys: pts.map(key) });
})));

// which rings use each vertex
const use = new Map();
rings.forEach((r, k) => r.keys.forEach((kk) => { if (!use.has(kk)) use.set(kk, new Set()); use.get(kk).add(k); }));
let shared = 0, total = 0;
use.forEach((s) => { total++; if (s.size > 1) shared++; });

const setKey = (kk) => [...use.get(kk)].sort((a, b) => a - b).join('|');

// ---- simplify ---------------------------------------------------------------
function dp(P, eps) {
  if (P.length < 3) return P.slice();
  const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1;
  const stack = [[0, P.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let md = -1, mi = -1;
    const [ax, ay] = P[a], [bx, by] = P[b];
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1e-9;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((P[i][0] - ax) * dy - (P[i][1] - ay) * dx) / L;
      if (d > md) { md = d; mi = i; }
    }
    if (md > eps) { keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return P.filter((_, i) => keep[i]);
}
const chainCache = new Map(); // canonical chain key -> simplified projected points
function simplifyRing(r) {
  const n = r.pts.length;
  const sk = r.keys.map(setKey);
  const junction = [];
  for (let i = 0; i < n; i++) {
    const prev = sk[(i - 1 + n) % n], next = sk[(i + 1) % n];
    if (sk[i] !== prev || sk[i] !== next) junction.push(i);
  }
  if (junction.length < 2) { // no shared edges: fix two far-apart points
    junction.length = 0; junction.push(0, Math.floor(n / 2));
  }
  const out = [];
  for (let j = 0; j < junction.length; j++) {
    const a = junction[j], b = junction[(j + 1) % junction.length];
    const idx = [];
    for (let i = a; ; i = (i + 1) % n) { idx.push(i); if (i === b) break; }
    const ck = r.keys[idx[0]] + '>' + r.keys[idx[idx.length - 1]] + '#' + idx.length + '#' + r.keys[idx[Math.floor(idx.length / 2)]];
    const rk = r.keys[idx[idx.length - 1]] + '>' + r.keys[idx[0]] + '#' + idx.length + '#' + r.keys[idx[idx.length - 1 - Math.floor(idx.length / 2)]];
    let simp;
    if (chainCache.has(ck)) simp = chainCache.get(ck);
    else if (chainCache.has(rk)) simp = chainCache.get(rk).slice().reverse();
    else { simp = dp(idx.map((i) => proj(r.pts[i])), tol); chainCache.set(ck, simp); }
    for (let i = 0; i < simp.length - 1; i++) out.push(simp[i]);
  }
  return out;
}
const area = (P) => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };

// state border chains: edges used by one ring only
const fmt = (v) => { const s = (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, ''); return s.replace(/^(-?)0\./, '$1.'); };
function toPath(rs) {
  return rs.map((P) => {
    let d = 'M' + fmt(P[0][0]) + ' ' + fmt(P[0][1]) + 'l';
    let px = Math.round(P[0][0] * 10) / 10, py = Math.round(P[0][1] * 10) / 10;
    const parts = [];
    for (let i = 1; i < P.length; i++) {
      const x = Math.round(P[i][0] * 10) / 10, y = Math.round(P[i][1] * 10) / 10;
      const dx = Math.round((x - px) * 10) / 10, dy = Math.round((y - py) * 10) / 10;
      if (dx === 0 && dy === 0) continue;
      let s = fmt(dx) + (dy < 0 ? '' : ' ') + fmt(dy);
      parts.push(s);
      px = x; py = y;
    }
    d += parts.join(' ').replace(/ -/g, '-') + 'z';
    return d;
  }).join('');
}

// point inside polygon + distance to edges: coarse pole of inaccessibility
function inside(P, x, y) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function segDist(x, y, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
}
function labelPoint(P) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  P.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
  let best = null, bd = -1;
  const step = Math.max(x1 - x0, y1 - y0) / 60;
  for (let x = x0; x <= x1; x += step) for (let y = y0; y <= y1; y += step) {
    if (!inside(P, x, y)) continue;
    let d = Infinity;
    for (let i = 0; i < P.length; i++) d = Math.min(d, segDist(x, y, P[i], P[(i + 1) % P.length]));
    if (d > bd) { bd = d; best = [x, y]; }
  }
  return best;
}

let points = 0;
const outD = districts.map((d, di) => {
  const rs = rings.map((r, k) => ({ r, k })).filter((o) => o.r.di === di).map((o) => simplifyRing(o.r)).filter((P) => P.length >= 3 && Math.abs(area(P)) > 6);
  points += rs.reduce((a, P) => a + P.length, 0);
  const main = rs.slice().sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)))[0];
  const lp = labelPoint(main);
  return { name: d.name, raw: d.raw, slug: d.slug, d: toPath(rs), label: lp.map((v) => Math.round(v * 10) / 10), area: Math.round(Math.abs(area(main))) };
});

// state outline from single-use chains
const borderEdges = [];
rings.forEach((r) => {
  const P = simplifyRing(r);
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length];
    borderEdges.push([a, b]);
  }
});
const ek = (a, b) => fmt(a[0]) + ',' + fmt(a[1]) + '>' + fmt(b[0]) + ',' + fmt(b[1]);
const edgeSet = new Map();
borderEdges.forEach(([a, b]) => { const k1 = ek(a, b), k2 = ek(b, a); edgeSet.set(k1, (edgeSet.get(k1) || 0) + 1); edgeSet.set(k2, (edgeSet.get(k2) || 0) + 1); });
const outer = borderEdges.filter(([a, b]) => edgeSet.get(ek(a, b)) === 1);
// join outer edges into polylines
const next = new Map();
outer.forEach(([a, b]) => next.set(fmt(a[0]) + ',' + fmt(a[1]), b));
const seen = new Set();
const lines = [];
outer.forEach(([a]) => {
  const k0 = fmt(a[0]) + ',' + fmt(a[1]);
  if (seen.has(k0)) return;
  const line = [a];
  let k = k0;
  while (next.has(k) && !seen.has(k)) {
    seen.add(k);
    const b = next.get(k);
    line.push(b);
    k = fmt(b[0]) + ',' + fmt(b[1]);
  }
  if (line.length > 2) lines.push(line);
});
const outlineD = lines.map((L) => toPath([L]).replace(/z$/, '')).join('');

const proj1 = (lon, lat) => proj([lon, lat]).map((v) => Math.round(v * 10) / 10);
const out = {
  viewBox: [0, 0, W, H], tol, points, sharedVertexShare: +(shared / total).toFixed(3),
  bytes: outD.reduce((a, d) => a + d.d.length, 0), outlineBytes: outlineD.length,
  districts: outD, outline: outlineD,
  places: {
    nashikCity: proj1(73.7898, 19.9975), chiplun: proj1(73.5154, 17.5325), poladpur: proj1(73.4683, 17.9853), mahad: proj1(73.4167, 18.0833),
  },
  project: { minLon, maxLon, minLat, maxLat, lat0Deg: (lat0 * 180) / Math.PI, S },
};
fs.writeFileSync(OUT, JSON.stringify(out));
console.log(JSON.stringify({ viewBox: out.viewBox, tol, points, shared: out.sharedVertexShare, bytes: out.bytes, outline: out.outlineBytes, outlineLines: lines.length }));
