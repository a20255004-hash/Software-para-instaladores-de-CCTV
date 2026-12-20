import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Camera, Check, ClipboardCheck, FileSignature, MapPin, Phone, WifiOff } from "lucide-react";
import { useStore } from "../../app/store";
import { Chip, ESTADO_ORDEN, PageHeader, Progreso, Tarjeta, TIPO_ORDEN, Vacio } from "../../app/ui";
import { CLIENTES } from "../../data/demo";
import type { EstadoOrden, Orden } from "../../domain/types";

const FILTROS: { id: "todas" | "hoy" | "manana" | "ayer"; t: string }[] = [
  { id: "hoy", t: "Hoy" },
  { id: "manana", t: "Mañana" },
  { id: "ayer", t: "Ayer" },
  { id: "todas", t: "Todas" },
];
const PASOS: EstadoOrden[] = ["programada", "en_camino", "en_curso", "por_firmar", "cerrada"];
const quien = (o: Orden) => {
  const c = CLIENTES.find((x) => x.id === o.clienteId)!;
  return { c, s: c.sitios.find((x) => x.id === o.sitioId)! };
};

export function Ordenes() {
  const { visibles, rol, simularSinInternet, setSimularSinInternet } = useStore();
  const [f, setF] = useState<(typeof FILTROS)[number]["id"]>("hoy");
  const lista = visibles.filter((o) => f === "todas" || o.dia === f);
  return (
    <>
      <PageHeader kicker={rol === "tecnico" ? "Solo las tuyas" : "Todo el equipo"} titulo="Órdenes de trabajo">
        <button type="button" className="btn btn-ghost" aria-pressed={simularSinInternet} onClick={() => setSimularSinInternet(!simularSinInternet)}>
          <WifiOff size={18} aria-hidden />{simularSinInternet ? "Volver a tener internet" : "Simular sin internet"}
        </button>
      </PageHeader>
      <div role="tablist" aria-label="Filtrar por día" className="mb-4 inline-flex gap-1 rounded-full bg-surface-2 p-1">
        {FILTROS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={f === x.id} onClick={() => setF(x.id)} className={`min-h-11 rounded-full px-4 text-small font-semibold transition-colors ${f === x.id ? "bg-primary text-on-primary ring-2 ring-primary-edge" : "text-ink-muted hover:text-ink"}`}>
            {x.t}
          </button>
        ))}
      </div>
      {lista.length ? (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2" role="list">
          {lista.map((o, i) => {
            const { c, s } = quien(o);
            const hechos = o.checklist.filter((x) => x.hecho).length;
            return (
              <li key={o.id} className="min-w-0">
                <Tarjeta as="div" retraso={i * 50} className="h-full">
                  <div className="flex items-start justify-between gap-2">
                    <p className="cifras text-small font-semibold text-accent">{o.codigo} · {o.hora} · {TIPO_ORDEN[o.tipo]}</p>
                    <Chip tono={ESTADO_ORDEN[o.estado].tono}>{ESTADO_ORDEN[o.estado].texto}</Chip>
                  </div>
                  <h2 className="mt-1 text-h3"><Link to={`/app/ordenes/${o.id}`} className="tap hover:underline">{o.titulo}</Link></h2>
                  <p className="mt-1 text-ink-muted">{c.nombre} · {s.nombre}</p>
                  <div className="mt-4 flex items-center gap-3 text-small text-ink-muted">
                    <span className="w-28"><Progreso valor={(hechos / o.checklist.length) * 100} etiqueta={`Checklist ${o.codigo}`} /></span>
                    <span className="cifras">{hechos}/{o.checklist.length}</span>
                    <span className="ml-auto">{o.tecnico}</span>
                  </div>
                </Tarjeta>
              </li>
            );
          })}
        </ul>
      ) : (
        <Vacio icono={ClipboardCheck} titulo="Sin órdenes este día" texto="Cuando programes una visita aparecerá aquí, con su checklist listo para el técnico." />
      )}
    </>
  );
}

export function OrdenDetalle() {
  const { id } = useParams();
  const { visibles, marcarItem, cambiarEstado, agregarFoto, avisar } = useStore();
  const o = visibles.find((x) => x.id === id);
  if (!o)
    return (
      <Vacio icono={ClipboardCheck} titulo="No encontramos esa orden" texto="Puede que no sea tuya o que ya no exista.">
        <Link to="/app/ordenes" className="btn btn-primary">Volver a las órdenes</Link>
      </Vacio>
    );
  const { c, s } = quien(o);
  const hechos = o.checklist.filter((x) => x.hecho).length;
  const idx = PASOS.indexOf(o.estado);
  const siguiente = PASOS[idx + 1];
  const textoAvance: Record<EstadoOrden, string> = { programada: "Salir hacia el sitio", en_camino: "Empezar el trabajo", en_curso: "Terminar y pedir firma", por_firmar: "Cerrar con acta firmada", cerrada: "" };
  return (
    <>
      <Link to="/app/ordenes" className="tap mb-3 inline-flex min-h-11 items-center gap-1 text-small font-semibold text-accent underline underline-offset-4"><ArrowLeft size={16} aria-hidden />Todas las órdenes</Link>
      <PageHeader kicker={`${o.codigo} · ${TIPO_ORDEN[o.tipo]} · ${o.hora}`} titulo={o.titulo}>
        <Chip tono={ESTADO_ORDEN[o.estado].tono}>{ESTADO_ORDEN[o.estado].texto}</Chip>
      </PageHeader>

      <ol className="mb-5 grid grid-cols-5 gap-1" aria-label="Avance de la orden">
        {PASOS.map((p, i) => (
          <li key={p} className="min-w-0" aria-current={i === idx ? "step" : undefined}>
            <span className={`block h-2 rounded-full ${i <= idx ? "bg-primary ring-1 ring-primary-edge" : "bg-surface-2"}`} />
            <span className={`mt-1 block truncate text-micro ${i === idx ? "font-semibold text-ink" : "text-ink-muted"}`}>{ESTADO_ORDEN[p].texto}</span>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="grid grid-cols-1 gap-4">
          <Tarjeta aria-labelledby="chk-t">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 id="chk-t" className="text-h3">Checklist</h2>
              <span className="cifras text-small text-ink-muted">{hechos} de {o.checklist.length}</span>
            </div>
            <Progreso valor={(hechos / o.checklist.length) * 100} etiqueta="Avance del checklist" />
            <ul className="mt-3 divide-y divide-line" role="list">
              {o.checklist.map((it) => (
                <li key={it.id}>
                  <label className="flex min-h-14 cursor-pointer items-center gap-3 py-2">
                    <input type="checkbox" checked={it.hecho} onChange={() => marcarItem(o.id, it.id)} className="peer sr-only" />
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-sm border-2 border-line-strong bg-surface text-on-primary transition-colors peer-checked:border-primary-edge peer-checked:bg-primary peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">
                      {it.hecho && <Check size={18} strokeWidth={3} aria-hidden />}
                    </span>
                    <span className={it.hecho ? "text-ink-muted line-through" : "font-medium"}>{it.texto}</span>
                  </label>
                </li>
              ))}
            </ul>
          </Tarjeta>

          <Tarjeta aria-labelledby="fot-t" retraso={60}>
            <h2 id="fot-t" className="text-h3">Fotos del trabajo</h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {(["antes", "despues"] as const).map((cuando) => {
                const n = cuando === "antes" ? o.fotosAntes : o.fotosDespues;
                return (
                  <div key={cuando} className="rounded-md border border-dashed border-line-strong p-3">
                    <p className="text-small font-semibold">{cuando === "antes" ? "Antes" : "Después"} <span className="cifras text-ink-muted">· {n}</span></p>
                    <div className="patron-nodos mt-2 grid aspect-[4/3] place-items-center rounded-sm bg-surface-2 text-ink-muted"><Camera size={26} aria-hidden /></div>
                    <button type="button" className="btn btn-ghost mt-2 w-full" onClick={() => { agregarFoto(o.id, cuando); avisar("Foto guardada en tu celular. Se sube sola con internet."); }}>Tomar foto</button>
                  </div>
                );
              })}
            </div>
          </Tarjeta>
        </div>

        <aside className="grid content-start gap-4" aria-label="Datos del sitio y acciones">
          <Tarjeta retraso={90}>
            <p className="font-semibold">{c.nombre}</p>
            <p className="text-ink-muted">{s.nombre}</p>
            <p className="mt-1 text-small text-ink-muted">{s.direccion}, {s.distrito}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a className="btn btn-ghost" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.direccion}, ${s.distrito}`)}`} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Cómo llegar</a>
              <a className="btn btn-ghost" href={`tel:${c.telefono.replace(/\s/g, "")}`}><Phone size={18} aria-hidden />Llamar</a>
            </div>
          </Tarjeta>
          <Tarjeta retraso={120} className="!border-line-strong">
            {o.estado === "por_firmar" || o.estado === "cerrada" ? (
              <Link to={`/app/actas/${o.id}`} className="btn btn-primary w-full"><FileSignature size={18} aria-hidden />{o.estado === "por_firmar" ? "Abrir el acta y pedir firma" : "Ver el acta firmada"}</Link>
            ) : siguiente ? (
              <button type="button" className="btn btn-primary w-full" onClick={() => { cambiarEstado(o.id, siguiente); avisar(`Orden ${o.codigo}: ${ESTADO_ORDEN[siguiente].texto.toLowerCase()}.`); }}>
                {siguiente === "por_firmar" ? <FileSignature size={18} aria-hidden /> : null}
                {textoAvance[o.estado]}
              </button>
            ) : null}
            <p className="mt-3 text-micro text-ink-muted">El acta de entrega se firma con el dedo en el celular del cliente y sale en PDF con tu marca.</p>
          </Tarjeta>
        </aside>
      </div>
    </>
  );
}
