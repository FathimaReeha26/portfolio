/* Draws the site artwork in public/art: project tiles, experience panels
   and the brushed disc. Run `node scripts/make-art.mjs` after a change. */
import { mkdirSync, writeFileSync } from "node:fs";

const NIGHT = "#000000", SNOW = "#f7f3f2", CRIMSON = "#a50f05", DEEP = "#3a0502", EMBER = "#ff3b2f";
const out = new URL("../public/art/", import.meta.url);
mkdirSync(out, { recursive: true });

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const n = (v) => Number(v.toFixed(1));
const poly = (pts, close = false) => `M${pts.map((p) => `${n(p[0])} ${n(p[1])}`).join("L")}${close ? "Z" : ""}`;
const path = (d, stroke, width, extra = "") => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;

function save(name, w, h, body, glow = [0.5, 0.5, 0.75]) {
  const bg = glow
    ? `<defs><radialGradient id="g" cx="${glow[0]}" cy="${glow[1]}" r="${glow[2]}"><stop stop-color="${CRIMSON}"/><stop offset=".55" stop-color="${DEEP}"/><stop offset="1" stop-color="#0c0201"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/>`
    : "";
  writeFileSync(new URL(`${name}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${bg}${body}</svg>\n`);
}

/* SynCura: a ridge of heartbeats, one of them running high. */
{
  const bump = (t, c, w, a) => a * Math.exp(-(((t - c) / w) ** 2));
  const beat = (t) => bump(t, 0.2, 0.05, 0.13) - bump(t, 0.36, 0.014, 0.14) + bump(t, 0.4, 0.016, 1) - bump(t, 0.445, 0.018, 0.26) + bump(t, 0.68, 0.07, 0.22);
  let body = "";
  for (let i = 0; i < 13; i++) {
    const y = 74 + i * 18, hot = i === 8, phase = rnd() * 0.5, amp = (hot ? 92 : 26 + i * 2.4);
    const pts = [];
    for (let x = -4; x <= 404; x += 2) {
      const env = 0.12 + 0.88 * Math.exp(-(((x - 200) / 120) ** 2));
      pts.push([x, y - beat(((x / 136 + phase) % 1 + 1) % 1) * amp * env]);
    }
    const fill = `<path d="${poly([...pts, [404, 330], [-4, 330]], true)}" fill="#120302" fill-opacity=".82"/>`;
    body += fill + path(poly(pts), hot ? EMBER : SNOW, hot ? 3 : 1.4, hot ? "" : `stroke-opacity="${n(0.35 + i * 0.045)}"`);
  }
  save("syncura", 400, 320, body, [0.5, 0.3, 0.8]);
}

/* Home automation: an isometric cutaway with every room wired to one hub. */
{
  const iso = (x, y, z) => [200 + (x - y) * 24, 142 + (x + y) * 12 - z * 24];
  const face = (pts, fill, op = 1, stroke = SNOW, w = 1.5) => `<path d="${poly(pts.map((p) => iso(...p)), true)}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${w}"/>`;
  const line = (pts, c, w, e = "") => path(poly(pts.map((p) => iso(...p))), c, w, e);
  let b = "";
  for (let k = -1; k <= 7; k++) b += line([[k, -1, 0], [k, 7, 0]], SNOW, 0.7, 'stroke-opacity=".16"') + line([[-1, k, 0], [7, k, 0]], SNOW, 0.7, 'stroke-opacity=".16"');
  b += face([[0, 0, 0], [6, 0, 0], [6, 6, 0], [0, 6, 0]], "#170403", 0.95);
  b += face([[0, 0, 0], [6, 0, 0], [6, 0, 3.4], [0, 0, 3.4]], "#2a0604", 0.96);
  b += face([[0, 0, 0], [0, 6, 0], [0, 6, 3.4], [0, 0, 3.4]], "#1c0403", 0.96);
  b += face([[1, 0, 1], [2.4, 0, 1], [2.4, 0, 2.6], [1, 0, 2.6]], EMBER, 0.9);
  b += face([[3.6, 0, 1], [5, 0, 1], [5, 0, 2.6], [3.6, 0, 2.6]], SNOW, 0.14);
  b += face([[0, 3.8, 0], [0, 5, 0], [0, 5, 2.4], [0, 3.8, 2.4]], SNOW, 0.14);
  b += face([[0, 1.2, 1], [0, 2.6, 1], [0, 2.6, 2.6], [0, 1.2, 2.6]], EMBER, 0.55);
  b += face([[3, 0, 0], [3, 3, 0], [3, 3, 1.2], [3, 0, 1.2]], "#230504", 0.92) + face([[0, 3, 0], [3, 3, 0], [3, 3, 1.2], [0, 3, 1.2]], "#2d0705", 0.92);
  const hub = [4.4, 4.4, 0], nodes = [[1.5, 1.5, 0], [1.4, 4.6, 0], [4.6, 1.4, 0]];
  nodes.forEach((p) => { b += line([hub, [p[0], hub[1], 0], p], EMBER, 2.2, 'stroke-dasharray="1 6"'); });
  nodes.forEach((p) => { const [x, y] = iso(...p); b += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="17" ry="8.600" fill="${EMBER}" fill-opacity=".22"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="6" ry="3.200" fill="${SNOW}"/>`; });
  const box = (x, y, s, z) => face([[x - s, y + s, 0], [x + s, y + s, 0], [x + s, y + s, z], [x - s, y + s, z]], "#8d0d04") + face([[x + s, y - s, 0], [x + s, y + s, 0], [x + s, y + s, z], [x + s, y - s, z]], "#5c0803") + face([[x - s, y - s, z], [x + s, y - s, z], [x + s, y + s, z], [x - s, y + s, z]], EMBER);
  b += box(4.4, 4.4, 0.55, 0.7);
  const [hx, hy] = iso(4.4, 4.4, 1.2);
  for (const r of [10, 19, 28]) b += path(`M${n(hx - r * 0.72)} ${n(hy - r * 0.7)}A${r} ${r} 0 0 1 ${n(hx + r * 0.72)} ${n(hy - r * 0.7)}`, SNOW, 2);
  save("home-automation", 400, 320, b, [0.5, 0.45, 0.75]);
}

/* Railway: tracks running to a red sun. */
{
  const hz = 142, vx = 200;
  let b = `<defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${EMBER}"/><stop offset="1" stop-color="${CRIMSON}"/></linearGradient><clipPath id="k"><circle cx="${vx}" cy="${hz - 4}" r="87"/></clipPath><clipPath id="c"><rect width="400" height="${hz}"/></clipPath></defs><circle cx="${vx}" cy="${hz - 4}" r="86" fill="url(#s)" clip-path="url(#c)"/>`;
  for (let i = 0; i < 5; i++) b += `<rect x="90" y="${hz - 12 - i * 14}" width="220" height="${n(5 - i * 0.9)}" fill="#1a0302" clip-path="url(#k)"/>`;
  b += `<rect y="${hz}" width="400" height="${320 - hz}" fill="#070101"/>` + path(`M0 ${hz}H400`, SNOW, 1.4);
  const track = (off, op) => {
    const at = (y, x) => vx + (off + x) * ((y - hz) / (320 - hz));
    let t = "";
    for (let k = 0; k < 24; k++) {
      const y = hz + (320 - hz) / (1 + k * 0.42), th = Math.max(0.5, (13 * (y - hz)) / (320 - hz));
      if (y - hz > 3) t += `<path d="${poly([[at(y, -82), y], [at(y, 82), y], [at(y - th, 82), y - th], [at(y - th, -82), y - th]], true)}" fill="${SNOW}" fill-opacity="${n(op * 0.42)}"/>`;
    }
    for (const r of [-54, 54]) t += `<path d="${poly([[vx, hz], [at(324, r - 6), 324], [at(324, r + 6), 324]], true)}" fill="${SNOW}" fill-opacity="${op}"/>`;
    return t;
  };
  b += track(-330, 0.45) + track(330, 0.45) + track(0, 1);
  const mast = (x, y, s, c) => path(`M${x} ${y}V${y - 92 * s}`, SNOW, n(3.4 * s)) + `<rect x="${n(x - 10 * s)}" y="${n(y - 130 * s)}" width="${n(20 * s)}" height="${n(44 * s)}" rx="${n(6 * s)}" fill="#0b0201" stroke="${SNOW}" stroke-width="${n(2 * s)}"/><circle cx="${x}" cy="${n(y - 118 * s)}" r="${n(6 * s)}" fill="${c}"/><circle cx="${x}" cy="${n(y - 99 * s)}" r="${n(6 * s)}" fill="${SNOW}" fill-opacity=".2"/>`;
  b += mast(318, 236, 1.15, EMBER) + mast(112, 184, 0.55, EMBER);
  save("railway", 400, 320, b, [0.5, 0.42, 0.7]);
}

/* Face detection: a halftone head inside a detection frame. */
{
  let dots = "";
  const g = (x, y, cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
  for (let r = 0; r < 44; r++) for (let c = 0; c < 38; c++) {
    const px = 200 + (c - 18.5 + (r % 2) * 0.5) * 6.4, py = 24 + r * 6.2;
    const x = (px - 200) / 82, y = (py - 150) / 112, jaw = y > 0 ? 1 - 0.30 * y * y : 1;
    const d = (x / jaw) ** 2 + y * y;
    let v = 0;
    if (d < 1) {
      const nz = Math.sqrt(1 - d);
      v = 0.16 + 0.80 * Math.max(0, nz * 0.86 - x * 0.24 - y * 0.16);
      const ax = Math.abs(x);
      v -= 0.80 * g(ax, y, 0.40, -0.10, 0.20, 0.080) + 0.55 * g(ax, y, 0.42, -0.32, 0.24, 0.045);
      v += 0.34 * g(x, y, -0.02, 0.1, 0.07, 0.26) - 0.55 * g(ax, y, 0.1, 0.35, 0.10, 0.045) - 0.38 * g(x, y, 0.18, 0.16, 0.07, 0.2);
      v -= 0.80 * g(x, y, 0, 0.60, 0.29, 0.045) - 0.16 * g(x, y, 0, 0.70, 0.2, 0.05);
    } else if (y > 0.72 && Math.abs(x) < 0.42 + Math.max(0, y - 1.02) * 5) v = 0.16 - 0.12 * x;
    if (v > 0.05) dots += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(Math.min(3.2, 0.5 + v * 3.3))}"/>`;
  }
  let b = `<g fill="${SNOW}">${dots}</g>`;
  const [x0, y0, x1, y1, k] = [92, 26, 308, 282, 34];
  b += path(`M${x0} ${y0 + k}V${y0}H${x0 + k}M${x1 - k} ${y0}H${x1}V${y0 + k}M${x1} ${y1 - k}V${y1}H${x1 - k}M${x0 + k} ${y1}H${x0}V${y1 - k}`, EMBER, 5);
  b += path(`M${x0 + 8} 136H${x1 - 8}`, EMBER, 1.6);
  save("face-detection", 400, 320, b, [0.5, 0.5, 0.8]);
}

/* Experience 1: an embedded board. */
{
  let b = "";
  const cx = 168, cy = 205, s = 52;
  const pad = (x, y, c = SNOW) => `<circle cx="${n(x)}" cy="${n(y)}" r="5" fill="#0c0201" stroke="${c}" stroke-width="2.400"/>`;
  for (let i = 0; i < 9; i++) {
    const o = (i - 4) * 10.5, hot = i === 2 || i === 6, c = hot ? EMBER : SNOW, op = hot ? "" : 'stroke-opacity=".72"', w = hot ? 3 : 1.8;
    const spread = o * 2.1, run = 22 + Math.abs(i - 4) * 3;
    const t = (sx, sy, len) => {
      const e = Math.abs(spread - o), pts = sy === 0
        ? [[cx + sx * (s + 8), cy + o], [cx + sx * (s + run - 10), cy + o], [cx + sx * (s + run - 10 + e), cy + spread], [cx + sx * Math.max(len, s + run + e + 2), cy + spread]]
        : [[cx + o, cy + sy * (s + 8)], [cx + o, cy + sy * (s + run)], [cx + spread, cy + sy * (s + run + e)], [cx + spread, cy + sy * Math.max(len, s + run + e + 12)]];
      const [ex, ey] = pts[3]; b += path(poly(pts), c, w, op) + pad(ex, ey, c);
    };
    t(1, 0, 126 + (i % 3) * 9); t(-1, 0, 126 + ((i + 1) % 3) * 9); t(0, 1, 150 + (i % 3) * 14); t(0, -1, 150 + ((i + 2) % 3) * 14);
    for (const q of [-1, 1]) b += `<rect x="${n(cx + q * (s + 4) - 6)}" y="${n(cy + o - 3)}" width="12" height="6" fill="${SNOW}"/><rect x="${n(cx + o - 3)}" y="${n(cy + q * (s + 4) - 6)}" width="6" height="12" fill="${SNOW}"/>`;
  }
  b += `<rect x="${cx - s}" y="${cy - s}" width="${2 * s}" height="${2 * s}" rx="8" fill="#0a0201" stroke="${SNOW}" stroke-width="2.500"/><rect x="${cx - 36}" y="${cy - 36}" width="72" height="72" rx="4" fill="${CRIMSON}"/>`;
  for (let i = 0; i < 5; i++) b += path(`M${cx - 24 + i * 12} ${cy - 24}V${cy + 24}M${cx - 24} ${cy - 24 + i * 12}H${cx + 24}`, SNOW, 1.2, 'stroke-opacity=".6"');
  b += `<circle cx="${cx - 48}" cy="${cy - 48}" r="4" fill="${EMBER}"/>`;
  save("embedded", 336, 410, b, [0.5, 0.5, 0.72]);
}

/* Experience 2: a hackathon night, many branches merged into one line. */
{
  let b = "";
  const w = 336, h = 410;
  for (let i = 0; i < 21; i++) {
    const cy = 26 + ((i * 37) % 60), x0 = 14 + i * 15.4, hot = i === 6 || i === 13, y1 = 190 + Math.abs(i - 10) * 6;
    b += path(`M${n(x0)} ${cy}C${n(x0)} ${n(y1 - 40)} ${w / 2 + (i - 10) * 2.2} ${n(y1 - 30)} ${w / 2 + (i - 10) * 2.2} ${n(y1 + 50)}V318`, hot ? EMBER : SNOW, hot ? 3 : 1.5, hot ? "" : `stroke-opacity="${n(0.4 + rnd() * 0.5)}"`);
    b += `<circle cx="${n(x0)}" cy="${cy}" r="${hot ? 6.5 : 4}" fill="${hot ? EMBER : "#0c0201"}" stroke="${hot ? EMBER : SNOW}" stroke-width="2"/>`;
  }
  b += `<circle cx="${w / 2}" cy="336" r="40" fill="#0a0201" stroke="${SNOW}" stroke-width="2.500"/><circle cx="${w / 2}" cy="336" r="25" fill="${EMBER}"/>`;
  b += path(`M${w / 2 - 11} 336l8 8 15-17`, SNOW, 5);
  save("hackathon", w, h, b, [0.5, 0.8, 0.85]);
}

/* Brushed disc behind the cut-outs: bristles dragged round the rim. */
{
  const c = 250, arc = (r, a, z) => `M${n(c + r * Math.cos(a))} ${n(c + r * Math.sin(a))}A${n(r)} ${n(r)} 0 ${z - a > Math.PI ? 1 : 0} 1 ${n(c + r * Math.cos(z))} ${n(c + r * Math.sin(z))}`;
  let b = `<defs><radialGradient id="d" cx=".46" cy=".34" r=".78"><stop stop-color="#c4170a"/><stop offset=".5" stop-color="#930d04"/><stop offset="1" stop-color="#2a0402"/></radialGradient></defs><circle cx="${c}" cy="${c}" r="196" fill="url(#d)"/>`;
  for (let i = 0; i < 190; i++) {
    const k = i / 190, r = 186 + k * 50 + rnd() * 3, dry = k ** 1.4;
    let a = Math.PI * (0.86 + dry * 0.12 + rnd() * 0.10);
    const end = Math.PI * (2.02 - dry * 0.42 - rnd() * 0.22);
    while (a < end) {
      const len = (0.35 + rnd() * 1.6) * (1.15 - dry * 0.85);
      b += path(arc(r, a, Math.min(end, a + len)), rnd() < 0.3 ? "#c4170a" : rnd() < 0.5 ? "#a50f05" : "#860b04", n(0.8 + rnd() * 1.9), `stroke-opacity="${n(0.65 + rnd() * 0.35)}"`);
      a += len + rnd() * 0.12 + dry * rnd() * 0.5;
    }
  }
  save("brush-disc", 500, 500, b, null);
}
