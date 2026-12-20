export type Rol = "dueno" | "tecnico" | "administrativo";

export const ROLES: Record<Rol, { nombre: string; persona: string; descripcion: string }> = {
  dueno: { nombre: "Dueño", persona: "Marco Quispe", descripcion: "Ve todo, incluidos costos y márgenes." },
  administrativo: { nombre: "Administrativa", persona: "Carla Ríos", descripcion: "Cotiza, cobra y programa. No ve costos." },
  tecnico: { nombre: "Técnico", persona: "Luis Huamán", descripcion: "Solo ve sus propias órdenes de trabajo." },
};

export type Sistema = "cctv" | "alarma" | "accesos";
export type TipoOrden = "instalacion" | "mantenimiento" | "reparacion";
export type EstadoOrden = "programada" | "en_camino" | "en_curso" | "por_firmar" | "cerrada";

export interface Cliente {
  id: string;
  nombre: string;
  ruc?: string;
  contacto: string;
  telefono: string;
  sitios: Sitio[];
}
export interface Sitio {
  id: string;
  nombre: string;
  direccion: string;
  distrito: string;
  sistemas: Sistema[];
  camaras: number;
  garantiaVence?: string; // ISO
  kitLey?: { estado: "al_dia" | "por_renovar" | "pendiente"; dias: number };
}

export interface ItemChecklist {
  id: string;
  texto: string;
  hecho: boolean;
}
export interface Orden {
  id: string;
  codigo: string;
  tipo: TipoOrden;
  titulo: string;
  clienteId: string;
  sitioId: string;
  tecnico: string;
  hora: string; // "09:00"
  dia: "hoy" | "manana" | "ayer";
  estado: EstadoOrden;
  checklist: ItemChecklist[];
  fotosAntes: number;
  fotosDespues: number;
}

export interface ItemCatalogo {
  id: string;
  categoria: "Cámaras" | "Grabación" | "Red y energía" | "Alarmas" | "Accesos" | "Mano de obra";
  nombre: string;
  unidad: string;
  costo: number;
  margen: number; // % sobre el precio
}

export interface Equipo {
  id: string;
  clienteId: string;
  sitioId: string;
  sistema: Sistema;
  tipo: string;
  marca: string;
  modelo: string;
  cantidad: number;
  serie: string; // primera serie; el resto se ve en el detalle
  instalado: string; // ISO
  garantiaVence: string; // ISO
}

export interface Acta {
  id: string;
  ordenId: string;
  fecha: string; // ISO
  firmada: boolean;
  recibidoPor?: string;
  dni?: string;
  firma?: string; // imagen PNG del trazo (data URL)
}

export interface Contrato {
  id: string;
  clienteId: string;
  sitioId: string;
  nombre: string;
  cuota: number; // mensual, sin IGV
  cadaMeses: number; // frecuencia de las visitas
  proxVisita: string; // ISO
  alcance: string[];
  ordenesHasta?: string; // ISO: hasta cuándo ya están programadas las órdenes
}

export interface Cuota {
  id: string;
  contratoId?: string;
  clienteId: string;
  concepto: string;
  monto: number; // sin IGV
  vence: string; // ISO
  pagada: boolean;
}

export interface ItemKit {
  id: string;
  titulo: string;
  detalle: string;
}
