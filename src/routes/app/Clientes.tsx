import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Users } from "lucide-react";
import { Chip, PageHeader, Tarjeta, SISTEMA, Vacio } from "../../app/ui";
import { CLIENTES, diasHasta } from "../../data/demo";

export function Clientes() {
  const [q, setQ] = useState("");
  const id = useId();
  const lista = useMemo(() => {
    const t = q.trim().toLowerCase();
    return CLIENTES.filter((c) => !t || c.nombre.toLowerCase().includes(t) || c.sitios.some((s) => s.distrito.toLowerCase().includes(t) || s.nombre.toLowerCase().includes(t)));
  }, [q]);
  return (
    <>
      <PageHeader kicker={`${CLIENTES.length} clientes · ${CLIENTES.reduce((a, c) => a + c.sitios.length, 0)} sitios`} titulo="Clientes y sitios">
        <Link to="/app/cotizador" className="btn btn-primary">Cotizar a un cliente</Link>
      </PageHeader>
      <label htmlFor={id} className="sr-only">Buscar por cliente, sitio o distrito</label>
      <div className="relative mb-5 max-w-md">
        <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden />
        <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar cliente, sitio o distrito" className="min-h-11 w-full rounded-md border border-line-strong bg-surface pl-10 pr-3" />
      </div>
      {lista.length ? (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2" role="list">
          {lista.map((c, i) => (
            <li key={c.id} className="min-w-0">
              <Tarjeta as="div" retraso={i * 50} className="h-full">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-h3">{c.nombre}</h2>
                    <p className="text-small text-ink-muted">{c.contacto} · <span className="cifras">{c.telefono}</span></p>
                  </div>
                  {c.ruc && <span className="cifras shrink-0 text-micro text-ink-muted">RUC {c.ruc}</span>}
                </div>
                <ul className="mt-4 space-y-3" role="list">
                  {c.sitios.map((s) => {
                    const dias = s.garantiaVence ? diasHasta(s.garantiaVence) : null;
                    return (
                      <li key={s.id} className="rounded-md border border-line p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-semibold">{s.nombre}</p>
                            <p className="truncate text-small text-ink-muted">{s.direccion}, {s.distrito}</p>
                          </div>
                          <span className="cifras shrink-0 text-small font-bold">{s.camaras} cám.</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {s.sistemas.map((k) => {
                            const { texto, Icono } = SISTEMA[k];
                            return <Chip key={k} icono={Icono}>{texto}</Chip>;
                          })}
                          {dias !== null && <Chip tono={dias <= 30 ? "aviso" : "ok"}>{dias <= 30 ? `Garantía vence en ${dias} días` : "En garantía"}</Chip>}
                          {s.kitLey && <Chip tono={s.kitLey.estado === "al_dia" ? "ok" : s.kitLey.estado === "por_renovar" ? "aviso" : "peligro"}>{s.kitLey.estado === "al_dia" ? "Kit Ley al día" : s.kitLey.estado === "por_renovar" ? `Kit Ley: renovar en ${s.kitLey.dias} d` : "Kit Ley pendiente"}</Chip>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Tarjeta>
            </li>
          ))}
        </ul>
      ) : (
        <Vacio icono={Users} titulo="No encontramos a nadie con ese nombre" texto="Revisa la ortografía o busca por distrito. ¿Es un cliente nuevo? Agrégalo y cotiza en minutos." />
      )}
    </>
  );
}
