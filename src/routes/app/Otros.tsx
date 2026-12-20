import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SelectorRol, DESTINOS } from "../../app/Shell";
import { PageHeader, Tarjeta } from "../../app/ui";
import { useStore } from "../../app/store";

export function Mas() {
  const { rol } = useStore();
  return (
    <>
      <PageHeader titulo="Más" kicker="Módulos y demo" />
      <div className="grid gap-4 md:grid-cols-2">
        <Tarjeta aria-labelledby="mod-t">
          <h2 id="mod-t" className="text-h3">Todos los módulos</h2>
          <ul className="mt-3 divide-y divide-line" role="list">
            {DESTINOS.filter((d) => d.roles.includes(rol)).map((d) => (
              <li key={d.a}>
                <Link to={d.a} className="tap flex min-h-12 items-center gap-3 font-semibold"><d.Icono size={20} aria-hidden />{d.texto}<ArrowRight size={16} className="ml-auto text-ink-muted" aria-hidden /></Link>
              </li>
            ))}
          </ul>
        </Tarjeta>
        <Tarjeta aria-labelledby="rol-t" retraso={60}>
          <h2 id="rol-t" className="sr-only">Rol de la demostración</h2>
          <SelectorRol />
          <p className="mt-3 text-small text-ink-muted">En la plataforma real, el rol lo define el dueño al invitar a cada persona, y la base de datos lo hace cumplir.</p>
        </Tarjeta>
      </div>
    </>
  );
}
