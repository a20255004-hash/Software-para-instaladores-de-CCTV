/**
 * Geometría del logo de Piola: «el ojo». Dos anillos que se cruzan; donde se cruzan nace la lente,
 * y en el centro, el punto REC. Todas las versiones salen de este mismo dibujo.
 * Funciones puras que devuelven cadenas SVG: las usan <Logo /> (React) y scripts/build-brand-assets.ts.
 */

/** Colores del símbolo. En la interfaz son variables CSS; en los archivos exportados, hex. */
export interface LogoPalette {
  /** anillo izquierdo */
  ringL: string;
  /** anillo derecho */
  ringR: string;
  /** lente (intersección) */
  lens: string;
  /** punto REC */
  dot: string;
  /** palabra «piola» */
  ink: string;
}

export const CSS_PALETTE: LogoPalette = {
  ringL: "var(--color-naranja-500)",
  ringR: "var(--color-grafito-700)",
  lens: "var(--color-grafito-900)",
  dot: "var(--color-ambar-500)",
  ink: "var(--color-grafito-900)",
};

/** Un solo color (currentColor, negro o blanco): anillos y palabra sólidos, lente vacía, punto lleno. */
export function monoPalette(c: string): LogoPalette {
  return { ringL: c, ringR: c, lens: "none", dot: c, ink: c };
}

/** Caja del símbolo: x 4..156, y 24..136 (centro 80,80). */
export const MARK_BOX = { x: 4, y: 24, w: 152, h: 112 } as const;

/** «piola» en Inter Tight 700, tracking −0,035 em, 1 em = 100 u. Origen = línea base, a la izquierda. */
const WORD_D =
  "M4.43 20.41V-54.59H19.3V-45.37H19.98Q21 -47.61 22.89 -49.9Q24.78 -52.2 27.87 -53.74Q30.95 -55.27 35.51 -55.27Q41.51 -55.27 46.52 -52.17Q51.52 -49.06 54.55 -42.83Q57.58 -36.59 57.58 -27.21Q57.58 -18.1 54.65 -11.83Q51.72 -5.56 46.7 -2.34Q41.68 0.88 35.43 0.88Q31.05 0.88 27.98 -0.6Q24.91 -2.07 22.97 -4.28Q21.03 -6.49 19.98 -8.75H19.53V20.41ZM30.66 -11.15Q34.39 -11.15 36.93 -13.2Q39.46 -15.24 40.78 -18.88Q42.09 -22.52 42.09 -27.25Q42.09 -31.98 40.79 -35.58Q39.48 -39.18 36.96 -41.21Q34.43 -43.24 30.66 -43.24Q27 -43.24 24.44 -41.28Q21.88 -39.32 20.54 -35.73Q19.2 -32.14 19.2 -27.25Q19.2 -22.41 20.55 -18.8Q21.9 -15.19 24.47 -13.17Q27.04 -11.15 30.66 -11.15Z M60.7 0V-54.59H75.8V0ZM68.24 -61.56Q64.86 -61.56 62.46 -63.81Q60.05 -66.05 60.05 -69.22Q60.05 -72.41 62.46 -74.64Q64.86 -76.87 68.24 -76.87Q71.62 -76.87 74.02 -74.64Q76.42 -72.41 76.42 -69.23Q76.42 -66.05 74.02 -63.81Q71.62 -61.56 68.24 -61.56Z M105.76 1.05Q97.48 1.05 91.46 -2.48Q85.44 -6.01 82.19 -12.34Q78.95 -18.67 78.95 -27.07Q78.95 -35.53 82.19 -41.87Q85.44 -48.21 91.46 -51.74Q97.48 -55.27 105.76 -55.27Q114.06 -55.27 120.08 -51.74Q126.11 -48.21 129.36 -41.87Q132.62 -35.53 132.62 -27.07Q132.62 -18.67 129.36 -12.34Q126.11 -6.01 120.08 -2.48Q114.06 1.05 105.76 1.05ZM105.82 -10.74Q109.61 -10.74 112.14 -12.86Q114.67 -14.98 115.96 -18.7Q117.25 -22.41 117.25 -27.13Q117.25 -31.91 115.96 -35.6Q114.67 -39.28 112.14 -41.38Q109.61 -43.48 105.82 -43.48Q102.04 -43.48 99.47 -41.38Q96.9 -39.28 95.61 -35.6Q94.32 -31.91 94.32 -27.13Q94.32 -22.41 95.61 -18.7Q96.9 -14.98 99.47 -12.86Q102.04 -10.74 105.82 -10.74Z M150.88 -72.75V0H135.78V-72.75Z M171.8 1.04Q166.6 1.04 162.48 -0.8Q158.36 -2.63 156.02 -6.24Q153.68 -9.85 153.68 -15.23Q153.68 -19.8 155.33 -22.87Q156.98 -25.94 159.86 -27.83Q162.74 -29.72 166.42 -30.71Q170.09 -31.7 174.16 -32.07Q178.91 -32.53 181.81 -32.96Q184.7 -33.39 186.02 -34.29Q187.35 -35.2 187.35 -36.93V-37.17Q187.35 -40.52 185.24 -42.37Q183.13 -44.22 179.28 -44.22Q175.2 -44.22 172.78 -42.44Q170.36 -40.66 169.57 -37.95L155.59 -39.08Q156.65 -44.06 159.77 -47.7Q162.89 -51.33 167.85 -53.3Q172.81 -55.27 179.34 -55.27Q183.88 -55.27 188.03 -54.21Q192.18 -53.14 195.44 -50.91Q198.7 -48.67 200.59 -45.17Q202.48 -41.67 202.48 -36.82V0H188.11V-7.6H187.72Q186.39 -5.05 184.2 -3.11Q182.01 -1.17 178.93 -0.07Q175.85 1.04 171.8 1.04ZM176.12 -9.41Q179.46 -9.41 182.01 -10.75Q184.56 -12.09 186.01 -14.37Q187.46 -16.65 187.46 -19.49V-25.27Q186.78 -24.84 185.54 -24.46Q184.3 -24.08 182.77 -23.78Q181.24 -23.48 179.74 -23.25Q178.23 -23.03 177 -22.85Q174.31 -22.47 172.31 -21.61Q170.32 -20.74 169.21 -19.31Q168.11 -17.88 168.11 -15.74Q168.11 -12.63 170.36 -11.02Q172.61 -9.41 176.12 -9.41Z";
const WORD_W = 206.9;
const WORD_LEFT = 4.43; // espacio lateral de la «p»

export interface SvgParts {
  viewBox: string;
  inner: string;
}

/** Símbolo. `id` debe ser único por documento (lo usa el recorte de la lente). */
export function mark(p: LogoPalette, id: string, animated = false): string {
  const cls = (c: string) => (animated ? ` class="${c}"` : "");
  const pl = animated ? ' pathLength="1"' : "";
  return (
    `<defs><clipPath id="${id}"><circle cx="58" cy="80" r="46"/></clipPath></defs>` +
    `<circle${cls("ojo-anillo")} style="--i:0" cx="58" cy="80" r="46" fill="none" stroke="${p.ringL}" stroke-width="11"${pl}/>` +
    `<circle${cls("ojo-anillo")} style="--i:1" cx="102" cy="80" r="46" fill="none" stroke="${p.ringR}" stroke-width="11"${pl}/>` +
    `<g clip-path="url(#${id})"><circle${cls("ojo-lente")} cx="102" cy="80" r="46" fill="${p.lens}"/></g>` +
    `<circle${cls("ojo-punto")} cx="80" cy="80" r="12" fill="${p.dot}"/>`
  );
}

function word(ink: string, tx: number, base: number, s: number): string {
  return `<path transform="translate(${tx} ${base}) scale(${s})" d="${WORD_D}" fill="${ink}"/>`;
}

/** Solo el símbolo. */
export function simbolo(p: LogoPalette, id: string, animated = false): SvgParts {
  const b = MARK_BOX;
  return { viewBox: `${b.x} ${b.y} ${b.w} ${b.h}`, inner: mark(p, id, animated) };
}

/** Símbolo + palabra, en una línea. */
export function horizontal(p: LogoPalette, id: string, animated = false): SvgParts {
  const s = 1.25;
  const tx = 176 - WORD_LEFT * s;
  return {
    viewBox: "4 20 430 124",
    inner: mark(p, id, animated) + word(p.ink, tx, 114, s),
  };
}

/** Símbolo arriba, palabra abajo. */
export function principal(p: LogoPalette, id: string, animated = false): SvgParts {
  const k = 1.3;
  const s = 1.0;
  return {
    viewBox: "0 0 240 256",
    inner:
      `<g transform="translate(120 70) scale(${k}) translate(-80 -80)">${mark(p, id, animated)}</g>` +
      word(p.ink, 120 - (WORD_W * s) / 2 - (WORD_LEFT * s) / 2, 232, s),
  };
}

/** Ícono de app: placa naranja redondeada con el símbolo. */
export function icono(p: { plate: string; ringL: string; ringR: string; lens: string; dot: string }, id: string, animated = false): SvgParts {
  return {
    viewBox: "0 0 160 160",
    inner:
      `<rect width="160" height="160" rx="36" fill="${p.plate}"/>` +
      `<g transform="translate(17.6 17.6) scale(.78)">${mark({ ringL: p.ringL, ringR: p.ringR, lens: p.lens, dot: p.dot, ink: p.ringL }, id, animated)}</g>`,
  };
}

/** Versión «maskable» de Android: placa a sangre y símbolo dentro de la zona segura (60 %). */
export function iconoMaskable(p: { plate: string; ringL: string; ringR: string; lens: string; dot: string }, id: string): SvgParts {
  return {
    viewBox: "0 0 160 160",
    inner:
      `<rect width="160" height="160" fill="${p.plate}"/>` +
      `<g transform="translate(32 32) scale(.6)">${mark({ ringL: p.ringL, ringR: p.ringR, lens: p.lens, dot: p.dot, ink: p.ringL }, id)}</g>`,
  };
}

export function toSvgString(parts: SvgParts, title: string, extra = ""): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${parts.viewBox}" role="img" aria-label="${title}"${extra}><title>${title}</title>${parts.inner}</svg>\n`;
}
