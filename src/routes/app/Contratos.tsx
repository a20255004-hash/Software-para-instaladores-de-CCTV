import { Link } from "react-router-dom";
import { CalendarCheck, CalendarClock, Check, Repeat, Wand2 } from "lucide-react";
import { useStore } from "../../app/store";
import { Chip, PageHeader, Tarjeta } from "../../app/ui";
import { CLIENTES, diasHasta, fechaCorta, sumarMeses } from "../../data/demo";
import { pen, pen0 } from "../../domain/money";

const FRECUENCIA: Record<number, string> = { 1: "Visita cada mes", 3: "Visita cada trimestre", 6: "Visita cada semestre", 12: "Visita cada año" };

export function Contratos() {
  const { contratos, cuotas, programarOrdenes, avisar } = useStore();
  const mrr = contratos.reduce((n, c) => n + c.cuota, 0);
  const visitasMes = contratos.filter((c) => diasHasta(c.proxVisita) <= 30).length;
  const sinOrdenes = contratos.filter((c) => !c.ordenesHasta).length;

  return (
    <>
      <PageHeader kicker="Ingresos que se repiten" titulo="Contratos de mantenimiento" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Tarjeta className="md:col-span-4" aria-labelledby="ct-1">
          <h2 id="ct-1" className="flex items-center gap-2 text-small font-semibold text-ink-muted"><Repeat size={16} aria-hidden /> Ingreso mensual recurrente</h2>
          <p className="cifras mt-1 whitespace-nowrap text-h2 font-bold leading-none">{pen0(mrr)}</p>
          <p className="mt-1 text-small text-ink-muted">{contratos.length} contratos activos · sin IGV</p>
        </Tarjeta>
        <Tarjeta className="md:col-span-4" retraso={60} aria-labelledby="ct-2">
          <h2 id="ct-2" className="flex items-center gap-2 text-small font-semibold text-ink-muted"><CalendarClock size={16} aria-hidden /> Visitas en los próximos 30 días</h2>
          <p className="cifras mt-1 text-h2 font-bold leading-none">{visitasMes}</p>
          <p className="mt-1 text-small text-ink-muted">se programan solas como órdenes de trabajo</p>
        </Tarjeta>
        <Tarjeta className="md:col-span-4" retraso={120} aria-labelledby="ct-3">
          <h2 id="ct-3" className="flex items-center gap-2 text-small font-semibold text-ink-muted"><Wand2 size={16} aria-hidden /> Por programar</h2>
          <p className="cifras mt-1 text-h2 font-bold leading-none">{sinOrdenes}</p>
          <p className="mt-1 text-small text-ink-muted">{sinOrdenes ? "contratos sin órdenes futuras" : "todos con órdenes futuras"}</p>
        </Tarjeta>

        {contratos.map((ct, i) => {
          const c = CLIENTES.find((x) => x.id === ct.clienteId)!;
          const s = c.sitios.find((x) => x.id === ct.sitioId)!;
          const visitas = Array.from({ length: 4 }, (_, k) => sumarMeses(ct.proxVisita, k * ct.cadaMeses));
          const mias = cuotas.filter((q) => q.contratoId === ct.id).sort((a, b) => a.vence.localeCompare(b.vence));
          return (
            <Tarjeta key={ct.id} className="md:col-span-6" retraso={60 * (i % 2)} aria-labelledby={`ct-t-${ct.id}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="cifras text-micro font-semibold uppercase tracking-wider text-accent">{c.nombre}</p>
                  <h2 id={`ct-t-${ct.id}`} className="text-h3">{ct.nombre}</h2>
                  <p className="text-small text-ink-muted">{s.nombre} · {s.distrito}</p>
                </div>
                <p className="text-right"><span className="cifras block whitespace-nowrap text-h3 font-bold">{pen(ct.cuota)}</span><span className="block text-micro text-ink-muted">al mes + IGV</span></p>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <Chip tono="marca" icono={Repeat}>{FRECUENCIA[ct.cadaMeses]}</Chip>
                {ct.ordenesHasta ? <Chip tono="ok" icono={CalendarCheck}>Órdenes hasta {fechaCorta(ct.ordenesHasta)}</Chip> : <Chip tono="aviso">Sin órdenes futuras</Chip>}
              </div>

              <h3 className="mt-5 text-small font-semibold text-ink-muted">Próximas visitas</h3>
              <ol className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4" role="list">
                {visitas.map((v, k) => (
                  <li key={v} className={`rounded-md px-3 py-2 text-small ${k === 0 ? "bg-accent-soft text-on-accent-soft" : "bg-surface-2"}`}>
                    <span className="cifras block whitespace-nowrap font-semibold">{fechaCorta(v)}</span>
                    <span className="text-micro">{k === 0 ? (diasHasta(v) <= 0 ? "Hoy" : `En ${diasHasta(v)} días`) : ct.ordenesHasta && v <= ct.ordenesHasta ? "Orden creada" : "Por programar"}</span>
                  </li>
                ))}
              </ol>

              <h3 className="mt-5 text-small font-semibold text-ink-muted">Qué incluye</h3>
              <ul className="mt-2 space-y-1 text-small" role="list">
                {ct.alcance.map((a) => <li key={a} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden />{a}</li>)}
              </ul>

              <h3 className="mt-5 text-small font-semibold text-ink-muted">Cobro de las últimas cuotas</h3>
              <ul className="mt-2 divide-y divide-line text-small" role="list">
                {mias.map((q) => (
                  <li key={q.id} className="flex items-center justify-between gap-3 py-2">
                    <span className="min-w-0 truncate">{q.concepto}</span>
                    {q.pagada ? <Chip tono="ok" icono={Check}>Pagada</Chip> : diasHasta(q.vence) < 0 ? <Chip tono="peligro">Vencida</Chip> : <Chip tono="neutro">Pendiente</Chip>}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {!ct.ordenesHasta && (
                  <button type="button" className="btn btn-primary min-h-11" onClick={() => { programarOrdenes(ct.id); avisar(`Listo: se crearon las órdenes de ${ct.nombre.split(" · ")[0].toLowerCase()} por 12 meses.`); }}>
                    <Wand2 size={16} aria-hidden /> Generar órdenes del año
                  </button>
                )}
                <Link to="/app/cobranza" className="tap inline-flex min-h-11 items-center text-small font-semibold text-accent underline underline-offset-4">Ver en cobranza</Link>
              </div>
            </Tarjeta>
          );
        })}
      </div>
    </>
  );
}
