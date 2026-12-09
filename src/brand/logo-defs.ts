/**
 * Geometría del logo de Piola. Una sola fuente: la usan el componente <Logo />
 * (colores = variables CSS) y el script que exporta los SVG/PNG (colores = hex leídos de tokens.css).
 *
 * Concepto: piola = cuerda fina. Todo el logo es UNA cuerda de trazo constante (6 u) con extremos
 * redondos, y la "p" termina en un nodo limón: el punto donde la cuerda llega a la cámara.
 * El nodo es el único color de marca que "se enciende"; el resto es tinta.
 */

export interface LogoPalette {
  /** trazo de la cuerda */
  ink: string;
  /** relleno del nodo */
  node: string;
  /** borde del nodo (separa el limón del fondo) */
  nodeEdge: string;
  /** placa del ícono */
  plate: string;
  /** borde fino de la placa */
  plateEdge: string;
}

/** Paleta viva: sigue el tema claro/oscuro de la app. */
export const CSS_PALETTE: LogoPalette = {
  ink: "var(--text)",
  node: "var(--color-limon-500)",
  nodeEdge: "var(--primary-edge)",
  plate: "var(--color-tinta-900)",
  plateEdge: "var(--color-tinta-700)",
};

export interface SvgParts {
  viewBox: string;
  inner: string;
  /** ancho / alto del viewBox, para dimensionar */
  w: number;
  h: number;
}

const stroke = (ink: string, w: number) =>
  `fill="none" style="stroke:${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const cord = (i: number, animate: boolean) =>
  animate ? ` class="cord" pathLength="1" style="--i:${i}"` : "";

const nodeEl = (cx: number, cy: number, r: number, p: LogoPalette, animate: boolean, edge = 2.5) =>
  `<circle${animate ? ' class="node"' : ""} cx="${cx}" cy="${cy}" r="${r}" style="fill:${p.node};stroke:${p.nodeEdge}" stroke-width="${edge}"/>`;

/* ---------- Glifo: la "p" de piola (cuerda + nodo) ---------- */
export const GLYPH_BOX = { x: 4, y: 2, w: 40, h: 56 } as const;

export function glyph(p: LogoPalette, sw = 6, animate = false): string {
  return (
    `<g ${stroke(p.ink, sw)}>` +
    `<path d="M14 8V48"${cord(0, animate)}/>` +
    `<circle cx="26" cy="20" r="12"${cord(1, animate)}/>` +
    `</g>` +
    nodeEl(14, 48, 6, p, animate)
  );
}

/* ---------- Logotipo: "piola" en cuerda monolínea ---------- */
export function wordmarkInner(p: LogoPalette, animate = false): string {
  return (
    `<g ${stroke(p.ink, 6)}>` +
    `<path d="M6 16V56"${cord(0, animate)}/>` + // p: asta
    `<circle cx="18" cy="28" r="12"${cord(1, animate)}/>` + // p: panza
    `<path d="M42 16V40"${cord(2, animate)}/>` + // i
    `<circle cx="66" cy="28" r="12"${cord(3, animate)}/>` + // o
    `<path d="M90 0V40"${cord(4, animate)}/>` + // l
    `<circle cx="114" cy="28" r="12"${cord(5, animate)}/>` + // a: panza
    `<path d="M126 16V40"${cord(6, animate)}/>` + // a: asta
    `</g>` +
    `<circle cx="42" cy="4" r="4.5" style="fill:${p.ink}"/>` + // punto de la i
    nodeEl(6, 56, 6, p, animate)
  );
}

/** Ink real del logotipo: x −4…132, y −5…67 (con margen de 1 u). */
const WORDMARK_VB = "-4 -5 136 72";

/** Logotipo con zona de respeto (16 u) — la versión "principal". */
export function principal(p: LogoPalette, animate = false): SvgParts {
  return { viewBox: "-20 -21 168 104", w: 168, h: 104, inner: wordmarkInner(p, animate) };
}

/** Solo el logotipo, sin zona de respeto. */
export function wordmark(p: LogoPalette, animate = false): SvgParts {
  return { viewBox: WORDMARK_VB, w: 136, h: 72, inner: wordmarkInner(p, animate) };
}

export interface IconOptions {
  /** grosor de la cuerda dentro de la placa (en unidades del glifo) */
  sw?: number;
  /** tamaño del glifo dentro de la placa de 64 u */
  scale?: number;
  /** radio de la placa; 0 = sangrado completo (apple-touch, maskable) */
  rx?: number;
  animate?: boolean;
}

/** Ícono cuadrado de 64×64: placa tinta + cuerda papel + nodo limón. */
export function iconInner(p: LogoPalette, paper: string, o: IconOptions = {}): string {
  const { sw = 6, scale = 0.82, rx = 18, animate = false } = o;
  const gx = GLYPH_BOX.x + GLYPH_BOX.w / 2;
  const gy = GLYPH_BOX.y + GLYPH_BOX.h / 2;
  // sobre la placa el nodo se funde con la cuerda: sin anillo de separación
  const onPlate: LogoPalette = { ...p, ink: paper, nodeEdge: p.node };
  return (
    `<rect width="64" height="64" rx="${rx}" style="fill:${p.plate};stroke:${p.plateEdge}" stroke-width="${rx ? 1.5 : 0}"/>` +
    `<g transform="translate(32 32) scale(${scale}) translate(${-gx} ${-gy})">${glyph(onPlate, sw, animate)}</g>`
  );
}

export function icon(p: LogoPalette, paper: string, o: IconOptions = {}): SvgParts {
  return { viewBox: "0 0 64 64", w: 64, h: 64, inner: iconInner(p, paper, o) };
}

/** Horizontal: ícono + logotipo. Para encabezados, PDF y firma de correo. */
export function horizontal(p: LogoPalette, paper: string, animate = false): SvgParts {
  return {
    viewBox: "0 0 204 64",
    w: 204,
    h: 64,
    inner:
      iconInner(p, paper, { animate }) +
      `<g transform="translate(85 5) scale(.9)">${wordmarkInner(p, animate)}</g>`,
  };
}

/** Monocromo: todo en un solo color (el nodo queda como punto sólido). */
export function monoPalette(color: string): LogoPalette {
  return { ink: color, node: color, nodeEdge: color, plate: color, plateEdge: color };
}

export function toSvgString(parts: SvgParts, title: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${parts.viewBox}" role="img" aria-label="${title}">` +
    `<title>${title}</title>${parts.inner}</svg>`
  );
}
