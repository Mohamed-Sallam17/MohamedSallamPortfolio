// node tools/preview/build.mjs  ->  preview/  (static copy for sharing, not for production)
import { build } from "esbuild";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
const skin = process.env.SKIN || "gold";
rmSync("preview", { recursive: true, force: true });
mkdirSync("preview");
for (const d of ["projects", "fonts", "cursors", "mohamed.webp", "face.webp"]) cpSync("public/" + d, "preview/" + d, { recursive: true });
await build({
  entryPoints: { app: "tools/preview/main.tsx" }, outdir: "preview", bundle: true, minify: true, jsx: "automatic", target: "es2022",
  alias: { "next/navigation": "./tools/preview/navigation.ts", "@": "./src" },
  define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_ASSET_BASE": '"."', "process.env.NEXT_PUBLIC_PREVIEW": '"1"', "process.env.NEXT_PUBLIC_SKIN": JSON.stringify(skin) },
});
writeFileSync("preview/app.css", (readFileSync("src/app/colors.css", "utf8") + readFileSync("src/app/globals.css", "utf8") + readFileSync("src/app/theme-glass.css", "utf8")).replaceAll("url(/", "url(./"));
writeFileSync("preview/index.html", `<!DOCTYPE html>
<html lang="en" data-skin="${skin === "sun" ? "sun" : "glass"}" data-tone="${skin === "gold" ? "slate" : skin}"${["red", "slate", "gold"].includes(skin) ? " data-flat" : ""}${skin === "gold" ? ' data-ground="black"' : ""}><head><meta charset="utf-8"><title>Mohamed Sallam portfolio</title>
<meta name="claude:search" content="Portfolio website of Mohamed Sallam, a frontend and CMS developer. His face is drawn with moving dots over his name, a 3D wheel of real store pages turns with the scroll, featured projects scroll from header to footer, and a work page lists every project with a platform filter. Solid black with clear frosted glass panels and orange accents, with a chunky animated wordmark.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="./app.css"></head>
<body><div id="root"><div style="display:grid;place-items:center;height:100vh;background:var(--color-bg);color:var(--color-accent);font:800 32px Anybody,sans-serif">Mohamed Sallam</div></div>
<script src="./app.js" defer></script></body></html>`);
