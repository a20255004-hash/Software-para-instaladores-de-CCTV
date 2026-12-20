import { useId, useMemo, useState } from "react";
import { Download, HardDrive, Link2, Minus, Plus, Send, Trash2 } from "lucide-react";
import { useStore } from "../../app/store";
import { Chip, PageHeader, Tarjeta } from "../../app/ui";
import { CLIENTES } from "../../data/demo";
import { almacenamientoTB, FACTOR_GRABACION, pen, precioConMargen, totales, type Grabacion } from "../../domain/money";

interface Linea {
  itemId: string;
  cant: number;
}

const INICIAL: Linea[] = [
  { itemId: "k1", cant: 16 },
  { itemId: "k3", cant: 1 },
  { itemId: "k4", cant: 2 },
  { itemId: "k5", cant: 2 },
  { itemId: "k6", cant: 1 },
  { itemId: "k9", cant: 16 },
  { itemId: "k10", cant: 1 },
];

const BITRATES = [
  { v: 1.5, t: "2 MP · H.265 · 1,5 Mbps" },
  { v: 2.5, t: "4 MP · H.265 · 2,5 Mbps" },
  { v: 5, t: "8 MP · H.265 · 5 Mbps" },
];

function Cantidad({ valor, onChange, nombre }: { valor: number; onChange: (n: number) => void; nombre: string }) {
  return (
    <div className="inline-flex items-center rounded-md border border-line-strong bg-surface" role="group" aria-label={`Cantidad de ${nombre}`}>
      <button type="button" className="grid h-11 w-11 place-items-center rounded-l-md hover:bg-surface-2" aria-label={`Quitar una unidad de ${nombre}`} onClick={() => onChange(Math.max(1, valor - 1))}>
        <Minus size={16} aria-hidden />
      </button>
      <output className="cifras w-9 text-center font-semibold" aria-live="polite">{valor}</output>
      <button type="button" className="grid h-11 w-11 place-items-center rounded-r-md hover:bg-surface-2" aria-label={`Agregar una unidad de ${nombre}`} onClick={() => onChange(valor + 1)}>
        <Plus size={16} aria-hidden />
      </button>
    </div>
  );
}

export function Cotizador() {
  const { rol, avisar, catalogo: CATALOGO } = useStore();
  const verCostos = rol === "dueno";
  const [sitioKey, setSitioKey] = useState("c1|s1");
  const [lineas, setLineas] = useState<Linea[]>(INICIAL);
  const [nuevo, setNuevo] = useState("");
  const idSitio = useId();
  const idNuevo = useId();

  const [cams, setCams] = useState(16);
  const [bitrate, setBitrate] = useState(2.5);
  const [dias, setDias] = useState(30);
  const [modo, setModo] = useState<Grabacion>("continua");

  const [cid, sid] = sitioKey.split("|");
  const cliente = CLIENTES.find((c) => c.id === cid)!;

  const filas = useMemo(
    () =>
      lineas.map((l) => {
        const it = CATALOGO.find((x) => x.id === l.itemId)!;
        const pu = precioConMargen(it.costo, it.margen);
        return { ...l, it, pu, importe: pu * l.cant, costo: it.costo * l.cant };
      }),
    [lineas],
  );
  const sub = filas.reduce((a, f) => a + f.importe, 0);
  const costo = filas.reduce((a, f) => a + f.costo, 0);
  const t = totales(sub);
  const utilidadPct = sub ? ((sub - costo) / sub) * 100 : 0;

  const tb = almacenamientoTB(cams, bitrate, dias, modo);
  const unidades8 = Math.max(1, Math.ceil((tb * 1.1) / 8));

  const set = (itemId: string, cant: number) => setLineas((xs) => xs.map((l) => (l.itemId === itemId ? { ...l, cant } : l)));
  const disponibles = CATALOGO.filter((c) => !lineas.some((l) => l.itemId === c.id));

  const wa = `https://wa.me/${cliente.telefono.replace(/\s/g, "").replace(/^/, "51")}?text=${encodeURIComponent(`Hola ${cliente.contacto}, te comparto la cotización COT-2026-0143 de ${pen(t.total)} (incluye IGV) para ${cliente.sitios.find((s) => s.id === sid)?.nombre}. Puedes revisarla y aceptarla punto por punto desde el enlace. — Seguridad Andina`)}`;

  return (
    <>
      <PageHeader kicker="COT-2026-0143 · versión 1 · borrador" titulo="Nueva cotización">
        <Chip tono="neutro">Sin enviar</Chip>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid grid-cols-1 gap-4">
          <Tarjeta aria-labelledby="para-t">
            <h2 id="para-t" className="text-h3">Para quién es</h2>
            <label htmlFor={idSitio} className="mt-3 block text-small font-semibold">Cliente y sitio</label>
            <select id={idSitio} value={sitioKey} onChange={(e) => { setSitioKey(e.target.value); const s = CLIENTES.flatMap((c) => c.sitios.map((x) => ({ k: `${c.id}|${x.id}`, n: x.camaras }))).find((x) => x.k === e.target.value); if (s) setCams(s.n); }} className="mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3">
              {CLIENTES.map((c) => (
                <optgroup key={c.id} label={c.nombre}>
                  {c.sitios.map((s) => (
                    <option key={s.id} value={`${c.id}|${s.id}`}>{s.nombre} · {s.distrito}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Tarjeta>

          <Tarjeta aria-labelledby="lista-t" className="!p-0 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5 md:px-6">
              <h2 id="lista-t" className="text-h3">Lista de materiales y mano de obra</h2>
              <p className="text-small text-ink-muted">Precios sin IGV</p>
            </div>
            <ul role="list" className="divide-y divide-line">
              {filas.map((f) => (
                <li key={f.itemId} className="grid items-center gap-x-4 gap-y-2 px-5 py-4 md:grid-cols-[1fr_auto_7rem_2.75rem] md:px-6">
                  <div className="min-w-0">
                    <p className="font-semibold">{f.it.nombre}</p>
                    <p className="cifras text-small text-ink-muted">
                      {f.it.categoria} · {pen(f.pu)} / {f.it.unidad}
                      {verCostos && <span className="text-accent"> · costo {pen(f.it.costo)} · margen {f.it.margen} %</span>}
                    </p>
                  </div>
                  <Cantidad valor={f.cant} onChange={(n) => set(f.itemId, n)} nombre={f.it.nombre} />
                  <p className="cifras whitespace-nowrap text-right font-bold">{pen(f.importe)}</p>
                  <button type="button" className="grid h-11 w-11 place-items-center rounded-md text-ink-muted hover:bg-danger-soft hover:text-danger" aria-label={`Quitar ${f.it.nombre}`} onClick={() => setLineas((xs) => xs.filter((l) => l.itemId !== f.itemId))}>
                    <Trash2 size={18} aria-hidden />
                  </button>
                </li>
              ))}
              {!filas.length && <li className="px-6 py-10 text-center text-ink-muted">Aún no agregas nada. Elige un ítem del catálogo para empezar.</li>}
            </ul>
            <div className="flex flex-wrap items-end gap-3 border-t border-line bg-surface-2/60 p-5 md:px-6">
              <div className="min-w-[14rem] flex-1">
                <label htmlFor={idNuevo} className="block text-small font-semibold">Agregar del catálogo</label>
                <select id={idNuevo} value={nuevo} onChange={(e) => setNuevo(e.target.value)} className="mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3">
                  <option value="">Elige un ítem…</option>
                  {disponibles.map((c) => (
                    <option key={c.id} value={c.id}>{c.categoria} · {c.nombre}</option>
                  ))}
                </select>
              </div>
              <button type="button" className="btn btn-ghost" disabled={!nuevo} onClick={() => { setLineas((xs) => [...xs, { itemId: nuevo, cant: 1 }]); setNuevo(""); }}>
                <Plus size={18} aria-hidden />Agregar
              </button>
            </div>
          </Tarjeta>

          <Tarjeta aria-labelledby="alm-t" retraso={60}>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-on-accent-soft"><HardDrive size={20} aria-hidden /></span>
              <div>
                <h2 id="alm-t" className="text-h3">Calculadora de almacenamiento</h2>
                <p className="text-small text-ink-muted">Cámaras × bitrate × días = terabytes que necesita el cliente.</p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block text-small font-semibold">Cámaras
                <input type="number" min={1} max={128} value={cams} onChange={(e) => setCams(Math.max(1, Number(e.target.value) || 1))} className="cifras mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 text-base" />
              </label>
              <label className="block text-small font-semibold">Resolución y bitrate
                <select value={bitrate} onChange={(e) => setBitrate(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 text-base">
                  {BITRATES.map((b) => <option key={b.v} value={b.v}>{b.t}</option>)}
                </select>
              </label>
              <label className="block text-small font-semibold">Días de grabación
                <select value={dias} onChange={(e) => setDias(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 text-base">
                  {[7, 15, 30, 45, 60, 90].map((d) => <option key={d} value={d}>{d} días</option>)}
                </select>
              </label>
              <label className="block text-small font-semibold">Modo de grabación
                <select value={modo} onChange={(e) => setModo(e.target.value as Grabacion)} className="mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 text-base">
                  <option value="continua">Continua (100 %)</option>
                  <option value="movimiento">Por movimiento (≈ {FACTOR_GRABACION.movimiento * 100} %)</option>
                </select>
              </label>
            </div>
            <div className="mt-5 rounded-md bg-surface-2 p-5" role="status">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <p className="cifras whitespace-nowrap text-h1 font-bold leading-none">{tb.toFixed(1)}<span className="ml-1 text-h3 text-ink-muted">TB</span></p>
                <p className="min-w-[14rem] flex-1 text-small text-ink-muted">
                  Necesarios, con 10 % de margen. Recomendado: <strong className="text-ink">{unidades8} × disco de 8 TB</strong> ({unidades8 * 8} TB).
                  {unidades8 > 2 && <> Con más de 2 discos necesitas un NVR de más bahías.</>}
                </p>
              </div>
              <button type="button" className="btn btn-primary mt-4 w-full sm:w-auto" onClick={() => { setLineas((xs) => (xs.some((l) => l.itemId === "k4") ? xs.map((l) => (l.itemId === "k4" ? { ...l, cant: unidades8 } : l)) : [...xs, { itemId: "k4", cant: unidades8 }])); avisar(`Cotización actualizada: ${unidades8} × disco de 8 TB.`); }}>
                Usar en la cotización
              </button>
            </div>
          </Tarjeta>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start" aria-label="Resumen de la cotización">
          <Tarjeta className="!border-line-strong" retraso={90}>
            <p className="cifras text-small font-semibold uppercase tracking-widest text-accent">Resumen</p>
            <p className="mt-1 font-semibold">{cliente.nombre}</p>
            <p className="text-small text-ink-muted">{cliente.sitios.find((s) => s.id === sid)?.nombre}</p>
            <dl className="mt-5 grid grid-cols-[1fr_auto] gap-y-2 border-t border-line pt-4">
              <dt className="text-ink-muted">Subtotal</dt>
              <dd className="cifras whitespace-nowrap text-right">{pen(t.subtotal)}</dd>
              <dt className="whitespace-nowrap text-ink-muted">IGV (18&nbsp;%)</dt>
              <dd className="cifras whitespace-nowrap text-right">{pen(t.igv)}</dd>
              <dt className="pt-2 font-display text-h3">Total</dt>
              <dd className="cifras whitespace-nowrap pt-2 text-right text-h3 font-bold leading-none">{pen(t.total)}</dd>
            </dl>
            {verCostos && (
              <p className="mt-4 flex items-center justify-between rounded-md bg-accent-soft px-3 py-2 text-small text-on-accent-soft">
                <span>Utilidad estimada<br />(solo tú la ves)</span>
                <span className="cifras whitespace-nowrap font-bold">{pen(sub - costo)} · {utilidadPct.toFixed(0)} %</span>
              </p>
            )}
            <div className="mt-5 grid gap-2">
              <a className="btn btn-primary" href={wa} target="_blank" rel="noreferrer"><Send size={18} aria-hidden />Enviar por WhatsApp</a>
              <button type="button" className="btn btn-ghost" onClick={() => avisar("El PDF con tu logo se genera en la siguiente entrega (H3).")}><Download size={18} aria-hidden />Descargar PDF con tu marca</button>
              <button type="button" className="btn btn-ghost" onClick={() => avisar("Enlace copiado. El cliente acepta o comenta punto por punto, sin crear cuenta.")}><Link2 size={18} aria-hidden />Copiar enlace para el cliente</button>
            </div>
            <p className="mt-4 text-micro text-ink-muted">El cliente puede aceptar o rechazar cada ítem y dejar observaciones. Queda una constancia de aceptación, no una firma digital.</p>
          </Tarjeta>
        </aside>
      </div>
    </>
  );
}
