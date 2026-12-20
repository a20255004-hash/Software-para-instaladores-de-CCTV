import { useMemo, useState } from "react";
import { BellRing, Boxes, Lock, MessageCircle } from "lucide-react";
import { useStore } from "../../app/store";
import { Chip, Filtros, PageHeader, SISTEMA, Tarjeta, Vacio, wa } from "../../app/ui";
import { CLIENTES, diasHasta, EMPRESA, EQUIPOS, fechaCorta } from "../../data/demo";

type Estado = "todos" | "por_vencer" | "vencidos";

function tonoGarantia(d: number): { tono: "ok" | "aviso" | "peligro"; texto: string } {
  if (d < 0) return { tono: "peligro", texto: `Venció hace ${-d} d` };
  if (d <= 7) return { tono: "peligro", texto: `Vence en ${d} d` };
  if (d <= 30) return { tono: "aviso", texto: `Vence en ${d} d` };
  if (d <= 60) return { tono: "aviso", texto: `Vence en ${d} d` };
  return { tono: "ok", texto: "En garantía" };
}

export function Equipos() {
  const { visibles, rol, avisar } = useStore();
  const [estado, setEstado] = useState<Estado>("todos");
  // el técnico solo ve los equipos de sus sitios
  const sitiosPermitidos = useMemo(() => new Set(visibles.map((o) => o.sitioId)), [visibles]);
  const base = useMemo(() => EQUIPOS.filter((e) => rol !== "tecnico" || sitiosPermitidos.has(e.sitioId)).map((e) => ({ ...e, dias: diasHasta(e.garantiaVence) })), [rol, sitiosPermitidos]);
  const porVencer = base.filter((e) => e.dias >= 0 && e.dias <= 60);
  const vencidos = base.filter((e) => e.dias < 0);
  const lista = (estado === "todos" ? base : estado === "por_vencer" ? porVencer : vencidos).slice().sort((a, b) => a.dias - b.dias);

  const alertas = [
    { n: 60, v: base.filter((e) => e.dias > 30 && e.dias <= 60).length },
    { n: 30, v: base.filter((e) => e.dias > 7 && e.dias <= 30).length },
    { n: 7, v: base.filter((e) => e.dias >= 0 && e.dias <= 7).length },
  ];

  return (
    <>
      <PageHeader kicker="Todo lo que instalaste" titulo="Equipos y garantías" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Tarjeta className="md:col-span-5" aria-labelledby="eq-av">
          <h2 id="eq-av" className="flex items-center gap-2 text-h3"><BellRing size={20} aria-hidden /> Avisos de vencimiento</h2>
          <p className="mt-1 text-small text-ink-muted">Piola te avisa 60, 30 y 7 días antes de que venza cada garantía, para ofrecer mantenimiento a tiempo.</p>
          <ul className="mt-4 grid grid-cols-3 gap-3" role="list">
            {alertas.map((a) => (
              <li key={a.n} className="rounded-md bg-surface-2 p-3 text-center">
                <p className="cifras text-h2 font-bold leading-none">{a.v}</p>
                <p className="mt-1 text-micro text-ink-muted">a {a.n} días</p>
              </li>
            ))}
          </ul>
        </Tarjeta>
        <Tarjeta className="md:col-span-4" retraso={60} aria-labelledby="eq-res">
          <h2 id="eq-res" className="text-small font-semibold text-ink-muted">Equipos registrados</h2>
          <p className="cifras mt-1 text-h2 font-bold leading-none">{base.reduce((n, e) => n + e.cantidad, 0)}</p>
          <p className="mt-1 text-small text-ink-muted">en {new Set(base.map((e) => e.sitioId)).size} sitios · {base.length} líneas de inventario</p>
        </Tarjeta>
        <Tarjeta className="md:col-span-3" retraso={120} aria-labelledby="eq-boveda">
          <h2 id="eq-boveda" className="flex items-center gap-2 text-small font-semibold text-ink-muted"><Lock size={16} aria-hidden /> Contraseñas</h2>
          <p className="mt-2 text-small">Nunca se guardan en texto plano. Irán en una bóveda cifrada en tu dispositivo, con acceso solo para quien tú autorices.</p>
        </Tarjeta>

        <Tarjeta className="md:col-span-12" aria-labelledby="eq-lista">
          <h2 id="eq-lista" className="sr-only">Inventario</h2>
          <Filtros etiqueta="Estado de la garantía" valor={estado} onCambio={setEstado} opciones={[{ v: "todos", t: "Todos", n: base.length }, { v: "por_vencer", t: "Por vencer (60 d)", n: porVencer.length }, { v: "vencidos", t: "Vencidos", n: vencidos.length }]} />
          {lista.length === 0 ? (
            <div className="mt-5"><Vacio icono={Boxes} titulo="Nada por aquí" texto="Ningún equipo cumple ese filtro. Las garantías vigentes aparecen en «Todos»." /></div>
          ) : (
            <ul className="mt-4 divide-y divide-line" role="list">
              {lista.map((e) => {
                const c = CLIENTES.find((x) => x.id === e.clienteId)!;
                const s = c.sitios.find((x) => x.id === e.sitioId)!;
                const g = tonoGarantia(e.dias);
                const Ic = SISTEMA[e.sistema].Icono;
                return (
                  <li key={e.id} className="grid grid-cols-1 gap-3 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                    <div className="flex min-w-0 gap-3">
                      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-md bg-surface-2" aria-hidden><Ic size={20} /></span>
                      <div className="min-w-0">
                        <p className="font-semibold">{e.cantidad > 1 && <span className="cifras">{e.cantidad} × </span>}{e.tipo}</p>
                        <p className="text-small text-ink-muted">{e.marca} {e.modelo} · serie <span className="cifras">{e.serie}</span>{e.cantidad > 1 ? " y otras" : ""}</p>
                        <p className="truncate text-small text-ink-muted">{c.nombre} · {s.nombre}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 md:justify-end">
                      <p className="text-small md:text-right"><span className="block text-ink-muted">Garantía hasta</span><span className="cifras whitespace-nowrap font-semibold">{fechaCorta(e.garantiaVence)}</span></p>
                      <Chip tono={g.tono}>{g.texto}</Chip>
                      {rol !== "tecnico" && e.dias <= 60 && (
                        <a className="btn btn-ghost min-h-11" target="_blank" rel="noreferrer" onClick={() => avisar("Se abrió WhatsApp con el mensaje listo.")} href={wa(c.telefono, `Hola ${c.contacto}, la garantía de ${e.tipo.toLowerCase()} en ${s.nombre} ${e.dias < 0 ? "ya venció" : `vence el ${fechaCorta(e.garantiaVence)}`}. En ${EMPRESA.nombre} podemos hacerte un mantenimiento preventivo. ¿Te lo programamos?`)}>
                          <MessageCircle size={16} aria-hidden /> Ofrecer mantenimiento
                        </a>
                      )}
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
