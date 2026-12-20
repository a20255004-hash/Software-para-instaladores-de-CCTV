import { useId, useMemo, useState } from "react";
import { FileSpreadsheet, Lock, PackagePlus, Search, X } from "lucide-react";
import { useStore } from "../../app/store";
import { CAMPO, Chip, Filtros, PageHeader, Tarjeta, Vacio } from "../../app/ui";
import { pen, precioConMargen } from "../../domain/money";
import type { ItemCatalogo } from "../../domain/types";
import { Package } from "lucide-react";

const CATEGORIAS: ItemCatalogo["categoria"][] = ["Cámaras", "Grabación", "Red y energía", "Alarmas", "Accesos", "Mano de obra"];

export function Catalogo() {
  const { rol, catalogo, ajustarCatalogo, agregarCatalogo, avisar } = useStore();
  const verCostos = rol === "dueno";
  const [cat, setCat] = useState<"todas" | ItemCatalogo["categoria"]>("todas");
  const [q, setQ] = useState("");
  const [nuevo, setNuevo] = useState(false);
  const idQ = useId();

  const lista = useMemo(
    () => catalogo.filter((i) => (cat === "todas" || i.categoria === cat) && i.nombre.toLowerCase().includes(q.trim().toLowerCase())),
    [catalogo, cat, q],
  );
  const margenProm = catalogo.reduce((a, i) => a + i.margen, 0) / catalogo.length;

  return (
    <>
      <PageHeader kicker="Lo que cotizas" titulo="Catálogo">
        <button type="button" className="btn btn-ghost min-h-11" onClick={() => avisar("En la plataforma real subes tu Excel y Piola lo ordena por ti.")}>
          <FileSpreadsheet size={18} aria-hidden /> Importar desde Excel
        </button>
        {verCostos && (
          <button type="button" className="btn btn-primary min-h-11" aria-expanded={nuevo} onClick={() => setNuevo((v) => !v)}>
            {nuevo ? <X size={18} aria-hidden /> : <PackagePlus size={18} aria-hidden />} {nuevo ? "Cerrar" : "Nuevo ítem"}
          </button>
        )}
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Tarjeta className="md:col-span-4" aria-labelledby="cat-res">
          <h2 id="cat-res" className="text-small font-semibold text-ink-muted">Ítems en tu catálogo</h2>
          <p className="cifras mt-1 text-h2 font-bold leading-none">{catalogo.length}</p>
          <p className="mt-1 text-small text-ink-muted">en {CATEGORIAS.length} categorías</p>
        </Tarjeta>
        <Tarjeta className="md:col-span-4" retraso={60} aria-labelledby="cat-mar">
          <h2 id="cat-mar" className="flex items-center gap-2 text-small font-semibold text-ink-muted">Margen promedio {!verCostos && <Lock size={14} aria-hidden />}</h2>
          {verCostos ? <p className="cifras mt-1 text-h2 font-bold leading-none">{margenProm.toFixed(0)} %</p> : <p className="mt-2 text-small text-ink-muted">Solo el dueño ve costos y márgenes.</p>}
          <p className="mt-1 text-small text-ink-muted">sobre el precio de venta</p>
        </Tarjeta>
        <Tarjeta className="md:col-span-4" retraso={120} aria-labelledby="cat-reg">
          <h2 id="cat-reg" className="text-small font-semibold text-ink-muted">Cómo se calcula</h2>
          <p className="mt-2 text-small">Precio = costo ÷ (1 − margen). Con costo S/ 168 y margen 38 %, vendes en <strong className="cifras">S/ 270.97</strong> + IGV 18 %.</p>
        </Tarjeta>

        {nuevo && verCostos && (
          <Tarjeta className="md:col-span-12" aria-labelledby="cat-nuevo">
            <FormNuevo onGuardar={(it) => { agregarCatalogo(it); setNuevo(false); avisar(`«${it.nombre}» se agregó al catálogo.`); }} />
          </Tarjeta>
        )}

        <Tarjeta className="md:col-span-12" aria-labelledby="cat-lista">
          <h2 id="cat-lista" className="sr-only">Lista de ítems</h2>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <Filtros etiqueta="Categoría" valor={cat} onCambio={setCat} opciones={[{ v: "todas", t: "Todas", n: catalogo.length }, ...CATEGORIAS.map((c) => ({ v: c, t: c, n: catalogo.filter((i) => i.categoria === c).length }))]} />
            <div className="relative w-full sm:w-72">
              <label htmlFor={idQ} className="sr-only">Buscar en el catálogo</label>
              <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden />
              <input id={idQ} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar: cámara, NVR, cable…" className="min-h-11 w-full rounded-md border border-line-strong bg-surface pl-10 pr-3" />
            </div>
          </div>

          {lista.length === 0 ? (
            <div className="mt-5"><Vacio icono={Package} titulo="No hay ítems con ese filtro" texto="Prueba con otra categoría o borra la búsqueda." /></div>
          ) : (
            <ul className="mt-4 divide-y divide-line" role="list">
              {lista.map((i) => {
                const pv = precioConMargen(i.costo, i.margen);
                return (
                  <li key={i.id} className="grid grid-cols-1 gap-3 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                    <div className="min-w-0">
                      <p className="font-semibold">{i.nombre}</p>
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-small text-ink-muted"><Chip>{i.categoria}</Chip> por {i.unidad}</p>
                    </div>
                    <div className="flex flex-wrap items-end gap-4 md:justify-end">
                      {verCostos && (
                        <>
                          <label className="text-micro font-semibold text-ink-muted">Costo (S/)
                            <input type="number" min={0} step={1} value={i.costo} onChange={(e) => ajustarCatalogo(i.id, { costo: Math.max(0, Number(e.target.value) || 0) })} className="cifras mt-1 block min-h-11 w-24 rounded-md border border-line-strong bg-surface px-2 text-base text-ink" />
                          </label>
                          <label className="text-micro font-semibold text-ink-muted">Margen (%)
                            <input type="number" min={0} max={90} step={1} value={i.margen} onChange={(e) => ajustarCatalogo(i.id, { margen: Math.min(90, Math.max(0, Number(e.target.value) || 0)) })} className="cifras mt-1 block min-h-11 w-20 rounded-md border border-line-strong bg-surface px-2 text-base text-ink" />
                          </label>
                        </>
                      )}
                      <p className="text-right">
                        <span className="block text-micro font-semibold text-ink-muted">Precio de venta</span>
                        <span className="cifras block whitespace-nowrap text-lead font-bold">{pen(pv)}</span>
                        <span className="cifras block whitespace-nowrap text-micro text-ink-muted">{pen(pv * 1.18)} con IGV</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Tarjeta>
      </div>
    </>
  );
}

function FormNuevo({ onGuardar }: { onGuardar: (it: Omit<ItemCatalogo, "id">) => void }) {
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState<ItemCatalogo["categoria"]>("Cámaras");
  const [unidad, setUnidad] = useState("und");
  const [costo, setCosto] = useState(100);
  const [margen, setMargen] = useState(35);
  const valido = nombre.trim().length >= 3 && costo > 0;
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (valido) onGuardar({ nombre: nombre.trim(), categoria, unidad, costo, margen }); }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6"
    >
      <h2 id="cat-nuevo" className="text-h3 sm:col-span-2 lg:col-span-6">Nuevo ítem</h2>
      <label className="block text-small font-semibold sm:col-span-2 lg:col-span-2">Nombre
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} className={CAMPO} placeholder="Ej.: Cámara PTZ 2 MP con zoom 25×" required minLength={3} />
      </label>
      <label className="block text-small font-semibold">Categoría
        <select value={categoria} onChange={(e) => setCategoria(e.target.value as ItemCatalogo["categoria"])} className={CAMPO}>
          {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="block text-small font-semibold">Unidad
        <input value={unidad} onChange={(e) => setUnidad(e.target.value)} className={CAMPO} />
      </label>
      <label className="block text-small font-semibold">Costo (S/)
        <input type="number" min={1} value={costo} onChange={(e) => setCosto(Number(e.target.value) || 0)} className={`cifras ${CAMPO}`} />
      </label>
      <label className="block text-small font-semibold">Margen (%)
        <input type="number" min={0} max={90} value={margen} onChange={(e) => setMargen(Math.min(90, Number(e.target.value) || 0))} className={`cifras ${CAMPO}`} />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-6">
        <p className="text-small text-ink-muted">Precio de venta: <strong className="cifras whitespace-nowrap text-ink">{pen(precioConMargen(costo || 0, margen))}</strong> + IGV</p>
        <button type="submit" className="btn btn-primary min-h-11 disabled:opacity-50" disabled={!valido}>Guardar en el catálogo</button>
      </div>
    </form>
  );
}
