import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { EstadoOrden, Sistema, TipoOrden } from "../domain/types";
import { Cctv, BellRing, KeyRound } from "lucide-react";

export function PageHeader({ kicker, titulo, children }: { kicker?: string; titulo: string; children?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8" data-reveal>
      <div className="min-w-0">
        {kicker && <p className="cifras mb-1 text-small font-semibold uppercase tracking-widest text-accent">{kicker}</p>}
        <h1 className="text-h1 !leading-[1.05]">{titulo}</h1>
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}

export function Tarjeta({ className = "", children, retraso = 0, as: Tag = "section", ...rest }: { className?: string; children: ReactNode; retraso?: number; as?: "section" | "div" | "article" | "li"; "aria-labelledby"?: string }) {
  return (
    <Tag className={`card p-5 md:p-6 ${className}`} data-reveal style={{ ["--delay" as string]: `${retraso}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

type Tono = "neutro" | "marca" | "ok" | "aviso" | "peligro";
const TONOS: Record<Tono, string> = {
  neutro: "bg-surface-2 text-ink",
  marca: "bg-accent-soft text-on-accent-soft",
  ok: "bg-success-soft text-success",
  aviso: "bg-warning-soft text-warning",
  peligro: "bg-danger-soft text-danger",
};
export function Chip({ tono = "neutro", children, icono: I }: { tono?: Tono; children: ReactNode; icono?: LucideIcon }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-micro font-semibold ${TONOS[tono]}`}>
      {I && <I size={14} strokeWidth={2} aria-hidden />}
      {children}
    </span>
  );
}

export const ESTADO_ORDEN: Record<EstadoOrden, { texto: string; tono: Tono }> = {
  programada: { texto: "Programada", tono: "neutro" },
  en_camino: { texto: "En camino", tono: "marca" },
  en_curso: { texto: "En curso", tono: "marca" },
  por_firmar: { texto: "Por firmar acta", tono: "aviso" },
  cerrada: { texto: "Cerrada", tono: "ok" },
};
export const TIPO_ORDEN: Record<TipoOrden, string> = { instalacion: "Instalación", mantenimiento: "Mantenimiento", reparacion: "Reparación" };

export const SISTEMA: Record<Sistema, { texto: string; Icono: LucideIcon }> = {
  cctv: { texto: "CCTV", Icono: Cctv },
  alarma: { texto: "Alarma", Icono: BellRing },
  accesos: { texto: "Accesos", Icono: KeyRound },
};

export function Progreso({ valor, etiqueta }: { valor: number; etiqueta: string }) {
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(valor)} aria-label={etiqueta} className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
      <div className="h-full rounded-full bg-primary transition-[width] duration-[var(--duration-pausado)] ease-[var(--ease-asentar)]" style={{ width: `${valor}%` }} />
    </div>
  );
}

export function Vacio({ icono: I, titulo, texto, children }: { icono: LucideIcon; titulo: string; texto: string; children?: ReactNode }) {
  return (
    <div className="patron-nodos grid place-items-center rounded-lg border border-dashed border-line-strong px-6 py-14 text-center">
      <span className="mb-3 grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-on-accent-soft">
        <I size={26} aria-hidden />
      </span>
      <h2 className="text-h3">{titulo}</h2>
      <p className="mt-1 max-w-sm text-ink-muted">{texto}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export const CAMPO = "mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 text-base";

/** Filtros como botones de alternancia (un solo valor activo). */
export function Filtros<T extends string>({ opciones, valor, onCambio, etiqueta }: { opciones: { v: T; t: string; n?: number }[]; valor: T; onCambio: (v: T) => void; etiqueta: string }) {
  return (
    <div role="group" aria-label={etiqueta} className="flex flex-wrap gap-2">
      {opciones.map((o) => (
        <button
          key={o.v}
          type="button"
          aria-pressed={valor === o.v}
          onClick={() => onCambio(o.v)}
          className={`tap inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-small font-semibold transition-colors ${valor === o.v ? "border-primary-edge bg-primary text-on-primary" : "border-line-strong bg-surface text-ink hover:bg-surface-2"}`}
        >
          {o.t}
          {o.n !== undefined && <span className="cifras text-micro">{o.n}</span>}
        </button>
      ))}
    </div>
  );
}

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const wa = (telefono: string, texto: string): string => `https://wa.me/51${telefono.replace(/\s/g, "")}?text=${encodeURIComponent(texto)}`;
