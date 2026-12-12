/** Datos ficticios de demostración: Seguridad Andina S.A.C. y sus clientes. Nada aquí es real. */
import type { Cliente, ItemCatalogo, Orden } from "../domain/types";

export const EMPRESA = { nombre: "Seguridad Andina S.A.C.", ruc: "20123456789", ciudad: "Lima" };

export const CLIENTES: Cliente[] = [
  {
    id: "c1",
    nombre: "Inversiones Rímac S.A.C.",
    ruc: "20512345678",
    contacto: "Patricia Valdivia",
    telefono: "987 654 321",
    sitios: [
      { id: "s1", nombre: "Sede San Isidro", direccion: "Av. Camino Real 456", distrito: "San Isidro", sistemas: ["cctv", "accesos"], camaras: 16, garantiaVence: "2027-01-08", kitLey: { estado: "por_renovar", dias: 38 } },
      { id: "s2", nombre: "Almacén Callao", direccion: "Av. Argentina 2210", distrito: "Callao", sistemas: ["cctv", "alarma"], camaras: 8, garantiaVence: "2027-06-20", kitLey: { estado: "al_dia", dias: 214 } },
    ],
  },
  {
    id: "c2",
    nombre: "Ferretería Los Andes",
    ruc: "10412345678",
    contacto: "Jorge Palomino",
    telefono: "954 123 877",
    sitios: [{ id: "s3", nombre: "Local Comas", direccion: "Av. Túpac Amaru 3480", distrito: "Comas", sistemas: ["cctv", "alarma"], camaras: 6, garantiaVence: "2026-12-30", kitLey: { estado: "pendiente", dias: 0 } }],
  },
  {
    id: "c3",
    nombre: "Colegio Santa Rosa de Lima",
    ruc: "20456789012",
    contacto: "Hna. Teresa Cárdenas",
    telefono: "991 220 045",
    sitios: [{ id: "s4", nombre: "Campus principal", direccion: "Jr. Huancavelica 780", distrito: "Cercado de Lima", sistemas: ["cctv", "accesos"], camaras: 24, garantiaVence: "2027-03-15", kitLey: { estado: "al_dia", dias: 301 } }],
  },
  {
    id: "c4",
    nombre: "Clínica Dental Sonríe",
    ruc: "20567890123",
    contacto: "Dr. Álvaro Mendoza",
    telefono: "945 778 130",
    sitios: [{ id: "s5", nombre: "Consultorio Miraflores", direccion: "Calle Schell 345", distrito: "Miraflores", sistemas: ["cctv", "accesos", "alarma"], camaras: 4, garantiaVence: "2027-01-19", kitLey: { estado: "por_renovar", dias: 52 } }],
  },
  {
    id: "c5",
    nombre: "Residencial Los Cedros",
    contacto: "Junta de propietarios",
    telefono: "976 332 018",
    sitios: [{ id: "s6", nombre: "Condominio Surco", direccion: "Av. Caminos del Inca 1020", distrito: "Santiago de Surco", sistemas: ["cctv", "accesos"], camaras: 32, garantiaVence: "2027-09-02", kitLey: { estado: "al_dia", dias: 120 } }],
  },
];

const CHECK_INSTALACION = ["Verificar puntos de cámara con el cliente", "Tender y rotular el cableado UTP", "Montar y apuntar las cámaras", "Configurar el grabador y los discos", "Probar acceso remoto desde el celular", "Retirar escombros y cables sobrantes"];
const CHECK_MANT = ["Limpiar lentes y carcasas", "Revisar fuente y conectores", "Verificar la grabación de los últimos 7 días", "Actualizar el firmware", "Anotar novedades en el acta"];

const lista = (xs: string[], hechos: number) => xs.map((t, i) => ({ id: `${i}`, texto: t, hecho: i < hechos }));

export const ORDENES: Orden[] = [
  { id: "o1", codigo: "OT-0482", tipo: "instalacion", titulo: "Instalar 16 cámaras domo 4 MP", clienteId: "c1", sitioId: "s1", tecnico: "Luis Huamán", hora: "08:30", dia: "hoy", estado: "en_curso", checklist: lista(CHECK_INSTALACION, 3), fotosAntes: 3, fotosDespues: 1 },
  { id: "o2", codigo: "OT-0483", tipo: "mantenimiento", titulo: "Mantenimiento trimestral de cámaras", clienteId: "c4", sitioId: "s5", tecnico: "Luis Huamán", hora: "13:00", dia: "hoy", estado: "programada", checklist: lista(CHECK_MANT, 0), fotosAntes: 0, fotosDespues: 0 },
  { id: "o3", codigo: "OT-0484", tipo: "reparacion", titulo: "Cámara 5 sin imagen", clienteId: "c2", sitioId: "s3", tecnico: "Diego Paredes", hora: "10:00", dia: "hoy", estado: "en_camino", checklist: lista(["Diagnosticar fuente y cable", "Reemplazar el equipo dañado", "Verificar imagen y grabación"], 0), fotosAntes: 0, fotosDespues: 0 },
  { id: "o4", codigo: "OT-0485", tipo: "instalacion", titulo: "Control de acceso en 3 puertas", clienteId: "c3", sitioId: "s4", tecnico: "Diego Paredes", hora: "09:00", dia: "manana", estado: "programada", checklist: lista(["Replantear con el administrador", "Instalar cerraduras y lectores", "Configurar usuarios y horarios", "Capacitar al personal"], 0), fotosAntes: 0, fotosDespues: 0 },
  { id: "o5", codigo: "OT-0481", tipo: "mantenimiento", titulo: "Mantenimiento de alarma y sirenas", clienteId: "c1", sitioId: "s2", tecnico: "Luis Huamán", hora: "15:00", dia: "ayer", estado: "por_firmar", checklist: lista(CHECK_MANT, 5), fotosAntes: 2, fotosDespues: 2 },
  { id: "o6", codigo: "OT-0479", tipo: "instalacion", titulo: "Instalar 32 cámaras y barrera vehicular", clienteId: "c5", sitioId: "s6", tecnico: "Diego Paredes", hora: "08:00", dia: "ayer", estado: "cerrada", checklist: lista(CHECK_INSTALACION, 6), fotosAntes: 6, fotosDespues: 6 },
];

export const CATALOGO: ItemCatalogo[] = [
  { id: "k1", categoria: "Cámaras", nombre: "Cámara domo IP 4 MP, IR 30 m", unidad: "und", costo: 168, margen: 38 },
  { id: "k2", categoria: "Cámaras", nombre: "Cámara bala IP 4 MP, exterior IP67", unidad: "und", costo: 182, margen: 38 },
  { id: "k3", categoria: "Grabación", nombre: "NVR 16 canales PoE, 2 bahías", unidad: "und", costo: 780, margen: 30 },
  { id: "k4", categoria: "Grabación", nombre: "Disco duro 8 TB videovigilancia", unidad: "und", costo: 420, margen: 25 },
  { id: "k5", categoria: "Red y energía", nombre: "Cable UTP Cat6 exterior, caja 305 m", unidad: "caja", costo: 410, margen: 28 },
  { id: "k6", categoria: "Red y energía", nombre: "Switch PoE 16 puertos gestionable", unidad: "und", costo: 540, margen: 30 },
  { id: "k7", categoria: "Alarmas", nombre: "Panel de alarma 8 zonas con comunicador", unidad: "und", costo: 260, margen: 40 },
  { id: "k8", categoria: "Accesos", nombre: "Lector facial con control de puerta", unidad: "und", costo: 690, margen: 35 },
  { id: "k9", categoria: "Mano de obra", nombre: "Instalación y configuración por punto", unidad: "punto", costo: 55, margen: 55 },
  { id: "k10", categoria: "Mano de obra", nombre: "Capacitación y entrega con acta", unidad: "global", costo: 120, margen: 60 },
];

export const MESES = [
  { mes: "Jul", monto: 18400 },
  { mes: "Ago", monto: 22100 },
  { mes: "Set", monto: 19800 },
  { mes: "Oct", monto: 26300 },
  { mes: "Nov", monto: 24700 },
  { mes: "Dic", monto: 31200 },
];

/** Fecha fija de la demostración, para que los plazos no cambien de un día para otro. */
export const HOY = new Date("2026-12-12T12:00:00-05:00");
export const diasHasta = (iso: string): number => Math.round((new Date(`${iso}T12:00:00-05:00`).getTime() - HOY.getTime()) / 86_400_000);
export const fechaLarga = (d: Date): string => new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long" }).format(d);
