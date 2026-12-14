import { readFile, writeFile, rm } from "node:fs/promises";
import { resolve } from "node:path";

const dist = resolve("dist");
const htmlPath = resolve(dist, "index.html");
let html = await readFile(htmlPath, "utf8");

for (const match of [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)]) {
  const file = resolve(dist, match[1].replace(/^\.\//, ""));
  const code = await readFile(file, "utf8");
  html = html.replace(match[0], () => `<script type="module">${code.replace(/<\/script/gi, "<\\/script")}</script>`);
}

for (const match of [...html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/g)]) {
  const file = resolve(dist, match[1].replace(/^\.\//, ""));
  const css = await readFile(file, "utf8");
  html = html.replace(match[0], () => `<style>${css}</style>`);
}

await writeFile(htmlPath, html);
await rm(resolve(dist, "assets"), { recursive: true, force: true });
console.log("Inlined local assets into dist/index.html");
