import { useState } from "react";
import { Check, Download, FileText, Info, ShieldCheck } from "lucide-react";
import { useStore } from "../../app/store";
import { CAMPO, Chip, Filtros, PageHeader, Progreso, Tarjeta } from "../../app/ui";
import { CLIENTES, EMPRESA, ITEMS_KIT } from "../../data/demo";

type Doc = "cartel" | "politica" | "retencion" | "arco";
const DOCS: { v: Doc; t: string }[] = [
  { v: "cartel", t: "Cartel de zona videovigilada" },
  { v: "politica", t: "Política de privacidad" },
  { v: "retencion", t: "Registro de retención" },
  { v: "arco", t: "Procedimiento ARCO" },
];

export function KitLey() {
  const { kit, alternarKit, avisar } = useStore();
  const sitios = CLIENTES.flatMap((c) => c.sitios.map((s) => ({ ...s, c })));
  const [sid, setSid] = useState(sitios[0].id);
  const [doc, setDoc] = useState<Doc>("cartel");
  const sitio = sitios.find((s) => s.id === sid)!;
  const hechos = kit[sid] ?? [];
  const alDia = hechos.length === ITEMS_KIT.length;

  return (
    <>
      <PageHeader kicker="Ley 29733 · datos personales" titulo="Kit de videovigilancia">
        <label className="text-small font-semibold">
          <span className="sr-only">Sitio</span>
          <select value={sid} onChange={(e) => setSid(e.target.value)} className={`${CAMPO} !mt-0 min-w-64`}>
            {sitios.map((s) => <option key={s.id} value={s.id}>{s.c.nombre} · {s.nombre}</option>)}
          </select>
        </label>
      </PageHeader>

      <div role="note" className="mb-4 flex gap-3 rounded-lg border border-primary-edge bg-warning-soft p-4 text-small text-ink">
        <Info size={20} className="mt-0.5 shrink-0" aria-hidden />
        <p><strong>Plantillas referenciales.</strong> Piola te ayuda a organizar y entregar estos documentos con tu marca, pero no certifica el cumplimiento de la ley. Haz que un abogado en protección de datos personales los revise antes de entregarlos.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tarjeta className="lg:col-span-5" aria-labelledby="kl-chk">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id="kl-chk" className="text-h3">Checklist del sitio</h2>
              <p className="text-small text-ink-muted">{sitio.c.nombre} · {sitio.nombre}</p>
            </div>
            <Chip tono={alDia ? "ok" : "aviso"} icono={alDia ? ShieldCheck : undefined}>{alDia ? "Al día" : "Pendiente"}</Chip>
          </div>
          <p className="cifras mb-2 mt-4 text-small text-ink-muted">{hechos.length} de {ITEMS_KIT.length} puntos</p>
          <Progreso valor={(hechos.length / ITEMS_KIT.length) * 100} etiqueta="Avance del kit" />
          <ul className="mt-3 divide-y divide-line" role="list">
            {ITEMS_KIT.map((i) => {
              const on = hechos.includes(i.id);
              return (
                <li key={i.id}>
                  <label className="flex min-h-14 cursor-pointer items-start gap-3 py-3">
                    <input type="checkbox" checked={on} onChange={() => alternarKit(sid, i.id)} className="peer sr-only" />
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-sm border-2 border-line-strong bg-surface text-on-primary transition-colors peer-checked:border-primary-edge peer-checked:bg-primary peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">{on && <Check size={18} strokeWidth={3} aria-hidden />}</span>
                    <span><span className="block font-medium">{i.titulo}</span><span className="block text-small text-ink-muted">{i.detalle}</span></span>
                  </label>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 rounded-md bg-surface-2 p-3 text-small">Renovación anual: Piola te recuerda revisar el kit cada 12 meses y cuando cambie el sistema del sitio.</p>
        </Tarjeta>

        <Tarjeta className="lg:col-span-7" retraso={60} aria-labelledby="kl-doc">
          <h2 id="kl-doc" className="sr-only">Documentos</h2>
          <Filtros etiqueta="Documentos del kit" valor={doc} onCambio={setDoc} opciones={DOCS} />
          <div id="kl-panel" className="mt-4">
            {doc === "cartel" && <Cartel sitioNombre={sitio.nombre} contacto={sitio.c} />}
            {doc === "politica" && <Politica cliente={sitio.c.nombre} sitio={sitio.nombre} />}
            {doc === "retencion" && <Retencion />}
            {doc === "arco" && <Arco cliente={sitio.c.nombre} />}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-primary min-h-11" onClick={() => avisar("PDF con tu marca listo (plantilla referencial).")}><Download size={16} aria-hidden /> Descargar con tu marca</button>
            <span className="flex items-center gap-2 text-micro text-ink-muted"><FileText size={14} aria-hidden /> Plantilla referencial · revisión legal pendiente</span>
          </div>
        </Tarjeta>
      </div>
    </>
  );
}

function Hoja({ children, titulo }: { children: React.ReactNode; titulo: string }) {
  return (
    <article className="rounded-md border border-line bg-surface p-5 text-small shadow-[inset_0_0_0_1px_rgb(255_255_255)]" aria-label={titulo}>
      <p className="cifras text-micro uppercase tracking-widest text-ink-muted">{EMPRESA.nombre} · RUC {EMPRESA.ruc}</p>
      <h3 className="mt-1 text-h3">{titulo}</h3>
      <div className="mt-3 space-y-3">{children}</div>
    </article>
  );
}

function Cartel({ sitioNombre, contacto }: { sitioNombre: string; contacto: { nombre: string; ruc?: string; telefono: string } }) {
  return (
    <div className="mx-auto max-w-md overflow-hidden rounded-lg border-2 border-primary-edge bg-surface shadow-[var(--shadow-3)]" aria-label="Vista previa del cartel">
      <div className="flex items-center gap-3 bg-primary px-5 py-4 text-on-primary">
        <ShieldCheck size={34} aria-hidden />
        <p className="font-display text-h3 font-bold leading-tight">ZONA VIDEOVIGILADA</p>
      </div>
      <div className="space-y-2 p-5 text-small">
        <p className="font-semibold">Las imágenes se graban solo con fines de seguridad.</p>
        <p><span className="font-semibold">Responsable:</span> {contacto.nombre}{contacto.ruc ? ` · RUC ${contacto.ruc}` : ""}</p>
        <p><span className="font-semibold">Lugar:</span> {sitioNombre}</p>
        <p><span className="font-semibold">Conservación:</span> <span className="cifras">30</span> días, luego se eliminan.</p>
        <p><span className="font-semibold">Derechos ARCO:</span> escríbenos o llama al <span className="cifras">{contacto.telefono}</span>.</p>
        <p className="border-t border-line pt-2 text-micro text-ink-muted">Instalado por {EMPRESA.nombre} · Plantilla referencial</p>
      </div>
    </div>
  );
}

function Politica({ cliente, sitio }: { cliente: string; sitio: string }) {
  return (
    <Hoja titulo="Política de privacidad de videovigilancia">
      <p><strong>Responsable.</strong> {cliente}, en {sitio}, decide sobre las imágenes captadas por el sistema de cámaras.</p>
      <p><strong>Finalidad.</strong> Seguridad de las personas, los bienes y las instalaciones. No se usan para otros fines.</p>
      <p><strong>Conservación.</strong> Las grabaciones se conservan por un plazo definido y luego se eliminan de forma segura, salvo que se necesiten por una denuncia o requerimiento.</p>
      <p><strong>Acceso.</strong> Solo accede personal autorizado y se registra quién consulta las imágenes.</p>
      <p><strong>Tus derechos.</strong> Puedes solicitar acceso, rectificación, cancelación u oposición siguiendo el procedimiento ARCO.</p>
    </Hoja>
  );
}

function Retencion() {
  const filas = [
    { f: "05 dic 2026", c: "16 de 16", e: "Grabaciones anteriores al 05 nov", r: "Patricia Valdivia" },
    { f: "05 nov 2026", c: "16 de 16", e: "Grabaciones anteriores al 05 oct", r: "Patricia Valdivia" },
    { f: "05 oct 2026", c: "15 de 16", e: "Grabaciones anteriores al 05 sep", r: "Luis Huamán" },
  ];
  return (
    <Hoja titulo="Registro de retención y eliminación">
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tabla del registro de retención">
        <table className="w-full min-w-[30rem] text-left">
          <thead><tr className="border-b border-line-strong text-micro uppercase tracking-wider text-ink-muted"><th className="py-2 pr-3 font-semibold">Fecha</th><th className="py-2 pr-3 font-semibold">Cámaras revisadas</th><th className="py-2 pr-3 font-semibold">Eliminado</th><th className="py-2 font-semibold">Responsable</th></tr></thead>
          <tbody className="divide-y divide-line">{filas.map((x) => <tr key={x.f}><td className="cifras whitespace-nowrap py-2 pr-3">{x.f}</td><td className="cifras py-2 pr-3">{x.c}</td><td className="py-2 pr-3">{x.e}</td><td className="py-2">{x.r}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-micro text-ink-muted">Filas de ejemplo. Cada mes se agrega una al cerrar la revisión.</p>
    </Hoja>
  );
}

function Arco({ cliente }: { cliente: string }) {
  const pasos = ["La persona envía su solicitud a " + cliente + ", por escrito o por el canal indicado en el cartel.", "Se verifica su identidad con su documento.", "Se revisan las grabaciones que correspondan y se responde dentro del plazo que fije la normativa vigente.", "Se deja constancia de la solicitud y de la respuesta."];
  return (
    <Hoja titulo="Procedimiento para derechos ARCO">
      <p>Acceso, rectificación, cancelación y oposición sobre las imágenes captadas.</p>
      <ol className="list-decimal space-y-2 pl-5">{pasos.map((p) => <li key={p}>{p}</li>)}</ol>
      <p className="text-micro text-ink-muted">Los plazos exactos y el formato final deben validarse con tu abogado.</p>
    </Hoja>
  );
}
