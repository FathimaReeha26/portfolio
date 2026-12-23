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

/* Writes the piece twice: `name.svg` with its CSS motion, and
   `name-still.svg` without, for reduced or paused motion. */
function save(name, w, h, body, glow = [0.5, 0.5, 0.75], css = "") {
  const bg = glow
    ? `<defs><radialGradient id="g" cx="${glow[0]}" cy="${glow[1]}" r="${glow[2]}"><stop stop-color="${CRIMSON}"/><stop offset=".55" stop-color="${DEEP}"/><stop offset="1" stop-color="#0c0201"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/>`
    : "";
  const svg = (style) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${style}${bg}${body}</svg>\n`;
  writeFileSync(new URL(`${name}.svg`, out), svg(css && `<style>${css}</style>`));
  if (css) writeFileSync(new URL(`${name}-still.svg`, out), svg(""));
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
    if (hot) body += path(poly(pts), SNOW, 4, 'class="run" pathLength="100" stroke-dasharray="7 93" stroke-dashoffset="7"');
  }
  save("syncura", 400, 320, body, [0.5, 0.3, 0.8], ".run{animation:r 2.6s linear infinite}@keyframes r{to{stroke-dashoffset:-100}}");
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
  nodes.forEach((p) => { b += line([hub, [p[0], hub[1], 0], p], EMBER, 2.2, 'class="wire" stroke-dasharray="1 6"'); });
  nodes.forEach((p) => { const [x, y] = iso(...p); b += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="17" ry="8.600" fill="${EMBER}" fill-opacity=".22" class="lamp"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="6" ry="3.200" fill="${SNOW}"/>`; });
  const box = (x, y, s, z) => face([[x - s, y + s, 0], [x + s, y + s, 0], [x + s, y + s, z], [x - s, y + s, z]], "#8d0d04") + face([[x + s, y - s, 0], [x + s, y + s, 0], [x + s, y + s, z], [x + s, y - s, z]], "#5c0803") + face([[x - s, y - s, z], [x + s, y - s, z], [x + s, y + s, z], [x - s, y + s, z]], EMBER);
  b += box(4.4, 4.4, 0.55, 0.7);
  const [hx, hy] = iso(4.4, 4.4, 1.2);
  for (const r of [10, 19, 28]) b += path(`M${n(hx - r * 0.72)} ${n(hy - r * 0.7)}A${r} ${r} 0 0 1 ${n(hx + r * 0.72)} ${n(hy - r * 0.7)}`, SNOW, 2, `class="wave" style="animation-delay:${r * 0.02}s"`);
  save("home-automation", 400, 320, b, [0.5, 0.45, 0.75], ".wire{animation:w .7s linear infinite}@keyframes w{to{stroke-dashoffset:-7}}.wave{animation:v 1.8s ease-in-out infinite}@keyframes v{0%,100%{opacity:.25}35%{opacity:1}}.lamp{animation:l 2.4s ease-in-out infinite}@keyframes l{50%{fill-opacity:.6}}");
}

/* Railway: tracks running to a red sun. */
{
  const hz = 142, vx = 200, STEP = 0.78;
  let b = `<defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${EMBER}"/><stop offset="1" stop-color="${CRIMSON}"/></linearGradient><clipPath id="k"><circle cx="${vx}" cy="${hz - 4}" r="87"/></clipPath><clipPath id="c"><rect width="400" height="${hz}"/></clipPath></defs><circle cx="${vx}" cy="${hz - 4}" r="86" fill="url(#s)" clip-path="url(#c)"/>`;
  for (let i = 0; i < 5; i++) b += `<rect x="90" y="${hz - 12 - i * 14}" width="220" height="${n(5 - i * 0.9)}" fill="#1a0302" clip-path="url(#k)"/>`;
  b += `<rect y="${hz}" width="400" height="${320 - hz}" fill="#070101"/>` + path(`M0 ${hz}H400`, SNOW, 1.4);
  const track = (off, op) => {
    const at = (y, x) => vx + (off + x) * ((y - hz) / (320 - hz));
    let t = "";
    for (let k = -1; k < 15; k++) {
      const y = hz + (320 - hz) * STEP ** k, th = (y - hz) * 0.075;
      t += `<path d="${poly([[at(y, -82), y], [at(y, 82), y], [at(y - th, 82), y - th], [at(y - th, -82), y - th]], true)}" fill="${SNOW}" fill-opacity="${n(op * 0.42)}"/>`;
    }
    t = `<g class="ties">${t}</g>`;
    for (const r of [-54, 54]) t += `<path d="${poly([[vx, hz], [at(324, r - 6), 324], [at(324, r + 6), 324]], true)}" fill="${SNOW}" fill-opacity="${op}"/>`;
    return t;
  };
  b += track(-330, 0.45) + track(330, 0.45) + track(0, 1);
  const mast = (x, y, s, c) => path(`M${x} ${y}V${y - 92 * s}`, SNOW, n(3.4 * s)) + `<rect x="${n(x - 10 * s)}" y="${n(y - 130 * s)}" width="${n(20 * s)}" height="${n(44 * s)}" rx="${n(6 * s)}" fill="#0b0201" stroke="${SNOW}" stroke-width="${n(2 * s)}"/><circle class="lamp" cx="${x}" cy="${n(y - 118 * s)}" r="${n(6 * s)}" fill="${c}"/><circle cx="${x}" cy="${n(y - 99 * s)}" r="${n(6 * s)}" fill="${SNOW}" fill-opacity=".2"/>`;
  b += mast(318, 236, 1.15, EMBER) + mast(112, 184, 0.55, EMBER);
  save("railway", 400, 320, b, [0.5, 0.42, 0.7], `.ties{animation:t .55s linear infinite;transform-origin:${vx}px ${hz}px}@keyframes t{to{transform:scale(${1 / STEP})}}.lamp{animation:l 1.4s steps(2,jump-none) infinite}@keyframes l{to{fill-opacity:.2}}`);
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
  b += path(`M${x0} ${y0 + k}V${y0}H${x0 + k}M${x1 - k} ${y0}H${x1}V${y0 + k}M${x1} ${y1 - k}V${y1}H${x1 - k}M${x0 + k} ${y1}H${x0}V${y1 - k}`, EMBER, 5, 'class="lock"');
  b += path(`M${x0 + 8} 136H${x1 - 8}`, EMBER, 1.6, 'class="scan"');
  save("face-detection", 400, 320, b, [0.5, 0.5, 0.8], ".scan{animation:s 3.2s ease-in-out infinite alternate}@keyframes s{from{transform:translateY(-98px)}to{transform:translateY(134px)}}.lock{animation:k 1.6s ease-in-out infinite;transform-origin:200px 154px}@keyframes k{50%{transform:scale(1.04)}}");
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
      const [ex, ey] = pts[3]; b += path(poly(pts), c, w, op) + (hot ? path(poly(pts), SNOW, 3, `class="sig" pathLength="100" stroke-dasharray="12 100" stroke-dashoffset="12" style="animation-delay:${n(rnd() * 1.6)}s"`) : "") + pad(ex, ey, c);
    };
    t(1, 0, 126 + (i % 3) * 9); t(-1, 0, 126 + ((i + 1) % 3) * 9); t(0, 1, 150 + (i % 3) * 14); t(0, -1, 150 + ((i + 2) % 3) * 14);
    for (const q of [-1, 1]) b += `<rect x="${n(cx + q * (s + 4) - 6)}" y="${n(cy + o - 3)}" width="12" height="6" fill="${SNOW}"/><rect x="${n(cx + o - 3)}" y="${n(cy + q * (s + 4) - 6)}" width="6" height="12" fill="${SNOW}"/>`;
  }
  b += `<rect x="${cx - s}" y="${cy - s}" width="${2 * s}" height="${2 * s}" rx="8" fill="#0a0201" stroke="${SNOW}" stroke-width="2.500"/><rect x="${cx - 36}" y="${cy - 36}" width="72" height="72" rx="4" fill="${CRIMSON}" class="core"/>`;
  for (let i = 0; i < 5; i++) b += path(`M${cx - 24 + i * 12} ${cy - 24}V${cy + 24}M${cx - 24} ${cy - 24 + i * 12}H${cx + 24}`, SNOW, 1.2, 'stroke-opacity=".6"');
  b += `<circle cx="${cx - 48}" cy="${cy - 48}" r="4" fill="${EMBER}"/>`;
  save("embedded", 336, 410, b, [0.5, 0.5, 0.72], `.sig{animation:g 1.8s ease-in infinite}@keyframes g{to{stroke-dashoffset:-100}}.core{animation:c 1.8s ease-in-out infinite}@keyframes c{50%{fill:${EMBER}}}`);
}

/* Experience 2: a hackathon night, many branches merged into one line. */
{
  let b = "";
  const w = 336, h = 410;
  for (let i = 0; i < 21; i++) {
    const cy = 26 + ((i * 37) % 60), x0 = 14 + i * 15.4, hot = i === 6 || i === 13, y1 = 190 + Math.abs(i - 10) * 6;
    b += path(`M${n(x0)} ${cy}C${n(x0)} ${n(y1 - 40)} ${w / 2 + (i - 10) * 2.2} ${n(y1 - 30)} ${w / 2 + (i - 10) * 2.2} ${n(y1 + 50)}V318`, hot ? EMBER : SNOW, hot ? 3 : 1.5, hot ? "" : `stroke-opacity="${n(0.4 + rnd() * 0.5)}"`);
    if (i % 3 === 0 || hot) b += path(`M${n(x0)} ${cy}C${n(x0)} ${n(y1 - 40)} ${w / 2 + (i - 10) * 2.2} ${n(y1 - 30)} ${w / 2 + (i - 10) * 2.2} ${n(y1 + 50)}V318`, SNOW, 3, `class="idea" pathLength="100" stroke-dasharray="6 100" stroke-dashoffset="6" style="animation-delay:${n(rnd() * 2.4)}s"`);
    b += `<circle cx="${n(x0)}" cy="${cy}" r="${hot ? 6.5 : 4}" fill="${hot ? EMBER : "#0c0201"}" stroke="${hot ? EMBER : SNOW}" stroke-width="2"/>`;
  }
  b += `<circle cx="${w / 2}" cy="336" r="40" fill="#0a0201" stroke="${SNOW}" stroke-width="2.500"/><circle cx="${w / 2}" cy="336" r="25" fill="${EMBER}" class="done"/>`;
  b += path(`M${w / 2 - 11} 336l8 8 15-17`, SNOW, 5);
  save("hackathon", w, h, b, [0.5, 0.8, 0.85], ".idea{animation:i 2.4s ease-in infinite}@keyframes i{to{stroke-dashoffset:-100}}.done{animation:d 1.2s ease-in-out infinite;transform-origin:168px 336px}@keyframes d{50%{transform:scale(1.14)}}");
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

/* Avatars: one drawn figure (hijab, glasses, blazer) in three scenes.
   Origin of the figure: 400 x 480, face centred on x = 200. */
const SKIN = "#d9a48d", SKIN_SHADE = "#bd836c", CLOTH = "#2a2322", CLOTH_LIGHT = "#3b3230", CLOTH_DARK = "#171211", FOLD = "#55494680";

function figure() {
  const f = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
  let b = "";
  /* Hood behind the head, then blazer. */
  b += f("M200 46C130 46 104 98 104 158C104 212 112 252 92 306H308C288 252 296 212 296 158C296 98 270 46 200 46Z", CLOTH);
  b += f("M200 272C150 284 88 296 58 326C32 354 24 416 18 484H382C376 416 368 354 342 326C312 296 250 284 200 272Z", CLOTH_DARK);
  b += path("M74 350C88 390 92 436 92 484M326 350C312 390 308 436 308 484", FOLD, 2.5);
  b += f("M262 330L300 372L268 392L250 484H214Z", "#221b1a") + path("M262 330L300 372L268 392L250 484", FOLD, 2);
  b += path("M296 416H340", FOLD, 2.5);
  /* Face in the pointed opening of the scarf. */
  b += f("M200 78C172 94 134 118 131 164C129 214 166 248 200 248C234 248 271 214 269 164C266 118 228 94 200 78Z", "#0d0909");
  b += f("M200 90C176 104 144 126 141 166C139 210 172 238 200 238C228 238 261 210 259 166C256 126 224 104 200 90Z", SKIN);
  b += f("M200 90C224 104 256 126 259 166C261 210 228 238 200 238C232 222 246 196 243 162C240 130 222 106 200 90Z", SKIN_SHADE, 'fill-opacity=".45"');
  b += `<ellipse cx="164" cy="194" rx="12" ry="7" fill="#e0705f" fill-opacity=".32"/><ellipse cx="236" cy="194" rx="12" ry="7" fill="#e0705f" fill-opacity=".32"/>`;
  b += path("M154 143Q168 134 184 141M216 141Q232 134 246 143", "#2c1a16", 5);
  b += `<g class="blink"><ellipse cx="170" cy="167" rx="6.200" ry="7.800" fill="#20110e"/><ellipse cx="230" cy="167" rx="6.200" ry="7.800" fill="#20110e"/><circle cx="172" cy="164" r="1.900" fill="#fff"/><circle cx="232" cy="164" r="1.900" fill="#fff"/></g>`;
  b += path("M200 172Q195 187 199 190Q202 192 206 190", SKIN_SHADE, 3);
  b += f("M177 203Q189 204 200 206Q211 204 223 203Q200 234 177 203Z", "#b8382f") + path("M174 201Q200 219 226 201", "#7d1f19", 2.2);
  /* Glasses, the shape she wears. */
  const lens = "M151 150H181L191 161L189 181L176 191H157L145 180L143 161Z";
  b += `<path d="${lens}" fill="#fff" fill-opacity=".12" stroke="${SNOW}" stroke-width="3.200"/><path d="${lens}" transform="matrix(-1 0 0 1 400 0)" fill="#fff" fill-opacity=".12" stroke="${SNOW}" stroke-width="3.200"/>`;
  b += path("M191 162Q200 156 209 162M143 163L133 160M257 163L267 160", SNOW, 3.2) + path("M152 180L166 156", "#ffffff", 3, 'stroke-opacity=".35"');
  /* Scarf crossing under the chin, with its long tail. */
  b += f("M112 196C122 236 160 252 200 250C240 250 276 234 288 196C304 246 314 304 300 356C272 408 214 420 172 390C124 356 98 280 112 196Z", CLOTH);
  b += f("M112 196C100 262 96 360 112 484H176C156 410 146 330 158 246C134 238 118 220 112 196Z", CLOTH_LIGHT);
  b += path("M158 246C186 292 244 296 292 236M156 282C190 332 256 330 302 278M158 322C196 370 262 368 306 322M168 366C206 400 258 396 292 364", FOLD, 3);
  b += path("M130 236C118 320 122 400 136 484M146 246C132 330 138 410 156 484", FOLD, 2.5);
  b += path("M104 150C108 88 146 52 200 50C254 52 292 88 296 150", "#6b5b57", 2.5, 'stroke-opacity=".7"');
  return b;
}
const BLINK = ".blink{animation:b 4.6s infinite;transform-origin:200px 167px}@keyframes b{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}.bob{animation:o 4s ease-in-out infinite}@keyframes o{50%{transform:translateY(-5px)}}";

/* About: at her laptop, a heartbeat on its lid. */
{
  let b = `<circle cx="220" cy="206" r="168" fill="#c4170a"/>`;
  for (let i = 0; i < 7; i++) b += path(`M0 ${40 + i * 70}H440`, SNOW, 1, 'stroke-opacity=".07"') + path(`M${10 + i * 70} 0V504`, SNOW, 1, 'stroke-opacity=".07"');
  const chip = (x, y, d, delay) => `<g class="float" style="animation-delay:${delay}s"><rect x="${x}" y="${y}" width="66" height="52" rx="12" fill="#0c0201" stroke="${SNOW}" stroke-width="2.500"/>${path(d, SNOW, 4)}</g>`;
  b += chip(22, 82, "M47 98L36 108L47 118M63 98L74 108L63 118", 0);
  b += chip(352, 56, "M369 92V84M379 92V72M389 92V78M399 92V66", -1.2);
  b += chip(358, 214, "M373 240H381L387 228L395 252L401 240H409", -2.1);
  b += `<g transform="translate(20 26)"><g class="bob">${figure()}</g></g>`;
  b += `<path d="M84 470C60 450 70 408 104 404L148 420V470Z" fill="#171211"/><path d="M356 470C380 450 370 408 336 404L292 420V470Z" fill="#171211"/>`;
  b += `<path d="M122 372H318Q330 372 331 384L338 478H102L109 384Q110 372 122 372Z" fill="${SNOW}"/><rect x="70" y="476" width="300" height="14" rx="7" fill="#d8d1cf"/>`;
  b += path("M152 428H190L202 404L218 452L232 414L240 428H288", "#d9c9c6", 5) + path("M152 428H190L202 404L218 452L232 414L240 428H288", CRIMSON, 5, 'class="beat" pathLength="100" stroke-dasharray="100 100"');
  b += `<ellipse cx="112" cy="470" rx="22" ry="12" fill="${SKIN}"/><ellipse cx="328" cy="470" rx="22" ry="12" fill="${SKIN}"/>`;
  save("avatar-about", 440, 504, b, [0.5, 0.42, 0.8], BLINK + ".float{animation:q 3.6s ease-in-out infinite}@keyframes q{50%{transform:translateY(-12px)}}.beat{animation:h 2.4s ease-in-out infinite}@keyframes h{0%{stroke-dashoffset:100}55%,80%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}");
}

/* Education: graduation cap, red sun behind. The lower third stays dark
   because the section title crosses it. */
{
  let b = `<defs><radialGradient id="e" cx=".5" cy=".35" r=".7"><stop stop-color="#d11c0d"/><stop offset="1" stop-color="#6d0903"/></radialGradient></defs><circle cx="280" cy="196" r="164" fill="url(#e)"/>`;
  b += `<g class="orbit"><circle cx="280" cy="196" r="184" stroke="${SNOW}" stroke-opacity=".35" stroke-width="1.500" stroke-dasharray="2 9"/><circle cx="280" cy="12" r="6" fill="${EMBER}"/><circle cx="439" cy="288" r="5" fill="${SNOW}"/><circle cx="121" cy="288" r="5" fill="${SNOW}"/></g>`;
  b += `<g transform="translate(80 44)"><g class="bob">${figure()}`;
  b += `<path d="M126 74C150 50 250 50 274 74L270 104C246 84 154 84 130 104Z" fill="#0d0909" stroke="#6b5b57" stroke-width="2"/><path d="M200 -8L330 40L200 84L70 40Z" fill="#171211" stroke="${SNOW}" stroke-width="3"/>`;
  b += `<g class="tassel">${path("M200 38L302 52V100", EMBER, 4)}<path d="M294 98H310L314 128H290Z" fill="${EMBER}"/></g><circle cx="200" cy="38" r="5" fill="${EMBER}"/></g></g>`;
  save("avatar-education", 560, 524, b, null, BLINK + ".orbit{animation:u 26s linear infinite;transform-origin:280px 196px}@keyframes u{to{transform:rotate(360deg)}}.tassel{animation:z 2.6s ease-in-out infinite;transform-origin:302px 52px}@keyframes z{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}");
}

/* Contact: waving hello, cut out for the brushed disc. */
{
  let b = `<g class="bob">${figure()}</g>`;
  b += `<g class="wave">${path("M356 470L372 330", "#171211", 58)}${path("M356 470L372 330", FOLD, 2)}<path d="M344 326L402 334L400 312L350 304Z" fill="${SNOW}"/>`;
  b += path("M356 262L346 214M371 256L368 200M387 258L392 204M401 266L414 220", SKIN, 15) + path("M354 290L330 262", SKIN, 15) + `<rect x="347" y="250" width="62" height="62" rx="24" fill="${SKIN}"/>` + path("M362 286Q378 296 394 284", SKIN_SHADE, 2.5) + `</g>`;
  save("avatar-contact", 440, 480, b, null, BLINK + ".wave{animation:y 2.8s ease-in-out infinite;transform-origin:360px 440px}@keyframes y{0%,50%,100%{transform:rotate(0)}10%,30%{transform:rotate(9deg)}20%,40%{transform:rotate(-7deg)}}");
}
