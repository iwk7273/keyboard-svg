const fs = require("fs");
const path = require("path");

const page = {
  width: 594,
  marginX: 12,
  marginY: 12,
  cellW: 20,
  cellH: 14,
  gapX: 2,
  gapY: 3,
  titleH: 22,
  sectionTitleH: 7,
};
const alphaXScale = 0.8;

const columns = Math.floor(
  (page.width - page.marginX * 2 + page.gapX) / (page.cellW + page.gapX)
);

const sections = [
  {
    title: "ALPHABET / LATIN UPPERCASE",
    items: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((main) => ({ main, kind: "alpha" })),
  },
  {
    title: "ALPHABET / LATIN LOWERCASE",
    items: "abcdefghijklmnopqrstuvwxyz".split("").map((main) => ({ main, kind: "alpha" })),
  },
  {
    title: "PUNCTUATION / OPERATORS",
    items:
      "` ~ ! @ # $ % ^ & * ( ) - _ = + [ ] { } \\ | ; : ' \" , < . > / ? . . , : ; + - × ÷ = ≠ ≈ < > ≤ ≥ ± ∞ % § ¶".split(
        " "
      ).map((main) => ({ main, kind: "punctuation" })),
  },
  {
    title: "MODIFIERS / CORE KEYS",
    items: [
      "Esc",
      "Tab",
      "Caps",
      "Shift",
      "Ctrl",
      "Alt",
      "AltGr",
      "Fn",
      "Super",
      "Win",
      "Cmd",
      "Opt",
      "Meta",
      "Menu",
      "Enter",
      "Return",
      "Bksp",
      "Backspace",
      "Del",
      "Delete",
      "Ins",
      "Insert",
      "Space",
      "Layer",
      "Lower",
      "Raise",
      "Adjust",
      "Reset",
      "Boot",
      "Macro",
    ].map((main) => ({ main, kind: "word" })),
  },
  {
    title: "ARROWS / KEYBOARD SYMBOLS",
    items:
      "← → ↑ ↓ ↖ ↗ ↘ ↙ ⇐ ⇒ ⇑ ⇓ ↔ ↕ ⇥ ⇤ ⇧ ⇩ ⇪ ⎋ ⏎ ⌫ ⌦ ⌘ ⌥ ⌃ ⌄ ␣ ␥ ⌂ ⌕ ⌖ ⌗ ⌁ ⎙ ⎀ ⎄".split(
        " "
      ).map((main) => ({ main, kind: "keyboard-symbol" })),
  },
];

const guides = [];
const legends = [];
const labels = [];
let cursorY = page.marginY + page.titleH;

function xml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function cpSlug(text) {
  return Array.from(String(text))
    .map((ch) => ch.codePointAt(0).toString(16))
    .join("-");
}

function idFor(section, item, index) {
  const raw = item.icon || item.main || `item-${index}`;
  const clean = String(raw)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${section
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}-${clean || cpSlug(raw)}-${index}`;
}

function charCount(text) {
  return Array.from(String(text)).length;
}

function fontSizeFor(item) {
  const text = item.main || "";
  const length = charCount(text);
  if (item.kind === "jp") return length <= 2 ? 5.2 : length <= 4 ? 4.2 : 3.2;
  if (item.kind === "punctuation") return 6.4;
  if (item.kind === "keyboard-symbol") return 6.1;
  if (length <= 2) return 6.2;
  if (length <= 4) return 5.2;
  if (length <= 6) return 4.2;
  if (length <= 8) return 3.5;
  return 3;
}

function textClass(item) {
  if (item.kind === "jp") return "legend jp";
  if (item.kind === "punctuation") return "legend punctuation";
  if (item.kind === "keyboard-symbol") return "legend keyboard-symbol";
  if (item.kind === "word") return "legend word";
  return "legend";
}

function drawTextCell(sectionTitle, item, index, x, y) {
  const id = idFor(sectionTitle, item, index);
  const cx = x + page.cellW / 2;
  const cy = y + page.cellH / 2;

  guides.push(
    `<rect class="cell-guide" x="${x}" y="${y}" width="${page.cellW}" height="${page.cellH}" rx="1.4"/>`
  );

  if (item.icon) {
    legends.push(`<g id="${id}" class="legend-group" data-icon="${xml(item.icon)}">`);
    legends.push(drawIcon(item.icon, cx, cy, page.cellW, page.cellH));
    legends.push(`</g>`);
    return;
  }

  legends.push(
    `<g id="${id}" class="legend-group" data-label="${xml(item.main)}"${
      item.sub ? ` data-shift="${xml(item.sub)}"` : ""
    }>`
  );

  if (item.sub) {
    legends.push(
      `<text class="legend sublegend" x="${x + page.cellW * 0.7}" y="${y + page.cellH * 0.33}" font-size="3.8">${xml(
        item.sub
      )}</text>`
    );
    legends.push(
      `<text class="${textClass(item)}" x="${cx}" y="${y + page.cellH * 0.67}" font-size="6.1">${xml(
        item.main
      )}</text>`
    );
  } else {
    legends.push(
      `<text class="${textClass(item)}" x="${cx}" y="${cy}" font-size="${fontSizeFor(item)}"${textTransformAttr(
        item,
        cx,
        cy
      )}>${xml(
        item.main
      )}</text>`
    );
  }

  legends.push(`</g>`);
}

function drawIcon(name, cx, cy, cellW, cellH) {
  const s = Math.min(cellW, cellH) * 0.72;
  const x = cx - s / 2;
  const y = cy - s / 2;
  const r = s / 2;
  const common = `class="icon"`;

  switch (name) {
    case "power":
      return [
        `<path ${common} d="M ${cx} ${y + 1.5} L ${cx} ${cy - 2.2}"/>`,
        `<path ${common} d="M ${cx - r * 0.56} ${cy - r * 0.38} A ${r * 0.72} ${r * 0.72} 0 1 0 ${
          cx + r * 0.56
        } ${cy - r * 0.38}"/>`,
      ].join("");
    case "play":
      return `<path ${common} d="M ${x + s * 0.34} ${y + s * 0.22} L ${x + s * 0.34} ${y + s * 0.78} L ${
        x + s * 0.78
      } ${cy} Z" fill="currentColor"/>`;
    case "pause":
      return `<rect ${common} x="${x + s * 0.3}" y="${y + s * 0.22}" width="${s * 0.13}" height="${
        s * 0.56
      }" fill="currentColor"/><rect ${common} x="${x + s * 0.57}" y="${y + s * 0.22}" width="${
        s * 0.13
      }" height="${s * 0.56}" fill="currentColor"/>`;
    case "stop":
      return `<rect ${common} x="${x + s * 0.28}" y="${y + s * 0.28}" width="${s * 0.44}" height="${
        s * 0.44
      }" fill="currentColor"/>`;
    case "previous":
      return `<path ${common} d="M ${x + s * 0.78} ${y + s * 0.22} L ${x + s * 0.42} ${cy} L ${
        x + s * 0.78
      } ${y + s * 0.78} Z M ${x + s * 0.42} ${y + s * 0.22} L ${x + s * 0.18} ${cy} L ${
        x + s * 0.42
      } ${y + s * 0.78} Z M ${x + s * 0.15} ${y + s * 0.22} L ${x + s * 0.15} ${y + s * 0.78}" fill="currentColor"/>`;
    case "next":
      return `<path ${common} d="M ${x + s * 0.22} ${y + s * 0.22} L ${x + s * 0.58} ${cy} L ${
        x + s * 0.22
      } ${y + s * 0.78} Z M ${x + s * 0.58} ${y + s * 0.22} L ${x + s * 0.82} ${cy} L ${
        x + s * 0.58
      } ${y + s * 0.78} Z M ${x + s * 0.85} ${y + s * 0.22} L ${x + s * 0.85} ${y + s * 0.78}" fill="currentColor"/>`;
    case "volume-up":
      return [
        `<path ${common} d="M ${x + s * 0.18} ${cy - s * 0.14} H ${x + s * 0.36} L ${x + s * 0.56} ${
          y + s * 0.25
        } V ${y + s * 0.75} L ${x + s * 0.36} ${cy + s * 0.14} H ${x + s * 0.18} Z" fill="currentColor"/>`,
        `<path ${common} d="M ${x + s * 0.64} ${cy - s * 0.2} A ${s * 0.25} ${s * 0.25} 0 0 1 ${x + s * 0.64} ${
          cy + s * 0.2
        }"/>`,
        `<path ${common} d="M ${x + s * 0.72} ${cy - s * 0.34} A ${s * 0.42} ${s * 0.42} 0 0 1 ${x + s * 0.72} ${
          cy + s * 0.34
        }"/>`,
      ].join("");
    case "volume-down":
      return [
        `<path ${common} d="M ${x + s * 0.2} ${cy - s * 0.14} H ${x + s * 0.4} L ${x + s * 0.6} ${
          y + s * 0.25
        } V ${y + s * 0.75} L ${x + s * 0.4} ${cy + s * 0.14} H ${x + s * 0.2} Z" fill="currentColor"/>`,
        `<path ${common} d="M ${x + s * 0.68} ${cy - s * 0.2} A ${s * 0.25} ${s * 0.25} 0 0 1 ${x + s * 0.68} ${
          cy + s * 0.2
        }"/>`,
      ].join("");
    case "mute":
      return [
        `<path ${common} d="M ${x + s * 0.18} ${cy - s * 0.14} H ${x + s * 0.36} L ${x + s * 0.56} ${
          y + s * 0.25
        } V ${y + s * 0.75} L ${x + s * 0.36} ${cy + s * 0.14} H ${x + s * 0.18} Z" fill="currentColor"/>`,
        `<path ${common} d="M ${x + s * 0.68} ${cy - s * 0.18} L ${x + s * 0.86} ${
          cy + s * 0.18
        } M ${x + s * 0.86} ${cy - s * 0.18} L ${x + s * 0.68} ${cy + s * 0.18}"/>`,
      ].join("");
    case "brightness":
      return [
        `<circle ${common} cx="${cx}" cy="${cy}" r="${s * 0.18}"/>`,
        ...Array.from({ length: 8 }, (_, i) => {
          const a = (Math.PI * 2 * i) / 8;
          const x1 = cx + Math.cos(a) * s * 0.3;
          const y1 = cy + Math.sin(a) * s * 0.3;
          const x2 = cx + Math.cos(a) * s * 0.43;
          const y2 = cy + Math.sin(a) * s * 0.43;
          return `<path ${common} d="M ${x1.toFixed(2)} ${y1.toFixed(2)} L ${x2.toFixed(2)} ${y2.toFixed(2)}"/>`;
        }),
      ].join("");
    case "moon":
      return `<path ${common} d="M ${cx + s * 0.22} ${cy - s * 0.34} A ${s * 0.38} ${s * 0.38} 0 1 0 ${
        cx + s * 0.22
      } ${cy + s * 0.34} A ${s * 0.28} ${s * 0.28} 0 1 1 ${cx + s * 0.22} ${cy - s * 0.34} Z" fill="currentColor"/>`;
    case "lock":
      return `<path ${common} d="M ${x + s * 0.3} ${cy - s * 0.03} V ${y + s * 0.35} A ${s * 0.2} ${
        s * 0.2
      } 0 0 1 ${x + s * 0.7} ${y + s * 0.35} V ${cy - s * 0.03} M ${x + s * 0.24} ${cy - s * 0.02} H ${
        x + s * 0.76
      } V ${y + s * 0.78} H ${x + s * 0.24} Z"/>`;
    case "unlock":
      return `<path ${common} d="M ${x + s * 0.32} ${cy - s * 0.03} V ${y + s * 0.35} A ${s * 0.2} ${
        s * 0.2
      } 0 0 1 ${x + s * 0.72} ${y + s * 0.35} M ${x + s * 0.24} ${cy - s * 0.02} H ${
        x + s * 0.76
      } V ${y + s * 0.78} H ${x + s * 0.24} Z"/>`;
    case "bluetooth":
      return `<path ${common} d="M ${cx - s * 0.18} ${y + s * 0.25} L ${cx + s * 0.2} ${cy} L ${
        cx - s * 0.18
      } ${y + s * 0.75} V ${y + s * 0.25} L ${cx + s * 0.23} ${cy - s * 0.22} L ${cx - s * 0.18} ${
        cy
      } L ${cx + s * 0.23} ${cy + s * 0.22} Z"/>`;
    case "wifi":
      return [
        `<path ${common} d="M ${x + s * 0.18} ${cy - s * 0.05} A ${s * 0.45} ${s * 0.45} 0 0 1 ${x + s * 0.82} ${
          cy - s * 0.05
        }"/>`,
        `<path ${common} d="M ${x + s * 0.3} ${cy + s * 0.08} A ${s * 0.28} ${s * 0.28} 0 0 1 ${x + s * 0.7} ${
          cy + s * 0.08
        }"/>`,
        `<circle ${common} cx="${cx}" cy="${cy + s * 0.28}" r="${s * 0.04}" fill="currentColor"/>`,
      ].join("");
    case "search":
      return `<circle ${common} cx="${cx - s * 0.07}" cy="${cy - s * 0.07}" r="${s * 0.22}"/><path ${common} d="M ${
        cx + s * 0.1
      } ${cy + s * 0.1} L ${cx + s * 0.34} ${cy + s * 0.34}"/>`;
    case "home":
      return `<path ${common} d="M ${x + s * 0.22} ${cy} L ${cx} ${y + s * 0.25} L ${x + s * 0.78} ${cy} M ${
        x + s * 0.32
      } ${cy - s * 0.02} V ${y + s * 0.75} H ${x + s * 0.68} V ${cy - s * 0.02}"/>`;
    case "gear":
      return `<text class="legend symbol" x="${cx}" y="${cy}" font-size="${s * 0.68}">⚙</text>`;
    case "battery":
      return `<path ${common} d="M ${x + s * 0.18} ${cy - s * 0.2} H ${x + s * 0.76} V ${cy + s * 0.2} H ${
        x + s * 0.18
      } Z M ${x + s * 0.79} ${cy - s * 0.08} H ${x + s * 0.88} V ${cy + s * 0.08} H ${x + s * 0.79} M ${
        x + s * 0.28
      } ${cy - s * 0.1} H ${x + s * 0.58} V ${cy + s * 0.1} H ${x + s * 0.28} Z" fill="currentColor"/>`;
    case "usb":
      return `<path ${common} d="M ${cx} ${y + s * 0.16} V ${y + s * 0.74} M ${cx} ${y + s * 0.34} L ${
        x + s * 0.24
      } ${y + s * 0.5} V ${y + s * 0.66} M ${cx} ${y + s * 0.42} L ${x + s * 0.76} ${y + s * 0.54} M ${
        cx
      } ${y + s * 0.16} L ${cx - s * 0.08} ${y + s * 0.3} H ${cx + s * 0.08} Z"/><circle ${common} cx="${
        x + s * 0.76
      }" cy="${y + s * 0.54}" r="${s * 0.04}" fill="currentColor"/><rect ${common} x="${x + s * 0.2}" y="${
        y + s * 0.64
      }" width="${s * 0.08}" height="${s * 0.08}" fill="currentColor"/>`;
    default:
      return `<text class="legend" x="${cx}" y="${cy}" font-size="3.2">${xml(name)}</text>`;
  }
}

function textTransformAttr(item, x, y) {
  if (item.kind === "alpha") {
    return ` transform="translate(${round(x)} ${round(y)}) scale(${alphaXScale} 1) translate(${round(-x)} ${round(-y)})"`;
  }
  return "";
}

function round(value) {
  return Number(value.toFixed(3));
}

function drawSection(section) {
  labels.push(
    `<text class="section-title" x="${page.marginX}" y="${cursorY}">${xml(section.title)}</text>`
  );
  cursorY += page.sectionTitleH;

  section.items.forEach((item, index) => {
    const col = index % columns;
    const row = Math.floor(index / columns);
    const x = page.marginX + col * (page.cellW + page.gapX);
    const y = cursorY + row * (page.cellH + page.gapY);
    drawTextCell(section.title, item, index, x, y);
  });

  const rows = Math.ceil(section.items.length / columns);
  cursorY += rows * (page.cellH + page.gapY) + 6;
}

sections.forEach(drawSection);

const pageHeight = Math.ceil(cursorY + page.marginY);

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${page.width}mm" height="${pageHeight}mm" viewBox="0 0 ${page.width} ${pageHeight}" version="1.1">
  <title>Keyboard Legend SVG - Cyber Condensed Set</title>
  <desc>Selected keyboard legend library for custom keycaps. Main font is Bahnschrift with symbol fallbacks. Hide the guides layer before production output.</desc>
  <style>
    @font-face { font-family: "BahnschriftLocal"; src: local("Bahnschrift"); }
    :root {
      color: #111827;
    }
    .legend {
      font-family: "BahnschriftLocal", "Bahnschrift", "Rajdhani", "Eurostile", "Segoe UI", sans-serif;
      font-weight: 700;
      text-anchor: middle;
      dominant-baseline: central;
      letter-spacing: 0;
      fill: #111827;
    }
    .punctuation {
      font-family: "BahnschriftLocal", "Bahnschrift", "Rajdhani", "Eurostile", "Segoe UI", sans-serif;
      font-weight: 800;
    }
    .keyboard-symbol {
      font-family: "Segoe UI Symbol", "BahnschriftLocal", "Bahnschrift", "Arial Unicode MS", sans-serif;
      font-weight: 700;
    }
    .word {
      font-stretch: condensed;
    }
    .jp {
      font-family: "Yu Gothic", "Yu Gothic UI", "Meiryo", "Noto Sans JP", sans-serif;
      font-weight: 700;
    }
    .sublegend {
      fill: #0f172a;
    }
    .icon {
      color: #111827;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.35;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .cell-guide,
    .size-guide {
      fill: none;
      stroke: #21a7c8;
      stroke-width: 0.18;
      vector-effect: non-scaling-stroke;
    }
    .size-guide {
      stroke-dasharray: 1 1.2;
    }
    .sheet-title {
      font-family: "BahnschriftLocal", "Bahnschrift", "Segoe UI", sans-serif;
      font-weight: 700;
      letter-spacing: 0;
      fill: #0f172a;
    }
    .sheet-note,
    .section-title {
      font-family: "BahnschriftLocal", "Bahnschrift", "Segoe UI", sans-serif;
      font-weight: 600;
      font-size: 4.2px;
      letter-spacing: 0;
      fill: #0e7490;
    }
    .sheet-note {
      fill: #475569;
    }
  </style>

  <g id="sheet-labels">
    <text class="sheet-title" x="${page.marginX}" y="${page.marginY + 4}" font-size="8">KEYBOARD LEGEND SVG / CYBER CONDENSED SET</text>
    <text class="sheet-note" x="${page.marginX}" y="${page.marginY + 12}" font-size="3.6">Text stays editable. For engraving, convert text to paths in Inkscape or Illustrator. Hide/delete #guides before production.</text>
    ${labels.join("\n    ")}
  </g>

  <g id="guides">
    ${guides.join("\n    ")}
  </g>

  <g id="legend-art">
    ${legends.join("\n    ")}
  </g>
</svg>
`;

fs.writeFileSync(path.join(__dirname, "keyboard-legends.svg"), svg, "utf8");
console.log(`Wrote keyboard-legends.svg (${page.width}mm x ${pageHeight}mm, ${columns} columns)`);
