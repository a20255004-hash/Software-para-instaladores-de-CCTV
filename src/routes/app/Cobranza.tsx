import { useState } from "react";
import { Check, MessageCircle, Receipt } from "lucide-react";
import { useStore } from "../../app/store";
import { Chip, Filtros, PageHeader, Tarjeta, Vacio, wa } from "../../app/ui";
import { CLIENTES, diasHasta, EMPRESA, fechaCorta } from "../../data/demo";
import { pen, pen0, totales } from "../../domain/money";

type Filtro = "pendientes" | "vencidas" | "pagadas";

export function Cobranza() {
  const { cuotas, pagarCuota, porCobrar, vencido, avisar } = useStore();
  const [f, setF] = useState<Filtro>("pendientes");
  const filas = cuotas.map((q) => ({ ...q, dias: diasHasta(q.vence), c: CLIENTES.find((x) => x.id === q.clienteId)! }));
  const pend = filas.filter((q) => !q.pagada);
  const venc = pend.filter((q) => q.dias < 0);
  const pagadas = filas.filter((q) => q.pagada);
  const lista = (f === "pendientes" ? pend : f === "vencidas" ? venc : pagadas).slice().sort((a, b) => a.dias - b.dias);

  const tramos = [
    { t: "Por vencer", v: pend.filter((q) => q.dias >= 0).reduce((n, q) => n + q.monto, 0), cl: "bg-ambar-300" },
    { t: "1 a 15 días", v: pend.filter((q) => q.dias < 0 && q.dias >= -15).reduce((n, q) => n + q.monto, 0), cl: "bg-naranja-400" },
    { t: "Más de 15 días", v: pend.filter((q) => q.dias < -15).reduce((n, q) => n + q.monto, 0), cl: "bg-naranja-600" },
  ];
  const maxT = Math.max(1, ...tramos.map((t) => t.v));

  return (
    <>
      <PageHeader kicker="Que no se te pase ninguna" titulo="Cobranza" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Tarjeta className="md:col-span-4" aria-labelledby="cb-1">
          <h2 id="cb-1" className="text-small font-semibold text-ink-muted">Por cobrar (sin IGV)</h2>
          <p className="cifras mt-1 whitespace-nowrap text-h2 font-bold leading-none">{pen0(porCobrar)}</p>
          <p className="mt-1 whitespace-nowrap text-small text-ink-muted">Con IGV: <span className="cifras font-semibold text-ink">{pen(totales(porCobrar).total)}</span></p>
        </Tarjeta>
        <Tarjeta className="md:col-span-3" retraso={60} aria-labelledby="cb-2">
          <h2 id="cb-2" className="text-small font-semibold text-ink-muted">Vencido</h2>
          <p className={`cifras mt-1 whitespace-nowrap text-h2 font-bold leading-none ${vencido ? "text-danger" : ""}`}>{pen0(vencido)}</p>
          <p className="mt-1 text-small text-ink-muted">{venc.length} {venc.length === 1 ? "cuota" : "cuotas"} atrasadas</p>
        </Tarjeta>
        <Tarjeta className="md:col-span-5" retraso={120} aria-labelledby="cb-3">
          <h2 id="cb-3" className="text-small font-semibold text-ink-muted">Antigüedad de la deuda</h2>
          <ul className="mt-3 space-y-3" role="list">
            {tramos.map((t) => (
              <li key={t.t}>
                <div className="flex justify-between text-small"><span>{t.t}</span><span className="cifras whitespace-nowrap font-semibold">{pen(t.v)}</span></div>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-surface-2" aria-hidden><div className={`h-full rounded-full ${t.cl}`} style={{ width: `${(t.v / maxT) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </Tarjeta>

        <Tarjeta className="md:col-span-12" aria-labelledby="cb-l">
          <h2 id="cb-l" className="sr-only">Cuotas</h2>
          <Filtros etiqueta="Estado" valor={f} onCambio={setF} opciones={[{ v: "pendientes", t: "Pendientes", n: pend.length }, { v: "vencidas", t: "Vencidas", n: venc.length }, { v: "pagadas", t: "Pagadas", n: pagadas.length }]} />
          {lista.length === 0 ? (
            <div className="mt-5"><Vacio icono={Receipt} titulo={f === "pagadas" ? "Aún no hay pagos" : "Estás al día"} texto="No hay cuotas en esta lista." /></div>
          ) : (
            <ul className="mt-4 divide-y divide-line" role="list">
              {lista.map((q) => (
                <li key={q.id} className="grid grid-cols-1 gap-3 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                  <div className="min-w-0">
                    <p className="font-semibold">{q.c.nombre}</p>
                    <p className="text-small text-ink-muted">{q.concepto} · vence <span className="cifras">{fechaCorta(q.vence)}</span></p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 md:justify-end">
                    <p className="cifras whitespace-nowrap text-lead font-bold">{pen(q.monto)}<span className="block text-right text-micro font-normal text-ink-muted">+ IGV</span></p>
                    {q.pagada ? <Chip tono="ok" icono={Check}>Pagada</Chip> : q.dias < 0 ? <Chip tono="peligro">Vencida hace {-q.dias} d</Chip> : <Chip tono={q.dias <= 7 ? "aviso" : "neutro"}>Vence en {q.dias} d</Chip>}
                    {!q.pagada && (
                      <>
                        <a className="btn btn-ghost min-h-11" target="_blank" rel="noreferrer" href={wa(q.c.telefono, `Hola ${q.c.contacto}, te escribimos de ${EMPRESA.nombre}: la cuota «${q.concepto}» por ${pen(totales(q.monto).total)} (incluye IGV) ${q.dias < 0 ? "venció el" : "vence el"} ${fechaCorta(q.vence)}. Si ya la pagaste, avísanos y la registramos. ¡Gracias!`)}>
                          <MessageCircle size={16} aria-hidden /> Recordar
                        </a>
                        <button type="button" className="btn btn-primary min-h-11" onClick={() => { pagarCuota(q.id); avisar(`Cobro registrado: ${pen(q.monto)} de ${q.c.nombre}.`); }}>
                          <Check size={16} aria-hidden /> Marcar pagada
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>
      </div>
    </>
  );
}
