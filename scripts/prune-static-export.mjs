import { readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(projectRoot, "out");
const keepAtRoot = new Set([
  "_next",
  "404.html",
  "brand",
  "favicon.ico",
  "font",
  "index.html",
  "index.txt",
  "music",
  "robots.txt",
  "sitemap.xml",
  "wedding",
]);
const keepFonts = new Set([
  "BonVivantSerif.ttf",
  "PlayfairDisplay-VariableFont_wght.ttf",
]);

for (const entry of await readdir(outputDirectory, { withFileTypes: true })) {
  if (!keepAtRoot.has(entry.name)) {
    await rm(path.join(outputDirectory, entry.name), { recursive: true, force: true });
  }
}

const fontDirectory = path.join(outputDirectory, "font");
for (const entry of await readdir(fontDirectory, { withFileTypes: true })) {
  if (!keepFonts.has(entry.name)) {
    await rm(path.join(fontDirectory, entry.name), { recursive: true, force: true });
  }
}

console.log("Removed unused template assets from the static export.");
