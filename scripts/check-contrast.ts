/**
 * Valida el contraste WCAG 2.2 AA de los tokens semánticos de Piola.
 * Lee src/brand/tokens.css (única fuente de verdad) y falla si algún par no llega al mínimo.
 * Uso: npm run marca:contraste
 */
import { readFileSync } from "node:fs";
import { PAIRS, ratio } from "../src/brand/contrast.ts";

const css = readFileSync(new URL("../src/brand/tokens.css", import.meta.url), "utf8");

function block(selector: string): string {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`No encontré ${selector}`);
  const open = css.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    if (css[i] === "}" && --depth === 0) return css.slice(open + 1, i);
  }
  throw new Error("Bloque sin cerrar");
}

const prims: Record<string, string> = {};
for (const m of block("@theme static {").matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)) prims[m[1]] = m[2];

function parse(blockText: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of blockText.matchAll(/--([a-z0-9-]+):\s*([^;]+);/gi)) {
    const v = m[2].trim();
    const ref = v.match(/^var\(--color-([a-z0-9-]+)\)$/);
    if (ref) out[m[1]] = prims[ref[1]];
    else if (/^#[0-9a-f]{6}$/i.test(v)) out[m[1]] = v;
  }
  return out;
}

// Piola es solo claro: un único conjunto de tokens semánticos.
const light = parse(block(":root {"));

let fail = 0;
console.log("\n== Piola · modo claro (único) ==");
for (const [fg, bg, min, what] of PAIRS) {
  const r = ratio(light[fg], light[bg]);
  const ok = r >= min;
  if (!ok) fail++;
  console.log(`${ok ? "OK  " : "FALLA"} ${r.toFixed(2).padStart(5)}:1  (mín ${min})  ${what}  [${fg} ${light[fg]} / ${bg} ${light[bg]}]`);
}
console.log(fail ? `\n${fail} par(es) no cumplen.` : "\nTodos los pares cumplen WCAG AA (y el texto principal, AAA).");
process.exit(fail ? 1 : 0);
