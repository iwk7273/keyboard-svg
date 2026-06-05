const fs = require("fs");
const path = require("path");

const unit = 18;
const gap = 1.6;
const rowPitch = unit + gap;
const margin = 12;
const alphaXScale = 0.8;

const style = {
  guide: "#21a7c8",
  ink: "#111827",
  title: "#0e7490",
};

const onTheRockLogoIcon = loadSvgIcon(findFirstExistingPath([
  path.resolve(__dirname, "..", "..", "..", "Logo", "New", "ontherock_logo_new.svg"),
  path.resolve(__dirname, "..", "..", "firmware", "meteorite-studio", "src", "assets", "ontherock-logo.svg"),
  path.resolve(__dirname, "..", "..", "..", "Logo", "New", "ontherock_logo_new_2.svg"),
  path.resolve(__dirname, "..", "..", "..", "Logo", "New", "Old", "ontherock_logo_new.svg"),
]), {
  sizeFactor: 0.49,
});

const phosphorIcons = {
  arrowLeft: `<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/>`,
  arrowRight: `<path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/>`,
  backspace: `<path d="M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z"/>`,
  command: `<path d="M180,144H160V112h20a36,36,0,1,0-36-36V96H112V76a36,36,0,1,0-36,36H96v32H76a36,36,0,1,0,36,36V160h32v20a36,36,0,1,0,36-36ZM160,76a20,20,0,1,1,20,20H160ZM56,76a20,20,0,0,1,40,0V96H76A20,20,0,0,1,56,76ZM96,180a20,20,0,1,1-20-20H96Zm16-68h32v32H112Zm68,88a20,20,0,0,1-20-20V160h20a20,20,0,0,1,0,40Z"/>`,
  control: `<path d="M205.66,125.66a8,8,0,0,1-11.32,0L128,59.31,61.66,125.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,125.66Z"/>`,
  diamond: `<path d="M240,128a15.85,15.85,0,0,1-4.67,11.28l-96.05,96.06a16,16,0,0,1-22.56,0h0l-96-96.06a16,16,0,0,1,0-22.56l96.05-96.06a16,16,0,0,1,22.56,0l96.05,96.06A15.85,15.85,0,0,1,240,128Z"/>`,
  keyboard: `<path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z"/>`,
  keyReturn: `<path d="M184,104v32a8,8,0,0,1-8,8H99.31l10.35,10.34a8,8,0,0,1-11.32,11.32l-24-24a8,8,0,0,1,0-11.32l24-24a8,8,0,0,1,11.32,11.32L99.31,128H168V104a8,8,0,0,1,16,0Zm48-48V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Z"/>`,
  menu: `<path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/>`,
  option: `<path d="M232,192a8,8,0,0,1-8,8H160.94a15.92,15.92,0,0,1-14.31-8.84L95.06,88H32a8,8,0,0,1,0-16H95.06a15.92,15.92,0,0,1,14.31,8.84L160.94,184H224A8,8,0,0,1,232,192ZM152,88h72a8,8,0,0,0,0-16H152a8,8,0,0,0,0,16Z"/>`,
  play: `<path d="M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"/>`,
  playLeft: `<g transform="rotate(180 128 128)"><path d="M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"/></g>`,
  playDown: `<g transform="rotate(90 128 128)"><path d="M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"/></g>`,
  playUp: `<g transform="rotate(270 128 128)"><path d="M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"/></g>`,
  redo: `<path d="M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z"/>`,
  shift: `<path d="M229.66,114.34l-96-96a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,32,128H72v80a16,16,0,0,0,16,16h80a16,16,0,0,0,16-16V128h40a8,8,0,0,0,5.66-13.66ZM176,112a8,8,0,0,0-8,8v88H88V120a8,8,0,0,0-8-8H51.31L128,35.31,204.69,112Z"/>`,
  undo: `<path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/>`,
  windows: `<path d="M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z"/>`,
  onTheRock: onTheRockLogoIcon,
};

function createBaseRows(letterCase, layout = "standard") {
  if (layout === "meteorite40-uppercase") {
    return createMeteorite40UppercaseRows(letterCase);
  }

  if (layout === "original-uppercase") {
    return createOriginalUppercaseRows(letterCase);
  }

  return createStandardBaseRows(letterCase);
}

function createStandardBaseRows(letterCase) {
  const letter = (char) => alpha(char, letterCase);

  return [
    [
      pair("`", "~"),
      pair("1", "!"),
      pair("2", "@"),
      pair("3", "#"),
      pair("4", "$"),
      pair("5", "%"),
      pair("6", "^"),
      pair("7", "&"),
      pair("8", "*"),
      pair("9", "("),
      pair("0", ")"),
      pair("-", "_"),
      pair("=", "+"),
    ],
    [
      letter("q"),
      letter("w"),
      letter("e"),
      letter("r"),
      letter("t"),
      letter("y"),
      letter("u"),
      letter("i"),
      letter("o"),
      letter("p"),
      pair("[", "{"),
      pair("]", "}"),
      pair("\\", "|"),
    ],
    [
      letter("a"),
      letter("s"),
      letter("d"),
      letter("f"),
      letter("g"),
      letter("h"),
      letter("j"),
      letter("k"),
      letter("l"),
      pair(";", ":"),
      pair("'", '"'),
    ],
    [
      letter("z"),
      letter("x"),
      letter("c"),
      letter("v"),
      letter("b"),
      letter("n"),
      letter("m"),
      pair(",", "<", { subClass: "pair-sub pair-sub-angle" }),
      pair(".", ">", { subClass: "pair-sub pair-sub-angle" }),
      pair("/", "?", { mainClass: "pair-main pair-main-slash" }),
    ],
  ];
}

function createMeteorite40UppercaseRows(letterCase) {
  const letter = (char) => alpha(char, letterCase);

  return [
    [
      letter("q"),
      letter("w"),
      letter("e"),
      letter("r"),
      letter("t"),
      spacer(2),
      letter("y"),
      letter("u"),
      letter("i"),
      letter("o"),
      letter("p"),
    ],
    [
      letter("a"),
      letter("s"),
      letter("d"),
      letter("f"),
      letter("g"),
      spacer(2),
      letter("h"),
      letter("j"),
      letter("k"),
      letter("l"),
      pair("'", '"'),
    ],
    [
      letter("z"),
      letter("x"),
      letter("c"),
      letter("v"),
      letter("b"),
      key("Diamond", "diamond"),
      key("Diamond", "diamond"),
      letter("n"),
      letter("m"),
      pair(",", "<", { subClass: "pair-sub pair-sub-angle" }),
      pair(".", ">", { subClass: "pair-sub pair-sub-angle" }),
      pair("/", "?", { mainClass: "pair-main pair-main-slash" }),
    ],
  ];
}

function createOriginalUppercaseRows(letterCase) {
  const letter = (char) => alpha(char, letterCase);

  return [
    [
      overlayKey("Original Icon", "onTheRock", -rowPitch),
      letter("q"),
      letter("w"),
      letter("e"),
      letter("r"),
      letter("t"),
      spacer(2),
      letter("y"),
      letter("u"),
      letter("i"),
      letter("o"),
      letter("p"),
    ],
    [
      letter("a"),
      letter("s"),
      letter("d"),
      letter("f"),
      letter("g"),
      spacer(2),
      letter("h"),
      letter("j"),
      letter("k"),
      letter("l"),
      pair("-", "="),
      pair("'", '"'),
    ],
    [
      letter("z"),
      letter("x"),
      letter("c"),
      letter("v"),
      letter("b"),
      key("Diamond", "diamond"),
      key("Diamond", "diamond"),
      letter("n"),
      letter("m"),
      pair(",", "<", { subClass: "pair-sub pair-sub-angle" }),
      pair(".", ">", { subClass: "pair-sub pair-sub-angle" }),
      pair("/", "?", { mainClass: "pair-main pair-main-slash" }),
    ],
  ];
}

function createOriginalThumbRows() {
  return [
    [
      key("Option", "option"),
      key("Command", "command"),
      blank(1.25),
      blank(1),
      blank(1),
      blank(1.25),
      key("Backspace", "backspace"),
      key("Control", "control"),
    ],
    [
      key("Option", "option"),
      key("Command", "command"),
      blank(1.25),
      blank(1),
      blank(2.25),
      key("Backspace", "backspace"),
      key("Control", "control"),
    ],
  ];
}

const baseModifierRows = [
  [
    symbol("Ctrl", { small: true }),
    key("Windows", "windows"),
    symbol("Alt", { small: true }),
    key("Mac Control", "control"),
    key("Command", "command"),
    key("Option", "option"),
  ],
  [
    key("Shift", "shift"),
    key("Return", "keyReturn"),
    key("Backspace", "backspace"),
    symbol("Del", { small: true }),
    key("On The Rock", "onTheRock"),
  ],
  [
    key("Play Left", "playLeft"),
    key("Play Up", "playUp"),
    key("Play Down", "playDown"),
    key("Play", "play"),
  ],
];

function createModifierRows(options = {}) {
  const rows = baseModifierRows.map((row) => [...row]);

  if (options.includeOperatorPairsInModifierSection) {
    rows.push([pair("-", "_"), pair("=", "+")]);
  }

  return rows;
}

function alpha(char, letterCase) {
  const main = letterCase === "uppercase" ? char.toUpperCase() : char;
  return {
    main,
    kind: "alpha",
  };
}

function pair(main, sub, options = {}) {
  return { main, sub, kind: "pair", ...options };
}

function key(main, icon, options = {}) {
  return { main, icon, kind: "phosphor", ...options };
}

function overlayKey(main, icon, offsetX, options = {}) {
  return { ...key(main, icon, options), overlay: true, offsetX };
}

function symbol(main, options = {}) {
  return { main, kind: "symbol", ...options };
}

function blank(w = 1) {
  return { main: `Blank ${w}U`, kind: "blank", w };
}

function spacer(w = 1) {
  return { spacer: true, w };
}

function findFirstExistingPath(filenames) {
  const filename = filenames.find((candidate) => fs.existsSync(candidate));
  if (!filename) {
    throw new Error(`Missing SVG icon. Checked:\n${filenames.join("\n")}`);
  }
  return filename;
}

function loadSvgIcon(filename, options = {}) {
  const svg = fs.readFileSync(filename, "utf8");
  const viewBoxMatch = svg.match(/\bviewBox="([^"]+)"/);
  if (!viewBoxMatch) {
    throw new Error(`Missing viewBox in ${filename}`);
  }

  const [minX, minY, width, height] = viewBoxMatch[1].trim().split(/\s+/).map(Number);
  if ([minX, minY, width, height].some((value) => !Number.isFinite(value))) {
    throw new Error(`Invalid viewBox in ${filename}`);
  }

  const body = Array.from(svg.matchAll(/<path\b[^>]*\/>/g), (match) =>
    match[0]
      .replace(/\s(?:id|data-layer|fill|stroke)="[^"]*"/g, "")
      .replace(/\s+\/>/g, "/>")
  ).join("");

  if (!body) {
    throw new Error(`Missing path data in ${filename}`);
  }

  return {
    body,
    sizeFactor: options.sizeFactor || 0.285,
    viewBox: { minX, minY, width, height },
  };
}

function xml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function idText(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function labelId(prefix, key, index) {
  const text = key.main || key.sub || `key-${index}`;
  const ascii = idText(text);
  const fallback = Array.from(String(text))
    .map((char) => char.codePointAt(0).toString(16))
    .join("-");
  return `${prefix}-${ascii || fallback}-${index}`;
}

function keyWidth(item) {
  return (item.w || 1) * unit + ((item.w || 1) - 1) * gap;
}

function drawRows(rows, startX, startY, options = {}) {
  const out = [];
  const rowStaggers = options.staggers || [];
  const prefix = options.prefix || "key";

  rows.forEach((row, rowIndex) => {
    let x = startX + (rowStaggers[rowIndex] || 0);
    const y = startY + rowIndex * rowPitch;

    row.forEach((item, itemIndex) => {
      const w = keyWidth(item);
      if (item.spacer) {
        x += w + gap;
        return;
      }

      const drawX = x + (item.offsetX || 0);
      const id = labelId(`${prefix}-r${rowIndex}`, item, itemIndex);
      out.push(drawKey(item, drawX, y, w, unit, id));

      if (!item.overlay) {
        x += w + gap;
      }
    });
  });

  return out.join("\n    ");
}

function drawKey(item, x, y, w, h, id) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const data = [
    `data-label="${xml(item.main)}"`,
    item.sub ? `data-secondary="${xml(item.sub)}"` : "",
    item.icon ? `data-icon="${xml(item.icon)}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  const elements = [
    `<rect class="key-guide" x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${h}" rx="1.6"/>`,
    `<g id="${id}" class="key-legend" ${data}>`,
  ];

  if (item.kind === "alpha") {
    const textY = cy + 1.2;
    elements.push(
      `<text class="legend alpha-main" x="${round(cx)}" y="${round(textY)}" ${scaleXTransform(
        cx,
        textY,
        alphaXScale
      )}>${xml(item.main)}</text>`
    );
  } else if (item.kind === "pair") {
    elements.push(
      `<text class="legend ${item.subClass || "pair-sub"}" x="${round(cx)}" y="${round(y + 5.2)}">${xml(item.sub)}</text>`
    );
    elements.push(
      `<text class="legend ${item.mainClass || "pair-main"}" x="${round(cx)}" y="${round(y + 12.1)}">${xml(item.main)}</text>`
    );
  } else if (item.kind === "blank") {
    // Intentionally no legend for unmarked keycaps.
  } else if (item.kind === "phosphor") {
    elements.push(drawPhosphorIcon(item.icon, cx, cy, w, h));
  } else {
    if (item.small) {
      elements.push(`<text class="legend symbol-small" x="${round(cx)}" y="${round(cy + 0.2)}">${xml(item.main)}</text>`);
    } else {
      elements.push(`<text class="legend symbol-main" x="${round(cx)}" y="${round(cy + 0.2)}">${xml(item.main)}</text>`);
    }
  }

  elements.push("</g>");
  return elements.join("\n      ");
}

function drawPhosphorIcon(iconName, cx, cy, w, h) {
  const icon = phosphorIcons[iconName];
  if (!icon) {
    return `<text class="legend symbol-main" x="${round(cx)}" y="${round(cy + 0.2)}">${xml(iconName)}</text>`;
  }

  const body = typeof icon === "string" ? icon : icon.body;
  const viewBox = typeof icon === "string" ? { minX: 0, minY: 0, width: 256, height: 256 } : icon.viewBox;
  const sizeFactor = typeof icon === "string" ? (iconName === "keyboard" ? 0.31 : 0.285) : icon.sizeFactor;
  const size = Math.min(w, h) * sizeFactor;
  const scale = round(size / Math.max(viewBox.width, viewBox.height));
  const x = round(cx - (viewBox.width * scale) / 2 - viewBox.minX * scale);
  const y = round(cy - (viewBox.height * scale) / 2 - viewBox.minY * scale);
  return `<g class="ph-icon" transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
}

function round(value) {
  return Number(value.toFixed(3));
}

function scaleXTransform(x, y, scale) {
  return `transform="translate(${round(x)} ${round(y)}) scale(${scale} 1) translate(${round(-x)} ${round(-y)})"`;
}

function rowWidth(row) {
  let width = 0;
  let advancingItems = 0;

  row.forEach((item) => {
    if (item.overlay) {
      return;
    }

    width += keyWidth(item) + (advancingItems > 0 ? gap : 0);
    advancingItems += 1;
  });

  return width;
}

function buildSvg(options) {
  const baseRows = createBaseRows(options.letterCase, options.layout);
  const modifierRows = options.modifierRows || createModifierRows(options);
  const leftOverflow = options.leftOverflow || 0;
  const baseX = margin;
  const baseY = margin + 22;
  const baseHeight = baseRows.length * rowPitch - gap;
  const modifierX = margin;
  const modifierY = baseY + baseHeight + 28;
  const modifierHeight = modifierRows.length * rowPitch - gap;

  const baseWidth = Math.max(...baseRows.map(rowWidth)) + unit * 1.5;
  const modifierWidth = Math.max(...modifierRows.map(rowWidth)) + unit * 1.5;
  const pageWidth = Math.ceil(Math.max(baseWidth, modifierWidth) + margin * 2 + leftOverflow);
  const pageHeight = Math.ceil(modifierY + modifierHeight + margin);
  const viewBoxX = leftOverflow ? round(-leftOverflow) : 0;

  const baseArt = drawRows(baseRows, baseX, baseY, {
    prefix: `base-${options.letterCase}`,
    staggers: options.staggers || [0, unit * 0.55, unit * 1.1, unit * 1.65],
  });

  const modifierArt = drawRows(modifierRows, modifierX, modifierY, {
    prefix: "mod",
    staggers: options.modifierStaggers || [0, 0, 0, 0, 0],
  });

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${pageWidth}mm" height="${pageHeight}mm" viewBox="${viewBoxX} 0 ${pageWidth} ${pageHeight}" version="1.1">
  <title>${options.title}</title>
  <desc>Keycap legends based on the provided reference images. Alphabet legends are generated as a dedicated ${options.letterCase} version. Modifier symbols use Phosphor Icons paths.</desc>
  <style>
    @font-face { font-family: "BahnschriftLocal"; src: local("Bahnschrift"); }
    .sheet-title,
    .section-title,
    .note,
    .legend {
      font-family: "BahnschriftLocal", "Bahnschrift", "Rajdhani", "Eurostile", "Segoe UI", sans-serif;
      letter-spacing: 0;
    }
    .sheet-title {
      font-size: 7px;
      font-weight: 700;
      fill: ${style.ink};
    }
    .section-title {
      font-size: 4.2px;
      font-weight: 700;
      fill: ${style.title};
    }
    .note {
      font-size: 3.2px;
      font-weight: 600;
      fill: #475569;
    }
    .legend {
      fill: ${style.ink};
      text-anchor: middle;
      dominant-baseline: central;
      font-weight: 700;
    }
    .alpha-main {
      font-size: 5.3px;
    }
    .pair-main {
      font-weight: 800;
      font-size: 5.1px;
    }
    .pair-sub {
      font-weight: 800;
      font-size: 3.3px;
    }
    .pair-sub-angle {
      font-size: 4px;
    }
    .pair-main-slash {
      font-size: 4px;
    }
    .symbol-main {
      font-family: "Segoe UI Symbol", "BahnschriftLocal", "Bahnschrift", sans-serif;
      font-size: 5.6px;
      font-weight: 700;
    }
    .symbol-small {
      font-size: 4px;
      font-stretch: condensed;
    }
    .ph-icon {
      fill: ${style.ink};
    }
    .key-guide {
      fill: none;
      stroke: ${style.guide};
      stroke-width: 0.18;
      vector-effect: non-scaling-stroke;
    }
  </style>

  <g id="sheet-labels">
    <text class="sheet-title" x="${margin}" y="${margin + 4}">${options.heading}</text>
    <text class="note" x="${margin}" y="${margin + 11}">Text stays editable. Convert text to paths before exporting DXF/DWG for Onshape.</text>
    <text class="section-title" x="${margin}" y="${baseY - 6}">${options.alphaSectionTitle}</text>
    <text class="section-title" x="${margin}" y="${modifierY - 6}">${
      options.modifierSectionTitle || "MODIFIERS / ARROWS / KEYBOARD SYMBOLS"
    }</text>
  </g>

  <g id="keycap-guides">
    ${baseArt}
    ${modifierArt}
  </g>
</svg>
`;

  return { svg, pageWidth, pageHeight };
}

function writeSvg(filename, options) {
  const output = buildSvg(options);
  fs.writeFileSync(path.join(__dirname, filename), output.svg, "utf8");
  console.log(`Wrote ${filename} (${output.pageWidth}mm x ${output.pageHeight}mm)`);
}

const lowercaseOptions = {
  letterCase: "lowercase",
  title: "Keycap Set SVG - Lowercase Alphabet Layout",
  heading: "KEYCAP SET / LOWERCASE ALPHABET",
  alphaSectionTitle: "ALPHANUMERIC KEYS / LOWERCASE",
};

writeSvg("keycap-set-lowercase.svg", lowercaseOptions);
writeSvg("keycap-set-uppercase.svg", {
  letterCase: "uppercase",
  layout: "meteorite40-uppercase",
  includeOperatorPairsInModifierSection: true,
  title: "Keycap Set SVG - Uppercase Alphabet Layout",
  heading: "KEYCAP SET / UPPERCASE ALPHABET",
  alphaSectionTitle: "ALPHANUMERIC KEYS / UPPERCASE",
  staggers: [0, 0, 0],
});
writeSvg("keycap-set-original.svg", {
  letterCase: "uppercase",
  layout: "original-uppercase",
  modifierRows: createOriginalThumbRows(),
  modifierSectionTitle: "THUMB KEYS / ORIGINAL",
  title: "Keycap Set SVG - Original Uppercase Layout",
  heading: "KEYCAP SET / ORIGINAL UPPERCASE",
  alphaSectionTitle: "ALPHANUMERIC KEYS / UPPERCASE + ORIGINAL ICON",
  staggers: [0, 0, 0],
  modifierStaggers: [rowPitch * 1.75, rowPitch * 1.75],
  leftOverflow: rowPitch,
});
writeSvg("keycap-set.svg", lowercaseOptions);
