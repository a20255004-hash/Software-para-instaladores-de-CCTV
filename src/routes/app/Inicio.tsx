import { Link } from "react-router-dom";
import { AlertTriangle, ArrowUpRight, Calculator, CalendarClock, ClipboardCheck, MapPin, Phone, Plus, Receipt, ShieldCheck, Sparkles, WifiOff } from "lucide-react";
import { useStore } from "../../app/store";
import { Chip, ESTADO_ORDEN, PageHeader, Progreso, Tarjeta, TIPO_ORDEN } from "../../app/ui";
import { CLIENTES, diasHasta, fechaLarga, HOY, MESES } from "../../data/demo";
import { pen, pen0 } from "../../domain/money";
import { ROLES } from "../../domain/types";

const sitios = CLIENTES.flatMap((c) => c.sitios.map((s) => ({ ...s, cliente: c.nombre })));

function Facturacion({ margen }: { margen: boolean }) {
  const max = Math.max(...MESES.map((m) => m.monto));
  const ult = MESES[MESES.length - 1];
  const prev = MESES[MESES.length - 2];
  const delta = Math.round(((ult.monto - prev.monto) / prev.monto) * 100);
  return (
    <Tarjeta className="md:col-span-5" retraso={60} aria-labelledby="fact-t">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="fact-t" className="text-small font-semibold text-ink-muted">Facturado en diciembre</h2>
          <p className="cifras mt-1 whitespace-nowrap text-h2 font-bold leading-none">{pen0(ult.monto)}</p>
        </div>
        <Chip tono="ok" icono={ArrowUpRight}>{delta} % vs. nov.</Chip>
      </div>
      <figure className="mt-5">
        <svg viewBox="0 0 300 120" className="h-32 w-full" role="img" aria-label={`Facturación de los últimos seis meses: ${MESES.map((m) => `${m.mes} ${pen(m.monto)}`).join(", ")}`}>
          {MESES.map((m, i) => {
            const h = (m.monto / max) * 92;
            const ultimo = i === MESES.length - 1;
            return (
              <g key={m.mes}>
                <rect x={10 + i * 48} y={100 - h} width="32" height={h} rx="8" style={{ fill: ultimo ? "var(--color-naranja-500)" : "var(--color-grafito-200)" }} />
                {ultimo && <rect x={10 + i * 48} y={100 - h} width="32" height={h} rx="8" fill="none" style={{ stroke: "var(--color-grafito-900)" }} strokeWidth="2" />}
                <text x={26 + i * 48} y="116" textAnchor="middle" fontSize="11" style={{ fill: "var(--text-muted)" }}>{m.mes}</text>
              </g>
            );
          })}
        </svg>
        <figcaption className="sr-only">Barras de facturación mensual</figcaption>
      </figure>
      {margen ? (
        <p className="mt-3 flex items-center justify-between rounded-md bg-surface-2 px-3 py-2 text-small">
          <span className="text-ink-muted">Margen promedio del mes</span>
          <span className="cifras font-bold">34 %</span>
        </p>
      ) : null}
    </Tarjeta>
  );
}

const ACTIVIDAD = [
  ["hace 12 min", "Luis marcó 3 de 6 pasos en OT-0482."],
  ["hace 1 h", "Inversiones Rímac aceptó 2 ítems de COT-2026-0140."],
  ["hace 3 h", "Carla envió COT-2026-0142 por WhatsApp."],
  ["ayer", "Se registró la cuota 3 de 6 del Colegio Santa Rosa."],
] as const;

function HoyOficina() {
  const { ordenes } = useStore();
  const hoy = ordenes.filter((o) => o.dia === "hoy");
  return (
    <Tarjeta className="md:col-span-7 md:row-span-2" aria-labelledby="hoy-t">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="hoy-t" className="text-h3">Hoy en campo</h2>
        <Link to="/app/ordenes" className="tap inline-flex min-h-11 items-center text-small font-semibold text-accent underline underline-offset-4">Ver todas las órdenes</Link>
      </div>
      <ul className="divide-y divide-line" role="list">
        {hoy.map((o) => {
          const c = CLIENTES.find((x) => x.id === o.clienteId)!;
          const s = c.sitios.find((x) => x.id === o.sitioId)!;
          const hechos = o.checklist.filter((i) => i.hecho).length;
          return (
            <li key={o.id}>
              <Link to={`/app/ordenes/${o.id}`} className="tap grid min-h-[4.5rem] grid-cols-[4rem_1fr_auto] items-center gap-3 py-3 hover:bg-surface-2/60">
                <span className="cifras text-center text-lead font-bold">{o.hora}</span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{o.titulo}</span>
                  <span className="block truncate text-small text-ink-muted">{c.nombre} · {s.nombre}</span>
                  <span className="mt-1.5 flex items-center gap-2 text-micro text-ink-muted">
                    <span className="w-24"><Progreso valor={(hechos / o.checklist.length) * 100} etiqueta={`Checklist ${o.codigo}`} /></span>
                    <span className="cifras">{hechos}/{o.checklist.length}</span> · {o.tecnico}
                  </span>
                </span>
                <Chip tono={ESTADO_ORDEN[o.estado].tono}>{ESTADO_ORDEN[o.estado].texto}</Chip>
              </Link>
            </li>
          );
        })}
      </ul>
      <h3 className="mb-2 mt-6 text-small font-semibold text-ink-muted">Actividad reciente</h3>
      <ul className="space-y-2 text-small" role="list">
        {ACTIVIDAD.map(([cuando, texto]) => (
          <li key={texto} className="flex gap-3"><span className="cifras w-24 shrink-0 whitespace-nowrap text-ink-muted">{cuando}</span><span>{texto}</span></li>
        ))}
      </ul>
    </Tarjeta>
  );
}

function Oficina() {
  const { rol, porCobrar, vencido, cuotas, kit } = useStore();
  const nVencidas = cuotas.filter((q) => !q.pagada && diasHasta(q.vence) < 0).length;
  const proximas = cuotas.filter((q) => !q.pagada && diasHasta(q.vence) >= 0 && diasHasta(q.vence) <= 14);
  const garantias = sitios.filter((s) => s.garantiaVence).map((s) => ({ ...s, dias: diasHasta(s.garantiaVence!) })).filter((s) => s.dias <= 60).sort((a, b) => a.dias - b.dias);
  const alDia = sitios.filter((s) => (kit[s.id]?.length ?? 0) === 6).length;
  return (
    <>
      <Tarjeta className="md:col-span-12 !border-primary-edge !bg-gradient-to-br from-primary to-ambar-500 !text-on-primary" retraso={0}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-surface text-on-primary ring-2 ring-primary-edge"><Sparkles size={22} aria-hidden /></span>
            <p><strong className="font-bold">Tu cuenta está al 66 %.</strong> Falta cargar tu primer cliente para cotizar en minutos.</p>
          </div>
          <Link to="/bienvenida" className="btn btn-ghost !border-primary-edge !bg-surface">Seguir con la configuración</Link>
        </div>
      </Tarjeta>

      <HoyOficina />
      <Facturacion margen={rol === "dueno"} />

      <Tarjeta className="md:col-span-5" retraso={90} aria-labelledby="cot-t">
        <div className="flex items-center justify-between gap-2">
          <h2 id="cot-t" className="text-small font-semibold text-ink-muted">Cotizaciones por cerrar</h2>
          <Calculator size={18} className="text-ink-muted" aria-hidden />
        </div>
        <p className="cifras mt-1 whitespace-nowrap text-h2 font-bold leading-none">{pen0(48_300)}</p>
        <p className="mt-1 text-small text-ink-muted">6 enviadas · el cliente ya abrió 4</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Chip tono="marca">2 aceptadas hoy</Chip>
          <Chip tono="aviso">1 vence en 3 días</Chip>
        </div>
      </Tarjeta>

      <Tarjeta className="md:col-span-4" retraso={60} aria-labelledby="gar-t">
        <div className="flex items-center justify-between gap-2">
          <h2 id="gar-t" className="text-small font-semibold text-ink-muted">Garantías por vencer</h2>
          <AlertTriangle size={18} className="text-warning" aria-hidden />
        </div>
        <ul className="mt-3 space-y-3" role="list">
          {garantias.slice(0, 3).map((g) => (
            <li key={g.id} className="flex items-center justify-between gap-3">
              <span className="min-w-0">
                <span className="block truncate font-semibold">{g.cliente}</span>
                <span className="block truncate text-micro text-ink-muted">{g.camaras} cámaras · {g.nombre}</span>
              </span>
              <Chip tono={g.dias <= 30 ? "aviso" : "neutro"}>{g.dias} días</Chip>
            </li>
          ))}
        </ul>
        <Link to="/app/equipos" className="tap mt-3 inline-flex min-h-11 items-center text-small font-semibold text-accent underline underline-offset-4">Ofrecer mantenimiento</Link>
      </Tarjeta>

      <Tarjeta className="md:col-span-4" retraso={120} aria-labelledby="cob-t">
        <div className="flex items-center justify-between gap-2">
          <h2 id="cob-t" className="text-small font-semibold text-ink-muted">Cobranza</h2>
          <Receipt size={18} className="text-ink-muted" aria-hidden />
        </div>
        <p className="cifras mt-1 whitespace-nowrap text-h2 font-bold leading-none">{pen0(porCobrar)}</p>
        <p className="mt-1 text-small text-ink-muted">por cobrar (sin IGV)</p>
        <div className="mt-4 space-y-2 text-small">
          <p className="flex items-center justify-between rounded-md bg-danger-soft px-3 py-2 text-danger"><span>{nVencidas} {nVencidas === 1 ? "cuota vencida" : "cuotas vencidas"}</span><span className="cifras whitespace-nowrap font-bold">{pen(vencido)}</span></p>
          <p className="flex items-center justify-between rounded-md bg-surface-2 px-3 py-2"><span>{proximas.length} por vencer en 14 días</span><span className="cifras whitespace-nowrap font-bold">{pen(proximas.reduce((n, q) => n + q.monto, 0))}</span></p>
        </div>
        <Link to="/app/cobranza" className="tap mt-3 inline-flex min-h-11 items-center text-small font-semibold text-accent underline underline-offset-4">Ir a cobranza</Link>
      </Tarjeta>

      <Tarjeta className="md:col-span-4" retraso={180} aria-labelledby="ley-t">
        <div className="flex items-center justify-between gap-2">
          <h2 id="ley-t" className="text-small font-semibold text-ink-muted">Kit Ley 29733 · videovigilancia</h2>
          <ShieldCheck size={18} className="text-ink-muted" aria-hidden />
        </div>
        <p className="cifras mt-1 whitespace-nowrap text-h2 font-bold leading-none">{alDia} de {sitios.length}</p>
        <p className="mb-3 mt-1 text-small text-ink-muted">sitios con el kit al día</p>
        <Progreso valor={(alDia / sitios.length) * 100} etiqueta="Sitios con el kit al día" />
        <Link to="/app/kit-ley" className="tap mt-2 inline-flex min-h-11 items-center text-small font-semibold text-accent underline underline-offset-4">Abrir el kit</Link>
        <p className="text-micro text-ink-muted">Las plantillas son referenciales: que las revise un abogado en protección de datos personales. Piola ayuda a organizar, no certifica cumplimiento.</p>
      </Tarjeta>
    </>
  );
}

function Tecnico() {
  const { visibles, marcarItem, avisar } = useStore();
  const hoy = visibles.filter((o) => o.dia === "hoy");
  const { setSimularSinInternet, simularSinInternet } = useStore();
  return (
    <>
      <Tarjeta className="md:col-span-12 flex flex-wrap items-center justify-between gap-3" retraso={0}>
        <p className="flex items-center gap-2 text-small text-ink-muted"><WifiOff size={18} aria-hidden />Tus órdenes funcionan sin internet: se guardan en el celular y suben solas.</p>
        <button type="button" className="btn btn-ghost" aria-pressed={simularSinInternet} onClick={() => setSimularSinInternet(!simularSinInternet)}>
          {simularSinInternet ? "Volver a tener internet" : "Simular sin internet"}
        </button>
      </Tarjeta>
      {hoy.map((o, i) => {
        const c = CLIENTES.find((x) => x.id === o.clienteId)!;
        const s = c.sitios.find((x) => x.id === o.sitioId)!;
        const hechos = o.checklist.filter((x) => x.hecho).length;
        const sig = o.checklist.find((x) => !x.hecho);
        return (
          <Tarjeta key={o.id} className="md:col-span-6" retraso={i * 70} aria-labelledby={`t-${o.id}`}>
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="cifras text-small font-semibold text-accent">{o.hora} · {TIPO_ORDEN[o.tipo]}</p>
                <h2 id={`t-${o.id}`} className="text-h3">{o.titulo}</h2>
              </div>
              <Chip tono={ESTADO_ORDEN[o.estado].tono}>{ESTADO_ORDEN[o.estado].texto}</Chip>
            </div>
            <p className="font-semibold">{c.nombre}</p>
            <p className="text-ink-muted">{s.nombre} · {s.direccion}, {s.distrito}</p>
            <div className="mt-4"><Progreso valor={(hechos / o.checklist.length) * 100} etiqueta={`Checklist ${o.codigo}`} /></div>
            <p className="mt-1 text-small text-ink-muted"><span className="cifras font-semibold text-ink">{hechos} de {o.checklist.length}</span> pasos{sig ? <> · siguiente: {sig.texto.toLowerCase()}</> : " · todo listo"}</p>
            {sig && (
              <button type="button" className="btn btn-ghost mt-3 w-full" onClick={() => { marcarItem(o.id, sig.id); avisar("Paso marcado. Se guardó en tu celular."); }}>
                Marcar «{sig.texto.length > 34 ? sig.texto.slice(0, 33) + "…" : sig.texto}»
              </button>
            )}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <a className="btn btn-ghost !px-2" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.direccion}, ${s.distrito}`)}`} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Ir</a>
              <a className="btn btn-ghost !px-2" href={`tel:${c.telefono.replace(/\s/g, "")}`}><Phone size={18} aria-hidden />Llamar</a>
              <Link className="btn btn-primary !px-2" to={`/app/ordenes/${o.id}`}><ClipboardCheck size={18} aria-hidden />Abrir</Link>
            </div>
          </Tarjeta>
        );
      })}
    </>
  );
}

export function Inicio() {
  const { rol } = useStore();
  const persona = ROLES[rol].persona.split(" ")[0];
  return (
    <>
      <PageHeader kicker={fechaLarga(HOY)} titulo={rol === "tecnico" ? `Tus visitas de hoy, ${persona}` : `Buen día, ${persona}`}>
        {rol !== "tecnico" && (
          <>
            <Link to="/app/cotizador" className="btn btn-primary"><Plus size={18} aria-hidden />Nueva cotización</Link>
            <Link to="/app/ordenes" className="btn btn-ghost"><CalendarClock size={18} aria-hidden />Programar orden</Link>
          </>
        )}
      </PageHeader>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">{rol === "tecnico" ? <Tecnico /> : <Oficina />}</div>
    </>
  );
}
