import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Logo } from "../brand/Logo";
import { Progreso } from "../app/ui";
import { useStore } from "../app/store";

const COLORES = [
  { n: "Naranja", v: "var(--color-naranja-500)" },
  { n: "Grafito", v: "var(--color-grafito-700)" },
  { n: "Ámbar", v: "var(--color-ambar-500)" },
  { n: "Selva", v: "var(--color-selva-600)" },
  { n: "Rojo", v: "var(--color-rojo-600)" },
];
const KITS = [
  { id: "cctv", t: "CCTV básico", d: "Cámaras, grabadores, discos, cableado y mano de obra", n: 24 },
  { id: "alarma", t: "Alarmas", d: "Paneles, sensores, sirenas y comunicadores", n: 16 },
  { id: "accesos", t: "Control de accesos", d: "Lectores, cerraduras, torniquetes y software", n: 14 },
];
const TITULOS = ["Cuéntanos de tu empresa", "Carga tu catálogo", "Tu primer cliente"];

export function Bienvenida() {
  const [paso, setPaso] = useState(0);
  const [nombre, setNombre] = useState("Seguridad Andina S.A.C.");
  const [ruc, setRuc] = useState("20123456789");
  const [color, setColor] = useState(COLORES[0].v);
  const [kits, setKits] = useState<string[]>(["cctv"]);
  const [cliente, setCliente] = useState("Ferretería Los Andes");
  const [sitio, setSitio] = useState("Local Comas");
  const [camaras, setCamaras] = useState(6);
  const h = useRef<HTMLHeadingElement>(null);
  const nav = useNavigate();
  const { avisar } = useStore();
  const ids = [useId(), useId(), useId(), useId(), useId()];
  const primera = useRef(true);
  useEffect(() => {
    if (primera.current) primera.current = false;
    else h.current?.focus();
  }, [paso]);
  const items = KITS.filter((k) => kits.includes(k.id)).reduce((a, k) => a + k.n, 0);
  const ultimo = paso === 2;

  return (
    <div className="relative isolate min-h-dvh overflow-hidden px-4 py-6 md:py-10">
      <div className="aura absolute inset-x-[-10%] top-[-15%] -z-10 h-[70%] [mask-image:radial-gradient(closest-side,#000_55%,transparent)]" aria-hidden />
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Logo variant="horizontal" width={128} />
          <p className="cifras rounded-full border border-line bg-surface/70 px-3 py-1 text-small text-ink-muted">Menos de 5 minutos</p>
        </div>

        <ol className="mb-3 grid grid-cols-3 gap-2" aria-label="Pasos de la configuración">
          {TITULOS.map((t, i) => (
            <li key={t} aria-current={i === paso ? "step" : undefined} className="min-w-0">
              <p className={`cifras flex items-center gap-2 text-small font-semibold ${i <= paso ? "text-ink" : "text-ink-muted"}`}>
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-micro ${i < paso ? "bg-success text-white" : i === paso ? "bg-primary text-on-primary ring-2 ring-primary-edge" : "bg-surface-2"}`}>{i < paso ? <Check size={14} aria-hidden /> : i + 1}</span>
                <span className="hidden truncate sm:inline">{t}</span>
              </p>
            </li>
          ))}
        </ol>
        <Progreso valor={((paso + 1) / 3) * 100} etiqueta="Avance de la configuración" />

        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_22rem]">
          <section className="card p-6 md:p-8" aria-labelledby="paso-t">
            <h1 id="paso-t" ref={h} tabIndex={-1} className="text-h1 !outline-none">{TITULOS[paso]}</h1>
            {paso === 0 && (
              <div className="mt-6 grid gap-5">
                <label htmlFor={ids[0]} className="block font-semibold">Nombre de tu empresa
                  <input id={ids[0]} value={nombre} onChange={(e) => setNombre(e.target.value)} className="mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 font-normal" autoComplete="organization" />
                </label>
                <label htmlFor={ids[1]} className="block font-semibold">RUC
                  <input id={ids[1]} value={ruc} onChange={(e) => setRuc(e.target.value.replace(/\D/g, "").slice(0, 11))} inputMode="numeric" className="cifras mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 font-normal" />
                  <span className="mt-1 block text-small font-normal text-ink-muted">11 dígitos. Sale en el encabezado de tus cotizaciones y actas.</span>
                </label>
                <fieldset>
                  <legend className="font-semibold">Color de tus documentos</legend>
                  <div className="mt-2 flex flex-wrap gap-3" role="radiogroup" aria-label="Color de tus documentos">
                    {COLORES.map((c) => (
                      <button key={c.n} type="button" role="radio" aria-checked={color === c.v} aria-label={c.n} onClick={() => setColor(c.v)} className={`grid h-11 w-11 place-items-center rounded-full ring-offset-2 ring-offset-surface ${color === c.v ? "ring-2 ring-grafito-900" : "ring-1 ring-line"}`} style={{ background: c.v }}>
                        {color === c.v && <Check size={18} strokeWidth={3} className="text-white mix-blend-difference" aria-hidden />}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}
            {paso === 1 && (
              <fieldset className="mt-6">
                <legend className="text-ink-muted">Elige con qué empezar. Puedes cambiar costos y márgenes después.</legend>
                <div className="mt-4 grid gap-3">
                  {KITS.map((k) => {
                    const on = kits.includes(k.id);
                    return (
                      <label key={k.id} className={`flex min-h-16 cursor-pointer items-center gap-4 rounded-md border-2 p-4 transition-colors ${on ? "border-primary-edge bg-accent-soft" : "border-line bg-surface hover:bg-surface-2"}`}>
                        <input type="checkbox" className="peer sr-only" checked={on} onChange={() => setKits((x) => (on ? x.filter((i) => i !== k.id) : [...x, k.id]))} />
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-sm border-2 border-line-strong bg-surface peer-checked:border-primary-edge peer-checked:bg-primary peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">{on && <Check size={18} strokeWidth={3} aria-hidden />}</span>
                        <span className="min-w-0 flex-1"><span className="block font-semibold">{k.t}</span><span className="block text-small text-ink-muted">{k.d}</span></span>
                        <span className="cifras text-small font-semibold">{k.n} ítems</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}
            {paso === 2 && (
              <div className="mt-6 grid gap-5">
                <label htmlFor={ids[2]} className="block font-semibold">Cliente
                  <input id={ids[2]} value={cliente} onChange={(e) => setCliente(e.target.value)} className="mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 font-normal" />
                </label>
                <div className="grid gap-5 sm:grid-cols-[1fr_8rem]">
                  <label htmlFor={ids[3]} className="block font-semibold">Sitio a cotizar
                    <input id={ids[3]} value={sitio} onChange={(e) => setSitio(e.target.value)} className="mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 font-normal" />
                  </label>
                  <label htmlFor={ids[4]} className="block font-semibold">Cámaras
                    <input id={ids[4]} type="number" min={1} value={camaras} onChange={(e) => setCamaras(Math.max(1, Number(e.target.value) || 1))} className="cifras mt-1 min-h-11 w-full rounded-md border border-line-strong bg-surface px-3 font-normal" />
                  </label>
                </div>
                <p className="rounded-md bg-surface-2 p-4 text-small text-ink-muted">Con esto armamos una cotización de borrador: {camaras} cámaras, grabador, discos según los días de grabación, cableado y mano de obra. Tú ajustas lo que quieras.</p>
              </div>
            )}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <button type="button" className="btn btn-ghost" onClick={() => setPaso((p) => p - 1)} disabled={paso === 0}><ArrowLeft size={18} aria-hidden />Atrás</button>
              <button type="button" className="btn btn-primary" onClick={() => (ultimo ? (avisar("Listo, tu primera cotización está en borrador."), nav("/app/cotizador")) : setPaso((p) => p + 1))}>
                {ultimo ? "Armar mi primera cotización" : "Continuar"}<ArrowRight size={18} aria-hidden />
              </button>
            </div>
          </section>

          <aside className="grid content-start gap-4" aria-label="Vista previa">
            <div className="card overflow-hidden" data-in>
              <p className="cifras px-5 pt-4 text-small text-ink-muted">Así saldrá tu cotización</p>
              <div className="m-4 overflow-hidden rounded-md border border-line bg-white text-grafito-900 shadow-3">
                <div className="flex items-center gap-3 border-b-4 px-4 py-3" style={{ borderColor: color }}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md font-display font-bold text-grafito-900" style={{ background: color }} aria-hidden>{(nombre.trim()[0] || "P").toUpperCase()}</span>
                  <div className="min-w-0">
                    <p className="truncate font-display font-bold leading-tight">{nombre || "Tu empresa"}</p>
                    <p className="cifras truncate text-micro text-grafito-600">RUC {ruc || "—"}</p>
                  </div>
                </div>
                <div className="px-4 py-3 text-small">
                  <p className="text-grafito-600">Para</p>
                  <p className="font-semibold">{paso === 2 ? cliente || "Tu cliente" : "Inversiones Rímac S.A.C."}</p>
                  <p className="mt-2 flex justify-between border-t border-papel-300 pt-2"><span>{paso === 2 ? `${camaras} cámaras domo 4 MP` : "16 cámaras domo 4 MP"}</span><span className="cifras">S/ ••••</span></p>
                </div>
              </div>
            </div>
            <p className="rounded-md bg-surface/80 p-4 text-small text-ink-muted" data-in>
              {paso === 1 ? <><strong className="cifras text-ink">{items} ítems</strong> se cargarán en tu catálogo, con precios de referencia que puedes editar.</> : "Tus datos se guardan solo para tu empresa. Otras empresas nunca los ven."}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
