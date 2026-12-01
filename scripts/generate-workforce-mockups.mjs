// Generates placeholder SVG mockups for every 24/7 Workforce plan.
// Reads the single source of truth (components/digital-workforce/data.ts),
// transpiles it with the repo's TypeScript, and writes one SVG per plan to
// public/mockups/<plan-id>.svg.
//
// Run: node scripts/generate-workforce-mockups.mjs

import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_TS = path.join(ROOT, "components/digital-workforce/data.ts");
const OUT_DIR = path.join(ROOT, "public/mockups");

/* ------------------------- load data.ts as JS ---------------------------- */

const src = fs.readFileSync(DATA_TS, "utf8");
const js = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.ES2020, target: ts.ScriptTarget.ES2020 },
}).outputText;
const tmp = path.join(ROOT, ".tmp-workforce-data.mjs");
fs.writeFileSync(tmp, js);
const { INDUSTRIES } = await import(pathToFileURL(tmp).href);
fs.unlinkSync(tmp);

/* ------------------------------ SVG helpers ------------------------------ */

const W = 640;
const H = 420;
const BRAND = "#673DE6";
const BRAND_DARK = "#2F1C6A";
const WASH = "#F6F3FF";
const SOFT = "#EBE4FF";
const INK = "#1D1E20";
const MUTED = "#6D7081";
const LINE = "#E3E4E8";
const GREEN = "#00B090";
const GREEN_DARK = "#007a63";
const AMBER_BG = "#FEF3C7";
const AMBER_TEXT = "#B45309";
const AMBER_LINE = "#FDE68A";

// Lucide "phone" icon path (24x24 viewBox).
const PHONE_PATH =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z";

function phoneIcon(cx, cy, size, color) {
  const s = size / 24;
  return `<g transform="translate(${cx - 12 * s} ${cy - 12 * s}) scale(${s})"><path d="${PHONE_PATH}" fill="${color}"/></g>`;
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Approximate text measurement (DM Sans ~0.52em avg width).
function measure(text, size, bold = false) {
  const factor = bold ? 0.56 : 0.52;
  return String(text).length * size * factor;
}

function wrapText(text, maxWidth, size, bold = false) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const trial = cur ? `${cur} ${w}` : w;
    if (measure(trial, size, bold) <= maxWidth || !cur) {
      cur = trial;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3).map((l, i, arr) =>
    i === arr.length - 1 && lines.length >= 3 && measure(l, size, bold) > maxWidth
      ? l.slice(0, Math.max(4, Math.floor(l.length * 0.9))) + "…"
      : l,
  );
}

function truncate(text, maxWidth, size, bold = true) {
  const t = String(text);
  if (measure(t, size, bold) <= maxWidth) return t;
  let out = t;
  while (out.length > 4 && measure(out + "…", size, bold) > maxWidth) out = out.slice(0, -1);
  return out + "…";
}

/* ------------------------------ block layout ----------------------------- */

const PAD_X = 24;
const BODY_W = W - PAD_X * 2;
const BODY_TOP = 76;
const BODY_BOTTOM = H - 16;

function layoutBlock(b) {
  switch (b.t) {
    case "in":
    case "out": {
      const isOut = b.t === "out";
      const maxW = Math.floor(BODY_W * 0.78);
      const lines = wrapText(b.text, maxW - 28, 13);
      const labelW = measure(b.label.toUpperCase(), 9.5, true) + 8;
      const longest = Math.max(
        ...lines.map((l) => measure(l, 13)),
        labelW,
      );
      const bw = Math.min(maxW, Math.max(140, Math.ceil(longest) + 26));
      const bh = 10 + 12 + 4 + lines.length * 17 + 8;
      return { ...b, kind: "bubble", lines, bw, bh, isOut };
    }
    case "call": {
      const lines = wrapText(b.text, BODY_W - 64, 12);
      return { ...b, kind: "call", lines, bh: 12 + 14 + 2 + lines.length * 15 + 10 };
    }
    case "ok":
    case "warn": {
      const lines = wrapText(b.text, BODY_W - 34, 12.5);
      return { ...b, kind: b.t, lines, bh: lines.length * 16 + 8 };
    }
    case "pill": {
      const w = Math.min(BODY_W, measure(b.text, 10.5, true) + 26);
      return { ...b, kind: "pill", w, bh: 26 };
    }
    case "cal": {
      const lines = wrapText(b.text, BODY_W - 60, 12, true);
      return { ...b, kind: "cal", lines, bh: 10 + lines.length * 15 + 10 };
    }
    case "wave":
      return { ...b, kind: "wave", bh: 46 };
    case "stat": {
      const valueW = measure(b.value, 12, true);
      const labelLines = wrapText(b.label, BODY_W - valueW - 30, 11);
      const bh = Math.max(40, labelLines.length * 14 + 14);
      return { ...b, kind: "stat", labelLines, valueW, bh };
    }
    default:
      return { ...b, kind: "unknown", bh: 20 };
  }
}

function drawBlock(b, y) {
  const x = PAD_X;
  switch (b.kind) {
    case "bubble": {
      const bx = b.isOut ? W - PAD_X - b.bw : x;
      const fill = b.isOut ? BRAND : WASH;
      const labelColor = b.isOut ? "rgba(255,255,255,0.75)" : BRAND;
      const textColor = b.isOut ? "#FFFFFF" : INK;
      let s = `<rect x="${bx}" y="${y}" width="${b.bw}" height="${b.bh}" rx="12" fill="${fill}"/>`;
      s += `<text x="${bx + 13}" y="${y + 21}" font-size="9.5" font-weight="700" letter-spacing="0.08em" fill="${labelColor}">${esc(b.label.toUpperCase())}</text>`;
      b.lines.forEach((l, i) => {
        s += `<text x="${bx + 13}" y="${y + 38 + i * 17}" font-size="13" fill="${textColor}">${esc(l)}</text>`;
      });
      return s;
    }
    case "call": {
      const stroke = b.tone === "amber" ? AMBER_LINE : LINE;
      const fill = b.tone === "amber" ? AMBER_BG : "#FFFFFF";
      const accent = b.tone === "amber" ? AMBER_TEXT : GREEN;
      let s = `<rect x="${x}" y="${y}" width="${BODY_W}" height="${b.bh}" rx="10" fill="${fill}" stroke="${stroke}"/>`;
      // phone glyph
      s += `<circle cx="${x + 22}" cy="${y + b.bh / 2}" r="10" fill="${accent}" opacity="0.14"/>`;
      s += phoneIcon(x + 22, y + b.bh / 2, 13, accent);
      s += `<text x="${x + 40}" y="${y + 25}" font-size="12" font-weight="700" fill="${INK}">${esc(b.label)}</text>`;
      b.lines.forEach((l, i) => {
        s += `<text x="${x + 40}" y="${y + 42 + i * 15}" font-size="12" fill="${MUTED}">${esc(l)}</text>`;
      });
      return s;
    }
    case "ok":
    case "warn": {
      const isOk = b.kind === "ok";
      const color = isOk ? GREEN : AMBER_TEXT;
      const glyph = isOk
        ? `<path d="M-4 0 l3 3 l6 -7" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(${x + 12} ${y + 12})"/>`
        : `<path d="M0 -6 L6 5 L-6 5 Z" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round" transform="translate(${x + 12} ${y + 11})"/><text x="${x + 9}" y="${y + 15}" font-size="10" font-weight="800" fill="${color}" text-anchor="middle">!</text>`;
      let s = `<circle cx="${x + 12}" cy="${y + 12}" r="9" fill="${isOk ? "rgba(0,176,144,0.12)" : AMBER_BG}"/>`;
      s += glyph;
      b.lines.forEach((l, i) => {
        s += `<text x="${x + 30}" y="${y + 16 + i * 16}" font-size="12.5" font-weight="500" fill="${INK}">${esc(l)}</text>`;
      });
      return s;
    }
    case "pill": {
      const px = x + (BODY_W - b.w) / 2;
      const bg = b.tone === "amber" ? AMBER_BG : b.tone === "brand" ? WASH : "rgba(0,176,144,0.12)";
      const fg = b.tone === "amber" ? AMBER_TEXT : b.tone === "brand" ? BRAND_DARK : GREEN_DARK;
      return `<rect x="${px}" y="${y}" width="${b.w}" height="${b.bh}" rx="13" fill="${bg}"/><text x="${W / 2}" y="${y + 17}" font-size="10.5" font-weight="700" fill="${fg}" text-anchor="middle">${esc(b.text)}</text>`;
    }
    case "cal": {
      let s = `<rect x="${x}" y="${y}" width="${BODY_W}" height="${b.bh}" rx="10" fill="${WASH}" stroke="${SOFT}"/>`;
      // calendar glyph
      const cx = x + 22;
      const cy = y + b.bh / 2;
      s += `<rect x="${cx - 6}" y="${cy - 8}" width="12" height="13" rx="2" fill="none" stroke="${BRAND}" stroke-width="1.4"/>`;
      s += `<path d="M${cx - 6} ${cy - 4} h12 M${cx - 3} ${cy - 10} v3 M${cx + 3} ${cy - 10} v3" stroke="${BRAND}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
      b.lines.forEach((l, i) => {
        s += `<text x="${x + 40}" y="${y + 22 + i * 15}" font-size="12" font-weight="600" fill="${INK}">${esc(l)}</text>`;
      });
      return s;
    }
    case "wave": {
      const bars = [10, 16, 22, 14, 26, 18, 30, 20, 24, 14, 20, 12, 18, 10, 16, 22, 14, 20, 12, 16];
      const gap = 5;
      const totalW = bars.length * 4 + (bars.length - 1) * gap;
      let sx = W / 2 - totalW / 2;
      const mid = y + b.bh / 2;
      let s = `<rect x="${x}" y="${y}" width="${BODY_W}" height="${b.bh}" rx="10" fill="${WASH}"/>`;
      bars.forEach((h) => {
        s += `<rect x="${sx}" y="${mid - h / 2}" width="4" height="${h}" rx="2" fill="${BRAND}" opacity="0.75"/>`;
        sx += 4 + gap;
      });
      return s;
    }
    case "stat": {
      let s = `<rect x="${x}" y="${y}" width="${BODY_W}" height="${b.bh}" rx="10" fill="${WASH}" stroke="${LINE}"/>`;
      b.labelLines.forEach((l, i) => {
        s += `<text x="${x + 14}" y="${y + 20 + i * 14}" font-size="11" font-weight="600" fill="${MUTED}">${esc(l)}</text>`;
      });
      s += `<text x="${x + BODY_W - 14}" y="${y + b.bh / 2 + 4}" font-size="12" font-weight="800" fill="${INK}" text-anchor="end">${esc(b.value)}</text>`;
      return s;
    }
    default:
      return "";
  }
}

function renderMockup(mockup) {
  const blocks = mockup.blocks.map(layoutBlock);
  let y = BODY_TOP;
  let body = "";
  for (const b of blocks) {
    if (y + b.bh > BODY_BOTTOM) break;
    body += drawBlock(b, y);
    y += b.bh + 10;
  }

  const title = truncate(mockup.title, 330, 15, true);
  const status = truncate(mockup.status, 180, 10.5, false);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="DM Sans, system-ui, sans-serif">
<defs>
  <clipPath id="card"><rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="16"/></clipPath>
</defs>
<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="16" fill="#FFFFFF" stroke="${LINE}"/>
<g clip-path="url(#card)">
  <rect x="8" y="8" width="${W - 16}" height="60" fill="${WASH}"/>
  <rect x="28" y="26" width="24" height="24" rx="7" fill="${BRAND}"/>
  ${phoneIcon(40, 38, 13, "#FFFFFF")}
  <text x="62" y="38" font-size="15" font-weight="700" fill="${INK}">${esc(title)}</text>
  <circle cx="${W - 150}" cy="34" r="4" fill="${GREEN}"/>
  <circle cx="${W - 150}" cy="34" r="7" fill="${GREEN}" opacity="0.2"/>
  <text x="${W - 140}" y="38" font-size="10.5" font-weight="600" fill="${MUTED}">${esc(status)}</text>
  ${body}
</g>
</svg>`;
}

/* --------------------------------- build --------------------------------- */

fs.mkdirSync(OUT_DIR, { recursive: true });

const plans = [];
for (const industry of INDUSTRIES) {
  for (const p of industry.desk) plans.push(p);
  plans.push(industry.voice);
}

const ids = new Set();
for (const p of plans) {
  if (ids.has(p.id)) throw new Error(`Duplicate plan id: ${p.id}`);
  ids.add(p.id);
  const svg = renderMockup(p.mockup);
  const file = path.join(OUT_DIR, `${p.id}.svg`);
  fs.writeFileSync(file, svg);
  console.log(`wrote public/mockups/${p.id}.svg`);
}
console.log(`\n${plans.length} mockups generated.`);
