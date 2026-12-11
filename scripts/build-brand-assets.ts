/**
 * Exporta los activos de marca (SVG + PNG) desde la geometría de src/brand/logo-defs.ts
 * y los colores de src/brand/tokens.css (única fuente de verdad).
 * Piola es solo claro: no hay versiones sobre fondo oscuro.
 * Uso: npm run marca:assets
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  horizontal,
  icono,
  iconoMaskable,
  monoPalette,
  principal,
  simbolo,
  toSvgString,
  type LogoPalette,
} from "../src/brand/logo-defs.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/brand");
mkdirSync(out, { recursive: true });

/* ---- colores desde tokens.css ---- */
const css = readFileSync(join(root, "src/brand/tokens.css"), "utf8");
const themeBlock = css.slice(css.indexOf("@theme static {"), css.indexOf("/* ---------- 2."));
const c: Record<string, string> = {};
for (const m of themeBlock.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)) c[m[1]] = m[2];
const need = ["grafito-900", "grafito-700", "grafito-600", "naranja-500", "ambar-500", "papel-50", "papel-100", "papel-200"];
for (const k of need) if (!c[k]) throw new Error(`Falta el token ${k} en tokens.css`);

const color: LogoPalette = { ringL: c["naranja-500"], ringR: c["grafito-700"], lens: c["grafito-900"], dot: c["ambar-500"], ink: c["grafito-900"] };
const tile = { plate: c["naranja-500"], ringL: c["grafito-900"], ringR: c["papel-50"], lens: c["grafito-900"], dot: c["ambar-500"] };

const write = (name: string, svg: string) => writeFileSync(join(out, name), svg);

write("piola-principal.svg", toSvgString(principal(color, "p"), "Piola"));
write("piola-horizontal.svg", toSvgString(horizontal(color, "h"), "Piola"));
write("piola-simbolo.svg", toSvgString(simbolo(color, "s"), "Piola"));
write("piola-icono.svg", toSvgString(icono(tile, "i"), "Piola"));
write("piola-mono-grafito.svg", toSvgString(horizontal(monoPalette(c["grafito-900"]), "mg"), "Piola"));
write("piola-mono-blanco.svg", toSvgString(horizontal(monoPalette("#ffffff"), "mb"), "Piola"));
write("favicon.svg", toSvgString(icono(tile, "f"), "Piola"));

/* ---- PNG con Chromium (ya instalado en el entorno) ---- */
const require = createRequire(import.meta.url);
// playwright no es dependencia del proyecto: se usa el instalado en el entorno (o `npx playwright install chromium`).
const { chromium } = require("playwright");

const b64 = (s: string) => Buffer.from(s).toString("base64");
const fontB64 = (pkg: string, file: string) =>
  readFileSync(join(root, "node_modules/@fontsource-variable", pkg, "files", file)).toString("base64");

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function svgToPng(svg: string, size: number, file: string, background = false) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<style>html,body{margin:0;background:transparent}img{display:block}</style><img width="${size}" height="${size}" src="data:image/svg+xml;base64,${b64(svg)}">`,
  );
  await page.screenshot({ path: join(out, file), omitBackground: !background, clip: { x: 0, y: 0, width: size, height: size } });
}

const iconRound = toSvgString(icono(tile, "i"), "Piola");
const iconFull = toSvgString(iconoMaskable(tile, "m"), "Piola"); // a sangre + zona segura

await svgToPng(iconRound, 192, "icon-192.png");
await svgToPng(iconRound, 512, "icon-512.png");
await svgToPng(iconFull, 512, "icon-maskable-512.png", true);
await svgToPng(iconFull, 180, "apple-touch-icon-180.png", true);
await svgToPng(iconFull, 1024, "avatar-1024.png", true);

/* ---- Imagen para compartir 1200×630 (fondo claro) ---- */
const lockup = toSvgString(horizontal(color, "o"), "Piola");
const grande = toSvgString(simbolo(color, "g"), "Piola");
const og = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:"IT";src:url(data:font/woff2;base64,${fontB64("inter-tight", "inter-tight-latin-wght-normal.woff2")}) format("woff2");font-weight:100 900}
@font-face{font-family:"FT";src:url(data:font/woff2;base64,${fontB64("figtree", "figtree-latin-wght-normal.woff2")}) format("woff2");font-weight:300 900}
*{box-sizing:border-box}html,body{margin:0}
.c{width:1200px;height:630px;position:relative;overflow:hidden;color:${c["grafito-900"]};
background:radial-gradient(55% 75% at 88% 8%,${c["ambar-500"]}66,transparent 70%),radial-gradient(50% 70% at 8% 100%,${c["naranja-500"]}33,transparent 70%),linear-gradient(160deg,${c["papel-50"]} 0%,${c["papel-100"]} 100%)}
.dots{position:absolute;inset:0;background-image:radial-gradient(circle at 1px 1px,${c["grafito-900"]}33 1.1px,transparent 1.4px);background-size:26px 26px;-webkit-mask-image:radial-gradient(70% 70% at 30% 45%,#000,transparent);mask-image:radial-gradient(70% 70% at 30% 45%,#000,transparent)}
.in{position:absolute;left:84px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:38px}
.in img{width:560px;display:block}
h1{font:700 68px/1.02 IT,sans-serif;letter-spacing:-.03em;margin:0}
p{font:500 28px/1.35 FT,sans-serif;margin:14px 0 0;color:${c["grafito-600"]};max-width:700px}
.ojo{position:absolute;right:70px;top:50%;width:380px;transform:translateY(-50%);filter:drop-shadow(0 24px 40px rgba(28,31,36,.18))}
.bar{position:absolute;left:0;right:0;bottom:0;height:14px;background:linear-gradient(90deg,${c["naranja-500"]},${c["ambar-500"]})}
</style><div class="c"><div class="dots"></div><div class="in"><img src="data:image/svg+xml;base64,${b64(lockup)}" alt=""><div><h1>Todo a la vista.</h1><p>Clientes, cotizaciones, órdenes, actas y garantías para instaladores de CCTV, alarmas y accesos.</p></div></div><img class="ojo" src="data:image/svg+xml;base64,${b64(grande)}" alt=""><div class="bar"></div></div>`;
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(og);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(out, "og-1200x630.png"), clip: { x: 0, y: 0, width: 1200, height: 630 } });

await browser.close();
console.log("Activos de marca escritos en public/brand/");
