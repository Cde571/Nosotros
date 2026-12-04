const fs = require("node:fs/promises");
const path = require("node:path");
const { build } = require("esbuild");
const { files, pdfAssets } = require("./web-files.cjs");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist-web");

async function copy(relative, source = root, destination = output) {
  const target = path.join(destination, relative);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.cp(path.join(source, relative), target, { recursive: true });
}

async function main() {
  await fs.rm(output, { recursive: true, force: true });
  await fs.mkdir(output, { recursive: true });
  await Promise.all([
    ...[...files, "assets"].map((file) => copy(file)),
    ...pdfAssets.map((file) => copy(file, path.join(root, "node_modules", "pdfjs-dist"), path.join(output, "pdfjs"))),
    fs.writeFile(path.join(output, ".nojekyll"), ""),
    build({
      entryPoints: [path.join(root, "browser-bridge.js")],
      bundle: true,
      platform: "browser",
      minify: true,
      outfile: path.join(output, "bridge.js"),
    }),
  ]);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
