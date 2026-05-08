"use strict";

const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const assetDir = path.join(rootDir, "物料-egil");
const outputPath = path.join(rootDir, "CrossMath_playable_singlefile.html");

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function mimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".mp3") return "audio/mpeg";
  if (ext === ".ogg") return "audio/ogg";
  if (ext === ".wav") return "audio/wav";
  throw new Error(`Unsupported asset type: ${filePath}`);
}

function toDataUrl(filePath) {
  const base64 = fs.readFileSync(filePath).toString("base64");
  return `data:${mimeType(filePath)};base64,${base64}`;
}

function replaceOnce(source, pattern, replacement, label) {
  const next = source.replace(pattern, replacement);
  if (next === source) {
    throw new Error(`Could not replace ${label}`);
  }
  return next;
}

function escapeInlineScript(source) {
  return source.replace(/<\/script/gi, "<\\/script");
}

function buildSymbolMap() {
  const symbolsDir = path.join(assetDir, "图片", "数字");
  const entries = fs.readdirSync(symbolsDir, { withFileTypes: true });
  const map = {};

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const filePath = path.join(symbolsDir, entry.name);
    const key = path.basename(entry.name, path.extname(entry.name));
    map[key] = toDataUrl(filePath);
  }

  return map;
}

const bundledAssets = {
  images: {
    icon: toDataUrl(path.join(assetDir, "图片", "icon.png")),
    brandWord: toDataUrl(path.join(assetDir, "图片", "CrossMath.png")),
    subtitle: toDataUrl(path.join(assetDir, "图片", "Can you solve this level_.png")),
    puzzleBg: toDataUrl(path.join(assetDir, "图片", "底图.png")),
    install: toDataUrl(path.join(assetDir, "图片", "install.png")),
    guideHand: toDataUrl(path.join(assetDir, "图片", "手.png")),
    grid: toDataUrl(path.join(assetDir, "图片", "网格2.png")),
  },
  audio: {
    cell: toDataUrl(path.join(assetDir, "音效", "点击格子.mp3")),
    token: toDataUrl(path.join(assetDir, "音效", "选择数字.ogg")),
    correct: toDataUrl(path.join(assetDir, "音效", "完成题目.ogg")),
    clear: toDataUrl(path.join(assetDir, "音效", "完成.mp3")),
    error: toDataUrl(path.join(assetDir, "音效", "回答错误.ogg")),
    button: toDataUrl(path.join(assetDir, "音效", "点击待填数字.ogg")),
  },
  symbols: buildSymbolMap(),
};

let html = readText(path.join(rootDir, "index.html"));
const css = readText(path.join(rootDir, "styles.css"));
let js = readText(path.join(rootDir, "game.js"));

js = replaceOnce(
  js,
  /const ASSET_ROOT = "\.\/物料-egil";\s*const GRID_IMAGE = `\$\{ASSET_ROOT\}\/图片\/网格2\.png`;\s*const SYMBOL_ROOT = `\$\{ASSET_ROOT\}\/图片\/数字`;/,
  [
    "const ASSET_ROOT = \"\";",
    "const BUNDLE_ASSETS = window.__BUNDLE_ASSETS__;",
    "const GRID_IMAGE = BUNDLE_ASSETS.images.grid;",
    "const SYMBOL_ROOT = \"\";",
  ].join("\n"),
  "asset constants",
);

js = replaceOnce(
  js,
  /const AUDIO = \{[\s\S]*?\n\};/,
  [
    "const AUDIO = {",
    "  cell: BUNDLE_ASSETS.audio.cell,",
    "  token: BUNDLE_ASSETS.audio.token,",
    "  correct: BUNDLE_ASSETS.audio.correct,",
    "  clear: BUNDLE_ASSETS.audio.clear,",
    "  error: BUNDLE_ASSETS.audio.error,",
    "  button: BUNDLE_ASSETS.audio.button,",
    "};",
  ].join("\n"),
  "audio map",
);

js = replaceOnce(
  js,
  /function symbolSrc\(symbol\) \{[\s\S]*?\n\}/,
  [
    "function symbolSrc(symbol) {",
    "  return BUNDLE_ASSETS.symbols[String(symbol)] || \"\";",
    "}",
  ].join("\n"),
  "symbolSrc",
);

const htmlAssetReplacements = [
  ["./物料-egil/图片/icon.png", bundledAssets.images.icon],
  ["./物料-egil/图片/CrossMath.png", bundledAssets.images.brandWord],
  ["./物料-egil/图片/Can you solve this level_.png", bundledAssets.images.subtitle],
  ["./物料-egil/图片/底图.png", bundledAssets.images.puzzleBg],
  ["./物料-egil/图片/install.png", bundledAssets.images.install],
  ["./物料-egil/图片/手.png", bundledAssets.images.guideHand],
];

for (const [from, to] of htmlAssetReplacements) {
  html = html.replaceAll(from, to);
}

html = replaceOnce(
  html,
  /<link rel="stylesheet" href="\.\/styles\.css" \/>/,
  `<style>\n${css}\n</style>`,
  "inline stylesheet",
);

html = replaceOnce(
  html,
  /<script src="\.\/game\.js"><\/script>/,
  `<script>window.__BUNDLE_ASSETS__=${JSON.stringify(bundledAssets)};</script>\n  <script>\n${escapeInlineScript(js)}\n  </script>`,
  "inline script bundle",
);

fs.writeFileSync(outputPath, html, "utf8");

const sizeBytes = fs.statSync(outputPath).size;
const sizeMb = (sizeBytes / (1024 * 1024)).toFixed(2);

console.log(`Built: ${outputPath}`);
console.log(`Size: ${sizeBytes} bytes (${sizeMb} MB)`);
