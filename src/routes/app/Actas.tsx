import { useEffect, useId, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Download, Eraser, FileSignature, MessageCircle, PenLine } from "lucide-react";
import { useStore } from "../../app/store";
import { CAMPO, Chip, PageHeader, SISTEMA, Tarjeta, TIPO_ORDEN, Vacio, wa } from "../../app/ui";
import { CLIENTES, EMPRESA, EQUIPOS, fechaCorta } from "../../data/demo";

export function Actas() {
  const { actas, ordenes, visibles } = useStore();
  const permitidas = new Set(visibles.map((o) => o.id));
  const filas = actas
    .filter((a) => permitidas.has(a.ordenId))
    .map((a) => ({ a, o: ordenes.find((o) => o.id === a.ordenId)! }))
    .filter((x) => x.o);
  const porFirmar = filas.filter((x) => !x.a.firmada);
  const firmadas = filas.filter((x) => x.a.firmada);

  const Fila = ({ a, o }: (typeof filas)[number]) => {
    const c = CLIENTES.find((x) => x.id === o.clienteId)!;
    const s = c.sitios.find((x) => x.id === o.sitioId)!;
    return (
      <li>
        <Link to={`/app/actas/${o.id}`} className="tap grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
          <span className="min-w-0">
            <span className="cifras block text-micro font-semibold uppercase tracking-wider text-accent">{o.codigo} · {TIPO_ORDEN[o.tipo]}</span>
            <span className="block truncate font-semibold">{o.titulo}</span>
            <span className="block truncate text-small text-ink-muted">{c.nombre} · {s.nombre}</span>
          </span>
          <span className="flex items-center gap-2">
            {a.firmada ? <Chip tono="ok">Firmada {fechaCorta(a.fecha)}</Chip> : <Chip tono="aviso">Por firmar</Chip>}
            <ArrowRight size={16} className="text-ink-muted" aria-hidden />
          </span>
        </Link>
      </li>
    );
  };

  return (
    <>
      <PageHeader kicker="Cierre de cada trabajo" titulo="Actas de entrega" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Tarjeta aria-labelledby="ac-p">
          <h2 id="ac-p" className="flex items-center justify-between text-h3">Por firmar <span className="cifras text-small text-ink-muted">{porFirmar.length}</span></h2>
          {porFirmar.length ? <ul className="mt-2 divide-y divide-line" role="list">{porFirmar.map((x) => <Fila key={x.a.id} {...x} />)}</ul> : <div className="mt-4"><Vacio icono={FileSignature} titulo="Todo firmado" texto="Cuando un técnico termine una orden, su acta aparece aquí para que el cliente la firme." /></div>}
        </Tarjeta>
        <Tarjeta aria-labelledby="ac-f" retraso={60}>
          <h2 id="ac-f" className="flex items-center justify-between text-h3">Firmadas <span className="cifras text-small text-ink-muted">{firmadas.length}</span></h2>
          {firmadas.length ? <ul className="mt-2 divide-y divide-line" role="list">{firmadas.map((x) => <Fila key={x.a.id} {...x} />)}</ul> : <p className="mt-3 text-ink-muted">Aún no hay actas firmadas.</p>}
        </Tarjeta>
      </div>
    </>
  );
}

function PadFirma({ onCambio }: { onCambio: (png: string | null) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const dibujando = useRef(false);
  const [hayTrazo, setHayTrazo] = useState(false);

  useEffect(() => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    const k = window.devicePixelRatio || 1;
    c.width = r.width * k;
    c.height = r.height * k;
    const g = c.getContext("2d")!;
    g.scale(k, k);
    g.lineWidth = 2.6;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.strokeStyle = "#1c1f24";
  }, []);

  const punto = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const inicio = (e: React.PointerEvent) => {
    ref.current!.setPointerCapture(e.pointerId);
    dibujando.current = true;
    const g = ref.current!.getContext("2d")!;
    const p = punto(e);
    g.beginPath();
    g.moveTo(p.x, p.y);
  };
  const mueve = (e: React.PointerEvent) => {
    if (!dibujando.current) return;
    const g = ref.current!.getContext("2d")!;
    const p = punto(e);
    g.lineTo(p.x, p.y);
    g.stroke();
  };
  const fin = () => {
    if (!dibujando.current) return;
    dibujando.current = false;
    setHayTrazo(true);
    onCambio(ref.current!.toDataURL("image/png"));
  };
  const borrar = () => {
    const c = ref.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setHayTrazo(false);
    onCambio(null);
  };

  return (
    <div>
      <div className="relative">
        <canvas
          ref={ref}
          className="block h-40 w-full touch-none rounded-md border-2 border-dashed border-line-strong bg-surface"
          onPointerDown={inicio}
          onPointerMove={mueve}
          onPointerUp={fin}
          onPointerCancel={fin}
          aria-label="Espacio para dibujar la firma con el dedo o el mouse"
          role="img"
        />
        {!hayTrazo && <p className="pointer-events-none absolute inset-0 grid place-items-center text-small text-ink-muted"><span className="flex items-center gap-2"><PenLine size={18} aria-hidden /> Firma aquí</span></p>}
      </div>
      <button type="button" className="btn btn-ghost mt-2 min-h-11" onClick={borrar} disabled={!hayTrazo}><Eraser size={16} aria-hidden /> Borrar y repetir</button>
    </div>
  );
}

export function ActaDetalle() {
  const { ordenId = "" } = useParams();
  const { ordenes, actas, firmarActa, avisar } = useStore();
  const o = ordenes.find((x) => x.id === ordenId);
  const acta = actas.find((a) => a.ordenId === ordenId);
  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [conforme, setConforme] = useState(false);
  const [firma, setFirma] = useState<string | null>(null);
  const [sinTrazo, setSinTrazo] = useState(false);
  const idN = useId();
  const idD = useId();

  if (!o || !acta) return <><PageHeader titulo="Esta orden aún no tiene acta" /><Link to="/app/actas" className="tap inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline underline-offset-4"><ArrowLeft size={16} aria-hidden /> Ver las actas</Link></>;

  const c = CLIENTES.find((x) => x.id === o.clienteId)!;
  const s = c.sitios.find((x) => x.id === o.sitioId)!;
  const equipos = EQUIPOS.filter((e) => e.sitioId === s.id);
  const hechos = o.checklist.filter((i) => i.hecho);
  const num = `ACT-2026-${String(Number(o.codigo.slice(3)) % 1000).padStart(4, "0")}`;
  const dniOk = /^\d{8}$/.test(dni);
  const listo = nombre.trim().length >= 5 && dniOk && conforme && (firma !== null || sinTrazo);
  const mensaje = `Hola ${c.contacto}, te comparto el acta de entrega ${num} de ${o.titulo} en ${s.nombre}. Gracias por confiar en ${EMPRESA.nombre}.`;

  return (
    <>
      <Link to="/app/actas" className="tap mb-3 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-accent underline underline-offset-4"><ArrowLeft size={16} aria-hidden /> Todas las actas</Link>
      <PageHeader kicker={`${o.codigo} · ${TIPO_ORDEN[o.tipo]}`} titulo="Acta de entrega">
        {acta.firmada ? <Chip tono="ok">Firmada el {fechaCorta(acta.fecha)}</Chip> : <Chip tono="aviso">Por firmar</Chip>}
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Tarjeta aria-labelledby="doc-t" className="!bg-surface">
          <article aria-label="Vista previa del acta">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-ink pb-4">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-ink font-display text-lead text-surface" aria-hidden>SA</span>
                <div>
                  <p className="font-display text-lead font-bold">{EMPRESA.nombre}</p>
                  <p className="cifras text-micro text-ink-muted">RUC {EMPRESA.ruc} · {EMPRESA.ciudad}</p>
                </div>
              </div>
              <div className="text-right">
                <h2 id="doc-t" className="text-h3">Acta de entrega y conformidad</h2>
                <p className="cifras text-small text-ink-muted">N.º {num} · {fechaCorta(acta.fecha)}</p>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-small sm:grid-cols-2">
              <div><dt className="font-semibold text-ink-muted">Cliente</dt><dd>{c.nombre}{c.ruc ? ` · RUC ${c.ruc}` : ""}</dd></div>
              <div><dt className="font-semibold text-ink-muted">Sitio</dt><dd>{s.nombre} · {s.direccion}, {s.distrito}</dd></div>
              <div><dt className="font-semibold text-ink-muted">Trabajo</dt><dd>{o.titulo}</dd></div>
              <div><dt className="font-semibold text-ink-muted">Técnico responsable</dt><dd>{o.tecnico}</dd></div>
            </dl>

            <h3 className="mt-6 text-lead">Trabajos realizados</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-small" role="list">
              {hechos.length ? hechos.map((i) => <li key={i.id}>{i.texto}</li>) : <li>Aún no hay pasos marcados en la orden.</li>}
            </ul>

            <h3 className="mt-6 text-lead">Equipos entregados y garantía</h3>
            <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="Tabla de equipos entregados">
              <table className="w-full min-w-[32rem] text-left text-small">
                <thead><tr className="border-b border-line-strong text-micro uppercase tracking-wider text-ink-muted"><th className="py-2 pr-3 font-semibold">Equipo</th><th className="py-2 pr-3 font-semibold">Marca y modelo</th><th className="py-2 pr-3 font-semibold">Cant.</th><th className="py-2 font-semibold">Garantía hasta</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {equipos.map((e) => <tr key={e.id}><td className="py-2 pr-3">{e.tipo}</td><td className="py-2 pr-3">{e.marca} {e.modelo}</td><td className="cifras py-2 pr-3">{e.cantidad}</td><td className="cifras whitespace-nowrap py-2">{fechaCorta(e.garantiaVence)}</td></tr>)}
                </tbody>
              </table>
            </div>

            <p className="mt-6 text-small text-ink-muted">El cliente declara haber recibido los equipos y trabajos indicados, en funcionamiento y a su satisfacción. La garantía cubre defectos de fabricación y mano de obra según las condiciones entregadas por escrito.</p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <div className="grid h-24 place-items-center border-b-2 border-ink">
                  {acta.firma ? <img src={acta.firma} alt={`Firma de ${acta.recibidoPor}`} className="h-full object-contain" /> : acta.firmada ? <span className="font-display text-h3 italic text-ink-muted">{acta.recibidoPor?.split(" ")[0]}</span> : <span className="text-small text-ink-muted">Pendiente de firma</span>}
                </div>
                <p className="mt-1 text-small font-semibold">{acta.recibidoPor ?? "Recibe conforme"}</p>
                <p className="cifras text-micro text-ink-muted">{acta.dni ? `DNI ${acta.dni}` : "Nombre y DNI"}</p>
              </div>
              <div>
                <div className="grid h-24 place-items-center border-b-2 border-ink"><span className="font-display text-h3 italic text-ink-muted">{o.tecnico.split(" ")[0]}</span></div>
                <p className="mt-1 text-small font-semibold">{o.tecnico}</p>
                <p className="text-micro text-ink-muted">Técnico · {EMPRESA.nombre}</p>
              </div>
            </div>
            <p className="mt-5 text-micro text-ink-muted">Constancia de conformidad con firma manuscrita digitalizada. No es una firma digital certificada.</p>
          </article>
        </Tarjeta>

        <div className="grid h-fit grid-cols-1 gap-4 lg:sticky lg:top-6">
          {acta.firmada ? (
            <Tarjeta aria-labelledby="ok-t">
              <h2 id="ok-t" className="text-h3">Acta firmada</h2>
              <p className="mt-1 text-small text-ink-muted">La orden quedó cerrada y los equipos entraron al inventario con su garantía.</p>
              <div className="mt-4 grid gap-2">
                <button type="button" className="btn btn-primary min-h-12" onClick={() => avisar("PDF con tu marca listo. En la plataforma real se descarga aquí.")}><Download size={18} aria-hidden /> Descargar PDF</button>
                <a className="btn btn-ghost min-h-12" href={wa(c.telefono, mensaje)} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden /> Enviar por WhatsApp</a>
                <Link to="/app/equipos" className="btn btn-ghost min-h-12">Ver equipos y garantías</Link>
              </div>
            </Tarjeta>
          ) : (
            <Tarjeta aria-labelledby="firma-t">
              <h2 id="firma-t" className="text-h3">Firma del cliente</h2>
              <p className="mt-1 text-small text-ink-muted">Entrega el celular a quien recibe el trabajo.</p>
              <form
                className="mt-4 grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!listo) return;
                  firmarActa(o.id, nombre.trim(), dni, firma ?? undefined);
                  avisar("Acta firmada. La orden se cerró y los equipos entraron al inventario.");
                }}
              >
                <label className="block text-small font-semibold" htmlFor={idN}>Nombre de quien recibe
                  <input id={idN} value={nombre} onChange={(e) => setNombre(e.target.value)} className={CAMPO} autoComplete="name" required minLength={5} />
                </label>
                <label className="block text-small font-semibold" htmlFor={idD}>DNI
                  <input id={idD} value={dni} onChange={(e) => setDni(e.target.value.replace(/\D/g, "").slice(0, 8))} className={`cifras ${CAMPO}`} inputMode="numeric" autoComplete="off" required aria-invalid={dni.length > 0 && !dniOk} aria-describedby={`${idD}-ayuda`} />
                  <span id={`${idD}-ayuda`} className={`mt-1 block text-micro ${dni.length > 0 && !dniOk ? "text-danger" : "text-ink-muted"}`}>8 dígitos.</span>
                </label>
                {!sinTrazo && <PadFirma onCambio={setFirma} />}
                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-small">
                  <input type="checkbox" checked={sinTrazo} onChange={(e) => { setSinTrazo(e.target.checked); }} className="mt-1 h-5 w-5 accent-[var(--primary)]" />
                  <span>No puedo dibujar la firma: confirmo con mi nombre y DNI.</span>
                </label>
                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-small font-semibold">
                  <input type="checkbox" checked={conforme} onChange={(e) => setConforme(e.target.checked)} className="mt-1 h-5 w-5 accent-[var(--primary)]" />
                  <span>Recibo los equipos y trabajos conforme a lo indicado.</span>
                </label>
                <button type="submit" className="btn btn-primary min-h-12 disabled:opacity-50" disabled={!listo}><FileSignature size={18} aria-hidden /> Firmar y cerrar orden</button>
              </form>
            </Tarjeta>
          )}
          <p className="px-1 text-micro text-ink-muted">Los sistemas del sitio: {s.sistemas.map((x) => SISTEMA[x].texto).join(" · ")}.</p>
        </div>
      </div>
    </>
  );
}
