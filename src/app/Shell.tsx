import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  BellRing, Boxes, Calculator, CalendarClock, ClipboardCheck, FileSignature, Home, MoreHorizontal,
  Receipt, ShieldCheck, Users, WifiOff, Package, type LucideIcon,
} from "lucide-react";
import { Logo } from "../brand/Logo";
import { EMPRESA } from "../data/demo";
import { ROLES, type Rol } from "../domain/types";
import { useStore } from "./store";
import { useReveal } from "./useReveal";

interface Destino {
  a: string;
  texto: string;
  Icono: LucideIcon;
  roles: Rol[];
  /** va en la barra inferior del celular */
  movil?: boolean;
}

const TODOS: Rol[] = ["dueno", "administrativo", "tecnico"];
const OFICINA: Rol[] = ["dueno", "administrativo"];

export const DESTINOS: Destino[] = [
  { a: "/app", texto: "Inicio", Icono: Home, roles: TODOS, movil: true },
  { a: "/app/ordenes", texto: "Órdenes", Icono: ClipboardCheck, roles: TODOS, movil: true },
  { a: "/app/cotizador", texto: "Cotizar", Icono: Calculator, roles: OFICINA, movil: true },
  { a: "/app/clientes", texto: "Clientes y sitios", Icono: Users, roles: OFICINA, movil: true },
  { a: "/app/p/catalogo", texto: "Catálogo", Icono: Package, roles: OFICINA },
  { a: "/app/p/actas", texto: "Actas de entrega", Icono: FileSignature, roles: TODOS },
  { a: "/app/p/equipos", texto: "Equipos y garantías", Icono: Boxes, roles: TODOS },
  { a: "/app/p/contratos", texto: "Contratos", Icono: CalendarClock, roles: OFICINA },
  { a: "/app/p/cobranza", texto: "Cobranza", Icono: Receipt, roles: OFICINA },
  { a: "/app/p/kit-ley", texto: "Kit Ley 29733", Icono: ShieldCheck, roles: OFICINA },
];

export function SelectorRol({ compacto = false }: { compacto?: boolean }) {
  const { rol, setRol, avisar } = useStore();
  return (
    <fieldset className="min-w-0">
      <legend className={`cifras mb-2 text-micro font-semibold uppercase tracking-widest text-ink-muted ${compacto ? "sr-only" : ""}`}>Ver la demo como</legend>
      <div className="grid gap-1.5 rounded-md bg-surface-2 p-1" role="radiogroup" aria-label="Rol de la demostración">
        {(Object.keys(ROLES) as Rol[]).map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={rol === r}
            onClick={() => {
              setRol(r);
              avisar(`Ahora ves Piola como ${ROLES[r].nombre.toLowerCase()}.`);
            }}
            className={`flex min-h-11 w-full flex-col items-start rounded-sm px-3 py-1.5 text-left transition-colors duration-[var(--duration-rapido)] ${
              rol === r ? "bg-surface text-ink shadow-1 ring-1 ring-line-strong" : "text-ink-muted hover:text-ink"
            }`}
          >
            <span className="text-small font-semibold leading-tight">{ROLES[r].nombre}</span>
            <span className="text-micro leading-tight">{ROLES[r].persona}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Enlace({ d, movil = false }: { d: Destino; movil?: boolean }) {
  return (
    <NavLink
      to={d.a}
      end={d.a === "/app"}
      className={({ isActive }) =>
        movil
          ? `flex min-h-12 min-w-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[0.6875rem] font-semibold transition-colors duration-[var(--duration-rapido)] ${isActive ? "bg-primary text-on-primary ring-2 ring-primary-edge" : "text-ink-muted"}`
          : `flex min-h-11 items-center gap-3 rounded-md px-3 text-small font-semibold transition-colors duration-[var(--duration-rapido)] ${isActive ? "bg-primary text-on-primary ring-2 ring-primary-edge" : "text-ink-muted hover:bg-surface-2 hover:text-ink"}`
      }
    >
      <d.Icono size={movil ? 21 : 20} strokeWidth={1.9} aria-hidden />
      <span className={movil ? "" : "truncate"}>{movil ? d.texto.split(" ")[0] : d.texto}</span>
    </NavLink>
  );
}

export function Shell() {
  const { rol, sinInternet, aviso } = useStore();
  const { pathname } = useLocation();
  useReveal();
  const visibles = DESTINOS.filter((d) => d.roles.includes(rol));
  const movil = visibles.filter((d) => d.movil);
  if (rol === "tecnico") movil.push({ a: "/app/p/equipos", texto: "Equipos", Icono: Boxes, roles: TODOS });

  return (
    <div className="min-h-dvh">
      <a href="#contenido" className="skip">
        Saltar al contenido
      </a>

      {/* Escritorio: barra lateral flotante */}
      <aside className="fixed inset-y-4 left-4 z-40 hidden w-64 flex-col rounded-lg vidrio p-4 md:flex" aria-label="Navegación principal">
        <NavLink to="/app" className="mb-5 block px-1 pt-1" aria-label="Piola, ir al inicio">
          <Logo variant="horizontal" width={132} />
        </NavLink>
        <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto" aria-label="Módulos">
          {visibles.map((d) => (
            <Enlace key={d.a} d={d} />
          ))}
        </nav>
        <div className="mt-4 border-t border-line pt-4">
          <SelectorRol />
        </div>
      </aside>

      {/* Celular: barra superior + barra inferior flotante */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-bg/85 px-4 py-3 backdrop-blur md:hidden">
        <NavLink to="/app" aria-label="Piola, ir al inicio">
          <Logo variant="horizontal" width={104} />
        </NavLink>
        <NavLink to="/app/mas" className="flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-3 text-small font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-micro text-on-primary ring-1 ring-primary-edge" aria-hidden>
            {ROLES[rol].persona.split(" ").map((p) => p[0]).join("")}
          </span>
          <span>{ROLES[rol].nombre}</span>
        </NavLink>
      </header>

      <nav className="vidrio fixed inset-x-3 bottom-3 z-40 flex items-center gap-1 rounded-full p-1.5 md:hidden" aria-label="Navegación principal">
        {movil.map((d) => (
          <Enlace key={d.a} d={d} movil />
        ))}
        <NavLink
          to="/app/mas"
          className={({ isActive }) =>
            `flex min-h-12 min-w-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[0.6875rem] font-semibold ${isActive ? "bg-primary text-on-primary ring-2 ring-primary-edge" : "text-ink-muted"}`
          }
        >
          <MoreHorizontal size={21} strokeWidth={1.9} aria-hidden />
          Más
        </NavLink>
      </nav>

      <main id="contenido" className="px-4 pb-32 pt-4 md:pb-16 md:pl-[19.5rem] md:pr-8 md:pt-8">
        <div className="mx-auto max-w-6xl">
          <p className="cifras mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-micro text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-primary ring-1 ring-primary-edge" aria-hidden />
            Modo demostración · {EMPRESA.nombre} · datos ficticios
          </p>
          {sinInternet && (
            <div role="status" className="mb-5 flex items-start gap-3 rounded-md border border-warning bg-warning-soft p-4 text-warning" data-in>
              <WifiOff size={22} className="mt-0.5 shrink-0" aria-hidden />
              <p>
                <strong className="font-semibold">Sin internet, pero sigues en lo tuyo.</strong> Guardamos todo en tu celular y lo subimos apenas vuelvas a tener señal.
              </p>
            </div>
          )}
          <div key={pathname}>
            <Outlet />
          </div>
        </div>
      </main>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8 md:pl-72">
        {aviso && (
          <p className="vidrio pointer-events-auto flex max-w-md items-center gap-2 rounded-full px-5 py-3 text-small font-semibold" data-in>
            <BellRing size={16} aria-hidden /> {aviso}
          </p>
        )}
      </div>
    </div>
  );
}


