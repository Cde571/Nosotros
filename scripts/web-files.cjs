// List the static app files shared by local preview and GitHub Pages.
const files = [
  "index.html",
  "style.css",
  "app.js",
  "cloud-config.js",
  "icons.svg",
  "together.js",
  "catalog.js",
  "youtube-player.js",
  "journey.js",
  "manifest.webmanifest",
  "service-worker.js",
  "pwa/icon-192.png",
  "pwa/icon-512.png",
  "pwa/icon-maskable-512.png",
];

const pdfAssets = [
  "build/pdf.mjs",
  "build/pdf.worker.mjs",
  "cmaps",
  "standard_fonts",
  "wasm",
  "LICENSE",
];

module.exports = { files, pdfAssets };
