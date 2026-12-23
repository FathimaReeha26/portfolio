/* WCAG contrast check for every foreground/background pair the Noir
   site relies on. Run: npm run contrast. Exits non-zero if any required
   pair fails. */

function luminance(hex) {
  const rgb = hex
    .replace("#", "")
    .match(/.{2}/g)
    .map((part) => {
      const channel = parseInt(part, 16) / 255;
      return channel <= 0.03928
        ? channel / 12.92
        : Math.pow((channel + 0.055) / 1.055, 2.4);
    });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function parse(color, over) {
  const rgba = color.match(/rgba?\(([^)]+)\)/);
  if (!rgba) return color;
  const parts = rgba[1].split(",").map((p) => parseFloat(p));
  if (parts.length < 4 || parts[3] >= 1) {
    return (
      "#" +
      parts
        .slice(0, 3)
        .map((v) => Math.round(v).toString(16).padStart(2, "0"))
        .join("")
    );
  }
  const bg = hexToRgb(parse(over, "#ffffff"));
  const blended = [
    Math.round(parts[0] * parts[3] + bg[0] * (1 - parts[3])),
    Math.round(parts[1] * parts[3] + bg[1] * (1 - parts[3])),
    Math.round(parts[2] * parts[3] + bg[2] * (1 - parts[3])),
  ];
  return (
    "#" + blended.map((v) => v.toString(16).padStart(2, "0")).join("")
  );
}

function ratio(fg, bg) {
  const a = luminance(parse(fg, bg));
  const b = luminance(parse(bg, bg));
  const [lighter, darker] = a > b ? [a, b] : [b, a];
  return (lighter + 0.05) / (darker + 0.05);
}

// Keep in step with the @theme block in app/globals.css.
const NIGHT = "#000000";
const SNOW = "#F7F3F2";
const SNOW_DIM = "rgba(247, 243, 242, 0.7)";
const CRIMSON = "#A50F05";
const CRIMSON_DEEP = "#7A0A04";
const BLOOD = "#CC190B";
const EMBER = "#FF3B2F";
const PANEL = "#140C0C";
const LINE = "rgba(247, 243, 242, 0.18)";
const SUCCESS = "#86C989";
const DANGER = "#FF9A92";

// min: enforced threshold. 0 means measured-and-documented only
// (decorative use, never the sole carrier of meaning).
const pairs = [
  { name: "Body text on black", fg: SNOW, bg: NIGHT, min: 4.5 },
  { name: "Dim text on black", fg: SNOW_DIM, bg: NIGHT, min: 4.5 },
  { name: "Body text on panel", fg: SNOW, bg: PANEL, min: 4.5 },
  { name: "Ember on black (red text, links, focus ring)", fg: EMBER, bg: NIGHT, min: 4.5 },
  { name: "Blood on black (display lettering, 24px and up)", fg: BLOOD, bg: NIGHT, min: 3 },
  { name: "Ember on panel", fg: EMBER, bg: PANEL, min: 4.5 },
  { name: "White on crimson (buttons, bands)", fg: SNOW, bg: CRIMSON, min: 4.5 },
  { name: "White on crimson-deep (hover, band edges)", fg: SNOW, bg: CRIMSON_DEEP, min: 4.5 },
  { name: "Black on white (selected chips)", fg: NIGHT, bg: SNOW, min: 4.5 },
  { name: "Black on danger (destructive buttons)", fg: NIGHT, bg: DANGER, min: 4.5 },
  { name: "Danger on black (error icons)", fg: DANGER, bg: NIGHT, min: 3 },
  { name: "Success on black (success icons)", fg: SUCCESS, bg: NIGHT, min: 3 },
  { name: "Hairline borders on black (decorative only)", fg: LINE, bg: NIGHT, min: 0 },
];

let failures = 0;
for (const pair of pairs) {
  const value = ratio(pair.fg, pair.bg);
  const ok = value >= pair.min;
  const status = pair.min === 0 ? "INFO" : ok ? "PASS" : "FAIL";
  if (!ok && pair.min > 0) failures += 1;
  console.log(
    `${status}  ${value.toFixed(2)}:1  (needs ${pair.min === 0 ? "n/a" : pair.min + ":1"})  ${pair.name}`
  );
}

if (failures > 0) {
  console.error(`\n${failures} required pair(s) below threshold.`);
  process.exit(1);
} else {
  console.log("\nAll required pairs meet their thresholds.");
}
