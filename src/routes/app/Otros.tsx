import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { SelectorRol, DESTINOS } from "../../app/Shell";
import { Chip, PageHeader, Tarjeta } from "../../app/ui";
import { useStore } from "../../app/store";

const PROXIMAMENTE: Record<string, { titulo: string; hito: string; resumen: string; puntos: string[] }> = {
  catalogo: { titulo: "Catálogo", hito: "H2", resumen: "Tus equipos y servicios con costo, margen y precio. Alimenta el cotizador.", puntos: ["Importa tu lista desde Excel", "Margen por categoría y precio final automático", "Solo el dueño ve costos y márgenes"] },
  actas: { titulo: "Actas de entrega", hito: "H5", resumen: "El cliente firma con el dedo y recibe un PDF con tu marca.", puntos: ["Firma en el celular, sin papel", "Resumen de equipos, seriales y garantía", "Sale solo al cerrar la orden"] },
  equipos: { titulo: "Equipos y garantías", hito: "H5–H6", resumen: "Cada cámara, grabador o panel con marca, modelo, serie y fecha de garantía.", puntos: ["Avisos 60, 30 y 7 días antes de que venza", "Historial por sitio", "Sin contraseñas en texto plano: bóveda cifrada"] },
  contratos: { titulo: "Contratos de mantenimiento", hito: "H6", resumen: "Cuotas mensuales y visitas que se programan solas.", puntos: ["Órdenes futuras generadas automáticamente", "Estado de cobro por cuota", "Recordatorio por WhatsApp"] },
  cobranza: { titulo: "Cobranza", hito: "H6", resumen: "Quién te debe, cuánto y desde cuándo.", puntos: ["Cuotas vencidas y por vencer", "Mensaje de cobro listo para enviar", "Cierra el ciclo con la boleta o factura"] },
  "kit-ley": { titulo: "Kit Ley 29733 · videovigilancia", hito: "H7", resumen: "Carteles, política, registro de retención y procedimiento ARCO por sitio, con tu marca.", puntos: ["Checklist con renovación anual", "Plantillas referenciales: las debe revisar un abogado en protección de datos personales", "Piola ayuda a organizar; no certifica cumplimiento"] },
};

export function Proximamente() {
  const { slug = "" } = useParams();
  const p = PROXIMAMENTE[slug];
  if (!p) return <PageHeader titulo="No encontramos esa pantalla" />;
  return (
    <>
      <PageHeader kicker={`Llega en ${p.hito}`} titulo={p.titulo} />
      <Tarjeta className="max-w-2xl">
        <p className="text-lead">{p.resumen}</p>
        <ul className="mt-5 space-y-3" role="list">
          {p.puntos.map((t) => (
            <li key={t} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-success" aria-hidden /><span>{t}</span></li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Chip tono="marca">En construcción</Chip>
          <Link to="/app" className="tap inline-flex min-h-11 items-center gap-1 text-small font-semibold text-accent underline underline-offset-4">Volver al inicio <ArrowRight size={14} aria-hidden /></Link>
        </div>
      </Tarjeta>
    </>
  );
}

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
