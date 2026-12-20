/** Utilidades de contraste WCAG 2.2 y la lista de pares que Piola se obliga a cumplir.
 *  La usan el script `marca:contraste` (Node) y la página /marca (navegador). */

const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

export function luminance(hex: string): number {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  return (
    0.2126 * lin(((n >> 16) & 255) / 255) +
    0.7152 * lin(((n >> 8) & 255) / 255) +
    0.0722 * lin((n & 255) / 255)
  );
}

export function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}

/** [primer plano, fondo, mínimo, qué es] — nombres = tokens semánticos de tokens.css */
export type Pair = readonly [fg: string, bg: string, min: number, what: string];

export const PAIRS: readonly Pair[] = [
  ["text", "bg", 7, "Texto principal sobre el fondo"],
  ["text", "surface", 7, "Texto principal sobre tarjeta"],
  ["text", "surface-2", 7, "Texto principal sobre superficie secundaria"],
  ["text-muted", "bg", 4.5, "Texto secundario sobre el fondo"],
  ["text-muted", "surface", 4.5, "Texto secundario sobre tarjeta"],
  ["text-muted", "surface-2", 4.5, "Texto secundario sobre superficie secundaria"],
  ["on-primary", "primary", 4.5, "Texto del botón principal (naranja con grafito)"],
  ["on-primary", "primary-hover", 4.5, "Texto del botón principal (hover)"],
  ["accent", "bg", 4.5, "Enlaces y acentos de texto sobre el fondo"],
  ["accent", "surface", 4.5, "Enlaces y acentos de texto sobre tarjeta"],
  ["accent", "surface-2", 4.5, "Enlaces y acentos de texto sobre superficie secundaria"],
  ["on-accent-soft", "accent-soft", 4.5, "Etiqueta de marca (naranja suave)"],
  ["success", "success-soft", 4.5, "Mensaje de éxito"],
  ["warning", "warning-soft", 4.5, "Mensaje de aviso"],
  ["danger", "danger-soft", 4.5, "Mensaje de error"],
  ["success", "bg", 4.5, "Texto de éxito sobre el fondo"],
  ["warning", "bg", 4.5, "Texto de aviso sobre el fondo"],
  ["danger", "bg", 4.5, "Texto de error sobre el fondo"],
  ["text", "bg-calido", 7, "Texto principal sobre el extremo cálido del degradado"],
  ["text", "bg-frio", 7, "Texto principal sobre el extremo frío del degradado"],
  ["text-muted", "bg-calido", 4.5, "Texto secundario sobre el extremo cálido del degradado"],
  ["text-muted", "bg-frio", 4.5, "Texto secundario sobre el extremo frío del degradado"],
  ["accent", "bg-calido", 4.5, "Acentos de texto sobre el extremo cálido del degradado"],
  ["accent", "bg-frio", 4.5, "Acentos de texto sobre el extremo frío del degradado"],
  ["border-strong", "bg", 3, "Borde de campos y controles (no texto)"],
  ["border-strong", "surface", 3, "Borde de campos sobre tarjeta (no texto)"],
  ["focus", "bg", 3, "Anillo de foco sobre el fondo (no texto)"],
  ["focus", "surface", 3, "Anillo de foco sobre tarjeta (no texto)"],
  ["primary-edge", "bg", 3, "Borde del botón principal (no texto)"],
];
