/** Dinero en soles con IGV 18 %, y calculadora de almacenamiento de grabaciones. */

export const IGV = 0.18;

const fmt = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN", currencyDisplay: "narrowSymbol" });
/** S/ 12,480.00 */
export const pen = (n: number): string => fmt.format(n).replace("PEN", "S/").replace(/\s/g, "\u00a0");
const fmt0 = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 });
/** S/ 31,200 — para cifras grandes de tableros */
export const pen0 = (n: number): string => fmt0.format(n).replace("PEN", "S/").replace(/\s/g, "\u00a0");

export interface Totales {
  subtotal: number;
  igv: number;
  total: number;
}

export function totales(subtotal: number): Totales {
  const s = Math.round(subtotal * 100) / 100;
  const igv = Math.round(s * IGV * 100) / 100;
  return { subtotal: s, igv, total: Math.round((s + igv) * 100) / 100 };
}

/** Precio de venta (sin IGV) a partir del costo y el margen sobre el precio. */
export const precioConMargen = (costo: number, margenPct: number): number =>
  Math.round((costo / (1 - margenPct / 100)) * 100) / 100;

export type Grabacion = "continua" | "movimiento";
export const FACTOR_GRABACION: Record<Grabacion, number> = { continua: 1, movimiento: 0.4 };

/** TB necesarios = cámaras × Mbps × segundos del día × días ÷ 8 ÷ 1 000 000 × factor de grabación. */
export function almacenamientoTB(camaras: number, mbps: number, dias: number, modo: Grabacion): number {
  const mb = camaras * mbps * 86_400 * dias * FACTOR_GRABACION[modo] / 8;
  return mb / 1_000_000;
}

export const DISCOS_TB = [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20] as const;

/** Combinación mínima de discos iguales (hasta `bahias`) que cubre el requerimiento + 10 % de margen. */
export function sugerirDiscos(tb: number, bahias: number): { cantidad: number; tamano: number; totalTB: number } {
  const necesario = tb * 1.1;
  for (const n of Array.from({ length: bahias }, (_, i) => i + 1)) {
    const t = DISCOS_TB.find((d) => d * n >= necesario);
    if (t) return { cantidad: n, tamano: t, totalTB: t * n };
  }
  const t = DISCOS_TB[DISCOS_TB.length - 1];
  return { cantidad: bahias, tamano: t, totalTB: t * bahias };
}
