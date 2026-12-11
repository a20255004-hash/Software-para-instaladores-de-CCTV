import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BellRing,
  Boxes,
  Calculator,
  CalendarClock,
  Cctv,
  Check,
  ClipboardCheck,
  Copy,
  FileSignature,
  HardDrive,
  KeyRound,
  MapPin,
  Receipt,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Logo } from "../brand/Logo";
import { PAIRS, ratio } from "../brand/contrast";
import {
  CONCEPT,
  DESCRIPTOR,
  EMAIL_SIGNATURE_HTML,
  ESCALA,
  ESTADOS,
  EVITAR,
  FAMILIAS,
  GRADIENTES,
  MICROCOPY,
  TAGLINE,
  TIPOGRAFIA,
  TONO,
  USAR,
  type Familia,
} from "../brand/content";

const BASE = import.meta.env.BASE_URL;

const SECCIONES = [
  ["concepto", "Concepto"],
  ["logo", "Logo"],
  ["color", "Color"],
  ["tipografia", "Tipografía"],
  ["voz", "Voz"],
  ["lenguaje", "Lenguaje visual"],
  ["aplicaciones", "Aplicaciones"],
] as const;

/* ------------------------------------------------------------------ utilidades */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState<string>("concepto");
  useEffect(() => {
    const els = SECCIONES.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function cssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/* ------------------------------------------------------------------ piezas */

function Section({
  id,
  kicker,
  title,
  lead,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-28 py-16 md:py-24">
      <header className="mb-10 max-w-3xl" data-reveal>
        <p className="cifras mb-3 text-small font-medium uppercase tracking-widest text-accent">{kicker}</p>
        <h2 id={`${id}-t`} className="text-h1">
          {title}
        </h2>
        {lead && <p className="mt-4 text-lead text-ink-muted">{lead}</p>}
      </header>
      {children}
    </section>
  );
}

function Tile({
  className = "",
  children,
  delay = 0,
}: {
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <div className={`card p-6 ${className}`} data-reveal style={{ ["--delay" as string]: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Swatch({ familia, paso }: { familia: string; paso: string }) {
  const token = `--color-${familia}-${paso}`;
  const [hex, setHex] = useState("");
  useEffect(() => setHex(cssVar(token).toUpperCase()), [token]);
  return (
    <li className="min-w-0">
      <div
        className="h-14 rounded-sm border border-line"
        style={{ background: `var(${token})` }}
        role="img"
        aria-label={`${familia} ${paso}: ${hex}`}
      />
      <p className="cifras mt-1.5 text-micro text-ink">{paso}</p>
      <p className="cifras text-micro text-ink-muted">{hex}</p>
    </li>
  );
}

function FamiliaCard({ f, delay }: { f: Familia; delay: number }) {
  return (
    <Tile delay={delay}>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h3 className="text-h3">{f.nombre}</h3>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-micro font-semibold text-on-accent-soft">{f.rol}</span>
      </div>
      <p className="mb-5 text-ink-muted">{f.significado}</p>
      <ul className="grid grid-cols-5 gap-2 sm:grid-cols-5 lg:grid-cols-5" role="list">
        {f.pasos.map((p) => (
          <Swatch key={p} familia={f.id} paso={p} />
        ))}
      </ul>
    </Tile>
  );
}

/* ------------------------------------------------------------------ nav */

function FloatingNav({ active }: { active: string }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:bottom-auto md:top-4">
      <div className="vidrio pointer-events-auto flex max-w-full items-center gap-1 rounded-full p-1.5">
        <a href="#concepto" className="mr-1 hidden shrink-0 items-center px-2 md:flex" aria-label="Piola, ir al inicio de la guía">
          <Logo variant="icon" width={32} />
        </a>
        <nav aria-label="Secciones de la guía" className="nav-scroll flex min-w-0 gap-0.5 overflow-x-auto">
          {SECCIONES.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="nav-link" aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ secciones */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-16 pb-12 md:pt-32 md:pb-20" aria-labelledby="hero-t">
      <div className="aura absolute inset-x-[-12%] top-[-18%] -z-10 h-[130%] [mask-image:radial-gradient(closest-side,#000_55%,transparent)]" aria-hidden />
      <div className="patron-nodos absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_30%,#000,transparent)]" aria-hidden />
      <p className="cifras mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-small text-ink-muted backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-primary ring-2 ring-primary-edge" aria-hidden />
        Guía de marca · v0.2
      </p>
      <h1 id="hero-t" className="sr-only">
        Piola. {TAGLINE}
      </h1>
      <Logo variant="horizontal" animated width="min(100%, 38rem)" className="block" />
      <p className="mt-8 max-w-2xl font-display text-h2 font-bold tracking-tight">{TAGLINE}</p>
      <p className="mt-4 max-w-xl text-lead text-ink-muted">{DESCRIPTOR}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#logo" className="btn btn-primary">
          Ver el logo
        </a>
        <a href="#color" className="btn btn-ghost">
          Paleta y contraste
        </a>
      </div>
    </section>
  );
}

function PasoSvg({ fig }: { fig: "campo" | "control" | "ojo" }) {
  if (fig === "ojo") return <Logo variant="simbolo" width="100%" className="h-40 w-full" title="Los dos anillos con la lente y el punto REC" />;
  return (
    <svg viewBox="4 24 152 112" className="h-40 w-full" role="img" aria-label={fig === "campo" ? "Un anillo naranja" : "Un anillo naranja y otro grafito"}>
      <circle cx="58" cy="80" r="46" fill="none" strokeWidth="11" style={{ stroke: "var(--color-naranja-500)" }} />
      {fig === "control" && <circle cx="102" cy="80" r="46" fill="none" strokeWidth="11" style={{ stroke: "var(--color-grafito-700)" }} />}
    </svg>
  );
}

function Concepto() {
  return (
    <Section id="concepto" kicker="01 · Concepto" title={CONCEPT.titulo} lead={CONCEPT.texto}>
      <div className="grid gap-4 md:grid-cols-6 md:grid-rows-2">
        <Tile className="md:col-span-4 md:row-span-2 overflow-hidden !p-0">
          <div className="grid h-full md:grid-cols-3">
            {[
              { n: "1", t: "Un anillo de campo", d: "El trabajo del técnico en el sitio: instalar, probar, dejar andando.", fig: "campo" },
              { n: "2", t: "Otro de control", d: "La oficina que cotiza, programa, cobra y responde ante el cliente.", fig: "control" },
              { n: "3", t: "Donde se cruzan, el ojo", d: "Nace una lente con el punto REC en el centro: todo a la vista.", fig: "ojo" },
            ].map((x, i) => (
              <figure key={x.n} className={`flex flex-col gap-4 p-6 ${i ? "md:border-l md:border-line" : ""}`}>
                <PasoSvg fig={x.fig as "campo" | "control" | "ojo"} />
                <figcaption>
                  <p className="cifras text-small text-accent">Paso {x.n}</p>
                  <p className="font-display text-h3">{x.t}</p>
                  <p className="mt-1 text-ink-muted">{x.d}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Tile>
        <Tile className="md:col-span-2" delay={80}>
          <p className="cifras text-small text-accent">Jerga que suma</p>
          <p className="mt-2 font-display text-h2">«¡Qué piola!»</p>
          <p className="mt-2 text-ink-muted">Se dice de algo bien hecho y sin complicarse. Es el estándar que queremos para cada visita.</p>
        </Tile>
        <Tile className="md:col-span-2 !border-primary-edge !bg-primary !text-on-primary" delay={160}>
          <p className="cifras text-small">Promesa</p>
          <p className="mt-2 font-display text-h2">{TAGLINE}</p>
          <p className="mt-2">Lo ve el cliente en su pantalla y lo ves tú en la tuya: obras en orden, equipos registrados, papeles al día.</p>
        </Tile>
      </div>
    </Section>
  );
}

const DESC = (href: string) => (
  <a className="cifras mt-4 inline-block text-small text-accent underline underline-offset-4" href={`${BASE}brand/${href}`} target="_blank" rel="noreferrer">
    {href}
  </a>
);

function LogoSection() {
  const sizes = [16, 24, 32, 48];
  return (
    <Section
      id="logo"
      kicker="02 · Logo"
      title="Dos anillos y un ojo"
      lead="Siete archivos, un solo dibujo. Todas las versiones salen de la misma geometría y se descargan en SVG (y PNG donde hace falta). Siempre sobre fondos claros o sobre naranja."
    >
      <div className="grid gap-4 md:grid-cols-6">
        <Tile className="flex flex-col md:col-span-4 md:row-span-2">
          <p className="cifras text-small text-ink-muted">Principal · horizontal, con zona de respeto</p>
          <div className="patron-anillos relative my-4 flex flex-1 items-center justify-center rounded-md bg-bg p-6 md:p-10">
            <Logo variant="horizontal" width="min(100%, 34rem)" />
          </div>
          {DESC("piola-horizontal.svg")}
        </Tile>

        <div className="grid gap-4 md:col-span-2">
          <Tile delay={60}>
            <p className="cifras mb-4 text-small text-ink-muted">Vertical · portadas y carteles</p>
            <Logo variant="principal" width="min(60%, 9rem)" />
            {DESC("piola-principal.svg")}
          </Tile>
          <Tile className="relative isolate overflow-hidden" delay={120}>
            <div className="aura absolute inset-0 -z-10" aria-hidden />
            <p className="cifras mb-4 text-small text-ink-muted">Ícono · app y redes</p>
            <Logo variant="icon" width={112} />
            {DESC("piola-icono.svg")}
          </Tile>
        </div>

        <Tile className="md:col-span-2" delay={60}>
          <p className="cifras mb-4 text-small text-ink-muted">Símbolo solo</p>
          <Logo variant="simbolo" width="min(70%, 9rem)" />
          {DESC("piola-simbolo.svg")}
        </Tile>
        <Tile className="md:col-span-2" delay={120}>
          <p className="cifras mb-4 text-small text-ink-muted">Mono grafito · sellos y facturas</p>
          <Logo variant="horizontal" tone="mono" width="100%" className="text-grafito-900" />
          {DESC("piola-mono-grafito.svg")}
        </Tile>
        <Tile className="md:col-span-2 !border-primary-edge !bg-primary !text-grafito-900" delay={180}>
          <p className="cifras mb-4 text-small">Mono blanco · solo sobre naranja o color</p>
          <Logo variant="horizontal" tone="mono" width="100%" className="text-white" />
          <a className="cifras mt-4 inline-block text-small underline underline-offset-4" href={`${BASE}brand/piola-mono-blanco.svg`} target="_blank" rel="noreferrer">
            piola-mono-blanco.svg
          </a>
        </Tile>

        <Tile className="md:col-span-2" delay={0}>
          <p className="cifras mb-4 text-small text-ink-muted">Favicon · 16 a 48 px</p>
          <div className="flex items-end gap-4">
            {sizes.map((n) => (
              <div key={n} className="text-center">
                <img src={`${BASE}brand/favicon.svg`} width={n} height={n} alt={`Favicon a ${n} píxeles`} />
                <p className="cifras mt-1 text-micro text-ink-muted">{n}</p>
              </div>
            ))}
          </div>
          {DESC("favicon.svg")}
        </Tile>
        <Tile className="md:col-span-2" delay={60}>
          <h3 className="text-h3">Zona de respeto</h3>
          <p className="mt-2 text-ink-muted">
            Deja libre, alrededor del logotipo, el diámetro del punto REC (24 u en el dibujo). Sobre fotos o texturas, usa la versión mono sobre una placa lisa.
          </p>
        </Tile>
        <Tile className="md:col-span-2" delay={120}>
          <h3 className="text-h3">Tamaños mínimos y usos incorrectos</h3>
          <p className="mt-2 text-ink-muted">
            Logotipo desde 96 px de ancho; ícono desde 16 px. No estires, no cambies el orden de los colores, no pongas el logo a color sobre fondos oscuros (Piola no los usa) y no rellenes la lente con otro color.
          </p>
        </Tile>
      </div>
    </Section>
  );
}

function ContrastTable() {
  const [rows, setRows] = useState<{ fg: string; bg: string; min: number; what: string; fgHex: string; bgHex: string; r: number }[]>([]);
  useEffect(() => {
    setRows(
      PAIRS.map(([fg, bg, min, what]) => {
        const fgHex = cssVar(`--${fg}`);
        const bgHex = cssVar(`--${bg}`);
        return { fg, bg, min, what, fgHex, bgHex, r: ratio(fgHex, bgHex) };
      }),
    );
  }, []);
  const fails = rows.filter((x) => x.r < x.min).length;

  return (
    <Tile className="!p-0 overflow-hidden" delay={0}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-6">
        <div>
          <h3 className="text-h3">Contraste en vivo</h3>
          <p className="mt-1 text-ink-muted">Se calcula ahora mismo con los tokens de esta página (WCAG 2.2).</p>
        </div>
        <p
          className={`cifras rounded-full px-4 py-1.5 text-small font-semibold ${fails ? "bg-danger-soft text-danger" : "bg-success-soft text-success"}`}
          role="status"
        >
          {fails ? `${fails} par(es) fallan` : `${rows.length} de ${rows.length} pares cumplen AA`}
        </p>
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tabla de contraste, desplázala en horizontal">
        <table className="w-full min-w-[40rem] text-left text-small">
          <caption className="sr-only">Pares de color y su relación de contraste</caption>
          <thead className="bg-surface-2 text-ink-muted">
            <tr>
              <th scope="col" className="px-6 py-3 font-semibold">Par</th>
              <th scope="col" className="px-3 py-3 font-semibold">Muestra</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold">Relación</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold">Mínimo</th>
              <th scope="col" className="px-6 py-3 font-semibold">Resultado</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => {
              const ok = x.r >= x.min;
              return (
                <tr key={`${x.fg}-${x.bg}`} className="border-t border-line">
                  <th scope="row" className="px-6 py-3 font-medium">
                    {x.what}
                    <span className="cifras mt-0.5 block text-micro font-normal text-ink-muted">
                      {x.fg} sobre {x.bg}
                    </span>
                  </th>
                  <td className="px-3 py-3">
                    <span
                      className="inline-block rounded-sm border border-line px-3 py-1 font-display font-bold"
                      style={{ color: x.fgHex, background: x.bgHex }}
                      aria-hidden
                    >
                      Aa
                    </span>
                  </td>
                  <td className="cifras px-3 py-3 text-right">{x.r.toFixed(2)}:1</td>
                  <td className="cifras px-3 py-3 text-right text-ink-muted">{x.min}:1</td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center gap-1.5 font-semibold ${ok ? "text-success" : "text-danger"}`}>
                      {ok ? <Check size={16} aria-hidden /> : null}
                      {ok ? (x.min >= 7 ? "AAA" : "AA") : "No cumple"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Tile>
  );
}

function ColorSection() {
  return (
    <Section
      id="color"
      kicker="03 · Color"
      title="Grafito, naranja y mucho papel"
      lead="Cada color significa algo. Todos los fondos son claros: el grafito escribe, el naranja actúa y el ámbar avisa. Los componentes solo usan tokens semánticos; los primitivos viven en un único archivo, tokens.css."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {FAMILIAS.map((f, i) => (
          <FamiliaCard key={f.id} f={f} delay={i * 60} />
        ))}
      </div>

      <h3 className="mt-14 mb-4 text-h3" data-reveal>
        Estados
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        {ESTADOS.map((f, i) => (
          <FamiliaCard key={f.id} f={f} delay={i * 60} />
        ))}
      </div>

      <h3 className="mt-14 mb-4 text-h3" data-reveal>
        Degradados con propósito
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GRADIENTES.map((g, i) => (
          <Tile key={g.token} className="flex flex-col !p-0 overflow-hidden" delay={i * 60}>
            <div className="h-36" style={{ background: `var(${g.token})` }} role="img" aria-label={`Degradado ${g.nombre}`} />
            <div className="p-5">
              <p className="font-display text-h3">{g.nombre}</p>
              <p className="cifras text-micro text-ink-muted">{g.token}</p>
              <p className="mt-2 text-ink-muted">{g.uso}</p>
            </div>
          </Tile>
        ))}
      </div>

      <h3 className="mt-14 mb-4 text-h3" data-reveal>
        Accesibilidad verificada
      </h3>
      <ContrastTable />
      <p className="mt-4 text-small text-ink-muted" data-reveal>
        También se valida en consola: <code className="cifras rounded bg-surface-2 px-1.5 py-0.5">npm run marca:contraste</code>. Si un par falla, el comando termina con error y no se publica.
      </p>
    </Section>
  );
}

function Tipografia() {
  return (
    <Section
      id="tipografia"
      kicker="04 · Tipografía"
      title="Dos familias, tres oficios"
      lead="Una grotesca compacta y seria para titular, una redonda muy legible para leer y, con cifras tabulares, para que los montos cuadren en columna. Las dos son libres (OFL) y se sirven desde la propia app."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {TIPOGRAFIA.map((t, i) => (
          <Tile key={t.nombre} delay={i * 60} className="flex flex-col">
            <p className="cifras text-small text-accent">{t.rol}</p>
            <p className={`mt-4 text-h2 ${t.clase}`}>{t.muestra}</p>
            <p className="mt-auto pt-6 font-display text-h3">{t.nombre}</p>
            <p className="text-ink-muted">{t.detalle}</p>
          </Tile>
        ))}
      </div>

      <Tile className="mt-4 !p-0 overflow-hidden" delay={60}>
        <ul role="list">
          {ESCALA.map((e) => (
            <li key={e.token} className="grid items-baseline gap-x-6 gap-y-1 border-b border-line px-6 py-5 last:border-b-0 md:grid-cols-[9rem_1fr_16rem]">
              <p className="cifras text-small text-ink-muted">
                {e.nombre}
                <span className="block text-micro">{e.token}</span>
              </p>
              <p className={`${e.clase} truncate`}>{TAGLINE}</p>
              <p className="text-small text-ink-muted">{e.uso}</p>
            </li>
          ))}
        </ul>
      </Tile>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Tile delay={0}>
          <p className="cifras text-small text-ink-muted">Jerarquía en acción</p>
          <p className="cifras mt-4 text-small text-accent">COT-2026-0142 · Versión 2</p>
          <h3 className="mt-1 text-h2">Sistema CCTV, 16 cámaras</h3>
          <p className="mt-2 text-ink-muted">Sede San Isidro · Inversiones Rímac S.A.C.</p>
          <dl className="mt-6 grid grid-cols-2 gap-y-3 border-t border-line pt-4">
            <dt className="text-ink-muted">Subtotal</dt>
            <dd className="cifras text-right">S/ 10 576,27</dd>
            <dt className="text-ink-muted">IGV (18 %)</dt>
            <dd className="cifras text-right">S/ 1 903,73</dd>
            <dt className="font-display text-h3">Total</dt>
            <dd className="cifras text-right text-h3 font-semibold">S/ 12 480,00</dd>
          </dl>
        </Tile>
        <Tile delay={60}>
          <h3 className="text-h3">Reglas de uso</h3>
          <ul className="mt-3 space-y-2 text-ink-muted" role="list">
            <li>El texto de lectura nunca baja de 16 px; las ayudas, de 14 px.</li>
            <li>Todo monto, cantidad y serial va en Figtree con cifras tabulares y cero normal.</li>
            <li>Un solo Display por pantalla; los títulos usan <code className="cifras">text-wrap: balance</code>.</li>
            <li>Máximo 70 caracteres por línea en párrafos largos.</li>
            <li>El peso 400 solo en texto corrido; botones y etiquetas, 600 o más.</li>
          </ul>
        </Tile>
      </div>
    </Section>
  );
}

function Voz() {
  return (
    <Section
      id="voz"
      kicker="05 · Voz"
      title="Hablamos como el mejor jefe de obra"
      lead="Español peruano natural, de tú a tú. Claro, sin vueltas y sin culpar a nadie."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {TONO.map((t, i) => (
          <Tile key={t.rasgo} delay={i * 60}>
            <p className="font-display text-h3">{t.rasgo}</p>
            <p className="mt-2 text-ink-muted">{t.ejemplo}</p>
          </Tile>
        ))}
      </div>

      <h3 className="mt-14 mb-4 text-h3" data-reveal>
        Diez microtextos de referencia
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        {MICROCOPY.map((m, i) => (
          <Tile key={m.donde} delay={(i % 2) * 60}>
            <p className="cifras text-micro uppercase tracking-widest text-accent">{m.donde}</p>
            <p className="mt-2 text-lead">{m.texto}</p>
          </Tile>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Tile delay={0}>
          <h3 className="text-h3">Palabras que usamos</h3>
          <ul className="mt-4 flex flex-wrap gap-2" role="list">
            {USAR.map((w) => (
              <li key={w} className="rounded-full bg-success-soft px-3 py-1 text-small font-semibold text-success">
                {w}
              </li>
            ))}
          </ul>
        </Tile>
        <Tile delay={60}>
          <h3 className="text-h3">Palabras que evitamos</h3>
          <ul className="mt-4 space-y-2" role="list">
            {EVITAR.map((w) => (
              <li key={w} className="flex gap-2 text-ink-muted">
                <span className="cifras mt-0.5 text-danger" aria-hidden>
                  ×
                </span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </Tile>
      </div>
    </Section>
  );
}

const ICONOS = [
  [Cctv, "Cámaras"],
  [BellRing, "Alarmas"],
  [KeyRound, "Accesos"],
  [ClipboardCheck, "Órdenes"],
  [MapPin, "Sitios"],
  [Calculator, "Cotizador"],
  [FileSignature, "Actas"],
  [HardDrive, "Almacenamiento"],
  [Boxes, "Inventario"],
  [CalendarClock, "Contratos"],
  [Receipt, "Cobranza"],
  [Wrench, "Mantenimiento"],
  [ShieldCheck, "Kit Ley 29733"],
] as const;

const EASES = [
  ["--ease-asentar", "Asentar", "Entrar: llega rápido y se acomoda"],
  ["--ease-salir", "Salir", "Salir: arranca despacio y se va"],
  ["--ease-mover", "Mover", "Cambiar de lugar"],
  ["--ease-rebote", "Rebote", "Confirmar: un rebote corto"],
] as const;

const DURACIONES = [
  ["--duration-instante", "90 ms", "Hover y presión"],
  ["--duration-rapido", "160 ms", "Interruptores, foco"],
  ["--duration-base", "240 ms", "Menús y tarjetas"],
  ["--duration-pausado", "420 ms", "Hojas y entradas"],
  ["--duration-escena", "700 ms", "Logo y onboarding"],
] as const;

function MotionDemo() {
  const [on, setOn] = useState(false);
  return (
    <Tile className="md:col-span-6" delay={0}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-h3">Movimiento</h3>
        <button type="button" className="btn btn-primary" onClick={() => setOn((v) => !v)} aria-pressed={on}>
          {on ? "Volver" : "Probar curvas"}
        </button>
      </div>
      <p className="mt-2 text-ink-muted">Cada curva tiene un oficio. Con «reducir movimiento» activado en el sistema, todo salta al estado final sin animar.</p>
      <ul className="mt-6 space-y-3" role="list">
        {EASES.map(([token, nombre, uso]) => (
          <li key={token} className="grid items-center gap-x-4 gap-y-1 md:grid-cols-[11rem_1fr]">
            <p>
              <span className="font-semibold">{nombre}</span>
              <span className="block text-micro text-ink-muted">{uso}</span>
            </p>
            <div className="relative h-11 rounded-full bg-surface-2">
              <span
                className="absolute left-1 top-1 h-9 w-9 rounded-full bg-primary ring-2 ring-primary-edge"
                aria-hidden
                style={{
                  transform: on ? "translateX(calc(var(--track, 100%) - 2.25rem - 0.5rem))" : "translateX(0)",
                  transition: `transform var(--duration-escena) var(${token})`,
                  ["--track" as string]: "min(100%, 40rem)",
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      <ul className="mt-6 flex flex-wrap gap-2" role="list">
        {DURACIONES.map(([token, ms, uso]) => (
          <li key={token} className="rounded-md border border-line px-3 py-2">
            <p className="cifras text-small font-semibold">{ms}</p>
            <p className="text-micro text-ink-muted">{uso}</p>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function Lenguaje() {
  const radios = [
    ["xs", "6 px", "Chips y etiquetas"],
    ["sm", "10 px", "Campos"],
    ["md", "16 px", "Botones y filas"],
    ["lg", "24 px", "Tarjetas"],
    ["xl", "32 px", "Hojas y héroes"],
  ] as const;
  const sombras = [
    ["shadow-1", "Nivel 1", "Reposo"],
    ["shadow-2", "Nivel 2", "Tarjeta"],
    ["shadow-3", "Nivel 3", "Flotante"],
    ["shadow-4", "Nivel 4", "Modal"],
    ["shadow-glow", "Glow", "Foco de acción"],
  ] as const;
  return (
    <Section
      id="lenguaje"
      kicker="06 · Lenguaje visual"
      title="Anillos, lente y capas suaves"
      lead="Trazo monolínea redondeado, textura de anillos y de nodos, esquinas generosas y sombras en varias capas teñidas de grafito, para que todo se sienta tangible sin ser pesado."
    >
      <div className="grid gap-4 md:grid-cols-6">
        <Tile className="md:col-span-4">
          <h3 className="text-h3">Íconos</h3>
          <p className="mt-2 text-ink-muted">
            Trazo de 1,75 px sobre rejilla de 24, terminaciones y uniones redondas, un solo peso. Mismo carácter de los anillos. El naranja se reserva para un punto por ícono, como el punto REC.
          </p>
          <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5" role="list">
            {ICONOS.map(([Icon, nombre]) => (
              <li key={nombre} className="flex flex-col items-center gap-2 rounded-md border border-line bg-bg px-2 py-4 text-center">
                <span className="relative">
                  <Icon size={28} strokeWidth={1.75} aria-hidden />
                  <span className="absolute -bottom-0.5 -right-1 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-primary-edge" aria-hidden />
                </span>
                <span className="text-micro font-semibold">{nombre}</span>
              </li>
            ))}
          </ul>
        </Tile>

        <div className="grid gap-4 md:col-span-2">
          <Tile className="patron-anillos" delay={60}>
            <p className="cifras text-small text-ink-muted">Patrón · anillos</p>
            <p className="mt-16 font-display text-h3">Fondos de marca</p>
          </Tile>
          <Tile className="patron-nodos" delay={120}>
            <p className="cifras text-small text-ink-muted">Patrón · nodos</p>
            <p className="mt-16 font-display text-h3">Estados vacíos</p>
          </Tile>
        </div>

        <Tile className="md:col-span-3" delay={0}>
          <h3 className="text-h3">Radios</h3>
          <ul className="mt-4 flex flex-wrap items-end gap-4" role="list">
            {radios.map(([k, px, uso]) => (
              <li key={k} className="w-24 text-center">
                <div className="h-20 border-2 border-primary-edge bg-naranja-100" style={{ borderRadius: `var(--radius-${k})` }} aria-hidden />
                <p className="cifras mt-2 text-small font-semibold">{px}</p>
                <p className="text-micro text-ink-muted">{uso}</p>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile className="md:col-span-3 !bg-surface-2" delay={60}>
          <h3 className="text-h3">Sombras en capas</h3>
          <ul className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-5 md:grid-cols-3 lg:grid-cols-5" role="list">
            {sombras.map(([cls, nombre, uso]) => (
              <li key={cls} className="text-center">
                <div className={`mx-auto h-16 w-full rounded-md bg-surface ${cls}`} aria-hidden />
                <p className="mt-3 text-small font-semibold">{nombre}</p>
                <p className="text-micro text-ink-muted">{uso}</p>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile className="relative isolate overflow-hidden md:col-span-6" delay={0}>
          <div className="aura absolute inset-0 -z-10" aria-hidden />
          <h3 className="text-h3">Vidrio solo para lo que flota</h3>
          <p className="mt-2 max-w-xl text-ink-muted">
            La navegación flotante, las hojas y los avisos usan vidrio. Las tarjetas de contenido no: leer números sobre transparencia cansa.
          </p>
          <div className="vidrio mt-6 inline-flex items-center gap-3 rounded-full px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden />
            <span className="font-semibold">Orden #0482 · en curso</span>
          </div>
        </Tile>

        <MotionDemo />
      </div>
    </Section>
  );
}

function CopyButton({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  return (
    <button
      type="button"
      className="btn btn-ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setOk(true);
          window.clearTimeout(t.current);
          t.current = window.setTimeout(() => setOk(false), 2200);
        } catch {
          setOk(false);
        }
      }}
    >
      {ok ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
      <span aria-live="polite">{ok ? "Copiado" : "Copiar HTML"}</span>
    </button>
  );
}

function Aplicaciones() {
  return (
    <Section
      id="aplicaciones"
      kicker="07 · Aplicaciones"
      title="La marca, puesta a trabajar"
      lead="Avatar, imagen para compartir, encabezado del PDF y firma de correo. Todo sale de los mismos tokens."
    >
      <div className="grid gap-4 md:grid-cols-6">
        <Tile className="flex flex-col items-center justify-center md:col-span-2" delay={0}>
          <p className="cifras mb-4 self-start text-small text-ink-muted">Avatar para redes</p>
          <img
            src={`${BASE}brand/avatar-1024.png`}
            alt="Avatar de Piola: el ojo de dos anillos sobre fondo naranja"
            width={180}
            height={180}
            className="rounded-full shadow-3"
          />
          <a className="cifras mt-4 text-small text-accent underline underline-offset-4" href={`${BASE}brand/avatar-1024.png`} target="_blank" rel="noreferrer">
            avatar-1024.png
          </a>
        </Tile>

        <Tile className="md:col-span-4 !p-0 overflow-hidden" delay={60}>
          <img
            src={`${BASE}brand/og-1200x630.png`}
            alt="Imagen para compartir: logotipo de Piola y la frase Todo a la vista"
            width={1200}
            height={630}
            className="block w-full"
          />
          <p className="cifras p-4 text-small text-ink-muted">Imagen para compartir · 1200 × 630 · og-1200x630.png</p>
        </Tile>

        <Tile className="md:col-span-3 !p-0 overflow-hidden" delay={0}>
          <p className="cifras px-6 pt-6 text-small text-ink-muted">Encabezado del PDF · el logo es el del instalador</p>
          <div className="m-6 overflow-hidden rounded-md border border-line bg-white text-grafito-900 shadow-3" style={{ colorScheme: "light" }}>
            <div className="flex items-center justify-between gap-4 border-b-4 border-naranja-500 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-md bg-primary font-display text-lg font-bold text-on-primary" aria-hidden>
                  SA
                </div>
                <div>
                  <p className="font-display font-bold leading-tight">Seguridad Andina S.A.C.</p>
                  <p className="text-micro text-grafito-600">RUC 20123456789 · Av. Javier Prado 1234, San Isidro</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-micro uppercase tracking-widest text-grafito-600">Cotización</p>
                <p className="cifras font-semibold">COT-2026-0142</p>
              </div>
            </div>
            <div className="px-6 py-5 text-small">
              <p className="text-grafito-600">Para</p>
              <p className="font-semibold">Inversiones Rímac S.A.C.</p>
              <div className="mt-4 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-papel-300 pt-3">
                <span>16 cámaras domo 4 MP</span>
                <span className="cifras text-right">S/ 9 120,00</span>
                <span>NVR 16 canales + disco 8 TB</span>
                <span className="cifras text-right">S/ 3 360,00</span>
                <span className="font-semibold">Total con IGV</span>
                <span className="cifras text-right font-semibold">S/ 12 480,00</span>
              </div>
            </div>
            <p className="border-t border-papel-300 px-6 py-3 text-micro text-grafito-600">Documento generado con Piola · Aceptar o dejar observaciones: escanea el QR</p>
          </div>
        </Tile>

        <Tile className="md:col-span-3" delay={60}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="cifras text-small text-ink-muted">Firma de correo</p>
            <CopyButton text={EMAIL_SIGNATURE_HTML} />
          </div>
          <div
            className="mt-4 rounded-md border border-line bg-white p-5 shadow-2"
            style={{ colorScheme: "light" }}
            /* HTML estático y propio de la marca (content.ts); nada viene de usuarios. */
            dangerouslySetInnerHTML={{ __html: EMAIL_SIGNATURE_HTML }}
          />
          <p className="mt-3 text-small text-ink-muted">Usa tablas y estilos en línea para que Gmail y Outlook no la rompan. Los correos de ejemplo usan el dominio reservado .example.</p>
        </Tile>
      </div>
    </Section>
  );
}

export function Marca() {
  const active = useActiveSection();
  useReveal();

  const year = useMemo(() => new Date().getFullYear(), []);
  return (
    <>
      <a href="#concepto" className="skip">
        Saltar al contenido
      </a>
      <FloatingNav active={active} />
      <main className="mx-auto max-w-6xl px-5 pb-32 md:pb-16">
        <Hero />
        <Concepto />
        <LogoSection />
        <ColorSection />
        <Tipografia />
        <Voz />
        <Lenguaje />
        <Aplicaciones />
        <footer className="border-t border-line py-10 text-small text-ink-muted">
          <p>
            Piola · Guía de marca v0.2 · {year}. Los nombres de empresas, montos y personas en esta guía son ficticios. Antes de lanzar, verifica el nombre y el logo en INDECOPI y confirma dominios y usuarios en redes.
          </p>
        </footer>
      </main>
    </>
  );
}
